import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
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
            return unauthorizedResponse('You can only view your own offers.');
        }

        const jobs = await Job.find({ company: userId })
            .populate({
                path: 'company',
                model: User,
                select: 'name email profile'
            })
            .lean();

        return NextResponse.json({ jobs });
    } catch (error) {
        console.error("Error fetching user's offers:", error);
        return NextResponse.json({ error: "Failed to fetch user's offers" }, { status: 500 });
    }
}
