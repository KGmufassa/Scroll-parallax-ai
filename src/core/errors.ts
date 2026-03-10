export type ErrorCode =
  | "VALIDATION_ERROR"
  | "AUTH_ERROR"
  | "TENANT_SCOPE_ERROR"
  | "QUOTA_EXCEEDED"
  | "PROVIDER_FAILURE"
  | "NOT_FOUND"
  | "INTERNAL_ERROR";

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, code: ErrorCode, statusCode: number, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}
