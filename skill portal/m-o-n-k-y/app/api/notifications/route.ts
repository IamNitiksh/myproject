import { NextRequest, NextResponse } from "next/server"
import connectToDatabase from '../../../lib/mongodb';
import Notification from '../../../models/Notification';
import { verifyTokenFromHeader, unauthorizedResponse } from '../../../lib/auth';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const auth = verifyTokenFromHeader(request.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const unreadOnly = request.nextUrl.searchParams.get('unreadOnly') === 'true';
    const page = parseInt(request.nextUrl.searchParams.get('page') || '1');
    const limit = parseInt(request.nextUrl.searchParams.get('limit') || '20');

    const skip = (page - 1) * limit;

    const query: any = { userId: auth.decoded.id };
    if (unreadOnly) {
      query.read = false;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Notification.countDocuments(query);
    const unreadCount = await Notification.countDocuments({ userId: auth.decoded.id, read: false });

    return NextResponse.json({ notifications, total, unreadCount, page, limit });
  } catch (error) {
    console.error("Notifications API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch notifications" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const auth = verifyTokenFromHeader(request.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const body = await request.json();
    const { userId, type, title, description, relatedId } = body;

    if (!userId || !type || !title) {
      return NextResponse.json(
        { error: 'userId, type, and title are required' },
        { status: 400 }
      );
    }

    const notification = await Notification.create({
      userId,
      type,
      title,
      description,
      relatedId,
      read: false,
      createdAt: new Date()
    });

    return NextResponse.json({ notification }, { status: 201 });
  } catch (error) {
    console.error("Notifications API error:", error)
    return NextResponse.json(
      { error: "Failed to create notification" },
      { status: 500 }
    )
  }
}

// PATCH /api/notifications - Mark notifications as read
export async function PATCH(request: NextRequest) {
  try {
    await connectToDatabase();

    const auth = verifyTokenFromHeader(request.headers.get('authorization') || undefined);
    if (!auth.ok) return unauthorizedResponse(auth.error as string);

    const notificationId = request.nextUrl.searchParams.get('id');
    const markAllRead = request.nextUrl.searchParams.get('markAllRead') === 'true';

    if (markAllRead) {
      await Notification.updateMany(
        { userId: auth.decoded.id, read: false },
        { read: true }
      );
      return NextResponse.json({ message: 'All notifications marked as read' });
    }

    if (!notificationId) {
      return NextResponse.json({ error: 'Notification ID is required' }, { status: 400 });
    }

    const notification = await Notification.findByIdAndUpdate(
      notificationId,
      { read: true },
      { new: true }
    );

    if (!notification) {
      return NextResponse.json({ error: 'Notification not found' }, { status: 404 });
    }

    return NextResponse.json({ notification });
  } catch (error) {
    console.error("Notifications API error:", error)
    return NextResponse.json(
      { error: "Failed to update notification" },
      { status: 500 }
    )
  }
}
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Generate a new notification
    const notification = {
      id: `notif-${Date.now()}`,
      userId,
      title,
      message,
      type: type || "info",
      priority: priority || "medium",
      read: false,
      timestamp: new Date().toISOString(),
    }

    // Save to storage (this is mock - in real app would save to DB)
    saveNotificationToStorage(userId, notification)

    return NextResponse.json(notification, { status: 201 })
  } catch (error) {
    console.error("Notifications POST error:", error)
    return NextResponse.json(
      { error: "Failed to create notification" },
      { status: 500 }
    )
  }
}

// Mock storage functions (in a real app, use a database)
function loadNotificationsFromStorage(userId: string) {
  // This would normally come from a database
  // For now, return empty array and let client use localStorage
  return []
}

function saveNotificationToStorage(userId: string, notification: any) {
  // This would normally save to a database
  // For now, just acknowledge the save
  console.log(`Notification saved for user ${userId}:`, notification)
}
