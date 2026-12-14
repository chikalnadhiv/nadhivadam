import { NextRequest, NextResponse } from 'next/server';
import { getMessagesServer, createMessageServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

export async function GET() {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const messages = await getMessagesServer();
    return NextResponse.json(messages);
  } catch (err) {
    console.error('GET /api/messages error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch messages.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'name, email, and message are required.' },
        { status: 400 }
      );
    }

    const created = await createMessageServer({
      name: String(name).trim(),
      email: String(email).trim(),
      message: String(message).trim(),
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('POST /api/messages error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to send message.' },
      { status: 500 }
    );
  }
}
