import { PrismaClient } from "@prisma/client";

declare global {
  var __prisma: PrismaClient | undefined;
}

export function getPrisma(): PrismaClient | null {
  if (!process.env.DATABASE_URL) return null;
  global.__prisma ??= new PrismaClient();
  return global.__prisma;
}
