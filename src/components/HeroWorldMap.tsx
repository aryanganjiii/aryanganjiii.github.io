import { useMemo, useState } from "react";

type CityBeacon = {
  id: "tehran" | "toronto" | "semnan" | "kerman";
  name: string;
  region: string;
  mode: string;
  organization: string;
  summary: string;
  connectionLabel: string;
  x: number;
  y: number;
  labelDx: number;
  labelDy: number;
  align: "start" | "end";
  primary?: boolean;
};

// Full world pixel matrix: 96 columns x 44 rows (cell = 15px -> 1440x660)
// Standard global framing so every continent is 100% unobstructed and recognizable.
const cities: CityBeacon[] = [
  {
    id: "toronto",
    name: "Toronto",
    region: "Canada",
    mode: "Remote",
    organization: "OrcaLinx · CaptainOrca",
    summary: "AI Experience Designer & Senior AI Engineer — modular multi-LLM property agent.",
    connectionLabel: "TEHRAN ⇄ TORONTO · REMOTE AI PRODUCT ENGINEERING",
    x: 345,
    y: 210,
    labelDx: -16,
    labelDy: -14,
    align: "end",
  },
  {
    id: "tehran",
    name: "Tehran",
    region: "Iran · Base",
    mode: "HQ · Hybrid",
    organization: "Aranuma · PejixFit · Tavano",
    summary: "Base hub for AI product leadership, experience design, and web/PWA engineering.",
    connectionLabel: "TEHRAN HUB · CONNECTED TO TORONTO, SEMNAN & KERMAN",
    x: 840,
    y: 255,
    labelDx: -16,
    labelDy: -18,
    align: "end",
    primary: true,
  },
  {
    id: "semnan",
    name: "Semnan",
    region: "Iran",
    mode: "ML Engineer",
    organization: "Fahim Yavar Tan",
    summary: "Machine Learning Engineer — medical & tabular ML pipelines and deep-learning models.",
    connectionLabel: "TEHRAN ⇄ SEMNAN · FAHIM YAVAR TAN · ML ENGINEER",
    x: 876,
    y: 266,
    labelDx: 18,
    labelDy: -16,
    align: "start",
  },
  {
    id: "kerman",
    name: "Kerman",
    region: "Iran",
    mode: "Team Lead · On-Site",
    organization: "Aranuma · Golgohar Steel",
    summary: "Team Lead — on-site AI & IoT integration inside the factory for Smart HSE & Smart Pro.",
    connectionLabel: "TEHRAN ⇄ KERMAN · GOLGOHAR STEEL · ON-SITE TEAM LEAD",
    x: 890,
    y: 318,
    labelDx: 18,
    labelDy: 16,
    align: "start",
  },
];

type Poly = [number, number][];

// Full world continent polygons in 96x44 pixel grid (shifted nicely centered in 1440x660)
const continentPolygons: Poly[] = [
  // North America
  [
    [7, 6], [13, 4], [20, 4], [25, 6], [29, 9], [30, 12], [27, 15], [24, 17],
    [22, 19], [20, 21], [17, 22], [15, 20], [13, 17], [10, 14], [7, 10],
  ],
  // Greenland
  [[29, 2], [35, 2], [37, 5], [34, 8], [30, 7]],
  // South America
  [
    [21, 24], [26, 24], [30, 27], [32, 31], [30, 36], [27, 42], [25, 41],
    [23, 35], [20, 29],
  ],
  // Europe
  [
    [40, 10], [43, 7], [48, 6], [53, 7], [55, 10], [53, 13], [50, 14],
    [46, 15], [43, 15], [41, 13],
  ],
  // UK & Ireland
  [[40, 9], [42, 9], [42, 11], [40, 11]],
  // Africa
  [
    [40, 17], [46, 16], [51, 17], [54, 20], [56, 24], [54, 30], [51, 36],
    [48, 38], [46, 35], [45, 29], [40, 25], [39, 20],
  ],
  // Middle East & Iran Plateau
  [
    [52, 15], [57, 14], [61, 16], [63, 19], [61, 22], [58, 22], [57, 25],
    [54, 23], [52, 20],
  ],
  // Asia
  [
    [54, 7], [62, 5], [73, 5], [82, 6], [89, 9], [87, 14], [83, 17], [80, 22],
    [76, 23], [72, 22], [70, 26], [67, 26], [64, 22], [62, 19], [60, 16],
    [57, 14], [54, 13],
  ],
  // Japan
  [[85, 14], [87, 13], [87, 17], [85, 18]],
  // SE Asia & Islands
  [[76, 26], [81, 27], [85, 28], [83, 29], [77, 28]],
  // Australia
  [[80, 32], [86, 31], [91, 34], [90, 39], [85, 40], [81, 38]],
];

function pointInPolygon(px: number, py: number, poly: Poly): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

type PixelCell = {
  x: number;
  y: number;
  bright: boolean;
};

function generateWorldPixels(): PixelCell[] {
  const cells: PixelCell[] = [];
  const step = 15;
  for (let gy = 2; gy < 43; gy += 1) {
    for (let gx = 6; gx < 92; gx += 1) {
      const hit = continentPolygons.some((poly) => pointInPolygon(gx + 0.5, gy + 0.5, poly));
      if (hit) {
        const px = gx * step;
        const py = gy * step;
        const nearCorridor =
          (gx >= 19 && gx <= 29 && gy >= 10 && gy <= 18) ||
          (gx >= 52 && gx <= 63 && gy >= 14 && gy <= 23);
        cells.push({ x: px, y: py, bright: nearCorridor });
      }
    }
  }
  return cells;
}

function PixelStar({ cx, cy, primary = false }: { cx: number; cy: number; primary?: boolean }) {
  const s = primary ? 5 : 4;
  return (
    <g className="hero-world-map__pixel-star">
      <rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} rx="0.8" />
      <rect x={cx - s / 2} y={cy - s * 1.85} width={s} height={s} rx="0.8" opacity="0.92" />
      <rect x={cx - s / 2} y={cy + s * 0.85} width={s} height={s} rx="0.8" opacity="0.92" />
      <rect x={cx - s * 1.85} y={cy - s / 2} width={s} height={s} rx="0.8" opacity="0.92" />
      <rect x={cx + s * 0.85} y={cy - s / 2} width={s} height={s} rx="0.8" opacity="0.92" />
      {primary && (
        <>
          <rect x={cx - s / 2} y={cy - s * 3.0} width={s * 0.78} height={s * 0.78} opacity="0.52" />
          <rect x={cx - s / 2} y={cy + s * 2.2} width={s * 0.78} height={s * 0.78} opacity="0.52" />
          <rect x={cx - s * 3.0} y={cy - s / 2} width={s * 0.78} height={s * 0.78} opacity="0.52" />
          <rect x={cx + s * 2.2} y={cy - s / 2} width={s * 0.78} height={s * 0.78} opacity="0.52" />
        </>
      )}
    </g>
  );
}

export function HeroWorldMap() {
  const pixels = useMemo(() => generateWorldPixels(), []);
  const [activeId, setActiveId] = useState<CityBeacon["id"]>("tehran");

  const toronto = cities[0];
  const tehran = cities[1];
  const semnan = cities[2];
  const kerman = cities[3];
  const activeCity = cities.find((city) => city.id === activeId) ?? tehran;

  const torontoToTehran = `M ${toronto.x} ${toronto.y} Q ${(toronto.x + tehran.x) / 2} 72 ${tehran.x} ${tehran.y}`;
  const tehranToSemnan = `M ${tehran.x} ${tehran.y} Q 860 250 ${semnan.x} ${semnan.y}`;
  const tehranToKerman = `M ${tehran.x} ${tehran.y} Q 856 296 ${kerman.x} ${kerman.y}`;

  return (
    <section className="footprint-section container" aria-label="Global work footprint map">
      <div className="footprint-header">
        <div>
          <p className="eyebrow">GLOBAL FOOTPRINT / PIXEL ATLAS</p>
          <h2>Where I’ve built<br /><em>&amp; deployed.</em></h2>
        </div>
        <p className="section-intro">
          Select any star to explore my roles across Tehran, Toronto, Semnan, and Kerman.
        </p>
      </div>

      <div className="footprint-map-frame">
        <div className="footprint-map-hud">
          <span className="footprint-hud-badge">
            <i className="co-pulse-dot" />
            {activeCity.connectionLabel}
          </span>
          <span className="footprint-hud-count">4 CONNECTED LOCATIONS</span>
        </div>

        <svg
          className="footprint-map__svg"
          viewBox="60 10 1340 620"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          role="img"
          aria-label="Pixelated world map highlighting Toronto, Tehran, Semnan, and Kerman with glowing star markers and connecting arcs"
        >
          <defs>
            <linearGradient id="fpArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6fe3c4" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#8399ff" stopOpacity="1" />
              <stop offset="100%" stopColor="#6fe3c4" stopOpacity="0.95" />
            </linearGradient>

            <radialGradient id="fpStarGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6fe3c4" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#7b92ff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7b92ff" stopOpacity="0" />
            </radialGradient>

            <filter id="fpStarBlur" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Complete Unobstructed Pixel-Matrix World Continents */}
          <g className="hero-world-map__pixels">
            {pixels.map((cell, index) => (
              <rect
                key={index}
                x={cell.x}
                y={cell.y}
                width="9.5"
                height="9.5"
                rx="1.5"
                className={cell.bright ? "hero-world-map__px is-bright" : "hero-world-map__px"}
              />
            ))}
          </g>

          {/* Connecting Trajectory Arcs */}
          <g className="hero-world-map__arcs">
            <path d={torontoToTehran} className="hero-world-map__arc-base" />
            <path
              d={torontoToTehran}
              stroke="url(#fpArcGrad)"
              className={`hero-world-map__arc-flow ${
                activeId === "toronto" || activeId === "tehran" ? "is-highlighted" : ""
              }`}
            />
            <path
              d={tehranToSemnan}
              stroke="url(#fpArcGrad)"
              className={`hero-world-map__arc-short ${
                activeId === "semnan" || activeId === "tehran" ? "is-highlighted" : ""
              }`}
            />
            <path
              d={tehranToKerman}
              stroke="url(#fpArcGrad)"
              className={`hero-world-map__arc-short ${
                activeId === "kerman" || activeId === "tehran" ? "is-highlighted" : ""
              }`}
            />

            {/* Animated pixel spark moving along Toronto <-> Tehran */}
            <rect x="-3.5" y="-3.5" width="7" height="7" rx="1.2" fill="#6fe3c4" filter="url(#fpStarBlur)">
              <animateMotion dur="5.8s" repeatCount="indefinite" path={torontoToTehran} />
            </rect>
            {/* Animated pixel spark moving along Tehran -> Kerman */}
            <rect x="-2.5" y="-2.5" width="5" height="5" rx="1" fill="#8da2ff" filter="url(#fpStarBlur)">
              <animateMotion dur="3.2s" repeatCount="indefinite" path={tehranToKerman} />
            </rect>
          </g>

          {/* Interactive Pixel-Star Beacons */}
          {cities.map((city) => {
            const isSelected = activeId === city.id;
            return (
              <g
                key={city.id}
                className={`hero-world-map__city footprint-beacon ${city.primary ? "is-primary" : ""} ${
                  isSelected ? "is-selected" : ""
                }`}
                onClick={() => setActiveId(city.id)}
                onMouseEnter={() => setActiveId(city.id)}
                role="button"
                tabIndex={0}
                aria-label={`${city.name}, ${city.region}: ${city.organization}`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveId(city.id);
                  }
                }}
              >
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={isSelected ? 38 : city.primary ? 30 : 22}
                  fill="url(#fpStarGlow)"
                />
                <rect
                  x={city.x - (isSelected ? 13 : 9)}
                  y={city.y - (isSelected ? 13 : 9)}
                  width={isSelected ? 26 : 18}
                  height={isSelected ? 26 : 18}
                  rx="3.5"
                  className="hero-world-map__pulse"
                />
                <g filter="url(#fpStarBlur)">
                  <PixelStar cx={city.x} cy={city.y} primary={city.primary || isSelected} />
                </g>
                <line
                  x1={city.x}
                  y1={city.y}
                  x2={city.x + city.labelDx * 0.72}
                  y2={city.y + city.labelDy * 0.72}
                  className="hero-world-map__leader"
                />
                <text
                  x={city.x + city.labelDx}
                  y={city.y + city.labelDy}
                  textAnchor={city.align}
                  className="hero-world-map__label"
                >
                  {city.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 4 Interactive Career Location Cards */}
      <div className="footprint-cards" role="tablist" aria-label="Career locations details">
        {cities.map((city) => {
          const isSelected = activeId === city.id;
          return (
            <button
              key={city.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`footprint-card ${isSelected ? "is-active" : ""}`}
              data-cursor="label"
              data-cursor-label={city.name.toUpperCase()}
              onClick={() => setActiveId(city.id)}
              onMouseEnter={() => setActiveId(city.id)}
            >
              <div className="footprint-card__top">
                <span className="footprint-card__star" aria-hidden="true">✦</span>
                <strong>{city.name}</strong>
                <span className="footprint-card__mode">{city.mode}</span>
              </div>
              <p className="footprint-card__org">{city.organization}</p>
              <p className="footprint-card__desc">{city.summary}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
