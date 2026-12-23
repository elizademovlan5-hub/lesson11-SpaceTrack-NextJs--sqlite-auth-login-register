import "server-only";

import { SignJWT, jwtVerify } from "jose";

export const COOKIE_NAME = "spacetrack_session";
export const SESSION_TTL = 30 * 60;

const issuer = "spacetrack";
const audience = "spacetrack-web";

function getSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret || !/^[a-fA-F0-9]{64}$/.test(secret)) {
    throw new Error("Invalid AUTH_SECRET");
  }

  return new TextEncoder().encode(secret);
}

export async function signToken(
  userId: string,
  sessionId: string,
  expiresAt: number
) {
  return await new SignJWT({})
    .setProtectedHeader({
      alg: "HS256",
      typ: "JWT",
    })
    .setSubject(userId)
    .setJti(sessionId)
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(getSecret());
}

export async function verifyToken(token?: string) {
  if (!token) {
    return null;
  }

  const secret = getSecret();

  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
      issuer,
      audience,
      requiredClaims: [
        "sub",
        "jti",
        "iat",
        "exp",
      ],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.jti !== "string"
    ) {
      return null;
    }

    return {
      userId: payload.sub,
      sessionId: payload.jti,
    };
  } catch {
    return null;
  }
}