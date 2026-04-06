import { canAccessFinanceOwner, canAccessTool } from "@finance-chatbot/auth";
import { plannedToolPolicies } from "@finance-chatbot/mcp";
import { redirect } from "next/navigation";
import { ChatWorkspace } from "../../components/chat-workspace";
import {
  getCurrentApplicationSession,
  getCurrentMcpAuthorizationContext
} from "../../lib/auth-session";

export default async function ChatPage() {
  const session = await getCurrentApplicationSession();
  const mcpAuthorizationContext = await getCurrentMcpAuthorizationContext();

  if (!session || !mcpAuthorizationContext) {
    redirect("/login?callbackUrl=/chat");
  }

  const workspaceTools = plannedToolPolicies.map((policy) => ({
    ...policy,
    allowed:
      canAccessTool(policy.accessLevel, mcpAuthorizationContext) &&
      (!policy.ownerScoped ||
        canAccessFinanceOwner(session.financeOwnerId, mcpAuthorizationContext))
  }));

  return (
    <main className="page-shell workspace-shell">
      <section className="hero">
        <span className="eyebrow">Sprint 2 Chat Interface</span>
        <div className="workspace-hero-grid">
          <div>
            <h1>Trusted Finance Conversation Workspace</h1>
            <p>
              This protected surface now behaves like a real chat interface. It
              keeps session-aware rendering, exposes visible tool feedback, and
              separates trusted finance output from general assistant guidance.
            </p>
          </div>
          <div className="hero-metrics">
            <article className="metric-panel">
              <span className="metric-label">Signed in as</span>
              <strong>{session.email}</strong>
            </article>
            <article className="metric-panel">
              <span className="metric-label">Finance owner</span>
              <strong>{session.financeOwnerId}</strong>
            </article>
            <article className="metric-panel">
              <span className="metric-label">Available tools</span>
              <strong>
                {workspaceTools.filter((tool) => tool.allowed).length}
              </strong>
            </article>
          </div>
        </div>
      </section>

      <ChatWorkspace
        session={{
          email: session.email,
          financeOwnerId: session.financeOwnerId,
          name: session.name ?? "Finance User",
          roles: session.roles
        }}
        tools={workspaceTools}
      />
    </main>
  );
}
