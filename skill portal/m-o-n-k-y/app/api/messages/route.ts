import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Message from '../../../models/Message';
import { verifyTokenFromHeader, unauthorizedResponse, JwtPayload } from '../../../lib/auth';

// GET /api/messages - Get messages for current user
export async function GET(req: Request) {
  try {
    await connectToDatabase();

    const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const { searchParams } = new URL(req.url);
    const conversationWith = searchParams.get('conversationWith');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    const skip = (page - 1) * limit;

    let query: any = {
      $or: [
        { senderId: auth.decoded!.id },
        { receiverId: auth.decoded!.id }
      ]
    };

    if (conversationWith) {
      query = {
        $and: [
          query,
          {
            $or: [
              { senderId: auth.decoded!.id, receiverId: conversationWith },
              { senderId: conversationWith, receiverId: auth.decoded!.id }
            ]
          }
        ]
      };
    }

    const messages = await Message.find(query)
      // IMPROVEMENT: Sort by oldest first (1) for chronological chat view
      .sort({ createdAt: 1 }) 
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Message.countDocuments(query);

    // Mark messages as read (only those received by the current user)
    await Message.updateMany(
      { ...query, receiverId: auth.decoded!.id, read: false },
      { read: true }
    );

    // IMPROVEMENT: Removed .reverse() 
    return NextResponse.json({ messages, total, page, limit });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

// POST /api/messages - Send a message
export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const auth = verifyTokenFromHeader(req.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const body = await req.json();
    const { receiverId, content, attachmentUrl } = body;

    if (!receiverId || !content) {
      return NextResponse.json({ error: 'Receiver ID and content are required' }, { status: 400 });
    }

    const message = await Message.create({
      senderId: auth.decoded!.id,
      receiverId,
      content,
      attachmentUrl,
      read: false,
      createdAt: new Date()
    });

    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}