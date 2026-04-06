import type { LayerBoundary, ToolAccessLevel } from "@finance-chatbot/auth";

export interface PlannedToolPolicy {
  name: string;
  accessLevel: ToolAccessLevel;
  ownerScoped: boolean;
  requiresAdditionalConfirmation: boolean;
}

export const plannedToolAccessLevels = [
  "public",
  "authenticated-read",
  "authenticated-write",
  "sensitive"
] as const satisfies readonly ToolAccessLevel[];

export const plannedToolPolicies: PlannedToolPolicy[] = [
  {
    name: "public-product-overview",
    accessLevel: "public",
    ownerScoped: false,
    requiresAdditionalConfirmation: false
  },
  {
    name: "get-budget-summary",
    accessLevel: "authenticated-read",
    ownerScoped: true,
    requiresAdditionalConfirmation: false
  },
  {
    name: "create-budget-entry",
    accessLevel: "authenticated-write",
    ownerScoped: true,
    requiresAdditionalConfirmation: false
  },
  {
    name: "delete-finance-record",
    accessLevel: "sensitive",
    ownerScoped: true,
    requiresAdditionalConfirmation: true
  }
];

export const mcpLayerBoundary: LayerBoundary = {
  name: "MCP Tool Layer",
  summary:
    "Owns trusted tool contracts, validation, and server-side authorization decisions.",
  responsibilities: [
    "Validate tool inputs and outputs.",
    "Enforce access-control rules for tool execution.",
    "Delegate deterministic work to domain and persistence layers."
  ],
  allowedDownstream: ["Business Logic", "Persistence"]
};
