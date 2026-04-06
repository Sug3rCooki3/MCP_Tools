import type { LayerBoundary } from "@finance-chatbot/auth";

export const plannedMvpCapabilities = [
  "trusted financial calculations",
  "budget comparisons",
  "chart-ready summaries",
  "ownership-aware data access"
] as const;

export const domainLayerBoundary: LayerBoundary = {
  name: "Business Logic",
  summary: "Owns deterministic finance rules and service abstractions that the model cannot replace.",
  responsibilities: [
    "Calculate finance summaries and comparisons deterministically.",
    "Expose reusable services for tools, APIs, and visualizations.",
    "Keep financial math separate from UI and model prompting."
  ],
  allowedDownstream: ["Persistence"]
};
