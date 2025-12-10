import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Application from '@/models/Application';
import Job from '@/models/Job';
import User from '@/models/User';
import { verifyTokenFromHeader, unauthorizedResponse, JwtPayload } from '@/lib/auth';

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectToDatabase();
        const userId = params.id;

        const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
        if (!auth.ok) return unauthorizedResponse(auth.error as string);

        const { id: authenticatedUserId, role } = auth.decoded as JwtPayload;

        if (authenticatedUserId !== userId && role !== 'admin') {
            return unauthorizedResponse('You can only view your own applications.');
        }

        const applications = await Application.find({ applicant: userId })
            .populate({
                path: 'job',
                model: Job,
                populate: {
                    path: 'company',
                    model: User,
                    select: 'name email profile'
                }
            })
            .lean();

        return NextResponse.json({ applications });
    } catch (error) {
        console.error("Error fetching user's applications:", error);
        return NextResponse.json({ error: "Failed to fetch user's applications" }, { status: 500 });
    }
}
