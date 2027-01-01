import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import { buildPgPoolConfig } from './connection';
import { secretPassword, withSecretPassword } from './secret-password';

export * from '../generated/prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const config = buildPgPoolConfig(url);
  const secretId = process.env.DATABASE_SECRET_ID;
  return new PrismaClient({
    adapter: new PrismaPg(secretId ? withSecretPassword(config, secretPassword(secretId)) : config),
    log: ['error'],
  });
}

// Lazy, so importing the package during `next build` does not need a database.
export function db(): PrismaClient {
  globalForPrisma.prisma ??= createPrismaClient();
  return globalForPrisma.prisma;
}
