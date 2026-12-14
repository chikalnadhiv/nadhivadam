import { NextRequest, NextResponse } from 'next/server';
import { getProfileServer, updateProfileServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

export async function GET() {
  try {
    const profile = await getProfileServer();
    return NextResponse.json(profile);
  } catch (err) {
    console.error('GET /api/profile error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch profile.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const updated = await updateProfileServer(body);
    return NextResponse.json(updated);
  } catch (err) {
    console.error('PATCH /api/profile error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update profile.' },
      { status: 500 }
    );
  }
}
