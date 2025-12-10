import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Application from '../../../models/Application';
import Job from '../../../models/Job';
import User from '../../../models/User';
import { verifyTokenFromHeader, unauthorizedResponse } from '../../../lib/auth';
import { applicationSchema } from '../../../lib/schemas';

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const parsed = applicationSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Invalid input', details: parsed.error.format() }, { status: 400 });
    
    // protect route: applicant must match token
    const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const data = parsed.data;
    if (!data.job) {
      return NextResponse.json({ error: 'Missing job' }, { status: 400 });
    }

    // Check if already applied
    const existing = await Application.findOne({ applicant: auth.decoded.id, job: data.job });
    if (existing) {
      return NextResponse.json({ error: 'You already applied for this job' }, { status: 400 });
    }

    const createObj: any = { ...data, applicant: auth.decoded.id, status: 'pending', appliedAt: new Date() };
    const application = await Application.create(createObj);
    
    // Add application to job's applications array
    await Job.findByIdAndUpdate(data.job, { $push: { applications: application._id } });

    return NextResponse.json({ application }, { status: 201 });
  } catch (error) {
    console.error('Error creating application:', error);
    return NextResponse.json({ error: 'Failed to create application' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type') || 'jobseeker'; // 'jobseeker' or 'employer'
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const skip = (page - 1) * limit;
    let query: any = {};

    // Try to get auth (optional for public endpoints)
    const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
    
    if (type === 'jobseeker' && auth.ok) {
      // Get applications submitted by this user
      query.applicant = auth.decoded.id;
    } else if (type === 'employer' && auth.ok) {
      // Get applications received for jobs posted by this user
      const jobs = await Job.find({ company: auth.decoded.id }).select('_id');
      const jobIds = jobs.map(j => j._id);
      query.job = { $in: jobIds };
    }

    if (status) {
      query.status = status;
    }

    const applications = await Application.find(query)
      .populate('applicant', 'name email')
      .populate('job', 'title budget')
      .sort({ appliedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Application.countDocuments(query);

    return NextResponse.json({ applications, total, page, limit });
  } catch (error) {
    console.error('Error fetching applications:', error);
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}

// PATCH /api/applications - Update application status
export async function PATCH(req: Request) {
  try {
    await connectToDatabase();

    const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const { searchParams } = new URL(req.url);
    const applicationId = searchParams.get('id');

    if (!applicationId) {
      return NextResponse.json({ error: 'Application ID is required' }, { status: 400 });
    }

    const body = await req.json();
    const { status, interviewDate, interviewTime, interviewLink, notes } = body;

    const application = await Application.findById(applicationId).populate('job');
    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    // Verify user is the employer
    const job = await Job.findById(application.job);
    if (job?.company.toString() !== auth.decoded.id) {
      return unauthorizedResponse('You can only update applications for your jobs');
    }

    if (status) application.status = status;
    if (interviewDate) application.interviewDate = interviewDate;
    if (interviewTime) application.interviewTime = interviewTime;
    if (interviewLink) application.interviewLink = interviewLink;
    if (notes) application.notes = notes;
    application.respondedAt = new Date();

    await application.save();

    return NextResponse.json({ application });
  } catch (error) {
    console.error('Error updating application:', error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}
