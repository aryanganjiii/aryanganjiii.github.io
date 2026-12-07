import { useEffect } from "react";
import { experience, profile, projects } from "../data";
import { warmImages } from "../utils/imagePreload";
import { ArtisticPortrait } from "../components/ArtisticPortrait";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { HeroStudio } from "../components/HeroStudio";
import { HeroWorldMap } from "../components/HeroWorldMap";
import { ArrowDown, ArrowRight, ArrowUpRight } from "../components/Icons";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { SiteLayout } from "../components/SiteLayout";
import { TechMarquee } from "../components/TechMarquee";

const method = [
  { number: "01", title: "Frame intent", text: "Align user goals and system constraints first." },
  { number: "02", title: "Shape interaction", text: "Design clear flows, UI hierarchy, and control." },
  { number: "03", title: "Build in code", text: "Ship responsive React interfaces and AI pipelines." },
  { number: "04", title: "Evaluate live", text: "Refine prompts, retrieval, and guardrails on real behavior." },
];

export function Home() {
  useEffect(() => {
    const idleWarm = () => {
      const urls: string[] = ["/assets/arian-ganji-portrait-cutout.webp"];
      for (const item of experience.slice(0, 3)) {
        for (const mark of item.marks ?? []) {
          urls.push(mark.src);
        }
      }
      for (const project of projects) {
        const { defaultDesktopId, defaultMobileIds, screens } = project.showcase;
        const primaryIds = new Set<string>([
          ...(defaultDesktopId ? [defaultDesktopId] : []),
          ...(defaultMobileIds ?? []),
        ]);
        for (const screen of screens) {
          if (primaryIds.has(screen.id)) urls.push(screen.src);
        }
      }
      warmImages(urls);

      // On desktop with motion enabled, pre-warm the 3D showcase chunk after initial paint
      const narrow = window.matchMedia("(max-width: 640px)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!narrow && !reduced) {
        void import("../components/DeviceShowcase3D");
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(idleWarm, { timeout: 900 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(idleWarm, 220);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <SiteLayout active="Work">
      <main id="top">
        <section className="hero-section container">
          <div className="hero-copy">
            <Reveal>
              <div className="availability-pill" role="status">
                <span className="availability-pill__dot" aria-hidden="true" />
                <span>OPEN TO ROLES · TEHRAN / REMOTE</span>
              </div>
              <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> AI EXPERIENCE DESIGNER × SENIOR AI ENGINEER</p>
              <h1 className="hero-name">Arian<br /><em>Ganji.</em></h1>
              <p className="hero-statement">{profile.statement}</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#work" data-cursor="label" data-cursor-label="EXPLORE">Selected work <ArrowDown /></a>
                <a className="text-link" href="/about" data-cursor="label" data-cursor-label="ABOUT">About me <ArrowUpRight /></a>
              </div>
            </Reveal>
          </div>
          <div className="hero-visual hero-visual--studio">
            <HeroStudio />
          </div>
          <a href="#footprint" className="hero-scroll" aria-label="Scroll to global work footprint"><span>Scroll</span><ArrowDown /></a>
        </section>

        <section className="signal-strip" aria-label="Profile at a glance">
          <div className="container signal-strip__inner">
            <div><span className="signal-strip__value">~4 years</span><span className="signal-strip__label">Applied AI &amp; product</span></div>
            <div><span className="signal-strip__value">6 systems</span><span className="signal-strip__label">Agentic, industrial &amp; PWA</span></div>
            <div><span className="signal-strip__value">Design → Code</span><span className="signal-strip__label">Multi-LLM · RAG · MCP · React</span></div>
            <div className="signal-strip__location"><span className="signal-strip__pin" /> Tehran · Remote</div>
          </div>
        </section>

        <div id="footprint">
          <HeroWorldMap />
        </div>

        <TechMarquee />

        <section className="section container work-section" id="work">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK / 2023—26</p>
              <h2>Products shaped<br />around <em>real intent.</em></h2>
            </div>
            <p className="section-intro">Six shipped systems across agentic AI, industrial IoT, fitness, care-home ops, and fintech.</p>
          </Reveal>
          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 30}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="method-section">
          <div className="container">
            <Reveal className="section-heading section-heading--dark">
              <div>
                <p className="eyebrow">HOW I WORK</p>
                <h2>Design &amp; engineering,<br /><em>one loop.</em></h2>
              </div>
            </Reveal>
            <div className="method-flow">
              {method.map((step, index) => (
                <Reveal className="method-step" key={step.number} delay={index * 45}>
                  <span className="method-step__number">{step.number}</span>
                  <span className="method-step__connector" aria-hidden="true">{index < method.length - 1 ? "↗" : "↘"}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section container experience-preview">
          <Reveal className="section-heading section-heading--compact">
            <div><p className="eyebrow">EXPERIENCE</p><h2>Career <em>highlights.</em></h2></div>
            <a className="text-link" href="/about">Full resume <ArrowUpRight /></a>
          </Reveal>
          <ExperienceTimeline compact />
        </section>

        <section className="about-preview container">
          <Reveal className="about-preview__image about-preview__image--artistic">
            <ArtisticPortrait variant="home" caption="ARIAN GANJI · TEHRAN, IRAN" />
          </Reveal>
          <Reveal className="about-preview__copy" delay={80}>
            <p className="eyebrow">ABOUT ARIAN</p>
            <h2>Technical depth.<br /><em>Human clarity.</em></h2>
            <p className="about-preview__body">Wherever your team operates, I design and engineer intelligent systems tailored to real business needs — bridging applied AI with clean, intuitive interfaces.</p>
            <div className="about-preview__languages"><span>Persian <small>Native</small></span><span>English <small>Advanced</small></span></div>
            <a className="button button--outline" href="/about">More about me <ArrowRight /></a>
          </Reveal>
        </section>

        <section className="contact-banner container">
          <Reveal className="contact-banner__inner">
            <div><p className="eyebrow">LET’S TALK</p><h2>Build something<br /><em>clear &amp; intelligent.</em></h2></div>
            <a className="button button--light" href={`mailto:${profile.email}`} data-cursor="label" data-cursor-label="EMAIL">Start a conversation <ArrowUpRight /></a>
            <span className="contact-banner__orb" aria-hidden="true" />
          </Reveal>
        </section>
      </main>
    </SiteLayout>
  );
}
