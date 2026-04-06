import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export type ApplicationSessionField = "userId" | "roles" | "financeOwnerId";
export type UserRole = "finance-user" | "finance-admin";
export type ToolAccessLevel =
  | "public"
  | "authenticated-read"
  | "authenticated-write"
  | "sensitive";

export interface LayerBoundary {
  name: string;
  summary: string;
  responsibilities: string[];
  allowedDownstream: string[];
}

export interface ApplicationSession {
  userId: string;
  email: string;
  name: string | null;
  roles: UserRole[];
  financeOwnerId: string;
}

export interface DemoAuthIdentity extends ApplicationSession {
  passwordHash: string;
}

export interface McpAuthorizationContext {
  actorUserId: string;
  financeOwnerId: string;
  roles: UserRole[];
  allowedToolAccess: ToolAccessLevel[];
}

const defaultRole: UserRole = "finance-user";
const passwordHashPrefix = "sprint1-scrypt";

export const applicationSessionShape = [
  "userId",
  "roles",
  "financeOwnerId"
] as const satisfies readonly ApplicationSessionField[];

export function normalizeRoles(
  input: readonly string[] | string | undefined
): UserRole[] {
  const rawValues = Array.isArray(input)
    ? input
    : typeof input === "string"
      ? input.split(",")
      : [];
  const roles = rawValues
    .map((value) => value.trim().toLowerCase())
    .filter(
      (value): value is UserRole =>
        value === "finance-user" || value === "finance-admin"
    );

  return roles.length > 0 ? Array.from(new Set(roles)) : [defaultRole];
}

export function deriveAllowedToolAccess(
  roles: readonly UserRole[]
): ToolAccessLevel[] {
  const access = new Set<ToolAccessLevel>(["public", "authenticated-read"]);

  if (roles.includes("finance-user") || roles.includes("finance-admin")) {
    access.add("authenticated-write");
  }

  if (roles.includes("finance-admin")) {
    access.add("sensitive");
  }

  return Array.from(access);
}

export function createApplicationSession(input: {
  userId: string;
  email: string;
  name?: string | null | undefined;
  roles: readonly string[] | string | undefined;
  financeOwnerId: string;
}): ApplicationSession {
  return {
    userId: input.userId,
    email: input.email.trim().toLowerCase(),
    name: input.name ?? null,
    roles: normalizeRoles(input.roles),
    financeOwnerId: input.financeOwnerId
  };
}

export function buildMcpAuthorizationContext(
  session: ApplicationSession
): McpAuthorizationContext {
  return {
    actorUserId: session.userId,
    financeOwnerId: session.financeOwnerId,
    roles: session.roles,
    allowedToolAccess: deriveAllowedToolAccess(session.roles)
  };
}

export function canAccessTool(
  accessLevel: ToolAccessLevel,
  context: McpAuthorizationContext
): boolean {
  if (accessLevel === "public") {
    return true;
  }

  return context.allowedToolAccess.includes(accessLevel);
}

export function canAccessFinanceOwner(
  ownerId: string,
  context: McpAuthorizationContext
): boolean {
  return context.financeOwnerId === ownerId;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = scryptSync(password, salt, 64).toString("hex");

  return `${passwordHashPrefix}:${salt}:${derivedKey}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [prefix, salt, hash] = storedHash.split(":");

  if (prefix !== passwordHashPrefix || !salt || !hash) {
    return false;
  }

  const storedKey = Buffer.from(hash, "hex");
  const derivedKey = scryptSync(password, salt, storedKey.length);

  return (
    storedKey.length === derivedKey.length &&
    timingSafeEqual(storedKey, derivedKey)
  );
}

export const authLayerBoundary: LayerBoundary = {
  name: "Authentication",
  summary:
    "Owns application identity, sessions, and protected route boundaries.",
  responsibilities: [
    "Authenticate users with a server-side flow.",
    "Establish trusted sessions for protected application features.",
    "Propagate identity context to backend services and MCP calls."
  ],
  allowedDownstream: ["Orchestration", "MCP", "Persistence"]
};
