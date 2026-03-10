import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
});

export const addProjectImageSchema = z.object({
  storageKey: z.string().min(1),
  mimeType: z.string().regex(/^image\//),
  fileSizeBytes: z.number().int().nonnegative(),
  sequenceIndex: z.number().int().nonnegative(),
});

export const reorderProjectImagesSchema = z.object({
  sequence: z
    .array(
      z.object({
        imageId: z.string().uuid(),
        sequenceIndex: z.number().int().nonnegative(),
      }),
    )
    .min(1),
});

export const generateProjectSchema = z.object({
  mode: z.enum(["fast", "balanced", "high_quality"]),
});

export const updateProjectSettingsSchema = z.object({
  editorMode: z.enum(["simple", "advanced"]).optional(),
  visibility: z.enum(["private", "unlisted", "public"]).optional(),
  intensity: z.number().min(0).max(1).optional(),
  scrollSpeed: z.number().min(0).max(3).optional(),
  transitionMs: z.number().int().min(50).max(10000).optional(),
});

export const publishProjectSchema = z.object({
  visibility: z.enum(["unlisted", "public"]).default("public"),
});
