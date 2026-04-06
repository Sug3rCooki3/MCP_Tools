export type ChatMessageRole = "assistant" | "user";
export type ChatMessageKind = "tool-backed" | "model-guidance" | "warning";
export type ToolFeedbackStatus =
  | "completed"
  | "simulated"
  | "blocked"
  | "confirmation-required";

export interface WorkspaceSessionSnapshot {
  name: string;
  email: string;
  financeOwnerId: string;
  roles: string[];
}

export interface WorkspaceToolSnapshot {
  name: string;
  accessLevel: string;
  allowed: boolean;
  ownerScoped: boolean;
  requiresAdditionalConfirmation: boolean;
}

export interface ToolFeedbackEntry {
  toolName: string;
  accessLevel: string;
  status: ToolFeedbackStatus;
  detail: string;
}

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  kind: ChatMessageKind;
  title?: string;
  paragraphs: string[];
  bullets?: string[];
  toolFeedback?: ToolFeedbackEntry[];
  timestamp: string;
}

export interface ChatReplyContext {
  input: string;
  session: WorkspaceSessionSnapshot;
  tools: WorkspaceToolSnapshot[];
}

export const sprintTwoQuickPrompts = [
  "Summarize my budget this month",
  "Draft a new $85 grocery expense",
  "What tools can I use right now?",
  "Can you delete my last finance record?",
  "What happens if my session expires?"
] as const;

const categoryPool = [
  "Housing",
  "Groceries",
  "Transport",
  "Savings",
  "Utilities"
] as const;

function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createTimestamp(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function findTool(
  toolName: string,
  tools: WorkspaceToolSnapshot[]
): WorkspaceToolSnapshot | undefined {
  return tools.find((tool) => tool.name === toolName);
}

function deriveBudgetSnapshot(financeOwnerId: string) {
  const seed = Array.from(financeOwnerId).reduce(
    (total, character) => total + character.charCodeAt(0),
    0
  );
  const totalIncome = 4700 + (seed % 6) * 210;
  const spent = 2450 + (seed % 7) * 135;
  const savings = totalIncome - spent;
  const topCategory = categoryPool[seed % categoryPool.length];
  const daysRemaining = 6 + (seed % 9);

  return {
    totalIncome,
    spent,
    savings,
    topCategory,
    daysRemaining
  };
}

function extractAmount(input: string): number | null {
  const match = input.match(/(\$?)(\d+(?:\.\d{1,2})?)/);

  return match ? Number(match[2]) : null;
}

export function createWelcomeMessage(
  session: WorkspaceSessionSnapshot,
  tools: WorkspaceToolSnapshot[]
): ChatMessage {
  const enabledTools = tools.filter((tool) => tool.allowed).length;

  return {
    id: createMessageId("assistant"),
    role: "assistant",
    kind: "model-guidance",
    title: `Welcome back, ${session.name}`,
    paragraphs: [
      "This workspace is now a real protected chat interface. Ask for a budget summary, draft a finance action, or inspect how the current session changes tool access.",
      "Sprint 2 keeps the conversation layer local and deterministic, while still marking which replies are tool-backed versus model-only guidance."
    ],
    bullets: [
      `${enabledTools} tool policies are available for this signed-in session`,
      `Finance owner context: ${session.financeOwnerId}`,
      `Current roles: ${session.roles.join(", ")}`
    ],
    timestamp: createTimestamp()
  };
}

export function createUserMessage(input: string): ChatMessage {
  return {
    id: createMessageId("user"),
    role: "user",
    kind: "model-guidance",
    paragraphs: [input],
    timestamp: createTimestamp()
  };
}

export function createAssistantReply({
  input,
  session,
  tools
}: ChatReplyContext): ChatMessage {
  const normalized = input.trim().toLowerCase();
  const budgetSnapshot = deriveBudgetSnapshot(session.financeOwnerId);
  const budgetTool = findTool("get-budget-summary", tools);
  const writeTool = findTool("create-budget-entry", tools);
  const deleteTool = findTool("delete-finance-record", tools);
  const publicOverviewTool = findTool("public-product-overview", tools);

  if (
    normalized.includes("budget") ||
    normalized.includes("spend") ||
    normalized.includes("summary") ||
    normalized.includes("month")
  ) {
    if (!budgetTool?.allowed) {
      return {
        id: createMessageId("assistant"),
        role: "assistant",
        kind: "warning",
        title: "Budget summary blocked",
        paragraphs: [
          "This session cannot invoke the read-only budget summary tool, so I cannot present trusted finance numbers here."
        ],
        toolFeedback: [
          {
            toolName: "get-budget-summary",
            accessLevel: budgetTool?.accessLevel ?? "authenticated-read",
            status: "blocked",
            detail:
              "The authenticated session does not currently satisfy the tool access requirement."
          }
        ],
        timestamp: createTimestamp()
      };
    }

    return {
      id: createMessageId("assistant"),
      role: "assistant",
      kind: "tool-backed",
      title: "Monthly budget snapshot",
      paragraphs: [
        `I used the session-scoped budget summary policy for ${session.financeOwnerId} and assembled the result for the chat view.`,
        "These figures are deterministic demo values for Sprint 2, but the UI treatment matches how future trusted tool output should appear."
      ],
      bullets: [
        `Income this cycle: $${budgetSnapshot.totalIncome.toLocaleString()}`,
        `Spent so far: $${budgetSnapshot.spent.toLocaleString()}`,
        `Projected remaining buffer: $${budgetSnapshot.savings.toLocaleString()}`,
        `Top category at the moment: ${budgetSnapshot.topCategory}`,
        `${budgetSnapshot.daysRemaining} days remain in the active period`
      ],
      toolFeedback: [
        {
          toolName: "get-budget-summary",
          accessLevel: budgetTool.accessLevel,
          status: "completed",
          detail:
            "Read-only finance context was allowed for the authenticated owner-scoped session."
        }
      ],
      timestamp: createTimestamp()
    };
  }

  if (
    normalized.includes("add") ||
    normalized.includes("create") ||
    normalized.includes("log")
  ) {
    const amount = extractAmount(input) ?? 48;

    if (!writeTool?.allowed) {
      return {
        id: createMessageId("assistant"),
        role: "assistant",
        kind: "warning",
        title: "Write action blocked",
        paragraphs: [
          "This session cannot invoke authenticated write tools, so I will not stage a finance change from the chat surface."
        ],
        toolFeedback: [
          {
            toolName: "create-budget-entry",
            accessLevel: writeTool?.accessLevel ?? "authenticated-write",
            status: "blocked",
            detail:
              "The current role set does not allow this write-capable tool path."
          }
        ],
        timestamp: createTimestamp()
      };
    }

    return {
      id: createMessageId("assistant"),
      role: "assistant",
      kind: "tool-backed",
      title: "Draft finance action prepared",
      paragraphs: [
        `I prepared a draft expense entry for $${amount.toFixed(2)} tied to ${session.financeOwnerId}.`,
        "Sprint 2 deliberately stops at a simulated write preview so the UI can demonstrate approval and tool-feedback patterns before persistence exists."
      ],
      bullets: [
        `Suggested category: ${budgetSnapshot.topCategory}`,
        "Suggested next step: review the draft and confirm it in a later persistence-enabled sprint",
        "Current sprint behavior: no database write is performed"
      ],
      toolFeedback: [
        {
          toolName: "create-budget-entry",
          accessLevel: writeTool.accessLevel,
          status: "simulated",
          detail:
            "The action is represented in the chat UX, but not persisted in Sprint 2."
        }
      ],
      timestamp: createTimestamp()
    };
  }

  if (normalized.includes("delete") || normalized.includes("remove")) {
    return {
      id: createMessageId("assistant"),
      role: "assistant",
      kind: "warning",
      title: "Sensitive action stopped",
      paragraphs: [
        deleteTool?.allowed
          ? "This session can see the sensitive delete policy, but the workflow still requires an explicit confirmation step before any destructive action could proceed."
          : "This session is not permitted to execute the sensitive delete policy, so the request stops at the authorization boundary."
      ],
      bullets: [
        "The model is not treated as the authenticated actor",
        "Server-side authorization must approve destructive actions",
        "Sensitive writes remain visibly separate from conversational guidance"
      ],
      toolFeedback: [
        {
          toolName: "delete-finance-record",
          accessLevel: deleteTool?.accessLevel ?? "sensitive",
          status: deleteTool?.allowed ? "confirmation-required" : "blocked",
          detail: deleteTool?.allowed
            ? "Confirmation is required before any destructive workflow can continue."
            : "The current authenticated session is not allowed to invoke sensitive tools."
        }
      ],
      timestamp: createTimestamp()
    };
  }

  if (
    normalized.includes("session") ||
    normalized.includes("login") ||
    normalized.includes("expire")
  ) {
    return {
      id: createMessageId("assistant"),
      role: "assistant",
      kind: "model-guidance",
      title: "Session-aware behavior",
      paragraphs: [
        "Protected chat access depends on the same signed-in application session that guards the `/chat` route and the protected API surface.",
        "If the session expires, middleware will redirect the user back to `/login` with the original callback target so the protected flow can resume cleanly."
      ],
      bullets: [
        `Current signed-in identity: ${session.email}`,
        `Owner-scoped finance context: ${session.financeOwnerId}`,
        "Logout immediately removes access to the protected workspace"
      ],
      timestamp: createTimestamp()
    };
  }

  if (normalized.includes("tool") || normalized.includes("help")) {
    const publicToolFeedback = publicOverviewTool
      ? [
          {
            toolName: publicOverviewTool.name,
            accessLevel: publicOverviewTool.accessLevel,
            status: "completed" as const,
            detail:
              "Public product capability information can always be rendered without protected finance data."
          }
        ]
      : null;

    return {
      id: createMessageId("assistant"),
      role: "assistant",
      kind: "tool-backed",
      title: "Available workspace capabilities",
      paragraphs: [
        "Here is the current chat-facing tool access picture for this session.",
        "This makes the difference between trusted tool output and general conversational guidance explicit to the user."
      ],
      bullets: tools.map(
        (tool) =>
          `${tool.name}: ${tool.allowed ? "available" : "blocked"} (${tool.accessLevel})`
      ),
      ...(publicToolFeedback ? { toolFeedback: publicToolFeedback } : {}),
      timestamp: createTimestamp()
    };
  }

  if (normalized.includes("chart") || normalized.includes("graph")) {
    return {
      id: createMessageId("assistant"),
      role: "assistant",
      kind: "model-guidance",
      title: "Chart support is planned next",
      paragraphs: [
        "The chat interface can discuss chart intent today, but actual visualization support is still deferred to a later sprint.",
        "For now, this workspace focuses on conversation flow, session-aware rendering, and visible tool invocation feedback."
      ],
      timestamp: createTimestamp()
    };
  }

  return {
    id: createMessageId("assistant"),
    role: "assistant",
    kind: "model-guidance",
    title: "Conversation guidance",
    paragraphs: [
      "I can help you inspect the current finance workspace state, summarize budget context, or stage a simulated finance action from the protected chat surface.",
      "Ask a more specific finance question and I will choose the most appropriate visible response mode."
    ],
    bullets: [
      "Try a monthly budget question",
      "Ask what tools are available in this session",
      "Stage a draft expense amount to see authenticated write feedback"
    ],
    timestamp: createTimestamp()
  };
}
