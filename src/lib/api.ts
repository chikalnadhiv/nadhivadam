import type { Project, Skill, Message, Profile } from '@/lib/types';

// Re-export types so client components can import cleanly from one module
export type { Project, Skill, Message, Profile } from '@/lib/types';
export { MOCK_PROJECTS, MOCK_SKILLS, DEFAULT_PROFILE } from '@/lib/types';

async function handleJsonResponse<T>(res: Response, fallbackMsg: string): Promise<T> {
  if (!res.ok) {
    let errorMessage = fallbackMsg;
    try {
      const body = await res.json();
      if (body?.error) errorMessage = body.error;
    } catch {
      // ignore non-JSON error bodies
    }
    throw new Error(errorMessage);
  }
  return res.json() as Promise<T>;
}

// ==========================================
// 1. Projects API Client
// ==========================================

export async function getProjects(): Promise<Project[]> {
  const res = await fetch('/api/projects', { cache: 'no-store' });
  return handleJsonResponse<Project[]>(res, 'Failed to fetch projects');
}

export async function createProject(
  project: Omit<Project, 'id' | 'created_at'>
): Promise<Project> {
  const res = await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project),
  });
  return handleJsonResponse<Project>(res, 'Failed to create project');
}

export async function updateProject(
  id: string,
  updates: Partial<Omit<Project, 'id' | 'created_at'>>
): Promise<Project> {
  const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleJsonResponse<Project>(res, 'Failed to update project');
}

export async function deleteProject(id: string): Promise<void> {
  const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  await handleJsonResponse<{ success: boolean }>(res, 'Failed to delete project');
}

export async function reorderProjects(orderedIds: string[]): Promise<void> {
  const res = await fetch('/api/projects/reorder', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderedIds }),
  });
  await handleJsonResponse<{ success: boolean }>(res, 'Failed to reorder projects');
}

// ==========================================
// 2. Skills API Client
// ==========================================

export async function getSkills(): Promise<Skill[]> {
  const res = await fetch('/api/skills', { cache: 'no-store' });
  return handleJsonResponse<Skill[]>(res, 'Failed to fetch skills');
}

export async function createSkill(
  skill: Omit<Skill, 'id' | 'created_at'>
): Promise<Skill> {
  const res = await fetch('/api/skills', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(skill),
  });
  return handleJsonResponse<Skill>(res, 'Failed to create skill');
}

export async function deleteSkill(id: string): Promise<void> {
  const res = await fetch(`/api/skills/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  await handleJsonResponse<{ success: boolean }>(res, 'Failed to delete skill');
}

// ==========================================
// 3. Messages API Client
// ==========================================

export async function getMessages(): Promise<Message[]> {
  const res = await fetch('/api/messages', { cache: 'no-store' });
  return handleJsonResponse<Message[]>(res, 'Failed to fetch messages');
}

export async function sendMessage(
  message: Omit<Message, 'id' | 'is_read' | 'created_at'>
): Promise<Message> {
  const res = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
  return handleJsonResponse<Message>(res, 'Failed to send message');
}

export async function markMessageRead(
  id: string,
  is_read: boolean
): Promise<Message> {
  const res = await fetch(`/api/messages/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ is_read }),
  });
  return handleJsonResponse<Message>(res, 'Failed to update message');
}

export async function deleteMessage(id: string): Promise<void> {
  const res = await fetch(`/api/messages/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  await handleJsonResponse<{ success: boolean }>(res, 'Failed to delete message');
}

// ==========================================
// 4. Profile API Client
// ==========================================

export async function getProfile(): Promise<Profile> {
  const res = await fetch('/api/profile', { cache: 'no-store' });
  return handleJsonResponse<Profile>(res, 'Failed to fetch profile');
}

export async function updateProfile(
  updates: Partial<Omit<Profile, 'id' | 'updated_at'>>
): Promise<Profile> {
  const res = await fetch('/api/profile', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleJsonResponse<Profile>(res, 'Failed to update profile');
}

// ==========================================
// 5. Cloudflare R2 Image Upload Client
// ==========================================

async function convertImageToWebP(file: File, quality = 0.88): Promise<File> {
  // Keep already-webp, SVG, or animated GIF intact
  if (
    typeof document === 'undefined' ||
    file.type === 'image/webp' ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/gif'
  ) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
          resolve(new File([blob], `${baseName}.webp`, { type: 'image/webp' }));
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export async function uploadProjectImage(
  file: File,
  onProgress?: (progress: number) => void
): Promise<string> {
  onProgress?.(15);

  const webpFile = await convertImageToWebP(file);
  onProgress?.(30);

  const formData = new FormData();
  formData.append('file', webpFile);

  const interval = setInterval(() => {
    onProgress?.(Math.floor(Math.random() * 40) + 35);
  }, 120);

  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await handleJsonResponse<{ url: string }>(
      res,
      'Failed to upload image to Cloudflare R2'
    );
    onProgress?.(100);
    return data.url;
  } finally {
    clearInterval(interval);
  }
}
