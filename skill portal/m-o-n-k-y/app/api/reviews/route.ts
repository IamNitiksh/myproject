import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Review from '../../../models/Review';
import { verifyTokenFromHeader, unauthorizedResponse } from '../../../lib/auth';
// Assuming a schema exists for validating review input (e.g., reviewSchema)

// POST /api/reviews
export async function POST(req: Request) {
    try {
        await connectToDatabase();
        const body = await req.json();
        const { revieweeId, rating, comment, relatedJobId } = body;

        // 1. Authenticate the reviewer
        const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
        if (!auth.ok) return unauthorizedResponse(auth.error as string);
        const reviewerId = auth.decoded!.id;

        if (!revieweeId || !rating || !comment) {
            return NextResponse.json({ error: 'Reviewee ID, rating, and comment are required' }, { status: 400 });
        }
        
        // Basic validation
        if (typeof rating !== 'number' || rating < 1 || rating > 5) {
            return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
        }
        
        // 2. Prevent self-review
        if (reviewerId === revieweeId) {
            return NextResponse.json({ error: 'Cannot review yourself' }, { status: 400 });
        }

        // 3. Optional: Add logic to ensure they had a relationship (e.g., completed a job together)

        // 4. Create the review
        const review = await Review.create({
            reviewer: reviewerId,
            reviewee: revieweeId,
            rating: rating,
            comment: comment,
            relatedJob: relatedJobId || null,
            createdAt: new Date()
        });

        // OPTIONAL: Update the User model to calculate and store the average rating
        // const stats = await Review.aggregate([
        //     { $match: { reviewee: revieweeId } },
        //     { $group: { _id: '$reviewee', avgRating: { $avg: '$rating' }, totalReviews: { $sum: 1 } } }
        // ]);
        // await User.findByIdAndUpdate(revieweeId, { 
        //     averageRating: stats[0].avgRating, 
        //     totalReviews: stats[0].totalReviews 
        // });

        return NextResponse.json({ review }, { status: 201 });
    } catch (error) {
        console.error('Error creating review:', error);
        return NextResponse.json({ error: 'Failed to create review' }, { status: 500 });
    }
}

// GET /api/reviews (e.g., get reviews written by me)
export async function GET(req: Request) {
    // ... (This function could be implemented to get reviews written by the authenticated user)
    return NextResponse.json({ error: 'Not Implemented' }, { status: 501 });
}