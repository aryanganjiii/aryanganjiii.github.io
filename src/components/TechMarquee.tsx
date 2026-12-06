import type { ReactNode } from "react";

type ToolItem = {
  id: string;
  name: string;
  tag: string;
  accent: string;
  icon: ReactNode;
};

const aiAndCreativeRow: ToolItem[] = [
  {
    id: "claude",
    name: "Claude",
    tag: "AI Agent",
    accent: "#e58e58",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "codex",
    name: "Codex",
    tag: "AI Coding",
    accent: "#6fe3c4",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "antigravity",
    name: "Antigravity",
    tag: "Agentic IDE",
    accent: "#8297ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l7.5 16.5-7.5-4.2-7.5 4.2L12 3Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="12" cy="11.5" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    tag: "LLM & Skills",
    accent: "#34d399",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.5 9.5c1.8-2 5.2-2 7 0M8.5 14.5c1.8 2 5.2 2 7 0M12 4.5v15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "uiux-pro-max",
    name: "UI/UX Pro Max",
    tag: "Design Skill",
    accent: "#c084fc",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9.5 4.5v15M9.5 11.5h11" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="6.5" cy="8.5" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "ai-studio",
    name: "Google AI Studio",
    tag: "Prototyping",
    accent: "#60a5fa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3c.6 5.1 3.9 8.4 9 9-5.1.6-8.4 3.9-9 9-.6-5.1-3.9-8.4-9-9 5.1-.6 8.4-3.9 9-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "google-flow",
    name: "Google Flow",
    tag: "AI Video",
    accent: "#fb7185",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 9.2l5.2 2.8L10 14.8V9.2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    tag: "Voice AI",
    accent: "#f8fafc",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="8" y="4.5" width="2.8" height="15" rx="1.4" fill="currentColor" />
        <rect x="13.2" y="4.5" width="2.8" height="15" rx="1.4" fill="currentColor" />
      </svg>
    ),
  },
];

const designAndEngRow: ToolItem[] = [
  {
    id: "figma",
    name: "Figma",
    tag: "UI / UX",
    accent: "#f472b6",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9.5 3.5h2.5v5.5H9.5a2.75 2.75 0 0 1 0-5.5ZM12 3.5h2.5a2.75 2.75 0 0 1 0 5.5H12V3.5ZM9.5 9h2.5v5.5H9.5a2.75 2.75 0 0 1 0-5.5ZM9.5 14.5h2.5v3a2.75 2.75 0 1 1-2.5-3Z" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="14.75" cy="11.75" r="2.75" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: "google-stitch",
    name: "Google Stitch",
    tag: "AI UI Design",
    accent: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 8.5c3-3 6-3 7 0s4 3 7 0M5 15.5c3-3 6-3 7 0s4 3 7 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "python",
    name: "Python",
    tag: "AI Backend",
    accent: "#fbbf24",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3.5c-3.3 0-3.5 1.5-3.5 3.2V9h7v1H6.5C4.6 10 3.5 11.4 3.5 14c0 2.5 1.1 3.8 3 3.8h1.8v-2.4c0-1.8 1.5-3.2 3.4-3.2h4.1c1.6 0 2.7-1.1 2.7-2.7V6.7c0-1.9-1.4-3.2-6.5-3.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="10.2" cy="6.4" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "pandas",
    name: "Pandas",
    tag: "Data Analysis",
    accent: "#a78bfa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6.5" y="4" width="2.4" height="6.5" rx="1" fill="currentColor" />
        <rect x="6.5" y="13.5" width="2.4" height="6.5" rx="1" fill="currentColor" />
        <rect x="11" y="7" width="2.4" height="10" rx="1" fill="currentColor" opacity="0.65" />
        <rect x="15.5" y="4" width="2.4" height="16" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    tag: "Deep Learning",
    accent: "#fb923c",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3.5L4.5 7.8v3.4l5.2-3v11.8l2.3 1.3 2.3-1.3V13l2.6 1.5v-3.1l-2.6-1.5V8.2l5.2 3V7.8L12 3.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React · TS",
    tag: "Frontend",
    accent: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "fastapi",
    name: "FastAPI",
    tag: "APIs",
    accent: "#2dd4bf",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M13 6.5L8.2 13h3.6l-.8 4.5L15.8 11h-3.6l.8-4.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "mcp-rag",
    name: "RAG · MCP",
    tag: "Agent Stack",
    accent: "#6fe3c4",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.1 11.1l7.8-3.6M8.1 12.9l7.8 3.6" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
];

function MarqueeTrack({ items, reverse = false }: { items: ToolItem[]; reverse?: boolean }) {
  const repeated = [...items, ...items];
  return (
    <div className="tech-marquee__viewport">
      <div className={`tech-marquee__track ${reverse ? "is-reverse" : ""}`}>
        {repeated.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="tech-pill"
            style={{ "--tool-accent": item.accent } as React.CSSProperties}
            aria-hidden={idx >= items.length}
          >
            <span className="tech-pill__icon">{item.icon}</span>
            <span className="tech-pill__text">
              <strong>{item.name}</strong>
              <small>{item.tag}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section className="tech-section" aria-label="Tools and technologies">
      <div className="container tech-section__head">
        <div>
          <p className="eyebrow">TOOLS &amp; STACK</p>
          <h2>AI, design &amp; <em>engineering toolkit.</em></h2>
        </div>
        <span className="tech-section__hint">HOVER TO PAUSE</span>
      </div>

      <div className="tech-marquee">
        <MarqueeTrack items={aiAndCreativeRow} />
        <MarqueeTrack items={designAndEngRow} reverse />
      </div>
    </section>
  );
}
