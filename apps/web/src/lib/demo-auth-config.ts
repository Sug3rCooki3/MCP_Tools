import { normalizeRoles, type DemoAuthIdentity } from "@finance-chatbot/auth";

export function getConfiguredDemoIdentity(): DemoAuthIdentity | null {
  const email = process.env.AUTH_DEMO_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.AUTH_DEMO_PASSWORD_HASH?.trim();

  if (!email || !passwordHash) {
    return null;
  }

  return {
    userId: email,
    email,
    name: process.env.AUTH_DEMO_NAME?.trim() || "Finance Demo User",
    roles: normalizeRoles(process.env.AUTH_DEMO_ROLES),
    financeOwnerId: process.env.AUTH_DEMO_FINANCE_OWNER_ID?.trim() || email,
    passwordHash
  };
}
