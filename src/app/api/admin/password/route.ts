import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { requireAdminSession } from '@/lib/auth-guard';

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { newPassword } = await req.json();
    if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long.' },
        { status: 400 }
      );
    }

    await auth.api.setPassword({
      headers: await headers(),
      body: { newPassword },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('POST /api/admin/password error:', err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : 'Failed to update password.',
      },
      { status: 500 }
    );
  }
}
