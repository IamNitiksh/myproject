import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import User from '../../../models/User';
import { verifyTokenFromHeader, unauthorizedResponse } from '../../../lib/auth';
import { profileUpdateSchema } from '../../../lib/schemas';

export async function GET(req: Request) {
  // get current user's profile from token
  const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
  if (!auth.ok) return unauthorizedResponse(auth.error as string);
  
    // FIX: Use the non-null assertion operator (!) on auth.decoded
    // We are certain auth.decoded is present because we checked auth.ok
  await connectToDatabase();
  const user = await User.findById(auth.decoded!.id).select('-password').lean(); 
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ profile: user.profile || {}, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export async function PUT(req: Request) {
  const body = await req.json();
  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid input', details: parsed.error.format() }, { status: 400 });
  
  const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
  if (!auth.ok) return unauthorizedResponse(auth.error as string);
  
  await connectToDatabase();
  // FIX: Use the non-null assertion operator (!) on auth.decoded
  const user = await User.findById(auth.decoded!.id); 
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  
  user.profile = user.profile || {};
  
  if (parsed.data.bio !== undefined) user.profile.bio = parsed.data.bio;
  if (parsed.data.education !== undefined) user.profile.education = parsed.data.education;
  
  // NOTE: This base64 block still requires 'fs' and 'path' to be available
  // and is generally less performant than dedicated file uploads.
  if (parsed.data.resumeBase64 !== undefined) {
    // if client sent base64, we'll save to public/uploads and set URL
    try {
      const base64 = parsed.data.resumeBase64 as string;
      if (base64.startsWith('data:')) {
        const parts = base64.split(',');
        const meta = parts[0];
        const ext = meta.split('/')[1].split(';')[0];
        const buffer = Buffer.from(parts[1], 'base64');
        
        // These dynamic imports can still cause issues in Next.js Edge runtime
        const fs = await import('fs');
        const path = await import('path');
        
        const uploads = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploads)) fs.mkdirSync(uploads, { recursive: true });
        const fileName = `resume_${user._id}_${Date.now()}.${ext}`;
        const fpath = path.join(uploads, fileName);
        fs.writeFileSync(fpath, buffer);
        user.profile.resumeUrl = `/uploads/${fileName}`;
      }
    } catch (e) {
      // ignore upload error
    }
  }
  
  await user.save();
  return NextResponse.json({ profile: user.profile });
}