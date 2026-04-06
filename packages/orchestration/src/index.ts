import type { LayerBoundary } from "@finance-chatbot/auth";

export const orchestrationLayerBoundary: LayerBoundary = {
  name: "GPT Orchestration",
  summary: "Owns prompt flow, tool-selection rules, and response assembly around trusted tool results.",
  responsibilities: [
    "Interpret user intent and decide when tool use is required.",
    "Preserve authorization boundaries by routing protected work to the backend.",
    "Assemble narrative responses around deterministic tool outputs."
  ],
  allowedDownstream: ["MCP Tool Layer"]
};
