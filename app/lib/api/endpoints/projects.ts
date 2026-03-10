import { apiRequest } from "../client";

export type Project = {
  id: string;
  name: string;
  status: string;
};

export function listProjects() {
  return apiRequest<Project[]>("/api/v1/projects");
}

export function createProject(payload: { name: string; description?: string }) {
  return apiRequest<Project>("/api/v1/projects", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function addProjectImage(
  projectId: string,
  payload: {
    storageKey: string;
    mimeType: string;
    fileSizeBytes: number;
    sequenceIndex: number;
  },
) {
  return apiRequest<{ id: string }>(`/api/v1/projects/${projectId}/images`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function reorderProjectImages(
  projectId: string,
  sequence: Array<{ imageId: string; sequenceIndex: number }>,
) {
  return apiRequest<{ ok: true }>(`/api/v1/projects/${projectId}/sequence`, {
    method: "PATCH",
    body: JSON.stringify({ sequence }),
  });
}

export function generateProject(projectId: string, mode: "fast" | "balanced" | "high_quality") {
  return apiRequest<{ id: string; status: string }>(`/api/v1/projects/${projectId}/generate`, {
    method: "POST",
    body: JSON.stringify({ mode }),
  });
}

export function getProjectScenes(projectId: string) {
  return apiRequest<Array<{ id: string; content: string }>>(`/api/v1/projects/${projectId}/scenes`);
}

export function updateProjectSettings(projectId: string, payload: Record<string, unknown>) {
  return apiRequest<{ ok: true }>(`/api/v1/projects/${projectId}/settings`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function publishProject(projectId: string, visibility: "unlisted" | "public") {
  return apiRequest<{ slug: string }>(`/api/v1/projects/${projectId}/publish`, {
    method: "POST",
    body: JSON.stringify({ visibility }),
  });
}

export function unpublishProject(projectId: string) {
  return apiRequest<{ ok: true }>(`/api/v1/projects/${projectId}/unpublish`, {
    method: "POST",
  });
}
