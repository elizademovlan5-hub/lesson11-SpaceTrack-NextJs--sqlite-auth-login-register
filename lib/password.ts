import "server-only";

import {
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";

function deriveKey(
  password: string,
  salt: Buffer
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(
      password,
      salt,
      64,
      {
        N: 32768,
        r: 8,
        p: 3,
        maxmem: 64 * 1024 * 1024,
      },
      (error, key) => {
        if (error) {
          reject(error);
        } else {
          resolve(key);
        }
      }
    );
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);

  const hash = await deriveKey(password, salt);

  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  storedHash: string
) {
  if (!/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(storedHash)) {
    return false;
  }

  const [saltHex, hashHex] = storedHash.split(":");

  const salt = Buffer.from(saltHex, "hex");
  const originalHash = Buffer.from(hashHex, "hex");

  const newHash = await deriveKey(password, salt);

  return timingSafeEqual(originalHash, newHash);
}