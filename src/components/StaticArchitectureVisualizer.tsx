import { useState } from "react";
import { architectureModules } from "../architecture-data";

function StaticArchitectureScene({ selected }: { selected: string }) {
  return (
    <svg className="architecture-fallback" viewBox="0 0 560 440" fill="none" role="img" aria-label="Illustrative modular agent architecture diagram">
      <circle cx="280" cy="220" r="64" fill="#5f73dc" fillOpacity=".24" stroke="#96a5ff" />
      <circle cx="280" cy="220" r="102" stroke="#94d4c0" strokeOpacity=".68" />
      <ellipse cx="280" cy="220" rx="227" ry="116" transform="rotate(-24 280 220)" stroke="#9aa8ff" strokeOpacity=".35" />
      <text x="280" y="217" textAnchor="middle" fill="#f2f4ff" fontSize="13" fontFamily="Arial">CAPTAINORCA</text>
      <text x="280" y="238" textAnchor="middle" fill="#aeb8ff" fontSize="10" fontFamily="Arial">MODULAR AGENT</text>
      {architectureModules.map((module, index) => {
        const angle = (Math.PI * 2 * index) / architectureModules.length - Math.PI / 2;
        const x = 280 + Math.cos(angle) * 176;
        const y = 220 + Math.sin(angle) * 126;
        const active = selected === module.id;
        return (
          <g key={module.id}>
            <line x1="280" y1="220" x2={x} y2={y} stroke={active ? "#c0c8ff" : "#727da9"} strokeOpacity={active ? 0.8 : 0.3} />
            <circle cx={x} cy={y} r={active ? 9 : 6} fill={module.color} fillOpacity={active ? 1 : 0.7} />
          </g>
        );
      })}
    </svg>
  );
}

export function StaticArchitectureVisualizer() {
  const [selected, setSelected] = useState(architectureModules[0].id);
  const active = architectureModules.find((module) => module.id === selected) ?? architectureModules[0];

  return (
    <div className="architecture-visualizer">
      <div className="architecture-map__scene">
        <StaticArchitectureScene selected={selected} />
        <div className="scene-key" aria-hidden="true">
          <span><i className="scene-key__dot scene-key__dot--mint" /> Experience layer</span>
          <span><i className="scene-key__dot scene-key__dot--blue" /> AI / orchestration</span>
        </div>
      </div>
      <div className="architecture-map__controls">
        <p className="eyebrow">SELECT A MODULE</p>
        <div className="architecture-module-list">
          {architectureModules.map((module, index) => (
            <button
              className={`architecture-module ${selected === module.id ? "is-selected" : ""}`}
              type="button"
              key={module.id}
              aria-pressed={selected === module.id}
              onClick={() => setSelected(module.id)}
            >
              <span className="architecture-module__dot" style={{ backgroundColor: module.color }} />
              <span>{module.label}</span>
              <span className="architecture-module__index">{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="architecture-detail" aria-live="polite">
          <span className="eyebrow">{active.label}</span>
          <p>{active.detail}</p>
        </div>
      </div>
    </div>
  );
}
