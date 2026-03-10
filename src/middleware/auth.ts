import type { NextFunction, Request, Response } from "express";
import { AppError } from "../core/errors";
import { verifySessionToken } from "../services/authToken";

function parseBearerToken(headerValue?: string): string | null {
  if (!headerValue) {
    return null;
  }

  const [scheme, token] = headerValue.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) {
    return null;
  }

  return token;
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const bearerToken = parseBearerToken(req.header("authorization"));
  if (bearerToken) {
    const session = verifySessionToken(bearerToken);
    if (!session) {
      next(new AppError("Authentication required", "AUTH_ERROR", 401));
      return;
    }

    req.context.tenantId = session.tenantId;
    req.context.userId = session.userId;
    next();
    return;
  }

  const tenantId = req.header("x-tenant-id") ?? undefined;
  const userId = req.header("x-user-id") ?? undefined;

  if (!tenantId || !userId) {
    next(new AppError("Authentication required", "AUTH_ERROR", 401));
    return;
  }

  req.context.tenantId = tenantId;
  req.context.userId = userId;
  next();
}
