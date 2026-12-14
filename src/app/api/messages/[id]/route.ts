import { NextRequest, NextResponse } from 'next/server';
import { markMessageReadServer, deleteMessageServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const body = await req.json();

    if (typeof body.is_read !== 'boolean') {
      return NextResponse.json(
        { error: 'is_read boolean is required.' },
        { status: 400 }
      );
    }

    const updated = await markMessageReadServer(id, body.is_read);
    return NextResponse.json(updated);
  } catch (err) {
    console.error('PATCH /api/messages/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update message.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    await deleteMessageServer(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/messages/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete message.' },
      { status: 500 }
    );
  }
}
