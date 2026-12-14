import { getPrisma } from '../src/lib/prisma';
import { getAuth } from '../src/lib/auth';
import { DEFAULT_PROFILE, MOCK_PROJECTS, MOCK_SKILLS } from '../src/lib/types';

async function main() {
  const prisma = getPrisma();

  console.log('Seeding profile...');
  await prisma.profile.upsert({
    where: { id: DEFAULT_PROFILE.id },
    update: {},
    create: {
      id: DEFAULT_PROFILE.id,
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
    },
  });

  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    console.log('Seeding projects...');
    await prisma.project.createMany({
      data: MOCK_PROJECTS.map((p) => ({
        title: p.title,
        description: p.description,
        image: p.image,
        tech: p.tech,
        link: p.link,
      })),
    });
  }

  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    console.log('Seeding skills...');
    await prisma.skill.createMany({
      data: MOCK_SKILLS.map((s) => ({
        name: s.name,
        category: s.category,
        icon: s.icon,
      })),
    });
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || 'Nadhiv Adam';

  if (adminEmail && adminPassword) {
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail },
    });

    if (!existingAdmin) {
      console.log(`Creating admin user (${adminEmail}) via Better Auth...`);
      const auth = getAuth();
      await auth.api.signUpEmail({
        body: {
          email: adminEmail,
          password: adminPassword,
          name: adminName,
        },
      });
    } else {
      console.log(`Admin user (${adminEmail}) already exists.`);
    }
  } else {
    console.log(
      'Skipping admin user seed (set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local to create one).'
    );
  }

  console.log('Seed completed.');
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
