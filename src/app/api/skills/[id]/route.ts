import { NextRequest, NextResponse } from 'next/server';
import { deleteSkillServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    await deleteSkillServer(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/skills/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete skill.' },
      { status: 500 }
    );
  }
}
