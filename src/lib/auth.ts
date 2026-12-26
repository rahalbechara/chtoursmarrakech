import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const COOKIE = "chtours_admin";
const encoder = new TextEncoder();

function getSecret() {
  const secret = process.env.ADMIN_JWT_SECRET;
  if (!secret || secret.length < 24) return null;
  return encoder.encode(secret);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(email: string) {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_JWT_SECRET is not configured");
  const token = await new SignJWT({ sub: email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.set(COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

export async function getSession(): Promise<{ email: string } | null> {
  const secret = getSecret();
  if (!secret) return null;
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    if (typeof payload.sub !== "string") return null;
    return { email: payload.sub };
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function authenticateAdmin(email: string, password: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  // Prefer DB-backed admin user when configured.
  if (process.env.DATABASE_URL) {
    try {
      const prisma = new PrismaClient();
      const user = await prisma.adminUser.findUnique({ where: { email: normalized } });
      await prisma.$disconnect();
      if (user) return verifyPassword(password, user.passwordHash);
    } catch {
      // fall through to env-based auth
    }
  }
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envHash = process.env.ADMIN_PASSWORD_HASH;
  if (!envEmail || !envHash) return false;
  if (normalized !== envEmail) return false;
  return verifyPassword(password, envHash);
}
