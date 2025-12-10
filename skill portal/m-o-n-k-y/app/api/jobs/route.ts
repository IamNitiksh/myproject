import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Job from '../../../models/Job';
import { verifyTokenFromHeader, unauthorizedResponse, ensureRole, JwtPayload } from '../../../lib/auth';
import { jobSchema } from '../../../lib/schemas'; // Assumed dependency

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(req.url);
    const skills = searchParams.get("skills")?.split(",").filter(Boolean) || [];
    const location = searchParams.get("location")?.toLowerCase() || "";
    const minBudget = parseInt(searchParams.get("minBudget") || "0");
    const maxBudget = parseInt(searchParams.get("maxBudget") || "999999");
    const status = searchParams.get("status") || "open";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    // Build query filters
    const query: any = { status };
    
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }
    
    if (minBudget || maxBudget) {
      query.budget = { $gte: minBudget, $lte: maxBudget };
    }
    
    if (skills.length > 0) {
      // Using $all might be a better fit if all skills are required
      query.skillsRequired = { $in: skills }; 
    }

    const skip = (page - 1) * limit;
    
    const jobs = await Job.find(query)
      .populate('company', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
    
    const total = await Job.countDocuments(query);

    return NextResponse.json({ jobs, total, page, limit });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const parsed = jobSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Invalid input', details: parsed.error.format() }, { status: 400 });
    
    // Protect route: only authenticated users can create jobs
    const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);
    
    // Role check: only employers (company role) or admins can create jobs
    if (!ensureRole(auth.decoded, ['company', 'admin'])) {
      return unauthorizedResponse('Only employers can create jobs');
    }
    
    const data = parsed.data;
    
    // IMPROVEMENT/SECURITY FIX: Ensure the job is always tied to the authenticated user's ID.
    data.company = auth.decoded!.id;
    
    const job = await Job.create(data as any);
    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    console.error("Error creating job:", error);
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }
}