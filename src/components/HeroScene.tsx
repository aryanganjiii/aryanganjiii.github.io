import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { StaticSignal } from "./StaticSignal";

const HeroScene3D = lazy(() => import("./HeroScene3D").then((module) => ({ default: module.HeroScene3D })));

export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [loadScene, setLoadScene] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 720px)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.setTimeout(() => setLoadScene(true), 150);
        observer.disconnect();
      }
    }, { rootMargin: "120px", threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="hero-scene-wrap">
      <div className="scene-caption scene-caption--top">HUMAN INTENT</div>
      {loadScene ? <Suspense fallback={<StaticSignal />}><HeroScene3D /></Suspense> : <StaticSignal />}
      <div className="scene-caption scene-caption--bottom">
        <span>01 / CONTEXT</span>
        <span>02 / INTERACTION</span>
        <span>03 / EXPERIENCE</span>
      </div>
    </div>
  );
}
