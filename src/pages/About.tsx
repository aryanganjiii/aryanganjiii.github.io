import { certifications, education, profile, skillGroups } from "../data";
import { ArtisticPortrait } from "../components/ArtisticPortrait";
import { ArrowUpRight, SparkIcon } from "../components/Icons";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { Reveal } from "../components/Reveal";
import { SiteLayout } from "../components/SiteLayout";

const principles = [
  {
    number: "01",
    title: "Start with human intent",
    body: "Frame what people need before picking a model or interface.",
  },
  {
    number: "02",
    title: "Make AI behavior legible",
    body: "Surface clear reasoning, confidence, and safe fallbacks.",
  },
  {
    number: "03",
    title: "Design straight into code",
    body: "Move from flows to responsive React and evaluated AI systems.",
  },
];

export function AboutPage() {
  return (
    <SiteLayout active="About">
      <main id="top" className="page-main">
        <section className="page-hero container page-hero--about">
          <div className="page-hero__copy">
            <p className="eyebrow">ABOUT / ARIAN GANJI</p>
            <h1>Designing for<br /><em>intelligence with intent.</em></h1>
            <p className="page-hero__lead">{profile.summary}</p>
            <div className="page-hero__meta"><span>{profile.title}</span><span>{profile.location}</span></div>
          </div>
          <div className="about-portrait about-portrait--artistic">
            <ArtisticPortrait variant="about" caption="DESIGN THINKING × APPLIED AI × SOFTWARE" />
          </div>
        </section>

        <section className="section container about-story">
          <Reveal className="section-heading section-heading--compact">
            <div><p className="eyebrow">HOW I THINK</p><h2>Make the invisible<br /><em>feel understandable.</em></h2></div>
            <p className="section-intro">From machine learning to AI experience design and production delivery.</p>
          </Reveal>
          <div className="principle-grid">
            {principles.map((principle, index) => (
              <Reveal className="principle-card" delay={index * 55} key={principle.number}>
                <span className="principle-card__number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="method-section method-section--about">
          <div className="container about-method">
            <Reveal>
              <p className="eyebrow">THE THROUGH-LINE</p>
              <h2>From model<br />behavior to <em>human value.</em></h2>
              <p>I prototype with Figma, Google Stitch, Claude, Codex, and Antigravity — then ship responsive products in React, TypeScript, and Python.</p>
              <a className="text-link text-link--light" href="/work/captainorca">See the flagship case study <ArrowUpRight /></a>
            </Reveal>
            <Reveal className="about-method__visual" delay={90}>
              <div className="method-ring method-ring--a" />
              <div className="method-ring method-ring--b" />
              <div className="method-ring method-ring--c" />
              <div className="method-core"><SparkIcon /><span>HUMAN<br />INTENT</span></div>
              <span className="method-label method-label--a">DESIGN</span>
              <span className="method-label method-label--b">SYSTEM</span>
              <span className="method-label method-label--c">EXPERIENCE</span>
            </Reveal>
          </div>
        </section>

        <section className="section container about-experience">
          <Reveal className="section-heading section-heading--compact">
            <div><p className="eyebrow">CAREER</p><h2>Experience across<br /><em>AI, product, and delivery.</em></h2></div>
            <a className="text-link" href="/resume">Resume view <ArrowUpRight /></a>
          </Reveal>
          <ExperienceTimeline />
        </section>

        <section className="section section--soft">
          <div className="container skills-section">
            <Reveal className="section-heading section-heading--compact">
              <div><p className="eyebrow">CAPABILITIES</p><h2>Tools follow<br /><em>the problem.</em></h2></div>
              <p className="section-intro">A working toolkit across product definition, experience design, applied AI, and software delivery.</p>
            </Reveal>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <Reveal className="skill-group" delay={index * 45} key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section container education-section">
          <div className="section-heading section-heading--compact">
            <div><p className="eyebrow">EDUCATION & CONTINUING LEARNING</p><h2>Technical foundation,<br /><em>curious practice.</em></h2></div>
          </div>
          <div className="education-grid">
            <div className="education-list">
              {education.map((item) => (
                <article className="education-item" key={item.school}>
                  <span className="education-period">{item.period}</span>
                  <div><h3>{item.school}</h3><p>{item.program}</p></div>
                </article>
              ))}
            </div>
            <div className="certification-card">
              <p className="eyebrow">CERTIFICATIONS</p>
              <ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="language-row"><span>Persian <small>Native</small></span><span>English <small>Advanced</small></span></div>
            </div>
          </div>
        </section>

        <section className="contact-banner container">
          <div className="contact-banner__inner">
            <div><p className="eyebrow">NEXT</p><h2>Curious what we<br /><em>could make clearer?</em></h2></div>
            <a className="button button--light" href="/contact">Get in touch <ArrowUpRight /></a>
            <span className="contact-banner__orb" aria-hidden="true" />
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
