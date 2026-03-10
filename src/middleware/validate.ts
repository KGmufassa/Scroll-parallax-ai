import type { NextFunction, Request, Response } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { ZodTypeAny } from "zod";
import { AppError } from "../core/errors";

export function validateBody(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      next(
        new AppError("Request validation failed", "VALIDATION_ERROR", 422, {
          issues: result.error.issues,
        }),
      );
      return;
    }

    req.body = result.data;
    next();
  };
}

export function validateParams(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      next(
        new AppError("Request validation failed", "VALIDATION_ERROR", 422, {
          issues: result.error.issues,
        }),
      );
      return;
    }

    req.params = result.data as ParamsDictionary;
    next();
  };
}
