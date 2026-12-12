import { jwtVerify, SignJWT } from "jose";
import { ENV } from "./env";

export type VerifiedAccessPayload = { userId: number; type: "access" };
export type VerifiedRefreshPayload = { userId: number; sessionId: string; type: "refresh" };

function getSecret(value: string) {
  const secret = new TextEncoder().encode(value);
  if (secret.length < 32) {
    throw new Error("JWT secrets must contain at least 32 bytes");
  }
  return secret;
}

export async function createAccessToken(userId: number): Promise<string> {
  return new SignJWT({ type: "access", userId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(getSecret(ENV.jwtAccessSecret));
}

export async function createRefreshToken(
  userId: number,
  sessionId: string,
): Promise<string> {
  return new SignJWT({ type: "refresh", userId, sessionId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret(ENV.jwtRefreshSecret));
}

export async function verifyAccessToken(token: string): Promise<VerifiedAccessPayload> {
  const { payload } = await jwtVerify(token, getSecret(ENV.jwtAccessSecret));
  if (payload.type !== "access" || typeof payload.userId !== "number") {
    throw new Error("Invalid access token");
  }
  return { type: "access", userId: payload.userId };
}

export async function verifyRefreshToken(token: string): Promise<VerifiedRefreshPayload> {
  const { payload } = await jwtVerify(token, getSecret(ENV.jwtRefreshSecret));
  if (
    payload.type !== "refresh" ||
    typeof payload.userId !== "number" ||
    typeof payload.sessionId !== "string"
  ) {
    throw new Error("Invalid refresh token");
  }
  return { type: "refresh", userId: payload.userId, sessionId: payload.sessionId };
}
