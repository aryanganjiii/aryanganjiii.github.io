import type { Project } from "../data";
import { ArrowUpRight } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reversed = index % 2 === 1;

  return (
    <article className={`project-card project-card--${project.slug} ${reversed ? "project-card--reversed" : ""}`}>
      <a
        className="project-card__visual-link"
        href={`/work/${project.slug}`}
        aria-label={`View ${project.name} case study`}
        data-cursor="label"
        data-cursor-label={project.slug === "captainorca" ? "TRACE FLOW" : "ORBIT 3D"}
      >
        <ProjectVisual project={project} compact reversed={reversed} />
      </a>
      <div className="project-card__body">
        <div className="project-card__topline">
          <span className="eyebrow">0{index + 1} / {project.cardLabel}</span>
          <span className="project-card__period">{project.period}</span>
        </div>
        <div className="project-card__main">
          <div>
            <p className="project-card__category">{project.category}</p>
            <h3>
              <a href={`/work/${project.slug}`} data-cursor="label" data-cursor-label="VIEW">
                {project.name}
              </a>
            </h3>
          </div>
          <a
            className="text-link"
            href={`/work/${project.slug}`}
            data-cursor="label"
            data-cursor-label="VIEW"
          >
            Case study <ArrowUpRight />
          </a>
        </div>
        <p className="project-card__summary">{project.summary}</p>
        {project.metrics.length > 0 && (
          <div className="project-metrics" aria-label={`${project.name} highlights`}>
            {project.metrics.map((metric) => (
              <div key={metric.label} className="project-metric">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className="tag-list" aria-label={`${project.name} capabilities`}>
          {project.capabilities.slice(0, 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}
