import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Endorsement from '../../../models/Endorsement';
import User from '../../../models/User';
import { verifyTokenFromHeader, unauthorizedResponse } from '../../../lib/auth';

// POST /api/endorsements
export async function POST(req: Request) {
    try {
        await connectToDatabase();
        const body = await req.json();
        const { endorsedUserId, skill } = body;

        // 1. Authenticate the endorser
        const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
        if (!auth.ok) return unauthorizedResponse(auth.error as string);
        const endorserId = auth.decoded!.id;

        if (!endorsedUserId || !skill) {
            return NextResponse.json({ error: 'Endorsed User ID and skill are required' }, { status: 400 });
        }

        // 2. Prevent self-endorsement
        if (endorserId === endorsedUserId) {
            return NextResponse.json({ error: 'Cannot endorse yourself' }, { status: 400 });
        }

        // 3. Check if the endorser has already endorsed this specific skill for this user
        const existing = await Endorsement.findOne({
            endorser: endorserId,
            endorsedUser: endorsedUserId,
            skill: skill 
        });

        if (existing) {
            return NextResponse.json({ error: 'You have already endorsed this skill for this user' }, { status: 400 });
        }

        // 4. Create the endorsement
        const endorsement = await Endorsement.create({
            endorser: endorserId,
            endorsedUser: endorsedUserId,
            skill: skill,
            createdAt: new Date()
        });

        // OPTIONAL: You might want to update the User model to increment an endorsement count
        // await User.findByIdAndUpdate(endorsedUserId, { $inc: { [`endorsementCounts.${skill}`]: 1 } });

        return NextResponse.json({ endorsement }, { status: 201 });
    } catch (error) {
        console.error('Error creating endorsement:', error);
        return NextResponse.json({ error: 'Failed to create endorsement' }, { status: 500 });
    }
}