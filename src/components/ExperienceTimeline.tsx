import { experience } from "../data";
import { Reveal } from "./Reveal";

export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  const items = compact ? experience.slice(0, 3) : experience;
  return (
    <div className={`timeline ${compact ? "timeline--compact" : ""}`}>
      {items.map((item, index) => (
        <Reveal className="timeline-item" delay={index * 45} key={`${item.company}-${item.period}`}>
          <span className="timeline-marker" aria-hidden="true" />
          <div className="timeline-item__meta">
            <span>{item.period}</span>
            <span>{item.location}</span>
          </div>
          <div className="timeline-item__content">
            {item.marks && item.marks.length > 0 && (
              <div className={`timeline-item__marks ${item.marks.length > 1 ? "timeline-item__marks--stack" : ""}`}>
                {item.marks.map((mark) => (
                  <img
                    key={mark.src}
                    className={`timeline-item__mark ${mark.tone === "dark" ? "timeline-item__mark--dark" : ""} ${mark.padded ? "timeline-item__mark--padded" : ""}`.trim()}
                    src={mark.src}
                    alt={`${mark.alt} logo`}
                    title={mark.alt}
                    width={46}
                    height={46}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            )}
            <div>
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-detail">{item.detail}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
