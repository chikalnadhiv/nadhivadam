import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function requireAdminSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: 'Unauthorized. Please sign in as admin.' },
        { status: 401 }
      ),
    };
  }

  return { session, errorResponse: null };
}
