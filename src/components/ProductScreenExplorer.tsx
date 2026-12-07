import { useEffect, useState } from "react";
import type { ProductScreen, Project } from "../data";
import { warmImages } from "../utils/imagePreload";
import { DeviceShowcase } from "./DeviceShowcase";
import { CloseIcon } from "./Icons";

export function ProductScreenExplorer({ project }: { project: Project }) {
  const { showcase } = project;
  const mobileList = showcase.screens.filter((item) => item.device === "iphone");
  const desktopList = showcase.screens.filter((item) => item.device === "macbook");

  const [activeDesktopId, setActiveDesktopId] = useState<string | undefined>(
    showcase.defaultDesktopId ?? desktopList[0]?.id,
  );
  const [activeMobileId, setActiveMobileId] = useState<string | undefined>(
    showcase.defaultMobileIds?.[0] ?? mobileList[0]?.id,
  );
  const [lightboxScreen, setLightboxScreen] = useState<ProductScreen | null>(null);

  useEffect(() => {
    setActiveDesktopId(showcase.defaultDesktopId ?? desktopList[0]?.id);
    setActiveMobileId(showcase.defaultMobileIds?.[0] ?? mobileList[0]?.id);
    setLightboxScreen(null);
    warmImages(showcase.screens.map((item) => item.src));
  }, [project.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!lightboxScreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxScreen(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxScreen]);

  const activeMobileIds = (() => {
    if (showcase.layout === "dual-iphone") {
      const primary = activeMobileId ?? mobileList[0]?.id;
      const secondary = mobileList.find((item) => item.id !== primary)?.id;
      return [primary, secondary].filter((id): id is string => Boolean(id));
    }
    return activeMobileId ? [activeMobileId] : undefined;
  })();

  const activeScreenObj =
    showcase.screens.find((item) => item.id === activeMobileId) ??
    showcase.screens.find((item) => item.id === activeDesktopId) ??
    showcase.screens[0];

  return (
    <div className="screen-explorer">
      <div className="screen-explorer__stage">
        <div className={`project-visual project-visual--${project.slug} project-visual--devices project-visual--stage`}>
          <DeviceShowcase
            project={project}
            interactive
            desktopScreenId={activeDesktopId}
            mobileScreenIds={activeMobileIds}
          />
        </div>

        <div className="screen-explorer__bar">
          <div className="screen-explorer__tabs" role="tablist" aria-label={`${project.name} interactive screens`}>
            {showcase.screens.map((screen) => {
              const isSelected =
                screen.device === "macbook"
                  ? activeDesktopId === screen.id && showcase.layout !== "macbook-iphone"
                  : activeMobileId === screen.id;
              const isActiveOnStage =
                (screen.device === "macbook" && activeDesktopId === screen.id) ||
                (screen.device === "iphone" && activeMobileId === screen.id);

              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected || isActiveOnStage}
                  className={`screen-tab ${isActiveOnStage ? "is-active" : ""}`}
                  onClick={() => {
                    if (screen.device === "macbook") {
                      setActiveDesktopId(screen.id);
                    } else {
                      setActiveMobileId(screen.id);
                    }
                  }}
                >
                  <span className="screen-tab__device">{screen.device === "macbook" ? "MacBook" : "iPhone"}</span>
                  <span>{screen.label}</span>
                </button>
              );
            })}
          </div>
          {activeScreenObj && (
            <p className="screen-explorer__caption">
              <strong>{activeScreenObj.label}:</strong> {activeScreenObj.caption}
            </p>
          )}
        </div>
      </div>

      <div className="screen-gallery">
        {showcase.screens.map((screen) => (
          <button
            key={screen.id}
            type="button"
            className={`screen-gallery__card screen-gallery__card--${screen.device}`}
            data-cursor="label"
            data-cursor-label="INSPECT"
            onClick={() => setLightboxScreen(screen)}
            aria-label={`Inspect ${screen.label} full screen`}
          >
            <div className={`screen-gallery__thumb screen-gallery__thumb--${screen.theme ?? "light"}`}>
              <img src={screen.src} alt={screen.label} loading="lazy" decoding="async" />
              <span className="screen-gallery__badge">
                {screen.device === "macbook" ? "MacBook · Web" : "iPhone · Mobile"}
              </span>
            </div>
            <div className="screen-gallery__meta">
              <h3>{screen.label}</h3>
              <p>{screen.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxScreen && (
        <div
          className="screen-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxScreen.label}
          onClick={() => setLightboxScreen(null)}
        >
          <div className="screen-lightbox__panel" onClick={(event) => event.stopPropagation()}>
            <div className="screen-lightbox__header">
              <div>
                <span className="eyebrow">
                  {project.name} · {lightboxScreen.device === "macbook" ? "MACBOOK VIEW" : "IPHONE VIEW"}
                </span>
                <h3>{lightboxScreen.label}</h3>
              </div>
              <button
                type="button"
                className="screen-lightbox__close"
                aria-label="Close full-screen preview"
                onClick={() => setLightboxScreen(null)}
              >
                <CloseIcon />
              </button>
            </div>
            <div className={`screen-lightbox__body screen-lightbox__body--${lightboxScreen.device}`}>
              <img src={lightboxScreen.src} alt={lightboxScreen.label} decoding="async" />
            </div>
            <p className="screen-lightbox__caption">{lightboxScreen.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
