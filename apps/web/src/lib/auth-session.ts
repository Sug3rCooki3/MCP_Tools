import {
  createApplicationSession,
  type ApplicationSession,
  type McpAuthorizationContext
} from "@finance-chatbot/auth";
import { buildMcpAuthorizationContext } from "@finance-chatbot/auth";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth-options";

export async function getCurrentApplicationSession(): Promise<ApplicationSession | null> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email || !session.user.id) {
    return null;
  }

  return createApplicationSession({
    userId: session.user.id,
    email: session.user.email,
    name: session.user.name,
    roles: session.user.roles,
    financeOwnerId: session.user.financeOwnerId
  });
}

export async function getCurrentMcpAuthorizationContext(): Promise<McpAuthorizationContext | null> {
  const applicationSession = await getCurrentApplicationSession();

  return applicationSession
    ? buildMcpAuthorizationContext(applicationSession)
    : null;
}
