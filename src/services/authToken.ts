import crypto from "node:crypto";
import { env } from "../config/env";

export type SessionTokenPayload = {
  tenantId: string;
  userId: string;
  exp: number;
};

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function base64UrlEncode(value: string): string {
  return Buffer.from(value, "utf8").toString("base64url");
}

function base64UrlDecode(value: string): string {
  return Buffer.from(value, "base64url").toString("utf8");
}

function sign(encodedPayload: string): string {
  return crypto.createHmac("sha256", env.AUTH_SECRET).update(encodedPayload).digest("base64url");
}

export function createSessionToken(input: { tenantId: string; userId: string }): string {
  const payload: SessionTokenPayload = {
    tenantId: input.tenantId,
    userId: input.userId,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };

  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = sign(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token: string): SessionTokenPayload | null {
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = sign(encodedPayload);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (signatureBuffer.length !== expectedBuffer.length) {
    return null;
  }

  const isValidSignature = crypto.timingSafeEqual(signatureBuffer, expectedBuffer);
  if (!isValidSignature) {
    return null;
  }

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as SessionTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!payload.exp || payload.exp <= now) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
