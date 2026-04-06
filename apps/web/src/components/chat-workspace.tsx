"use client";

import { useEffect, useRef, useState } from "react";
import {
  createAssistantReply,
  createUserMessage,
  createWelcomeMessage,
  sprintTwoQuickPrompts,
  type ChatMessage,
  type WorkspaceSessionSnapshot,
  type WorkspaceToolSnapshot
} from "../lib/chat-simulation";

interface ChatWorkspaceProps {
  session: WorkspaceSessionSnapshot;
  tools: WorkspaceToolSnapshot[];
}

function kindLabel(kind: ChatMessage["kind"]): string {
  switch (kind) {
    case "tool-backed":
      return "Tool-backed";
    case "warning":
      return "Guardrail";
    default:
      return "Model guidance";
  }
}

export function ChatWorkspace({ session, tools }: ChatWorkspaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(session, tools)
  ]);
  const [draft, setDraft] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [isResponding, setIsResponding] = useState(false);
  const timelineEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    timelineEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  }, [messages, isResponding]);

  async function submitMessage(nextInput: string) {
    const trimmed = nextInput.trim();

    if (!trimmed) {
      setInputError("Enter a finance question or a tool-oriented request.");
      return;
    }

    setInputError(null);
    setDraft("");
    setMessages((currentMessages) => [
      ...currentMessages,
      createUserMessage(trimmed)
    ]);
    setIsResponding(true);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 720);
    });

    setMessages((currentMessages) => [
      ...currentMessages,
      createAssistantReply({
        input: trimmed,
        session,
        tools
      })
    ]);
    setIsResponding(false);
  }

  return (
    <div className="chat-layout">
      <section className="chat-panel">
        <div aria-live="polite" className="chat-timeline">
          {messages.map((message) => (
            <article
              className={`message-bubble ${message.role} ${message.kind}`}
              key={message.id}
            >
              <div className="message-head">
                <div className="message-meta">
                  <span className="message-role">
                    {message.role === "assistant" ? "Finance Assistant" : "You"}
                  </span>
                  {message.role === "assistant" ? (
                    <span className={`message-kind ${message.kind}`}>
                      {kindLabel(message.kind)}
                    </span>
                  ) : null}
                </div>
                <span className="message-time">{message.timestamp}</span>
              </div>

              {message.title ? <h2>{message.title}</h2> : null}

              {message.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {message.bullets?.length ? (
                <ul className="message-bullets">
                  {message.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {message.toolFeedback?.length ? (
                <div className="tool-feedback-grid">
                  {message.toolFeedback.map((feedback) => (
                    <div
                      className={`tool-feedback-card ${feedback.status}`}
                      key={`${message.id}-${feedback.toolName}`}
                    >
                      <div className="tool-feedback-head">
                        <strong>{feedback.toolName}</strong>
                        <span className={`tool-status ${feedback.status}`}>
                          {feedback.status}
                        </span>
                      </div>
                      <p>{feedback.detail}</p>
                      <span className="tool-access-level">
                        Access level: {feedback.accessLevel}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </article>
          ))}

          {isResponding ? (
            <article className="message-bubble assistant pending">
              <div className="message-head">
                <div className="message-meta">
                  <span className="message-role">Finance Assistant</span>
                  <span className="message-kind model-guidance">Working</span>
                </div>
              </div>
              <p>
                Preparing a response with the current session and tool policy
                state...
              </p>
            </article>
          ) : null}
          <div ref={timelineEndRef} />
        </div>

        <form
          className="composer-shell"
          onSubmit={(event) => {
            event.preventDefault();
            void submitMessage(draft);
          }}
        >
          <label className="composer-label" htmlFor="chat-draft">
            Ask a finance question
          </label>
          <textarea
            className="composer-textarea"
            disabled={isResponding}
            id="chat-draft"
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Try: Summarize my budget this month"
            rows={4}
            value={draft}
          />
          <div className="composer-footer">
            <p className="composer-hint">
              Tool-backed answers are visibly labeled. Model-only guidance stays
              separate from trusted tool feedback.
            </p>
            <button
              className="button-link"
              disabled={isResponding}
              type="submit"
            >
              {isResponding ? "Responding..." : "Send message"}
            </button>
          </div>
          {inputError ? (
            <p className="form-message error-message">{inputError}</p>
          ) : null}
        </form>
      </section>

      <aside className="chat-sidebar">
        <section className="sidebar-card">
          <div className="section-header compact">
            <h2>Quick prompts</h2>
            <p>Use these to exercise the main Sprint 2 interface states.</p>
          </div>
          <div className="prompt-list">
            {sprintTwoQuickPrompts.map((prompt) => (
              <button
                className="prompt-chip"
                disabled={isResponding}
                key={prompt}
                onClick={() => void submitMessage(prompt)}
                type="button"
              >
                {prompt}
              </button>
            ))}
          </div>
        </section>

        <section className="sidebar-card">
          <div className="section-header compact">
            <h2>Session context</h2>
            <p>
              Protected chat always runs on behalf of the authenticated user.
            </p>
          </div>
          <ul className="context-list">
            <li>{session.email}</li>
            <li>Owner: {session.financeOwnerId}</li>
            <li>Roles: {session.roles.join(", ")}</li>
          </ul>
        </section>

        <section className="sidebar-card">
          <div className="section-header compact">
            <h2>Tool access map</h2>
            <p>Each entry mirrors the current session-bound access policy.</p>
          </div>
          <div className="tool-access-grid">
            {tools.map((tool) => (
              <article className="tool-policy-card" key={tool.name}>
                <div className="tool-feedback-head">
                  <strong>{tool.name}</strong>
                  <span
                    className={`tool-status ${tool.allowed ? "completed" : "blocked"}`}
                  >
                    {tool.allowed ? "available" : "blocked"}
                  </span>
                </div>
                <p>
                  {tool.accessLevel}
                  {tool.ownerScoped ? " | owner-scoped" : " | not owner-scoped"}
                </p>
                {tool.requiresAdditionalConfirmation ? (
                  <span className="tool-access-level">
                    Additional confirmation required
                  </span>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
