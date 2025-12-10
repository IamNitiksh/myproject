import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import User from '../../../models/User';

export async function GET(req: Request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const skills = searchParams.get("skills")?.split(",").filter(Boolean) || [];
    const location = searchParams.get("location")?.toLowerCase() || "";
    const minRating = parseInt(searchParams.get("minRating") || "0");
    const maxRate = parseInt(searchParams.get("maxRate") || "999999");
    const isAvailable = searchParams.get("isAvailable") === "true";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    // Build query filters
    const query: any = { role: "jobseeker" };
    
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }
    
    if (minRating > 0) {
      query.rating = { $gte: minRating };
    }

    if (maxRate < 999999) {
      query['profile.hourlyRate'] = { $lte: maxRate };
    }
    
    if (isAvailable) {
      query['profile.isAvailable'] = true;
    }
    
    if (skills.length > 0) {
      query.skills = { $in: skills }; 
    }

    const skip = (page - 1) * limit;
    
    const users = await User.find(query)
      .select('-password -refreshTokens -__v')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
    
    const total = await User.countDocuments(query);

    return NextResponse.json({ users, total, page, limit });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
