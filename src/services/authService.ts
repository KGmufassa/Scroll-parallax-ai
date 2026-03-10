import { AppError } from "../core/errors";
import { createSessionToken } from "./authToken";
import { UserRepository } from "./repositories/userRepository";

type SignupInput = {
  fullName: string;
  email: string;
  password: string;
};

const userRepository = new UserRepository();

function defaultTenantName(fullName: string, email: string): string {
  const trimmed = fullName.trim();
  if (trimmed) {
    return `${trimmed}'s Workspace`;
  }

  const emailPrefix = email.split("@")[0]?.trim() || "New";
  return `${emailPrefix}'s Workspace`;
}

export class AuthService {
  async signup(input: SignupInput) {
    const normalizedEmail = input.email.trim().toLowerCase();
    const _password = input.password;

    if (!normalizedEmail.includes("@")) {
      throw new AppError("Email must be valid", "VALIDATION_ERROR", 400);
    }

    let user = await userRepository.findByEmail(normalizedEmail);
    if (!user) {
      user = await userRepository.createWithTenant({
        tenantName: defaultTenantName(input.fullName, normalizedEmail),
        email: normalizedEmail,
      });
    }

    const token = createSessionToken({ tenantId: user.tenantId, userId: user.id });
    return {
      token,
      user: {
        id: user.id,
        tenantId: user.tenantId,
        email: user.email,
      },
    };
  }

  async getMe(userId: string, tenantId: string) {
    const user = await userRepository.findById(userId);
    if (!user || user.tenantId !== tenantId) {
      throw new AppError("Session is invalid", "AUTH_ERROR", 401);
    }

    return {
      id: user.id,
      tenantId: user.tenantId,
      email: user.email,
    };
  }
}
