import { z } from "zod";

export const runtimeEnvironmentSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Finance Chatbot MVP"),
  DATABASE_URL: z.string().min(1),
  AUTH_SECRET: z.string().min(1),
  AUTH_DEMO_EMAIL: z.string().email().optional(),
  AUTH_DEMO_NAME: z.string().min(1).optional(),
  AUTH_DEMO_FINANCE_OWNER_ID: z.string().min(1).optional(),
  AUTH_DEMO_ROLES: z.string().min(1).optional(),
  AUTH_DEMO_PASSWORD_HASH: z.string().min(1).optional(),
  OPENAI_API_KEY: z.string().min(1)
});

export const runtimeEnvironmentKeys = runtimeEnvironmentSchema.keyof().options;

export type RuntimeEnvironment = z.infer<typeof runtimeEnvironmentSchema>;
