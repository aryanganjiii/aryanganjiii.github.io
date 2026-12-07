import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ProductScreen, Project } from "../data";
import { warmImages } from "../utils/imagePreload";

const DeviceShowcase3D = lazy(() =>
  import("./DeviceShowcase3D").then((module) => ({ default: module.DeviceShowcase3D })),
);

function webgl2Available() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function DeviceShowcaseFallback({
  layout,
  desktopScreen,
  mobileScreens,
  reversed,
  eager = false,
}: {
  layout: "macbook-iphone" | "dual-iphone";
  desktopScreen?: ProductScreen;
  mobileScreens: ProductScreen[];
  reversed?: boolean;
  eager?: boolean;
}) {
  const imgLoading = eager ? "eager" : "lazy";
  if (layout === "macbook-iphone" && desktopScreen) {
    const phone = mobileScreens[0];
    return (
      <div className={`device-fallback device-fallback--combo ${reversed ? "is-reversed" : ""}`}>
        <div className="css-macbook">
          <div className="css-macbook__lid">
            <div className="css-macbook__notch" aria-hidden="true" />
            <div className="css-macbook__screen">
              <img src={desktopScreen.src} alt={desktopScreen.label} loading={imgLoading} decoding="async" />
            </div>
          </div>
          <div className="css-macbook__base" aria-hidden="true">
            <span className="css-macbook__lip" />
          </div>
        </div>
        {phone && (
          <div className={`css-iphone css-iphone--floating ${phone.theme === "dark" ? "is-dark" : ""}`}>
            {!phone.hasBuiltInStatusBar && <span className="css-iphone__island" aria-hidden="true" />}
            <div className="css-iphone__screen">
              <img src={phone.src} alt={phone.label} loading={imgLoading} decoding="async" />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`device-fallback device-fallback--dual ${reversed ? "is-reversed" : ""}`}>
      {mobileScreens.slice(0, 2).map((screen, index) => (
        <div
          key={screen.id}
          className={`css-iphone ${index === 0 ? "css-iphone--lead" : "css-iphone--back"} ${
            screen.theme === "dark" ? "is-dark" : ""
          }`}
        >
          {!screen.hasBuiltInStatusBar && <span className="css-iphone__island" aria-hidden="true" />}
          <div className="css-iphone__screen">
            <img src={screen.src} alt={screen.label} loading={imgLoading} decoding="async" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DeviceShowcase({
  project,
  compact = false,
  interactive = false,
  reversed = false,
  desktopScreenId,
  mobileScreenIds,
}: {
  project: Project;
  compact?: boolean;
  interactive?: boolean;
  reversed?: boolean;
  desktopScreenId?: string;
  mobileScreenIds?: string[];
}) {
  const { showcase } = project;
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<number>(0.5);
  const [canUseWebGL, setCanUseWebGL] = useState(false);
  const [nearView, setNearView] = useState(false);
  const [inView, setInView] = useState(false);

  const desktopScreen = useMemo(() => {
    const id = desktopScreenId ?? showcase.defaultDesktopId;
    return showcase.screens.find((item) => item.id === id && item.device === "macbook");
  }, [desktopScreenId, showcase.defaultDesktopId, showcase.screens]);

  const mobileScreens = useMemo(() => {
    const ids = mobileScreenIds ?? showcase.defaultMobileIds ?? [];
    const matched = ids
      .map((id) => showcase.screens.find((item) => item.id === id && item.device === "iphone"))
      .filter((item): item is ProductScreen => Boolean(item));
    if (matched.length > 0) return matched;
    return showcase.screens.filter((item) => item.device === "iphone").slice(0, 2);
  }, [mobileScreenIds, showcase.defaultMobileIds, showcase.screens]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 640px)").matches;
    const supported = !reduced && !narrow && webgl2Available();
    setCanUseWebGL(supported);

    const updateScroll = () => {
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;
      const totalTravel = viewportH + rect.height;
      const progress = totalTravel > 0 ? (viewportH - rect.top) / totalTravel : 0.5;
      const clamped = Math.max(0, Math.min(1, progress));
      scrollRef.current = clamped;
      // Also expose CSS custom property for subtle scroll parallax on CSS fallback
      node.style.setProperty("--scroll-p", clamped.toFixed(4));
    };

    updateScroll();

    const initialRect = node.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (initialRect.top < vh + 650 && initialRect.bottom > -650) {
      setNearView(true);
    }
    if (initialRect.top < vh + 120 && initialRect.bottom > -120) {
      setInView(true);
    }

    const mountObserver = new IntersectionObserver(
      ([entry]) => setNearView(entry.isIntersecting),
      { rootMargin: "650px 0px", threshold: 0 },
    );
    const frameObserver = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.02 },
    );

    mountObserver.observe(node);
    frameObserver.observe(node);

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      mountObserver.disconnect();
      frameObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!nearView) return;
    const urls = [desktopScreen?.src, ...mobileScreens.map((s) => s.src)].filter(
      (src): src is string => Boolean(src),
    );
    warmImages(urls);
  }, [desktopScreen, mobileScreens, nearView]);

  if (showcase.layout === "orbit") {
    return null;
  }

  const fallback = (
    <DeviceShowcaseFallback
      layout={showcase.layout}
      desktopScreen={desktopScreen}
      mobileScreens={mobileScreens}
      reversed={reversed}
      eager={nearView}
    />
  );

  const deviceBadge =
    showcase.layout === "macbook-iphone" ? "MACBOOK + IPHONE · 3D" : "DUAL IPHONE · 3D";

  return (
    <div
      ref={containerRef}
      className={`device-showcase device-showcase--${showcase.layout} ${compact ? "is-compact" : "is-stage"}`}
    >
      <div className="device-showcase__hud" aria-hidden="true">
        <span className="device-showcase__pill">{deviceBadge}</span>
        {!compact && <span className="device-showcase__hint">SCROLL TO ORBIT</span>}
      </div>

      {canUseWebGL && nearView ? (
        <Suspense fallback={fallback}>
          <DeviceShowcase3D
            showcase={showcase}
            desktopScreen={desktopScreen}
            mobileScreens={mobileScreens}
            scrollRef={scrollRef}
            inView={inView}
            interactive={interactive}
            reversed={reversed}
          />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
