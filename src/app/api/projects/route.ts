import { NextRequest, NextResponse } from 'next/server';
import { getProjectsServer, createProjectServer } from '@/lib/data';
import { requireAdminSession } from '@/lib/auth-guard';

export async function GET() {
  try {
    const projects = await getProjectsServer();
    return NextResponse.json(projects);
  } catch (err) {
    console.error('GET /api/projects error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch projects.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const { title, description, image, tech, link } = body;

    if (!title || !description || !image || !link || !Array.isArray(tech)) {
      return NextResponse.json(
        { error: 'title, description, image, tech[], and link are required.' },
        { status: 400 }
      );
    }

    const project = await createProjectServer({
      title: String(title).trim(),
      description: String(description).trim(),
      image: String(image).trim(),
      tech: tech.map((t: unknown) => String(t).trim()).filter(Boolean),
      link: String(link).trim(),
    });

    return NextResponse.json(project, { status: 201 });
  } catch (err) {
    console.error('POST /api/projects error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create project.' },
      { status: 500 }
    );
  }
}
