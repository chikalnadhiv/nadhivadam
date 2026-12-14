import { NextRequest, NextResponse } from 'next/server';
import { getSkillsServer, createSkillServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

const VALID_CATEGORIES = new Set(['frontend', 'backend', 'tools']);

export async function GET() {
  try {
    const skills = await getSkillsServer();
    return NextResponse.json(skills);
  } catch (err) {
    console.error('GET /api/skills error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch skills.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const { name, category, icon, color } = body;

    if (!name || !category || !icon || !VALID_CATEGORIES.has(category)) {
      return NextResponse.json(
        { error: 'name, valid category (frontend|backend|tools), and icon are required.' },
        { status: 400 }
      );
    }

    const skill = await createSkillServer({
      name: String(name).trim(),
      category,
      icon: String(icon).trim(),
      ...(color !== undefined && { color: String(color).trim() }),
    });

    return NextResponse.json(skill, { status: 201 });
  } catch (err) {
    console.error('POST /api/skills error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create skill.' },
      { status: 500 }
    );
  }
}
