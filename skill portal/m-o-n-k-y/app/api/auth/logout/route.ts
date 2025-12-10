import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { verifyRefreshToken } from '../../../../lib/auth';

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get('refreshToken')?.value;
  if (!refreshToken) {
    // If there's no token, the user is already effectively logged out on the client.
    // We can just return a success response.
    return NextResponse.json({ ok: true });
  }

  const v = verifyRefreshToken(refreshToken);
  
  // Connect to the DB only if we have a potentially valid token to invalidate
  if (v.ok) {
    await connectToDatabase();
    const decoded = v.decoded as any;
    const user = await User.findById(decoded.id);

    if (user && user.refreshTokens) {
      user.refreshTokens = user.refreshTokens.filter((t: string) => t !== refreshToken);
      await user.save();
    }
  }

  // Always clear the cookie, even if the token was invalid
  const response = NextResponse.json({ ok: true });
  response.cookies.delete('refreshToken');
  
  return response;
}
