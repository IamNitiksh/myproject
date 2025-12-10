import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { verifyRefreshToken, signToken, signRefreshToken, JwtPayload } from '../../../../lib/auth';

export async function POST(req: NextRequest) {
  await connectToDatabase();
  
  const refreshToken = req.cookies.get('refreshToken')?.value;
  if (!refreshToken) return NextResponse.json({ error: 'No refresh token provided' }, { status: 400 });

  const v = verifyRefreshToken(refreshToken);
  if (!v.ok) return NextResponse.json({ error: 'Invalid refresh token' }, { status: 401 });

  const decoded = v.decoded as JwtPayload;
  // find user and verify token exists in list
  const user = await User.findById(decoded.id);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  // SECURITY: Check if the refresh token is in the user's list of valid tokens
  if (!user.refreshTokens || !user.refreshTokens.includes(refreshToken)) {
    // If the token is not found, it might have been stolen and used.
    // For enhanced security, we invalidate ALL of the user's refresh tokens.
    user.refreshTokens = [];
    await user.save();
    const response = NextResponse.json({ error: 'Refresh token not recognized' }, { status: 401 });
    response.cookies.delete('refreshToken');
    return response;
  }

  // --- Prune expired tokens and Refresh Token Rotation ---
  const payload: JwtPayload = { id: user._id.toString(), role: user.role, email: user.email };
  const newAccessToken = signToken(payload);
  const newRefreshToken = signRefreshToken(payload);

  // Filter out the old/used token and any other expired tokens.
  const validTokens = user.refreshTokens.filter((rt: string) => rt !== refreshToken && verifyRefreshToken(rt).ok);
  
  user.refreshTokens = [...validTokens, newRefreshToken];
  await user.save();
  
  const response = NextResponse.json({ accessToken: newAccessToken });

  response.cookies.set('refreshToken', newRefreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 30 // 30 days
  });

  return response;
}
