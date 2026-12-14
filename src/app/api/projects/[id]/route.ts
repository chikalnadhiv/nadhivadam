import { NextRequest, NextResponse } from 'next/server';
import { updateProjectServer, deleteProjectServer } from '@/lib/data';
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

    const updated = await updateProjectServer(id, {
      ...(body.title !== undefined && { title: String(body.title).trim() }),
      ...(body.description !== undefined && {
        description: String(body.description).trim(),
      }),
      ...(body.image !== undefined && { image: String(body.image).trim() }),
      ...(Array.isArray(body.tech) && {
        tech: body.tech.map((t: unknown) => String(t).trim()).filter(Boolean),
      }),
      ...(body.link !== undefined && { link: String(body.link).trim() }),
    });

    return NextResponse.json(updated);
  } catch (err) {
    console.error('PATCH /api/projects/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update project.' },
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
    await deleteProjectServer(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/projects/[id] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete project.' },
      { status: 500 }
    );
  }
}
