import { apiRequest } from "../client";

export function getJob(jobId: string) {
  return apiRequest<{ id: string; status: string }>(`/api/v1/jobs/${jobId}`);
}
