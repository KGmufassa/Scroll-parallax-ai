import { Router } from "express";
import type { Request } from "express";
import { AppError } from "../../core/errors";
import { createSessionToken, verifySessionToken } from "../../services/authToken";

export const authController = Router();

function requireIdentityHeaders(req: Request) {
  const authorization = req.header("authorization");
  if (authorization?.startsWith("Bearer ")) {
    const token = authorization.slice("Bearer ".length);
    const session = verifySessionToken(token);
    if (session) {
      return { tenantId: session.tenantId, userId: session.userId };
    }
  }

  const tenantId = req.header("x-tenant-id");
  const userId = req.header("x-user-id");

  if (!tenantId || !userId) {
    throw new AppError("Authentication required", "AUTH_ERROR", 401);
  }

  return { tenantId, userId };
}

authController.get("/auth/session", (req, res, next) => {
  try {
    const { tenantId, userId } = requireIdentityHeaders(req);

    res.status(200).json({
      data: {
        status: "authenticated",
        tenantId,
        userId,
      },
    });
  } catch (error) {
    next(error);
  }
});

authController.get("/auth/me", (req, res, next) => {
  try {
    const { tenantId, userId } = requireIdentityHeaders(req);
    res.status(200).json({
      data: {
        id: userId,
        tenantId,
        email: `${userId}@example.local`,
      },
    });
  } catch (error) {
    next(error);
  }
});

authController.post("/auth/signup", (req, res, next) => {
  try {
    const { fullName, email, password } = req.body as {
      fullName?: string;
      email?: string;
      password?: string;
    };

    if (!fullName?.trim() || !email?.includes("@") || !password || password.length < 8) {
      throw new AppError("Request validation failed", "VALIDATION_ERROR", 422);
    }

    res.status(201).json({
      data: {
        status: "created",
        user: {
          id: "dev-user",
          fullName,
          email,
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

authController.post("/auth/session", (req, res, next) => {
  try {
    const { fullName, email, password } = req.body as {
      fullName?: string;
      email?: string;
      password?: string;
    };

    if (!fullName?.trim() || !email?.includes("@") || !password || password.length < 8) {
      throw new AppError("Request validation failed", "VALIDATION_ERROR", 422);
    }

    const tenantId = req.header("x-tenant-id") ?? "dev-tenant";
    const userId = req.header("x-user-id") ?? "dev-user";
    const token = createSessionToken({ tenantId, userId });

    res.status(201).json({
      data: {
        token,
        user: {
          id: userId,
          tenantId,
          email,
        },
      },
    });
  } catch (error) {
    next(error);
  }
});
