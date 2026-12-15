import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { getPrisma, isDatabaseConfigured } from '@/lib/prisma';

const globalForAuth = globalThis as unknown as {
  authInstance: ReturnType<typeof createAuthInstance> | undefined;
};

function createAuthInstance() {
  const prisma = getPrisma();
  const trustedOrigins = Array.from(
    new Set(
      [
        'http://localhost:3000',
        'http://192.168.18.42:3000',
        process.env.BETTER_AUTH_URL,
        process.env.NEXT_PUBLIC_BASE_URL,
      ].filter((origin): origin is string => Boolean(origin))
    )
  );

  return betterAuth({
    database: prismaAdapter(prisma, {
      provider: 'postgresql',
    }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL:
      process.env.BETTER_AUTH_URL ||
      process.env.NEXT_PUBLIC_BASE_URL ||
      'http://localhost:3000',
    trustedOrigins,
    emailAndPassword: {
      enabled: true,
    },
  });
}

export function getAuth() {
  // Avoid caching Better Auth (and its PrismaNeon instance) across requests in production/Workers.
  if (process.env.NODE_ENV === 'production') {
    return createAuthInstance();
  }

  if (!globalForAuth.authInstance) {
    globalForAuth.authInstance = createAuthInstance();
  }
  return globalForAuth.authInstance;
}

// Keep a convenient export for routes/guards; initializes lazily on property access
// so `next build` doesn't crash before DATABASE_URL is populated.
export const auth = new Proxy({} as ReturnType<typeof createAuthInstance>, {
  has(_target, prop) {
    if (!isDatabaseConfigured) return false;
    return prop in getAuth();
  },
  get(_target, prop) {
    if (!isDatabaseConfigured) {
      throw new Error(
        'DATABASE_URL is not configured. Please add your Neon connection string to .env.local before using authentication.'
      );
    }
    const instance = getAuth();
    const value = instance[prop as keyof typeof instance];
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});
