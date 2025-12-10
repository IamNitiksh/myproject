import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';
import { signToken, signRefreshToken, JwtPayload } from '../../../lib/auth';

// Helper function to reduce duplication
async function generateAuthResponse(user: any) {
  const payload: JwtPayload = { id: user._id.toString(), role: user.role, email: user.email };

  const accessToken = signToken(payload);
  const refreshToken = signRefreshToken(payload);

  // Store the new refresh token
  user.refreshTokens = (user.refreshTokens || []).concat(refreshToken);
  await user.save();

  const userObj = user.toObject();
  delete userObj.password; // This safely removes the password from the response object
  
  const response = NextResponse.json({ user: userObj, accessToken });

  response.cookies.set('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 7 // 1 week
  });

  return response;
}

export async function POST(req: Request) {
  const body = await req.json();
  await connectToDatabase();

  try {
    const { action } = body;

    if (action === 'signup') {
      const { name, email, password, role, skills } = body;
      const existing = await User.findOne({ email }).lean();
      if (existing) {
        return NextResponse.json({ error: 'Email already in use' }, { status: 400 });
      }
      const hashed = password ? await bcrypt.hash(password, 10) : undefined;
      // User is created and the Mongoose Document is returned.
      const user = await User.create({ name, email, password: hashed, role: role || 'student', skills: skills || [] });
      
      // FIX: Removed the unnecessary and confusing 'const userObj = user.toObject();'
      return generateAuthResponse(user);
    }

    if (action === 'login') {
      const { email, password } = body;
      const user = await User.findOne({ email }).select('+password'); // Explicitly include password
      if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      const ok = user.password ? await bcrypt.compare(password, user.password) : false;
      if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      return generateAuthResponse(user);
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}