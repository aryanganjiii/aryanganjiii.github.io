import { useEffect, useState } from "react";

type WorkflowStage = {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  layer: "experience" | "ai" | "retrieval";
  latency: string;
  summary: string;
};

const stages: WorkflowStage[] = [
  {
    id: "surface",
    step: "01",
    title: "Client Surface",
    shortLabel: "Client UI",
    layer: "experience",
    latency: "0 ms",
    summary: "Visitor types a natural-language real-estate request inside the host client website.",
  },
  {
    id: "intent",
    step: "02",
    title: "Intent Parser",
    shortLabel: "Intent",
    layer: "ai",
    latency: "140 ms",
    summary: "Structures budget, location, transit constraints, and soft preferences into a typed query schema.",
  },
  {
    id: "router",
    step: "03",
    title: "Multi-LLM Router",
    shortLabel: "Multi-LLM",
    layer: "ai",
    latency: "210 ms",
    summary: "Dispatches fast extraction vs. multi-step reasoning models with fallback protection.",
  },
  {
    id: "retrieval",
    step: "04",
    title: "Hybrid RAG + MCP",
    shortLabel: "RAG · MCP",
    layer: "retrieval",
    latency: "320 ms",
    summary: "Combines semantic vector search, structured MLS filters, and MCP tool calls for live availability.",
  },
  {
    id: "guardrails",
    step: "05",
    title: "Guardrails & Ranker",
    shortLabel: "Guardrails",
    layer: "ai",
    latency: "160 ms",
    summary: "Verifies factual grounding, applies fallback recovery on low confidence, and scores match fit.",
  },
  {
    id: "adaptive",
    step: "06",
    title: "Adaptive UI Output",
    shortLabel: "Ranked UI",
    layer: "experience",
    latency: "45 ms",
    summary: "Renders explainable ranked recommendations natively styled to the host website's design system.",
  },
];

type ScenarioTrace = {
  id: string;
  label: string;
  prompt: string;
  outputs: Record<string, string>;
};

const scenarios: ScenarioTrace[] = [
  {
    id: "transit",
    label: "Transit Condo",
    prompt: "Bright 2BR condo near subway in Toronto under $850k with quiet workspace",
    outputs: {
      surface: 'POST /agent/query { host: "client-brokerage-a", locale: "en-CA" }',
      intent: '{ beds: 2, maxPrice: 850000, transit: "subway <= 8m", vibes: ["bright", "quiet-office"] }',
      router: "Route -> extraction: fast-llm · synthesis: reasoning-llm · fallback: enabled",
      retrieval: "Hybrid RAG (48 candidates) + MCP tool: transit_walk_score() -> 11 verified listings",
      guardrails: "Hallucination check: PASS · Price & status grounded · Top 3 fit >= 91%",
      adaptive: "Streamed 3 ranked cards + plain-language rationale into Client A theme tokens",
    },
  },
  {
    id: "family",
    label: "Family Home",
    prompt: "3BR family home with backyard near top elementary schools, flexible on commute",
    outputs: {
      surface: 'POST /agent/query { host: "client-portal-b", locale: "en-CA" }',
      intent: '{ beds: 3, outdoor: "backyard", priority: "school-district", commute: "flexible" }',
      router: "Route -> constraint-planner + comparative explanation pass",
      retrieval: "Hybrid RAG (62 candidates) + MCP tool: school_catchment_lookup() -> 8 verified matches",
      guardrails: "Missing-data fallback applied on 1 listing · Zero unverified claims · Fit >= 89%",
      adaptive: "Rendered side-by-side family comparison view inside Client B embedded drawer",
    },
  },
  {
    id: "investor",
    label: "Rental Yield",
    prompt: "Low-maintenance 1BR+den near universities with strong rental demand under $650k",
    outputs: {
      surface: 'POST /agent/query { host: "client-advisory-c", locale: "en-CA" }',
      intent: '{ beds: "1+den", maxPrice: 650000, goal: "rental-demand", proximity: "universities" }',
      router: "Route -> filter-strict model + explanation verifier",
      retrieval: "Hybrid RAG (39 candidates) + MCP tool: neighborhood_demand_index() -> 6 matches",
      guardrails: "Explicit uncertainty disclaimer attached to yield estimates · Grounded OK",
      adaptive: "Injected ranked investment summary cards matching Client C typography & palette",
    },
  },
];

export function CaptainOrcaWorkflow({ compact = false }: { compact?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, compact ? 1900 : 2200);
    return () => window.clearInterval(timer);
  }, [compact, playing]);

  const activeStage = stages[activeIndex];
  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];

  if (compact) {
    return (
      <div
        className="co-workflow co-workflow--compact"
        data-cursor="label"
        data-cursor-label="TRACE FLOW"
      >
        <div className="co-workflow__hud">
          <span className="co-workflow__badge">
            <i className="co-pulse-dot" /> MODULAR AGENT WORKFLOW
          </span>
          <span className="co-workflow__metric">~90% INTENT MATCH</span>
        </div>

        <div className="co-workflow__graph" aria-hidden="true">
          <svg className="co-workflow__svg" viewBox="0 0 640 236" fill="none">
            <defs>
              <linearGradient id="coFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#667dff" />
                <stop offset="50%" stopColor="#6fe3c4" />
                <stop offset="100%" stopColor="#8da2ff" />
              </linearGradient>
              <filter id="coGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Top row flow: 01 -> 02 -> 03 */}
            <path
              id="coPathTop"
              d="M 106 66 L 320 66 L 534 66"
              stroke="rgba(145, 166, 255, 0.24)"
              strokeWidth="2"
              strokeDasharray="5 6"
            />
            <path
              d="M 106 66 L 320 66 L 534 66"
              stroke="url(#coFlowGrad)"
              strokeWidth="2.2"
              className="co-flow-line"
            />

            {/* Turn connector: 03 -> 04 (smooth S-curve) */}
            <path
              id="coPathMid"
              d="M 534 86 C 534 122, 106 112, 106 150"
              stroke="rgba(111, 227, 196, 0.25)"
              strokeWidth="2"
              strokeDasharray="5 6"
            />
            <path
              d="M 534 86 C 534 122, 106 112, 106 150"
              stroke="url(#coFlowGrad)"
              strokeWidth="2.2"
              className="co-flow-line co-flow-line--delay"
            />

            {/* Bottom row flow: 04 -> 05 -> 06 */}
            <path
              id="coPathBot"
              d="M 106 170 L 320 170 L 534 170"
              stroke="rgba(145, 166, 255, 0.24)"
              strokeWidth="2"
              strokeDasharray="5 6"
            />
            <path
              d="M 106 170 L 320 170 L 534 170"
              stroke="url(#coFlowGrad)"
              strokeWidth="2.2"
              className="co-flow-line co-flow-line--delay2"
            />

            {/* Animated glowing signal packets */}
            <circle r="4.2" fill="#6fe3c4" filter="url(#coGlow)">
              <animateMotion dur="3.4s" repeatCount="indefinite" path="M 106 66 L 534 66" />
            </circle>
            <circle r="3.8" fill="#8da2ff" filter="url(#coGlow)">
              <animateMotion dur="3.4s" begin="1.1s" repeatCount="indefinite" path="M 534 86 C 534 122, 106 112, 106 150" />
            </circle>
            <circle r="4.2" fill="#6fe3c4" filter="url(#coGlow)">
              <animateMotion dur="3.4s" begin="2.1s" repeatCount="indefinite" path="M 106 170 L 534 170" />
            </circle>
          </svg>

          <div className="co-workflow__nodes-grid">
            {stages.map((stage, idx) => (
              <div
                key={stage.id}
                className={`co-node co-node--${stage.layer} ${idx === activeIndex ? "is-active" : ""} ${
                  idx < activeIndex ? "is-passed" : ""
                }`}
              >
                <span className="co-node__step">{stage.step}</span>
                <strong>{stage.shortLabel}</strong>
                <span className="co-node__latency">{stage.latency}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="co-workflow__trace-bar" aria-live="polite">
          <span className="co-workflow__trace-step">STAGE {activeStage.step} · {activeStage.title}</span>
          <code>{scenario.outputs[activeStage.id]}</code>
        </div>
      </div>
    );
  }

  return (
    <div className="co-workflow co-workflow--full">
      <div className="co-workflow__toolbar">
        <div className="co-workflow__scenarios" role="tablist" aria-label="Sample real-estate agent traces">
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === scenarioId}
              className={`co-scenario-btn ${item.id === scenarioId ? "is-active" : ""}`}
              onClick={() => {
                setScenarioId(item.id);
                setActiveIndex(0);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="co-play-btn"
          onClick={() => setPlaying((prev) => !prev)}
          aria-pressed={playing}
        >
          <span className={`co-pulse-dot ${playing ? "" : "is-paused"}`} />
          {playing ? "Live trace running" : "Resume trace"}
        </button>
      </div>

      <div className="co-workflow__prompt-bar">
        <span className="co-workflow__prompt-label">SIMULATED QUERY</span>
        <p>“{scenario.prompt}”</p>
      </div>

      <div className="co-workflow__pipeline" role="list" aria-label="CaptainOrca 6-stage animated agentic workflow">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const isPassed = idx < activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              role="listitem"
              className={`co-stage-card co-stage-card--${stage.layer} ${isActive ? "is-active" : ""} ${
                isPassed ? "is-passed" : ""
              }`}
              data-cursor="label"
              data-cursor-label={`STAGE ${stage.step}`}
              onClick={() => {
                setPlaying(false);
                setActiveIndex(idx);
              }}
            >
              <div className="co-stage-card__top">
                <span className="co-stage-card__index">{stage.step}</span>
                <span className="co-stage-card__latency">{stage.latency}</span>
              </div>
              <h3>{stage.title}</h3>
              <p>{stage.summary}</p>
              <span className="co-stage-card__beam" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="co-workflow__inspector" aria-live="polite">
        <div className="co-workflow__inspector-head">
          <span className="eyebrow">ACTIVE TRACE · STAGE {activeStage.step} / {activeStage.title}</span>
          <span className="co-workflow__inspector-note">ILLUSTRATIVE SIMULATED PIPELINE</span>
        </div>
        <pre className="co-workflow__code"><code>{scenario.outputs[activeStage.id]}</code></pre>
      </div>
    </div>
  );
}
