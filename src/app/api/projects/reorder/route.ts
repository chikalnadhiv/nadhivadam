import { NextRequest, NextResponse } from 'next/server';
import { reorderProjectsServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

export async function PATCH(req: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const orderedIds = body?.orderedIds;

    if (
      !Array.isArray(orderedIds) ||
      orderedIds.some((id) => typeof id !== 'string' || !id.trim())
    ) {
      return NextResponse.json(
        { error: 'orderedIds must be a non-empty array of project IDs.' },
        { status: 400 }
      );
    }

    await reorderProjectsServer(orderedIds);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('PATCH /api/projects/reorder error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to reorder projects.' },
      { status: 500 }
    );
  }
}
