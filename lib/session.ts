import "server-only";

import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";

import {
  COOKIE_NAME,
  SESSION_TTL,
  signToken,
  verifyToken,
} from "@/lib/jwt";

import {
  createSessionRecord,
  findSessionUser,
  deleteSessionRecord,
} from "@/lib/db";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function createSession(userId: string) {
  const sessionId = randomUUID();

  const expiresAt =
    Math.floor(Date.now() / 1000) + SESSION_TTL;

  const token = await signToken(
    userId,
    sessionId,
    expiresAt
  );

  createSessionRecord(
    sessionId,
    userId,
    expiresAt
  );

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    ...cookieOptions,
    maxAge: SESSION_TTL,
  });
}

export async function getCurrentUser() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE_NAME)?.value;

  const session = await verifyToken(token);

  if (!session) {
    return null;
  }

  return (
    findSessionUser(
      session.sessionId,
      session.userId
    ) ?? null
  );
}

export async function destroySession() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE_NAME)?.value;

  const session = await verifyToken(token);

  if (session) {
    deleteSessionRecord(session.sessionId);
  }

  cookieStore.set(COOKIE_NAME, "", {
    ...cookieOptions,
    maxAge: 0,
  });
}