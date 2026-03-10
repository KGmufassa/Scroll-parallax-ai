import { getSessionToken } from "../auth/session";

export type ApiResult<T> = {
  data: T;
};

export class ApiClientError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const IDEMPOTENT_RETRIES = 2;

async function withRetry<T>(run: () => Promise<T>): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await run();
    } catch (error) {
      attempt += 1;
      if (attempt > IDEMPOTENT_RETRIES) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, attempt * 200));
    }
  }
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
  const isIdempotent = (init.method ?? "GET").toUpperCase() === "GET";
  const execute = async () => {
    const token = getSessionToken();
    const response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
        ...(token ? {} : { "x-tenant-id": "dev-tenant", "x-user-id": "dev-user" }),
        ...init.headers,
      },
    });

    const json = (await response.json()) as ApiResult<T> | { message?: string };
    if (!response.ok) {
      const message = "message" in json && json.message ? json.message : "Request failed";
      throw new ApiClientError(response.status, message);
    }

    return (json as ApiResult<T>).data;
  };

  if (isIdempotent) {
    return withRetry(execute);
  }

  return execute();
}
