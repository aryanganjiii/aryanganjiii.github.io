export function ArtisticPortrait({
  variant = "home",
  caption = "ARIAN GANJI · TEHRAN, IRAN",
}: {
  variant?: "home" | "about";
  caption?: string;
}) {
  return (
    <figure className={`artistic-portrait artistic-portrait--${variant}`}>
      <div className="artistic-portrait__aura" aria-hidden="true" />
      <div className="artistic-portrait__ring" aria-hidden="true" />
      <div className="artistic-portrait__stage">
        <img
          src="/assets/arian-ganji-portrait-cutout.png"
          alt="Arian Ganji — AI Experience Designer & Senior AI Engineer"
          loading={variant === "about" ? "eager" : "lazy"}
        />
      </div>
      <figcaption className="artistic-portrait__meta">
        <span className="artistic-portrait__tick" aria-hidden="true" />
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
