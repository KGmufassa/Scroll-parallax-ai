import { z } from "zod";

export const projectIdParamSchema = z.object({
  projectId: z.string().uuid(),
});

export const jobIdParamSchema = z.object({
  jobId: z.string().uuid(),
});

export const slugParamSchema = z.object({
  slug: z.string().min(3).max(64),
});
