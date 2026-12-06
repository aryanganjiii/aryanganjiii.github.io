import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

type CodeToken = {
  text: string;
  kind?: "kw" | "fn" | "str" | "num" | "cm" | "prop" | "op";
};

type MobileGlassScenario = {
  id: "hse" | "pay";
  filename: string;
  tabLabel: string;
  badge: string;
  appTitle: string;
  appSub: string;
  ringValue: string;
  ringLabel: string;
  ringPercent: number;
  ringColor: string;
  statTitle: string;
  statValue: string;
  statPill: string;
  cardLabel: string;
  cardTitle: string;
  cardSub: string;
  cardBadge: string;
  navItems: [string, string, string];
  lines: CodeToken[][];
};

const scenarios: MobileGlassScenario[] = [
  {
    id: "hse",
    filename: "liquid-hse.tsx",
    tabLabel: "Smart HSE · iOS 26",
    badge: "LIQUID GLASS · AI+IOT",
    appTitle: "HSE Command",
    appSub: "Zone A1 · Live Telemetry",
    ringValue: "284",
    ringLabel: "Personnel",
    ringPercent: 78,
    ringColor: "#34d399",
    statTitle: "SOS Radar",
    statValue: "0 Active",
    statPill: "98% SpO2",
    cardLabel: "AI DECISION SUPPORT",
    cardTitle: "Workforce Vitals Normal",
    cardSub: "Heart rate 75 BPM · 36.6°C · Zero alerts",
    cardBadge: "Live",
    navItems: ["Staff", "Home", "Map"],
    lines: [
      [{ text: "// 1. iOS 26 Liquid Glass header", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "GlassHeader ", kind: "fn" },
        { text: "blur=", kind: "prop" },
        { text: "{26}", kind: "num" },
        { text: " rim=", kind: "prop" },
        { text: '"specular"', kind: "str" },
        { text: " />", kind: "op" },
      ],
      [{ text: "// 2. Refractive glass Bento metrics", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "LiquidRing ", kind: "fn" },
        { text: "active=", kind: "prop" },
        { text: "{284}", kind: "num" },
        { text: " spo2=", kind: "prop" },
        { text: '"98%"', kind: "str" },
        { text: " />", kind: "op" },
      ],
      [{ text: "// 3. AI triage & vitals glass card", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "VitalsCard ", kind: "fn" },
        { text: "guardrail=", kind: "prop" },
        { text: '"iot-live"', kind: "str" },
        { text: " />", kind: "op" },
      ],
      [{ text: "// 4. Floating Liquid Glass tab bar", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "LiquidDock ", kind: "fn" },
        { text: "lens=", kind: "prop" },
        { text: '"refract"', kind: "str" },
        { text: " />", kind: "op" },
      ],
    ],
  },
  {
    id: "pay",
    filename: "tavano-pay.tsx",
    tabLabel: "Tavano Pay · iOS 26",
    badge: "LIQUID GLASS · FINTECH",
    appTitle: "Tavano Pay",
    appSub: "Care Center Billing",
    ringValue: "78%",
    ringLabel: "Collected",
    ringPercent: 78,
    ringColor: "#38bdf8",
    statTitle: "Cycle Total",
    statValue: "50 Active",
    statPill: "34 Settled",
    cardLabel: "SMART BILLING LEDGER",
    cardTitle: "Family Online Payment",
    cardSub: "Cycle progress synced · Receipt verified",
    cardBadge: "+Paid",
    navItems: ["Ledger", "Home", "Accounts"],
    lines: [
      [{ text: "// 1. Translucent fintech glass bar", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "GlassNav ", kind: "fn" },
        { text: "style=", kind: "prop" },
        { text: '"ios26-liquid"', kind: "str" },
        { text: " />", kind: "op" },
      ],
      [{ text: "// 2. Collection donut & quick tiles", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "CollectionGauge ", kind: "fn" },
        { text: "rate=", kind: "prop" },
        { text: "{0.78}", kind: "num" },
        { text: " glass />", kind: "op" },
      ],
      [{ text: "// 3. Grounded ledger summary card", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "LedgerSheet ", kind: "fn" },
        { text: "status=", kind: "prop" },
        { text: '"verified"', kind: "str" },
        { text: " />", kind: "op" },
      ],
      [{ text: "// 4. Floating glass capsule dock", kind: "cm" }],
      [
        { text: "<", kind: "op" },
        { text: "LiquidDock ", kind: "fn" },
        { text: "tabs=", kind: "prop" },
        { text: "{3}", kind: "num" },
        { text: " />", kind: "op" },
      ],
    ],
  },
];

function countTotalChars(lines: CodeToken[][]) {
  return lines.reduce(
    (sum, line) => sum + line.reduce((lineSum, tok) => lineSum + tok.text.length, 0) + 1,
    0,
  );
}

export function HeroStudio() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);

  const scenario = scenarios[scenarioIndex];
  const totalChars = useMemo(() => countTotalChars(scenario.lines), [scenario.lines]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedChars(totalChars);
      return;
    }

    setTypedChars(0);
    let current = 0;
    let switchTimer = 0;

    const interval = window.setInterval(() => {
      current += 2;
      if (current >= totalChars) {
        setTypedChars(totalChars);
        window.clearInterval(interval);
        if (autoCycle) {
          switchTimer = window.setTimeout(() => {
            setScenarioIndex((prev) => (prev + 1) % scenarios.length);
          }, 3400);
        }
      } else {
        setTypedChars(current);
      }
    }, 32);

    return () => {
      window.clearInterval(interval);
      if (switchTimer) window.clearTimeout(switchTimer);
    };
  }, [scenarioIndex, totalChars, autoCycle]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    const rotY = (nx - 0.5) * 5;
    const rotX = (0.5 - ny) * 4.5;
    node.style.setProperty("--studio-rx", `${rotX.toFixed(2)}deg`);
    node.style.setProperty("--studio-ry", `${rotY.toFixed(2)}deg`);
    node.style.setProperty("--spot-x", `${(nx * 100).toFixed(1)}%`);
    node.style.setProperty("--spot-y", `${(ny * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--studio-rx", "0deg");
    node.style.setProperty("--studio-ry", "0deg");
  };

  let remaining = typedChars;
  let caretPlaced = false;
  const progress = totalChars > 0 ? Math.min(1, typedChars / totalChars) : 1;

  // 4 progressive iOS 26 Liquid Glass mobile UI build stages synced to typing
  const stageHeader = progress >= 0.14;
  const stageBento = progress >= 0.4;
  const stageCard = progress >= 0.66;
  const stageDock = progress >= 0.88;

  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - (stageBento ? scenario.ringPercent / 100 : 0.12));

  return (
    <div
      ref={cardRef}
      className="hero-studio hero-studio--split"
      data-cursor="label"
      data-cursor-label="IOS 26 UI"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-studio__spotlight" aria-hidden="true" />

      {/* Studio Chrome Bar */}
      <div className="hero-studio__bar">
        <div className="hero-studio__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="hero-studio__tabs" role="tablist" aria-label="Live iOS 26 Liquid Glass mobile demos">
          {scenarios.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === scenarioIndex}
              className={`hero-studio__tab ${idx === scenarioIndex ? "is-active" : ""}`}
              onClick={() => {
                setAutoCycle(false);
                setScenarioIndex(idx);
              }}
            >
              {item.filename}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="hero-studio__status"
          onClick={() => setAutoCycle((prev) => !prev)}
          aria-pressed={autoCycle}
          title={autoCycle ? "Pause auto-cycle" : "Resume auto-cycle"}
        >
          <i className={`co-pulse-dot ${autoCycle ? "" : "is-paused"}`} />
          <span>{progress < 1 ? "BUILDING" : "IOS 26"}</span>
        </button>
      </div>

      {/* Split Workspace: Live Code (Left) + Live iPhone iOS 26 Liquid Glass UI (Right) */}
      <div className="hero-studio__split hero-studio__split--mobile">
        {/* Left: Live Code Editor */}
        <div className="hero-studio__pane hero-studio__pane--code" aria-live="off">
          <div className="hero-studio__pane-head">
            <span>CODE · {scenario.filename}</span>
            <span>{scenario.badge}</span>
          </div>

          <div className="hero-studio__code" role="presentation">
            {scenario.lines.map((tokens, lineIdx) => {
              const lineLen = tokens.reduce((sum, tok) => sum + tok.text.length, 0);
              const charsForLine = Math.max(0, Math.min(lineLen, remaining));
              const isCaretLine = !caretPlaced && remaining <= lineLen;
              if (isCaretLine) caretPlaced = true;
              remaining = Math.max(0, remaining - (lineLen + 1));

              let lineLeft = charsForLine;

              return (
                <div
                  key={`${scenario.id}-${lineIdx}`}
                  className={`hero-studio__line ${isCaretLine ? "is-active-line" : ""}`}
                >
                  <span className="hero-studio__ln">{String(lineIdx + 1).padStart(2, "0")}</span>
                  <span className="hero-studio__code-text">
                    {tokens.map((tok, tokIdx) => {
                      if (lineLeft <= 0) return null;
                      const slice = tok.text.slice(0, lineLeft);
                      lineLeft -= slice.length;
                      return (
                        <span key={tokIdx} className={tok.kind ? `tok-${tok.kind}` : undefined}>
                          {slice}
                        </span>
                      );
                    })}
                    {isCaretLine && <span className="hero-studio__caret" aria-hidden="true" />}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Live iPhone iOS 26 Liquid Glass UI Being Built */}
        <div className="hero-studio__pane hero-studio__pane--preview hero-studio__pane--phone">
          <div className="hero-studio__pane-head">
            <span>IOS 26 · LIQUID GLASS</span>
            <span className="hero-studio__ux-tag">LIVE MOBILE</span>
          </div>

          <div className="ios26-stage">
            <div className={`ios26-iphone ios26-iphone--${scenario.id}`}>
              {/* Ambient liquid mesh behind glass cards */}
              <div className="ios26-wallpaper" aria-hidden="true" />

              {/* iPhone Status Bar & Dynamic Island */}
              <div className="ios26-statusbar" aria-hidden="true">
                <span>9:41</span>
                <span className="ios26-island" />
                <span className="ios26-indicators">
                  <i className="ios26-sig" />
                  <i className="ios26-bat" />
                </span>
              </div>

              <div className="ios26-content">
                {/* Stage 1: Frosted Liquid Glass App Header */}
                <div className={`ios26-block ios26-glass-header ${stageHeader ? "is-built" : ""}`}>
                  <div>
                    <strong>{scenario.appTitle}</strong>
                    <small>{scenario.appSub}</small>
                  </div>
                  <span className="ios26-glass-orb" aria-hidden="true">✦</span>
                </div>

                {/* Stage 2: Liquid Glass Dual Bento Cards (Donut Ring + Live KPI) */}
                <div className={`ios26-block ios26-bento ${stageBento ? "is-built" : ""}`}>
                  <div className="ios26-glass-card ios26-glass-card--ring">
                    <svg viewBox="0 0 54 54" className="ios26-ring-svg" aria-hidden="true">
                      <circle cx="27" cy="27" r={ringRadius} className="ios26-ring-track" />
                      <circle
                        cx="27"
                        cy="27"
                        r={ringRadius}
                        stroke={scenario.ringColor}
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="ios26-ring-fill"
                      />
                    </svg>
                    <div className="ios26-ring-center">
                      <strong>{scenario.ringValue}</strong>
                      <span>{scenario.ringLabel}</span>
                    </div>
                  </div>

                  <div className="ios26-glass-card ios26-glass-card--kpi">
                    <span className="ios26-kpi-label">{scenario.statTitle}</span>
                    <strong>{scenario.statValue}</strong>
                    <span className="ios26-kpi-pill">{scenario.statPill}</span>
                  </div>
                </div>

                {/* Stage 3: Translucent AI Decision Glass Sheet */}
                <div className={`ios26-block ios26-glass-card ios26-glass-sheet ${stageCard ? "is-built" : ""}`}>
                  <div className="ios26-sheet-top">
                    <span>{scenario.cardLabel}</span>
                    <i className="ios26-live-badge">{scenario.cardBadge}</i>
                  </div>
                  <strong>{scenario.cardTitle}</strong>
                  <p>{scenario.cardSub}</p>
                </div>

                {/* Stage 4: Iconic Floating iOS 26 Liquid Glass Capsule Dock */}
                <div className={`ios26-block ios26-liquid-dock ${stageDock ? "is-built" : ""}`} aria-hidden="true">
                  <span>{scenario.navItems[0]}</span>
                  <span className="ios26-liquid-dock__active">{scenario.navItems[1]}</span>
                  <span>{scenario.navItems[2]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Build Progress Bar */}
      <div className="hero-studio__footer">
        <span>IOS 26 LIQUID GLASS × APPLIED AI × LIVE REACT</span>
        <div className="hero-studio__progress-track" aria-hidden="true">
          <div
            className="hero-studio__progress-fill"
            style={{ transform: `scaleX(${progress.toFixed(3)})` }}
          />
        </div>
      </div>
    </div>
  );
}
