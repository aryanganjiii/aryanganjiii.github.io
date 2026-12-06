import { useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { StaticSignal } from "./StaticSignal";

function SignalForm() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const time = clock.getElapsedTime();
    group.current.rotation.y = time * 0.12 + pointer.x * 0.12;
    group.current.rotation.x = Math.sin(time * 0.24) * 0.08 - pointer.y * 0.08;
    group.current.position.y = Math.sin(time * 0.42) * 0.055;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.82, 2]} />
        <meshPhysicalMaterial color="#778bff" metalness={0.62} roughness={0.2} clearcoat={0.9} clearcoatRoughness={0.18} transparent opacity={0.86} />
      </mesh>
      <mesh scale={1.055}>
        <icosahedronGeometry args={[0.82, 2]} />
        <meshBasicMaterial color="#c5cbff" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[0.64, 0.28, 0.22]}>
        <torusGeometry args={[1.12, 0.009, 8, 128]} />
        <meshBasicMaterial color="#9aa8ff" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[1.12, -0.42, 0.82]}>
        <torusGeometry args={[1.36, 0.008, 8, 128]} />
        <meshBasicMaterial color="#94d4c0" transparent opacity={0.64} />
      </mesh>
      <mesh rotation={[0.08, 0.96, -0.72]}>
        <torusGeometry args={[1.55, 0.006, 8, 128]} />
        <meshBasicMaterial color="#6678dd" transparent opacity={0.42} />
      </mesh>
      {[
        [-1.22, 0.34, 0.24],
        [0.96, 0.92, 0.24],
        [1.34, -0.38, -0.1],
        [-0.58, -1.2, 0.14],
        [0.02, 0.12, 1.15],
      ].map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]}>
          <sphereGeometry args={[index === 4 ? 0.075 : 0.055, 18, 18]} />
          <meshStandardMaterial color={index % 2 ? "#9aa8ff" : "#94d4c0"} emissive={index % 2 ? "#3649aa" : "#286f63"} emissiveIntensity={0.65} roughness={0.26} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene3D() {
  return (
    <SceneCanvas fallback={<StaticSignal />} className="hero-scene" cameraZ={5.2}>
      <Suspense fallback={null}><SignalForm /></Suspense>
    </SceneCanvas>
  );
}
