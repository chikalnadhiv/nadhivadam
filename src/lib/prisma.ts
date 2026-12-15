import { PrismaClient } from '@prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';
import { neonConfig } from '@neondatabase/serverless';
import ws from 'ws';

if (typeof WebSocket === 'undefined') {
  neonConfig.webSocketConstructor = ws;
}

const connectionString = process.env.DATABASE_URL;

export const isDatabaseConfigured = Boolean(
  connectionString &&
    !connectionString.includes('USER:PASSWORD') &&
    connectionString.startsWith('postgres')
);

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  if (!isDatabaseConfigured || !connectionString) {
    throw new Error(
      'DATABASE_URL is not configured. Please add your Neon PostgreSQL connection string to .env.local.'
    );
  }

  const adapter = new PrismaNeon({ connectionString });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });
}

export function getPrisma(): PrismaClient {
  // Never cache PrismaNeon (WebSocket Pool) across requests in production/Cloudflare Workers,
  // because reusing I/O objects across Worker requests throws Error 1101.
  if (process.env.NODE_ENV === 'production') {
    return createPrismaClient();
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}
