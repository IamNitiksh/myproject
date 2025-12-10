import { NextRequest, NextResponse } from 'next/server';
import { verifyTokenFromHeader, unauthorizedResponse, JwtPayload } from '../../../lib/auth';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import Review from '@/models/Review';
import Endorsement from '@/models/Endorsement';

/**
 * GET /api/users/[id]
 * Retrieves a user's public profile, including their endorsements and reviews.
 * This endpoint is typically public/open to allow employers to vet candidates.
 */
export async function GET(
    req: NextRequest, 
    { params }: { params: { id: string } }
) {
    try {
        await connectToDatabase();
        const userId = params.id;

        // 1. Fetch the User data, explicitly excluding sensitive fields
        const user = await User.findById(userId)
            // Exclude password, refresh tokens, and Mongoose version key
            .select('-password -refreshTokens -__v') 
            .lean();

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // 2. Fetch all Endorsements received by this user
        const endorsements = await Endorsement.find({ endorsedUser: userId })
            // Populate the name/role of the person who gave the endorsement
            .populate('endorser', 'name role') 
            .lean();

        // 3. Fetch all Reviews/Ratings about this user
        const reviews = await Review.find({ reviewee: userId })
            // Populate the name/role of the person who wrote the review
            .populate('reviewer', 'name role') 
            .sort({ createdAt: -1 })
            .lean();
        
        // 4. Structure the public response object
        const publicUser = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            skills: user.skills || [], // Assumed 'skills' is an array on the User model
            profile: user.profile || {}, // Includes bio, education, resumeUrl, etc.
            endorsements: endorsements,
            reviews: reviews,
            // Add a computed average rating if you implement the calculation logic
            // averageRating: user.averageRating 
        };

        return NextResponse.json({ user: publicUser });
    } catch (error) {
        console.error("Error fetching public profile:", error);
        return NextResponse.json({ error: 'Failed to fetch public profile' }, { status: 500 });
    }
}

/**
 * PATCH /api/users/[id]
 * Updates a user's profile.
 */
export async function PATCH(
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
            return unauthorizedResponse('You can only update your own profile.');
        }

        const body = await req.json();

        const updateData: any = {};
        if (body.name) updateData.name = body.name;
        if (body.title) updateData['profile.title'] = body.title;
        if (body.bio) updateData['profile.bio'] = body.bio;
        if (body.location) updateData['profile.location'] = body.location;
        if (body.hourlyRate) updateData['profile.hourlyRate'] = body.hourlyRate;
        if (typeof body.isAvailable === 'boolean') updateData['profile.isAvailable'] = body.isAvailable;
        if (body.skills) updateData.skills = body.skills;

        const updatedUser = await User.findByIdAndUpdate(userId, { $set: updateData }, { new: true })
            .select('-password -refreshTokens -__v')
            .lean();

        if (!updatedUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ user: updatedUser });
    } catch (error) {
        console.error("Error updating user profile:", error);
        return NextResponse.json({ error: 'Failed to update user profile' }, { status: 500 });
    }
}