import "server-only";

import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";

import { User, UserRecord } from "@/types/auth";

let database: DatabaseSync | undefined;

export function getDatabase() {
  if (database) return database;

  const directory = path.join(process.cwd(), "data");

  mkdirSync(directory, {
    recursive: true,
  });

  database = new DatabaseSync(
    path.join(directory, "auth2.db")
  );

  database.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user'
        CHECK(role IN ('user', 'admin'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      expiresAt INTEGER NOT NULL,
      FOREIGN KEY (userId)
        REFERENCES users(id)
        ON DELETE CASCADE
    );
  `);

  return database;
}

export function findUserByEmail(email: string) {
  return getDatabase()
    .prepare(`
      SELECT *
      FROM users
      WHERE email = ?
    `)
    .get(email) as unknown as UserRecord | undefined;
}

export function createUser(
  name: string,
  email: string,
  passwordHash: string
): User | null {
  const id = randomUUID();

  const result = getDatabase()
    .prepare(`
      INSERT INTO users
        (id, name, email, passwordHash, role)
      VALUES (?, ?, ?, ?, 'user')
    `)
    .run(id, name, email, passwordHash);

  if (Number(result.changes) === 0) {
    return null;
  }

  return {
    id,
    name,
    email,
    role: "user",
  };
}

export function createSessionRecord(
  id: string,
  userId: string,
  expiresAt: number
) {
  const db = getDatabase();

  db.prepare(`
    DELETE FROM sessions
    WHERE expiresAt <= ?
  `).run(Math.floor(Date.now() / 1000));

  db.prepare(`
    INSERT INTO sessions (id, userId, expiresAt)
    VALUES (?, ?, ?)
  `).run(id, userId, expiresAt);
}

export function findSessionUser(
  sessionId: string,
  userId: string
): User | undefined {
  return getDatabase()
    .prepare(`
      SELECT u.id, u.name, u.email, u.role
      FROM sessions s
      JOIN users u ON u.id = s.userId
      WHERE s.id = ?
        AND s.userId = ?
        AND s.expiresAt > ?
    `)
    .get(
      sessionId,
      userId,
      Math.floor(Date.now() / 1000)
    ) as unknown as User | undefined;
}

export function deleteSessionRecord(id: string) {
  getDatabase()
    .prepare(`
      DELETE FROM sessions
      WHERE id = ?
    `)
    .run(id);
}

export function listUsers(): User[] {
  return getDatabase()
    .prepare(`
      SELECT id, name, email, role
      FROM users
    `)
    .all() as unknown as User[];
}