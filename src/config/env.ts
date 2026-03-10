import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "staging", "production"]).default("development"),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
  API_URL: z.string().url().default("http://localhost:3000"),
  AUTH_SECRET: z.string().min(16),
});

export const env = envSchema.parse(process.env);
