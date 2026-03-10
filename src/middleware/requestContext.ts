import type { NextFunction, Request, Response } from "express";
import crypto from "node:crypto";

export function requestContextMiddleware(req: Request, _res: Response, next: NextFunction): void {
  req.context = {
    requestId: req.header("x-request-id") ?? crypto.randomUUID(),
  };

  next();
}
