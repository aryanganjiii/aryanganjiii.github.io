import { useMemo } from "react";
import { projects, type Project, profile } from "../data";
import { CaptainOrcaWorkflow } from "../components/CaptainOrcaWorkflow";
import { DeferredArchitectureVisualizer } from "../components/DeferredArchitectureVisualizer";
import { ArrowDown, ArrowRight, ArrowUpRight } from "../components/Icons";
import { DiscoveryDemo } from "../components/DiscoveryDemo";
import { ProductScreenExplorer } from "../components/ProductScreenExplorer";
import { ProjectVisual } from "../components/ProjectVisual";
import { Reveal } from "../components/Reveal";
import { SiteLayout } from "../components/SiteLayout";

function CaseStudyNav({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="case-study-nav container">
      <a href={`/work/${previous.slug}`}><span>← Previous</span><strong>{previous.name}</strong></a>
      <a href={`/work/${next.slug}`}><span>Next case study →</span><strong>{next.name}</strong></a>
    </div>
  );
}

function CaptainOrcaCaseStudy({ project }: { project: Project }) {
  return (
    <SiteLayout active="Work">
      <main id="top" className="case-study case-study--captainorca">
        <section className="case-hero container">
          <div className="case-hero__copy">
            <a className="back-link" href="/#work">← Selected work</a>
            <p className="eyebrow">AI-ASSISTED PROPERTY DISCOVERY · TORONTO</p>
            <h1>Discovery that<br /><em>starts with a conversation.</em></h1>
            <p className="case-hero__lead">CaptainOrca was a modular AI agent, integrated into client websites with a presentation layer tailored to each client. It translated natural-language property needs into ranked recommendations.</p>
            <div className="case-meta-grid">
              <div><span>ROLE</span><strong>{project.role}</strong></div>
              <div><span>ORGANIZATION</span><strong>{project.organization}</strong></div>
              <div><span>PERIOD</span><strong>{project.period}</strong></div>
              <div><span>PRODUCT MODEL</span><strong>Modular agent · Client-embedded</strong></div>
            </div>
            <a className="text-link" href="#architecture">Explore the system <ArrowDown /></a>
          </div>
          <div className="case-hero__visual">
            <ProjectVisual project={project} />
            <span className="case-hero__visual-note">ABSTRACT SYSTEM FORM · NOT A HISTORICAL SCREEN</span>
          </div>
        </section>

        <section className="case-disclosure container" role="note">
          <span className="case-disclosure__badge">RECONSTRUCTED</span>
          <p>There are no original product screenshots. This case study pairs an illustrative architecture map with a reconstructed portfolio demo; it does not represent a historical client interface.</p>
        </section>

        <section className="case-overview section container">
          <div className="case-overview__label"><p className="eyebrow">OVERVIEW</p><h2>Understand the need.<br /><em>Adapt the experience.</em></h2></div>
          <div className="case-overview__copy">
            <p>Users express property needs naturally; CaptainOrca structures intent, retrieves grounded matches, and renders natively inside each client website’s visual system.</p>
            <div className="case-metrics-strip" aria-label="CaptainOrca highlights">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="case-metric-box">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="tag-list">{project.capabilities.map((capability) => <span className="tag" key={capability}>{capability}</span>)}</div>
          </div>
        </section>

        <section className="workflow-section" id="workflow">
          <div className="container">
            <Reveal className="section-heading section-heading--dark">
              <div><p className="eyebrow">ANIMATED AGENTIC PIPELINE</p><h2>From natural language<br /><em>to grounded ranking.</em></h2></div>
              <p className="section-intro">Select a scenario or stage to trace how queries move through Multi-LLM routing, RAG + MCP tools, and guardrails.</p>
            </Reveal>
            <CaptainOrcaWorkflow />
          </div>
        </section>

        <section className="architecture-section" id="architecture">
          <div className="container">
            <Reveal className="section-heading section-heading--dark">
              <div><p className="eyebrow">MODULAR AI EXPERIENCE</p><h2>Same intelligence.<br /><em>Different surfaces.</em></h2></div>
              <p className="section-intro">Select a node to inspect how a module relates to the overall discovery idea. This interactive map is illustrative; exact module relationships and shipped scope need Arian’s confirmation.</p>
            </Reveal>
            <div className="architecture-verification" role="note"><span className="verification-dot" /> Draft architecture map · module relationships under review</div>
            <DeferredArchitectureVisualizer />
            <div className="architecture-flow" aria-label="Illustrative discovery flow">
              <span>Natural-language need</span><ArrowRight /><span>Intent & retrieval</span><ArrowRight /><span>Ranked recommendations</span><ArrowRight /><span>Client-specific UI</span>
            </div>
          </div>
        </section>

        <section className="section container case-approach">
          <Reveal className="section-heading section-heading--compact">
            <div><p className="eyebrow">MY CONTRIBUTION</p><h2>From early flows<br /><em>to a working interface.</em></h2></div>
            <p className="section-intro">The resume identifies ownership across sketches, flows, UI/UX, frontend direction, and the interactive React experience.</p>
          </Reveal>
          <div className="contribution-list">
            <article><span>01</span><div><h3>Frame the discovery experience</h3><p>Owned product sketches and user flows for a conversational real-estate discovery assistant.</p></div></article>
            <article><span>02</span><div><h3>Design and direct the interface</h3><p>Shaped UI/UX and frontend direction for a client-adaptable experience.</p></div></article>
            <article><span>03</span><div><h3>Refine the system behavior</h3><p>Worked on retrieval, MCP tool calling, guardrails, prompt evaluation, and fallback behavior to improve relevance and reduce unreliable responses.</p></div></article>
          </div>
          {import.meta.env.DEV && (
            <div className="draft-fact-note" role="note">
              <strong>Publication check:</strong> the résumé reports approximately 90% property-matching accuracy in internal user-intent evaluations. The methodology and permission to publish are still awaiting confirmation, so the metric is intentionally omitted from public-facing copy.
            </div>
          )}
        </section>

        <section className="section section--soft">
          <div className="container">
            <DiscoveryDemo />
          </div>
        </section>

        <section className="section container case-limits">
          <Reveal className="section-heading section-heading--compact">
            <div><p className="eyebrow">WHAT THIS DEMO IS — AND ISN’T</p><h2>Clear about the<br /><em>reconstruction.</em></h2></div>
          </Reveal>
          <div className="limits-grid">
            <div><span>01 / ORIGIN</span><h3>Original solution</h3><p>A modular agent deployed within client-specific websites. No single original CaptainOrca UI is presented here.</p></div>
            <div><span>02 / PORTFOLIO</span><h3>Illustrative concepts</h3><p>The three interface styles were made for this portfolio to show how a shared agent concept could adapt; they are not historical client implementations.</p></div>
            <div><span>03 / DATA</span><h3>Simulated sample</h3><p>The Toronto listings, prices, explanations, and sample responses are invented demo data. No live listings or AI service are connected.</p></div>
          </div>
        </section>

        <section className="contact-banner container">
          <div className="contact-banner__inner">
            <div><p className="eyebrow">NEXT</p><h2>Explore another<br /><em>product story.</em></h2></div>
            <a className="button button--light" href="/work/smart-hse">Smart HSE <ArrowUpRight /></a>
            <span className="contact-banner__orb" aria-hidden="true" />
          </div>
        </section>
        <CaseStudyNav project={project} />
      </main>
    </SiteLayout>
  );
}

function GenericCaseStudy({ project }: { project: Project }) {
  const copy = useMemo(() => {
    switch (project.slug) {
      case "smart-hse":
        return {
          headline: "Making safety signals easier to act on.",
          context: "AI + IoT industrial safety platform deployed on-site at Golgohar Steel in Kerman, bringing live SOS alerts, attendance, and employee vitals into one operator view.",
          contribution: [
            "Led on-site factory AI + IoT integration and cross-functional delivery as Team Lead.",
            "Shaped operator and management decision-support views for rapid SOS & health triage.",
            "Coordinated enterprise rollouts, post-deployment monitoring, and release versioning.",
          ],
          draftMetric: "40–50% fewer reported unplanned incidents and ~50% less weekly manual reporting.",
        };
      case "smart-pro":
        return {
          headline: "Turn industrial predictions into operator decisions.",
          context: "Industrial analytics platform deployed on-site for high-cost production lines, pairing predicted-vs-actual KPIs with equipment time-series telemetry.",
          contribution: [
            "Led on-site AI & IoT integration translating plant KPIs into clear operator dashboards.",
            "Built forecasting and anomaly-detection views for real-time production decisions.",
            "Aligned AI, engineering, design, and plant operations across enterprise releases.",
          ],
          draftMetric: "3–5% efficiency improvement on high-cost production lines.",
        };
      case "pejixfit":
        return {
          headline: "A fitness product shaped around personal goals.",
          context: "Independent dark-mode web landing and mobile PWA combining custom coaching programs with conversational AI body-composition analysis.",
          contribution: [
            "Owned product flows, dark-mode UI/UX, and conversational AI body-analysis views.",
            "Designed visual region-mapping reports and member progress tracking.",
            "Engineered responsive React and TypeScript interfaces for web and mobile PWA.",
          ],
          draftMetric: "End-to-end independent web and mobile PWA.",
        };
      case "tavano-pay":
        return {
          headline: "Care-home billing, made transparent.",
          context: "Dedicated financial PWA in the Tavano ecosystem for monthly collection rates, resident balances, family online payments, and printable ledgers.",
          contribution: [
            "Designed end-to-end fintech UX for collection tracking and overdue triage.",
            "Built a crisp fintech design system optimized for fast mobile scanning.",
            "Engineered responsive React/TypeScript views for balances and billing statements.",
          ],
          draftMetric: "Financial PWA module for care-home operations.",
        };
      default:
        return {
          headline: "Care operations, shaped into a digital product.",
          context: "Unified care-home platform pairing a web landing experience with a mobile operations PWA for staff shifts, resident attendance, and digital medication cardexes.",
          contribution: [
            "Designed Tavano’s web platform, shift workflows, and digital medication cardex.",
            "Translated daily nursing and admin needs into clear mobile-first UI flows.",
            "Built responsive React and TypeScript interfaces across web and PWA.",
          ],
          draftMetric: "Paired with Tavano Pay for integrated care-home operations.",
        };
    }
  }, [project.slug]);

  return (
    <SiteLayout active="Work">
      <main id="top" className={`case-study case-study--${project.slug}`}>
        <section className="case-hero case-hero--generic container">
          <div className="case-hero__copy">
            <a className="back-link" href="/#work">← Selected work</a>
            <p className="eyebrow">{project.category}</p>
            <h1>{copy.headline}</h1>
            <p className="case-hero__lead">{project.summary}</p>
            <div className="case-meta-grid">
              <div><span>ROLE</span><strong>{project.role}</strong></div>
              <div><span>ORGANIZATION</span><strong>{project.organization}</strong></div>
              <div><span>PERIOD</span><strong>{project.period}</strong></div>
              <div><span>FOCUS</span><strong>{project.capabilities.slice(0, 2).join(" · ")}</strong></div>
            </div>
          </div>
          <div className="case-hero__visual">
            <ProjectVisual project={project} interactive />
            <span className="case-hero__visual-note">INTERACTIVE 3D DEVICE PREVIEW · SCROLL TO ORBIT</span>
          </div>
        </section>

        <section className="case-overview section container">
          <div className="case-overview__label"><p className="eyebrow">CONTEXT &amp; OUTCOMES</p><h2>Complex work,<br /><em>made clearer.</em></h2></div>
          <div className="case-overview__copy">
            <p>{copy.context}</p>
            <div className="case-metrics-strip" aria-label={`${project.name} outcomes and highlights`}>
              {project.metrics.map((metric) => (
                <div key={metric.label} className="case-metric-box">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="tag-list">{project.capabilities.map((capability) => <span className="tag" key={capability}>{capability}</span>)}</div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="container contribution-section">
            <div className="section-heading section-heading--compact">
              <div><p className="eyebrow">ROLE & CONTRIBUTION</p><h2>Work that spans<br /><em>product and system.</em></h2></div>
            </div>
            <div className="contribution-list">
              {copy.contribution.map((item, index) => (
                <article key={item}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{index === 0 ? "The product context" : index === 1 ? "The experience focus" : "Delivery and collaboration"}</h3><p>{item}</p></div></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container evidence-section" id="screens">
          <div className="section-heading section-heading--compact">
            <div><p className="eyebrow">PRODUCT SHOWCASE</p><h2>Real interfaces,<br /><em>in spatial context.</em></h2></div>
            <p className="section-intro">Scroll to orbit the 3D hardware, switch live between product screens, or select any screen card below to inspect it full size.</p>
          </div>
          <ProductScreenExplorer project={project} />
          <p className="evidence-footnote"><span aria-hidden="true">↳</span> {project.evidenceNote}</p>
        </section>

        <section className="contact-banner container">
          <div className="contact-banner__inner">
            <div><p className="eyebrow">NEXT</p><h2>Continue the<br /><em>conversation.</em></h2></div>
            <a className="button button--light" href={`mailto:${profile.email}`}>Contact Arian <ArrowUpRight /></a>
            <span className="contact-banner__orb" aria-hidden="true" />
          </div>
        </section>
        <CaseStudyNav project={project} />
      </main>
    </SiteLayout>
  );
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return <NotFoundCase />;
  }
  return project.slug === "captainorca" ? <CaptainOrcaCaseStudy project={project} /> : <GenericCaseStudy project={project} />;
}

function NotFoundCase() {
  return (
    <SiteLayout active="Work">
      <main className="container not-found"><p className="eyebrow">CASE STUDY NOT FOUND</p><h1>This story isn’t<br /><em>in the index.</em></h1><a className="button button--primary" href="/#work">Back to selected work <ArrowRight /></a></main>
    </SiteLayout>
  );
}
