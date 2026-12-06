export type ModuleNode = {
  id: string;
  label: string;
  position: [number, number, number];
  detail: string;
  color: string;
};

export const architectureModules: ModuleNode[] = [
  { id: "clients", label: "Client websites", position: [-2.18, 1.08, -0.48], detail: "The correction brief describes a modular agent integrated into client websites with client-specific presentation layers.", color: "#94d4c0" },
  { id: "intent", label: "Intent understanding", position: [-2.32, -0.34, 0.1], detail: "Natural-language property needs were translated into structured user intent and discovery criteria.", color: "#aab4ff" },
  { id: "orchestration", label: "Multi-LLM orchestration", position: [-1.15, -1.5, -0.58], detail: "The resume describes a multi-LLM assistant. The exact routing and module relationships still need confirmation.", color: "#8f9fff" },
  { id: "retrieval", label: "Hybrid retrieval / RAG", position: [0.3, -1.82, 0.26], detail: "Hybrid retrieval and RAG are shown as an illustrative discovery module; confirm the final architecture before publication.", color: "#94d4c0" },
  { id: "ranking", label: "Recommendation ranking", position: [2.02, -1.02, -0.44], detail: "The original experience returned ranked property recommendations. This node does not imply a specific scoring method.", color: "#aab4ff" },
  { id: "mcp", label: "MCP tool calling", position: [2.34, 0.54, 0.24], detail: "MCP tool calling is named in the resume. The connected services and permissions are not shown.", color: "#94d4c0" },
  { id: "evaluation", label: "Prompt evaluation", position: [1.06, 1.63, -0.54], detail: "Prompt and user-intent evaluation informed iteration; the evaluation method awaits confirmation.", color: "#aab4ff" },
  { id: "reliability", label: "Guardrails & fallback", position: [-0.62, 1.88, 0.18], detail: "The resume states that guardrails and fallback behavior were refined to improve relevance and reduce unreliable responses.", color: "#94d4c0" },
];
