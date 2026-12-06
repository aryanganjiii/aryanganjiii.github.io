import type { Project } from "../data";
import { CaptainOrcaWorkflow } from "./CaptainOrcaWorkflow";
import { DeviceShowcase } from "./DeviceShowcase";
import { ArrowUpRight } from "./Icons";

export function ProjectVisual({
  project,
  compact = false,
  reversed = false,
  interactive = false,
}: {
  project: Project;
  compact?: boolean;
  reversed?: boolean;
  interactive?: boolean;
}) {
  const isOrbit = project.showcase.layout === "orbit";

  return (
    <div
      className={`project-visual project-visual--${project.slug} ${compact ? "is-compact" : ""} ${
        !isOrbit ? "project-visual--devices" : compact ? "project-visual--workflow" : ""
      }`}
      data-cursor="label"
      data-cursor-label={isOrbit ? "TRACE FLOW" : "ORBIT 3D"}
    >
      {isOrbit ? (
        compact ? (
          <CaptainOrcaWorkflow compact />
        ) : (
          <div className="visual-orbit" aria-hidden="true">
            <div className="visual-orbit__ring visual-orbit__ring--one" />
            <div className="visual-orbit__ring visual-orbit__ring--two" />
            <div className="visual-orbit__core"><span>CO</span></div>
            <i className="visual-point visual-point--one" />
            <i className="visual-point visual-point--two" />
            <i className="visual-point visual-point--three" />
            <i className="visual-point visual-point--four" />
            <span className="visual-label visual-label--one">intent</span>
            <span className="visual-label visual-label--two">retrieve</span>
            <span className="visual-label visual-label--three">recommend</span>
          </div>
        )
      ) : (
        <DeviceShowcase project={project} compact={compact} reversed={reversed} interactive={interactive} />
      )}
      {!compact && isOrbit && (
        <a className="visual-open" href={`/work/${project.slug}`} aria-label={`Open ${project.name} case study`}>
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
