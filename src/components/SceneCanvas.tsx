import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  } catch {
    return false;
  }
}

export function SceneCanvas({
  children,
  fallback,
  className = "",
  cameraZ = 5,
}: {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  cameraZ?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.matchMedia("(max-width: 720px)").matches;
    if (reduced || compact || !webglAvailable()) return;

    setWebgl(true);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scene-canvas ${className}`.trim()} aria-hidden="true">
      {webgl ? (
        <Canvas
          fallback={fallback}
          dpr={[1, 1.35]}
          frameloop={inView ? "always" : "never"}
          camera={{ position: [0, 0, cameraZ], fov: 39 }}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[4, 3, 4]} intensity={13} color="#aab5ff" />
          <pointLight position={[-4, -2, 1]} intensity={9} color="#78cdb8" />
          {children}
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
