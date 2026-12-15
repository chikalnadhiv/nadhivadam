import { getPrisma, isDatabaseConfigured } from '@/lib/prisma';
import {
  DEFAULT_PROFILE,
  MOCK_PROJECTS,
  MOCK_SKILLS,
  type Message,
  type Profile,
  type Project,
  type Skill,
} from '@/lib/types';

const PROFILE_ID = '00000000-0000-0000-0000-000000000000';

// ==========================================
// Serializers (Date -> ISO string)
// ==========================================

function serializeProject(p: {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
  order: number;
  created_at: Date;
}): Project {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    image: p.image,
    tech: p.tech,
    link: p.link,
    order: p.order,
    created_at: p.created_at.toISOString(),
  };
}

function serializeSkill(s: {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string | null;
  created_at: Date;
}): Skill {
  return {
    id: s.id,
    name: s.name,
    category: s.category as Skill['category'],
    icon: s.icon,
    color: s.color ?? undefined,
    created_at: s.created_at.toISOString(),
  };
}

function serializeMessage(m: {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: Date;
}): Message {
  return {
    id: m.id,
    name: m.name,
    email: m.email,
    message: m.message,
    is_read: m.is_read,
    created_at: m.created_at.toISOString(),
  };
}

function serializeProfile(p: {
  id: string;
  full_name: string;
  title: string;
  intro_bio: string;
  bio_p1: string;
  bio_p2: string;
  bio_p3: string;
  exp_years: string;
  completed_projects: string;
  websites_launched: string;
  github_url: string;
  linkedin_url: string;
  email: string;
  location: string;
  availability: string;
  resume_url: string | null;
  instagram_url: string | null;
  twitter_url: string | null;
  youtube_url: string | null;
  hero_tagline: string | null;
  hero_image: string | null;
  updated_at: Date;
}): Profile {
  return {
    id: p.id,
    full_name: p.full_name,
    title: p.title,
    intro_bio: p.intro_bio,
    bio_p1: p.bio_p1,
    bio_p2: p.bio_p2,
    bio_p3: p.bio_p3,
    exp_years: p.exp_years,
    completed_projects: p.completed_projects,
    websites_launched: p.websites_launched,
    github_url: p.github_url,
    linkedin_url: p.linkedin_url,
    email: p.email,
    location: p.location,
    availability: p.availability,
    resume_url: p.resume_url ?? '',
    instagram_url: p.instagram_url ?? '',
    twitter_url: p.twitter_url ?? '',
    youtube_url: p.youtube_url ?? '',
    hero_tagline: p.hero_tagline ?? DEFAULT_PROFILE.hero_tagline,
    hero_image: p.hero_image ?? DEFAULT_PROFILE.hero_image,
    updated_at: p.updated_at.toISOString(),
  };
}

// ==========================================
// Projects CRUD (Server)
// ==========================================

export async function getProjectsServer(): Promise<Project[]> {
  if (!isDatabaseConfigured) {
    return MOCK_PROJECTS;
  }

  try {
    const prisma = getPrisma();
    const rows = await prisma.project.findMany({
      orderBy: [{ order: 'asc' }, { created_at: 'desc' }],
    });
    return rows.map(serializeProject);
  } catch (err) {
    console.error('Failed to fetch projects from Neon/Prisma:', err);
    return MOCK_PROJECTS;
  }
}

export async function createProjectServer(
  data: Omit<Project, 'id' | 'created_at'>
): Promise<Project> {
  const prisma = getPrisma();
  const created = await prisma.project.create({
    data: {
      title: data.title,
      description: data.description,
      image: data.image,
      tech: data.tech,
      link: data.link,
    },
  });
  return serializeProject(created);
}

export async function updateProjectServer(
  id: string,
  updates: Partial<Omit<Project, 'id' | 'created_at'>>
): Promise<Project> {
  const prisma = getPrisma();
  const updated = await prisma.project.update({
    where: { id },
    data: updates,
  });
  return serializeProject(updated);
}

export async function deleteProjectServer(id: string): Promise<void> {
  const prisma = getPrisma();
  await prisma.project.delete({ where: { id } });
}

export async function reorderProjectsServer(orderedIds: string[]): Promise<void> {
  const prisma = getPrisma();
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.project.update({
        where: { id },
        data: { order: index },
      })
    )
  );
}

// ==========================================
// Skills CRUD (Server)
// ==========================================

export async function getSkillsServer(): Promise<Skill[]> {
  if (!isDatabaseConfigured) {
    return MOCK_SKILLS;
  }

  try {
    const prisma = getPrisma();
    const rows = await prisma.skill.findMany({
      orderBy: { created_at: 'asc' },
    });
    if (rows.length === 0) return MOCK_SKILLS;
    return rows.map(serializeSkill);
  } catch (err) {
    console.error('Failed to fetch skills from Neon/Prisma:', err);
    return MOCK_SKILLS;
  }
}

export async function createSkillServer(
  data: Omit<Skill, 'id' | 'created_at'>
): Promise<Skill> {
  const prisma = getPrisma();
  const created = await prisma.skill.create({
    data: {
      name: data.name,
      category: data.category,
      icon: data.icon,
      color: data.color ?? null,
    },
  });
  return serializeSkill(created);
}

export async function deleteSkillServer(id: string): Promise<void> {
  const prisma = getPrisma();
  await prisma.skill.delete({ where: { id } });
}

// ==========================================
// Messages CRUD (Server)
// ==========================================

export async function getMessagesServer(): Promise<Message[]> {
  const prisma = getPrisma();
  const rows = await prisma.message.findMany({
    orderBy: { created_at: 'desc' },
  });
  return rows.map(serializeMessage);
}

export async function createMessageServer(
  data: Omit<Message, 'id' | 'is_read' | 'created_at'>
): Promise<Message> {
  const prisma = getPrisma();
  const created = await prisma.message.create({
    data: {
      name: data.name,
      email: data.email,
      message: data.message,
      is_read: false,
    },
  });
  return serializeMessage(created);
}

export async function markMessageReadServer(
  id: string,
  is_read: boolean
): Promise<Message> {
  const prisma = getPrisma();
  const updated = await prisma.message.update({
    where: { id },
    data: { is_read },
  });
  return serializeMessage(updated);
}

export async function deleteMessageServer(id: string): Promise<void> {
  const prisma = getPrisma();
  await prisma.message.delete({ where: { id } });
}

// ==========================================
// Profile CRUD (Server)
// ==========================================

export async function getProfileServer(): Promise<Profile> {
  if (!isDatabaseConfigured) {
    return DEFAULT_PROFILE;
  }

  try {
    const prisma = getPrisma();
    const existing = await prisma.profile.findFirst();
    if (!existing) {
      const seeded = await prisma.profile.create({
        data: {
          id: PROFILE_ID,
          full_name: DEFAULT_PROFILE.full_name,
          title: DEFAULT_PROFILE.title,
          intro_bio: DEFAULT_PROFILE.intro_bio,
          bio_p1: DEFAULT_PROFILE.bio_p1,
          bio_p2: DEFAULT_PROFILE.bio_p2,
          bio_p3: DEFAULT_PROFILE.bio_p3,
          exp_years: DEFAULT_PROFILE.exp_years,
          completed_projects: DEFAULT_PROFILE.completed_projects,
          websites_launched: DEFAULT_PROFILE.websites_launched,
          github_url: DEFAULT_PROFILE.github_url,
          linkedin_url: DEFAULT_PROFILE.linkedin_url,
          email: DEFAULT_PROFILE.email,
          location: DEFAULT_PROFILE.location,
          availability: DEFAULT_PROFILE.availability,
          resume_url: DEFAULT_PROFILE.resume_url ?? '',
          instagram_url: DEFAULT_PROFILE.instagram_url ?? '',
          twitter_url: DEFAULT_PROFILE.twitter_url ?? '',
          youtube_url: DEFAULT_PROFILE.youtube_url ?? '',
          hero_tagline: DEFAULT_PROFILE.hero_tagline ?? '',
          hero_image: DEFAULT_PROFILE.hero_image ?? '',
        },
      });
      return serializeProfile(seeded);
    }
    return serializeProfile(existing);
  } catch (err) {
    console.error('Failed to fetch profile from Neon/Prisma:', err);
    return DEFAULT_PROFILE;
  }
}

export async function updateProfileServer(
  updates: Partial<Omit<Profile, 'id' | 'updated_at'>>
): Promise<Profile> {
  const prisma = getPrisma();
  const existing = await prisma.profile.findFirst();
  const targetId = existing?.id ?? PROFILE_ID;

  const allowedData = {
    ...(updates.full_name !== undefined && { full_name: updates.full_name }),
    ...(updates.title !== undefined && { title: updates.title }),
    ...(updates.intro_bio !== undefined && { intro_bio: updates.intro_bio }),
    ...(updates.bio_p1 !== undefined && { bio_p1: updates.bio_p1 }),
    ...(updates.bio_p2 !== undefined && { bio_p2: updates.bio_p2 }),
    ...(updates.bio_p3 !== undefined && { bio_p3: updates.bio_p3 }),
    ...(updates.exp_years !== undefined && { exp_years: updates.exp_years }),
    ...(updates.completed_projects !== undefined && {
      completed_projects: updates.completed_projects,
    }),
    ...(updates.websites_launched !== undefined && {
      websites_launched: updates.websites_launched,
    }),
    ...(updates.github_url !== undefined && { github_url: updates.github_url }),
    ...(updates.linkedin_url !== undefined && {
      linkedin_url: updates.linkedin_url,
    }),
    ...(updates.email !== undefined && { email: updates.email }),
    ...(updates.location !== undefined && { location: updates.location }),
    ...(updates.availability !== undefined && {
      availability: updates.availability,
    }),
    ...(updates.resume_url !== undefined && { resume_url: updates.resume_url }),
    ...(updates.instagram_url !== undefined && {
      instagram_url: updates.instagram_url,
    }),
    ...(updates.twitter_url !== undefined && {
      twitter_url: updates.twitter_url,
    }),
    ...(updates.youtube_url !== undefined && {
      youtube_url: updates.youtube_url,
    }),
    ...(updates.hero_tagline !== undefined && {
      hero_tagline: updates.hero_tagline,
    }),
    ...(updates.hero_image !== undefined && {
      hero_image: updates.hero_image,
    }),
  };

  const saved = await prisma.profile.upsert({
    where: { id: targetId },
    update: allowedData,
    create: {
      id: targetId,
      full_name: allowedData.full_name ?? DEFAULT_PROFILE.full_name,
      title: allowedData.title ?? DEFAULT_PROFILE.title,
      intro_bio: allowedData.intro_bio ?? DEFAULT_PROFILE.intro_bio,
      bio_p1: allowedData.bio_p1 ?? DEFAULT_PROFILE.bio_p1,
      bio_p2: allowedData.bio_p2 ?? DEFAULT_PROFILE.bio_p2,
      bio_p3: allowedData.bio_p3 ?? DEFAULT_PROFILE.bio_p3,
      exp_years: allowedData.exp_years ?? DEFAULT_PROFILE.exp_years,
      completed_projects:
        allowedData.completed_projects ?? DEFAULT_PROFILE.completed_projects,
      websites_launched:
        allowedData.websites_launched ?? DEFAULT_PROFILE.websites_launched,
      github_url: allowedData.github_url ?? DEFAULT_PROFILE.github_url,
      linkedin_url: allowedData.linkedin_url ?? DEFAULT_PROFILE.linkedin_url,
      email: allowedData.email ?? DEFAULT_PROFILE.email,
      location: allowedData.location ?? DEFAULT_PROFILE.location,
      availability: allowedData.availability ?? DEFAULT_PROFILE.availability,
      resume_url: allowedData.resume_url ?? '',
      instagram_url: allowedData.instagram_url ?? '',
      twitter_url: allowedData.twitter_url ?? '',
      youtube_url: allowedData.youtube_url ?? '',
      hero_tagline: allowedData.hero_tagline ?? DEFAULT_PROFILE.hero_tagline,
      hero_image: allowedData.hero_image ?? DEFAULT_PROFILE.hero_image,
    },
  });

  return serializeProfile(saved);
}
