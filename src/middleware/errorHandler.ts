import type { NextFunction, Request, Response } from "express";
import { AppError } from "../core/errors";

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(`Route not found: ${req.originalUrl}`, "NOT_FOUND", 404));
}

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
      details: err.details ?? null,
      request_id: req.context?.requestId ?? null,
    });
    return;
  }

  console.error(err);
  res.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Internal server error",
    details: null,
    request_id: req.context?.requestId ?? null,
  });
}
