import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { StaticArchitectureVisualizer } from "./StaticArchitectureVisualizer";

const ArchitectureVisualizer = lazy(() => import("./ArchitectureVisualizer").then((module) => ({ default: module.ArchitectureVisualizer })));

export function DeferredArchitectureVisualizer() {
  const ref = useRef<HTMLDivElement>(null);
  const [load3D, setLoad3D] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 720px)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoad3D(true);
        observer.disconnect();
      }
    }, { rootMargin: "180px 0px", threshold: 0.05 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {load3D ? (
        <Suspense fallback={<StaticArchitectureVisualizer />}>
          <ArchitectureVisualizer />
        </Suspense>
      ) : <StaticArchitectureVisualizer />}
    </div>
  );
}
