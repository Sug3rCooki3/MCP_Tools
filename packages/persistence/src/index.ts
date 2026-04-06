import type { LayerBoundary } from "@finance-chatbot/auth";

export const persistenceLayerBoundary: LayerBoundary = {
  name: "Persistence",
  summary: "Owns normalized storage, ownership-aware repositories, and data retrieval boundaries.",
  responsibilities: [
    "Persist user-owned finance data.",
    "Expose repository interfaces that preserve ownership checks.",
    "Support deterministic read and write flows for planned features."
  ],
  allowedDownstream: []
};
