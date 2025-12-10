import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

// Define a type for your JWT payload for better type safety
export interface JwtPayload extends jwt.JwtPayload {
  id: string;
  role: string;
  email: string;
  // you can add other properties like name, email, etc.
}

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

if (!JWT_SECRET) {
  throw new Error('FATAL ERROR: JWT_SECRET is not defined in .env file');
}
if (!JWT_REFRESH_SECRET) {
  throw new Error('FATAL ERROR: JWT_REFRESH_SECRET is not defined in .env file');
}

export function signToken(payload: object, expiresIn = '7d') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function signRefreshToken(payload: object, expiresIn = '30d') {
  // Enforce separate secret for refresh tokens
  return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn });
}

export function verifyRefreshToken(token: string) {
  try {
    // We already checked for JWT_REFRESH_SECRET at startup
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET) as JwtPayload;
    return { ok: true, decoded };
  } catch (err: any) {
    return { ok: false, error: err.message || 'Invalid refresh token' };
  }
}

export function verifyTokenFromHeader(authHeader?: string) {
  if (!authHeader) return { ok: false, error: 'Missing Authorization header' };
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return { ok: false, error: 'Malformed Authorization header' };

  const token = parts[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return { ok: true, decoded };
  } catch (err: any) {
    return { ok: false, error: err.message || 'Invalid token' };
  }
}

export function ensureRole(decoded: JwtPayload | undefined, allowed: string[] = []) {
  if (!decoded) return false;
  if (!allowed || allowed.length === 0) return true;
  return allowed.includes(decoded.role);
}

export function unauthorizedResponse(msg = 'Unauthorized') {
  return NextResponse.json({ error: msg }, { status: 401 });
}
