import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "../../components/login-form";
import { getCurrentApplicationSession } from "../../lib/auth-session";
import { getConfiguredDemoIdentity } from "../../lib/demo-auth-config";

export default async function LoginPage() {
  const session = await getCurrentApplicationSession();
  const configuredDemoIdentity = getConfiguredDemoIdentity();

  if (session) {
    redirect("/chat");
  }

  return (
    <main className="page-shell auth-layout">
      <section className="hero">
        <span className="eyebrow">Application Login Layer</span>
        <h1>Sign In To The Finance Workspace</h1>
        <p>
          Sprint 1 uses a credentials-based MVP flow so the application can
          establish a trusted server-side session before any protected chat or
          MCP work begins.
        </p>
      </section>

      <section className="form-card">
        <div className="section-header">
          <h2>Credentials Login</h2>
          <p>
            {configuredDemoIdentity
              ? `Configured demo account: ${configuredDemoIdentity.email}`
              : "Populate AUTH_DEMO_EMAIL and AUTH_DEMO_PASSWORD_HASH in your environment to enable login."}
          </p>
        </div>
        <LoginForm
          defaultEmail={
            configuredDemoIdentity?.email ?? "demo@finance-chatbot.local"
          }
          disabled={!configuredDemoIdentity}
        />
      </section>

      <section className="card-grid">
        <article className="card">
          <h2>Required Environment</h2>
          <p>
            Use <strong>AUTH_SECRET</strong> for session signing and the{" "}
            <strong>AUTH_DEMO_*</strong> values for the demo credentials used in
            this sprint.
          </p>
        </article>
        <article className="card">
          <h2>Protected Surfaces</h2>
          <p>
            After sign-in, the protected workspace at{" "}
            <Link href="/chat">/chat</Link> and the protected API at{" "}
            <Link href="/api/protected/mcp-context">
              /api/protected/mcp-context
            </Link>{" "}
            both rely on the same trusted session.
          </p>
        </article>
      </section>
    </main>
  );
}
