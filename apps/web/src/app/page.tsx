import {
  applicationSessionShape,
  authLayerBoundary
} from "@finance-chatbot/auth";
import {
  domainLayerBoundary,
  plannedMvpCapabilities
} from "@finance-chatbot/domain";
import { mcpLayerBoundary, plannedToolPolicies } from "@finance-chatbot/mcp";
import { orchestrationLayerBoundary } from "@finance-chatbot/orchestration";
import { persistenceLayerBoundary } from "@finance-chatbot/persistence";
import { runtimeEnvironmentKeys } from "@finance-chatbot/validation";
import Link from "next/link";
import { getCurrentApplicationSession } from "../lib/auth-session";

const architecture = [
  authLayerBoundary,
  orchestrationLayerBoundary,
  mcpLayerBoundary,
  domainLayerBoundary,
  persistenceLayerBoundary
];

export default async function HomePage() {
  const session = await getCurrentApplicationSession();

  return (
    <main className="page-shell">
      <section className="hero">
        <span className="eyebrow">Sprint 2 Chat Interface</span>
        <h1>Finance Chatbot MVP</h1>
        <p>
          The protected workspace now behaves like a real chat interface with a
          hero section, conversation timeline, quick prompts, and explicit
          tool-feedback cues layered on top of the Sprint 1 auth boundary.
        </p>
        <div className="hero-actions">
          <Link className="button-link" href={session ? "/chat" : "/login"}>
            {session ? "Open Chat Workspace" : "Log In To The Chat Workspace"}
          </Link>
          <a className="secondary-link" href="/api/protected/mcp-context">
            Protected API Example
          </a>
        </div>
      </section>

      <section className="status-grid">
        <article className="card">
          <h2>Session Status</h2>
          <p>
            {session
              ? `Authenticated as ${session.email}`
              : "No active application session."}
          </p>
          <p>
            {session
              ? "The chat workspace now renders session-aware UI and uses the current identity to determine which tool-backed responses are allowed."
              : "Use the credentials login page after populating the demo auth environment variables."}
          </p>
        </article>

        <article className="card">
          <h2>Application Session</h2>
          <ul>
            {applicationSessionShape.map((field) => (
              <li key={field}>{field}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>MVP Capabilities</h2>
          <ul>
            {plannedMvpCapabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>Runtime Environment</h2>
          <ul>
            {runtimeEnvironmentKeys.map((key) => (
              <li key={key}>{key}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>MCP Tool Policies</h2>
          <ul>
            {plannedToolPolicies.map((policy) => (
              <li key={policy.name}>
                {policy.name}: {policy.accessLevel}
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>Chat Surface</h2>
          <p>
            The protected `/chat` route now includes a hero section, message
            timeline, quick prompt actions, loading states, and visible trusted
            tool indicators.
          </p>
        </article>
      </section>

      <section className="architecture">
        <h2>Layer Boundaries</h2>
        <div className="stack">
          {architecture.map((layer) => (
            <article className="layer-card" key={layer.name}>
              <h3>{layer.name}</h3>
              <p>{layer.summary}</p>
              <div>
                <strong>Responsibilities</strong>
                <ul>
                  {layer.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Allowed downstream dependencies</strong>
                <ul>
                  {layer.allowedDownstream.map((dependency) => (
                    <li key={dependency}>{dependency}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
