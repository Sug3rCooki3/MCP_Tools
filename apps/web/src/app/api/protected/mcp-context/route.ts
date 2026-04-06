import { canAccessFinanceOwner, canAccessTool } from "@finance-chatbot/auth";
import { plannedToolPolicies } from "@finance-chatbot/mcp";
import { NextResponse } from "next/server";
import {
  getCurrentApplicationSession,
  getCurrentMcpAuthorizationContext
} from "../../../../lib/auth-session";

export async function GET() {
  const session = await getCurrentApplicationSession();
  const mcpAuthorizationContext = await getCurrentMcpAuthorizationContext();

  if (!session || !mcpAuthorizationContext) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  return NextResponse.json({
    session,
    mcpAuthorizationContext,
    toolEvaluations: plannedToolPolicies.map((policy) => ({
      ...policy,
      allowed:
        canAccessTool(policy.accessLevel, mcpAuthorizationContext) &&
        (!policy.ownerScoped ||
          canAccessFinanceOwner(
            session.financeOwnerId,
            mcpAuthorizationContext
          ))
    }))
  });
}
