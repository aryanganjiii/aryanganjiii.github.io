import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { architectureModules } from "../architecture-data";
import { SceneCanvas } from "./SceneCanvas";

function Connector({ end, active }: { end: [number, number, number]; active: boolean }) {
  const startVector = new THREE.Vector3(0, 0, 0);
  const endVector = new THREE.Vector3(...end);
  const length = startVector.distanceTo(endVector);
  const midpoint = startVector.clone().add(endVector).multiplyScalar(0.5);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    endVector.clone().normalize(),
  );

  return (
    <mesh position={midpoint.toArray()} quaternion={quaternion}>
      <cylinderGeometry args={[active ? 0.012 : 0.007, active ? 0.012 : 0.007, length, 6]} />
      <meshBasicMaterial color={active ? "#a9b4ff" : "#7782b9"} transparent opacity={active ? 0.7 : 0.25} />
    </mesh>
  );
}

function ArchitectureCore({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  const root = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (root.current) {
      const t = clock.getElapsedTime();
      root.current.rotation.y = Math.sin(t * 0.16) * 0.11 + pointer.x * 0.045;
      root.current.rotation.x = Math.sin(t * 0.14) * 0.045 - pointer.y * 0.035;
    }
  });

  const positions = useMemo(() => architectureModules.map((module) => module.position), []);

  return (
    <group ref={root}>
      {architectureModules.map((module) => (
        <Connector key={`${module.id}-line`} end={module.position} active={selected === module.id} />
      ))}
      <mesh>
        <icosahedronGeometry args={[0.5, 2]} />
        <meshPhysicalMaterial
          color={selected ? "#8c9cff" : "#6479e5"}
          metalness={0.48}
          roughness={0.2}
          clearcoat={0.85}
          transparent
          opacity={0.94}
        />
      </mesh>
      <mesh rotation={[0.4, 0.1, 0.3]}>
        <torusGeometry args={[0.78, 0.009, 7, 100]} />
        <meshBasicMaterial color="#94d4c0" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[1.08, -0.36, 0.88]}>
        <torusGeometry args={[1.02, 0.006, 7, 120]} />
        <meshBasicMaterial color="#9aa8ff" transparent opacity={0.38} />
      </mesh>
      {architectureModules.map((module, index) => (
        <mesh
          key={module.id}
          position={positions[index]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(module.id);
          }}
          onPointerOver={() => { document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { document.body.style.cursor = ""; }}
        >
          <sphereGeometry args={[selected === module.id ? 0.13 : 0.095, 16, 16]} />
          <meshStandardMaterial
            color={module.color}
            emissive={module.color}
            emissiveIntensity={selected === module.id ? 0.46 : 0.12}
            roughness={0.24}
          />
        </mesh>
      ))}
    </group>
  );
}

function ArchitectureFallback({ selected }: { selected: string }) {
  return (
    <svg className="architecture-fallback" viewBox="0 0 560 440" fill="none" focusable="false">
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

export function ArchitectureVisualizer() {
  const [selected, setSelected] = useState(architectureModules[0].id);
  const active = architectureModules.find((module) => module.id === selected) ?? architectureModules[0];

  return (
    <div className="architecture-visualizer">
      <div className="architecture-map__scene">
        <SceneCanvas fallback={<ArchitectureFallback selected={selected} />} className="architecture-scene" cameraZ={7.6}>
          <ArchitectureCore selected={selected} onSelect={setSelected} />
        </SceneCanvas>
        <div className="scene-key" aria-hidden="true">
          <span><i className="scene-key__dot scene-key__dot--mint" /> Experience layer</span>
          <span><i className="scene-key__dot scene-key__dot--blue" /> AI / orchestration</span>
        </div>
      </div>
      <div className="architecture-map__controls">
        <p className="eyebrow">SELECT A MODULE</p>
        <div className="architecture-module-list">
          {architectureModules.map((module) => (
            <button
              className={`architecture-module ${selected === module.id ? "is-selected" : ""}`}
              type="button"
              key={module.id}
              aria-pressed={selected === module.id}
              onClick={() => setSelected(module.id)}
            >
              <span className="architecture-module__dot" style={{ backgroundColor: module.color }} />
              <span>{module.label}</span>
              <span className="architecture-module__index">{String(architectureModules.indexOf(module) + 1).padStart(2, "0")}</span>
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
