// ==========================================
// Shared Portfolio Types & Fallback Data
// ==========================================

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
  order?: number;
  created_at?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools';
  icon: string; // Lucide icon name as a string
  color?: string; // Custom hover styles or Tailwind classes
  created_at?: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at?: string;
}

export interface Profile {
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
  resume_url?: string;
  instagram_url?: string;
  twitter_url?: string;
  youtube_url?: string;
  hero_tagline?: string;
  hero_image?: string;
  updated_at?: string;
}

// ==========================================
// High-Quality Fallback Seed Data
// ==========================================

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Apple.id',
    description:
      'Website resmi Apple Indonesia adalah situs lokal milik Apple yang digunakan untuk menampilkan, mempromosikan, dan menjual produk.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=75',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Recharts', 'Neon'],
    link: 'https://github.com/nadhiv/apple-id',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Subway Indonesia',
    description:
      'Website resmi Subway Indonesia adalah situs restoran fast food sandwich yang menampilkan menu, promo, dan lokasi restoran.',
    image:
      'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=600&q=75',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Stripe'],
    link: 'https://github.com/nadhiv/subway-id',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Instructure',
    description:
      'Website Canvas by Instructure adalah platform Learning Management System (LMS) modern yang digunakan sekolah dan kampus.',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=75',
    tech: ['React', 'TypeScript', 'Framer Motion', 'OpenAI API', 'WebSockets'],
    link: 'https://github.com/nadhiv/instructure-lms',
    created_at: new Date().toISOString(),
  },
];

export const MOCK_SKILLS: Skill[] = [
  // Frontend
  { id: 's1', name: 'Next.js', category: 'frontend', icon: 'Cpu' },
  { id: 's2', name: 'React', category: 'frontend', icon: 'Boxes' },
  { id: 's3', name: 'TypeScript', category: 'frontend', icon: 'Code2' },
  { id: 's4', name: 'Tailwind CSS', category: 'frontend', icon: 'Layers' },
  { id: 's5', name: 'Framer Motion', category: 'frontend', icon: 'Sparkles' },
  // Backend
  { id: 's6', name: 'Node.js', category: 'backend', icon: 'Terminal' },
  { id: 's7', name: 'Prisma', category: 'backend', icon: 'CloudLightning' },
  { id: 's8', name: 'PostgreSQL', category: 'backend', icon: 'Database' },
  { id: 's9', name: 'REST APIs', category: 'backend', icon: 'Workflow' },
  // Tools
  { id: 's10', name: 'Git', category: 'tools', icon: 'GitBranch' },
];

export const DEFAULT_PROFILE: Profile = {
  id: '00000000-0000-0000-0000-000000000000',
  full_name: 'Nadhiv Adam',
  title: 'Web Developer',
  intro_bio:
    'Specializing in designing and crafting premium frontends and robust full-stack applications. I bring designs to life with micro-interactions, pixel-perfection, and semantic codebase patterns.',
  bio_p1:
    'I am an enthusiastic Web Developer deeply dedicated to creating user-centric, high-performance web applications. My path in coding started out of a fascination with making ideas tangible, and it has evolved into a career centered on writing robust typescript code, optimizing layouts, and creating premium experiences.',
  bio_p2:
    'I love combining sophisticated aesthetics with reliable, modular architectures. Working with frameworks like Next.js, standardizing Tailwind configurations, and integrating PostgreSQL backends with Prisma and Neon are my daily bread and butter. I pay immense attention to micro-animations, fast page loads, accessibility, and clean code principles.',
  bio_p3:
    "When I'm not writing code or tweaking animations in Framer Motion, you can find me reviewing technical documentations, contributing to developer tools, or exploring next-generation design systems to continuously raise the bar.",
  exp_years: '4+',
  completed_projects: '25+',
  websites_launched: '15+',
  github_url: 'https://github.com/nadhiv',
  linkedin_url: 'https://linkedin.com/in/nadhiv',
  email: 'nadhiv@example.com',
  location: 'Jakarta, Indonesia',
  availability: 'Available for Freelance & Full-time',
  resume_url: '',
  instagram_url: '',
  twitter_url: '',
  youtube_url: '',
  hero_tagline: 'I SUPPORT DESIGNERS AND AGENCIES WITH CREATIVE DEVELOPMENT',
  hero_image: '/nadhiv-suit-original.webp',
  updated_at: new Date().toISOString(),
};
