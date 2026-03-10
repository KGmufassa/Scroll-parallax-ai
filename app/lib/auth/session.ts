const SESSION_TOKEN_KEY = "scroll.parallax.session_token";

let inMemoryToken: string | null = null;

export function getSessionToken(): string | null {
  if (typeof window === "undefined") {
    return inMemoryToken;
  }

  const token = window.localStorage.getItem(SESSION_TOKEN_KEY);
  return token ?? inMemoryToken;
}

export function setSessionToken(token: string): void {
  inMemoryToken = token;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_TOKEN_KEY, token);
  }
}

export function clearSessionToken(): void {
  inMemoryToken = null;
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_TOKEN_KEY);
  }
}
