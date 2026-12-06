import { useEffect, useRef } from "react";

function resolveCursorState(target: EventTarget | null): { mode: string; label: string } {
  if (!(target instanceof Element)) return { mode: "default", label: "" };

  if (target.closest("input, textarea, [contenteditable='true']")) {
    return { mode: "text", label: "" };
  }

  const tagged = target.closest<HTMLElement>("[data-cursor]");
  if (tagged) {
    const label = tagged.dataset.cursorLabel ?? "";
    const mode = tagged.dataset.cursor || (label ? "label" : "pointer");
    return { mode, label };
  }

  if (target.closest("a, button, [role='button'], [role='tab']")) {
    return { mode: "pointer", label: "" };
  }

  return { mode: "default", label: "" };
}

export function AnimatedCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;

    const applyState = (mode: string, label: string) => {
      ring.dataset.mode = mode;
      dot.dataset.mode = mode;
      if (labelEl.textContent !== label) {
        labelEl.textContent = label;
      }
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }

      const { mode, label } = resolveCursorState(event.target);
      applyState(mode, label);
    };

    const onDown = () => {
      ring.classList.add("is-pressed");
      dot.classList.add("is-pressed");
    };

    const onUp = () => {
      ring.classList.remove("is-pressed");
      dot.classList.remove("is-pressed");
    };

    const onLeave = () => {
      visible = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor__ring" data-mode="default">
        <span ref={labelRef} className="custom-cursor__label" />
      </div>
      <div ref={dotRef} className="custom-cursor__dot" data-mode="default" />
    </div>
  );
}
