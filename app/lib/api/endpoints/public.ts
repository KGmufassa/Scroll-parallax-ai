import { apiRequest } from "../client";

export function getPublicProject(slug: string) {
  return apiRequest<{ slug: string; url: string }>(`/api/v1/p/${slug}`);
}
