import { certifications, education, experience, profile, skillGroups } from "../data";
import { ArrowUpRight } from "../components/Icons";
import { SiteLayout } from "../components/SiteLayout";

export function ResumePage() {
  return (
    <SiteLayout active="Resume">
      <main id="top" className="page-main resume-page">
        <section className="page-hero page-hero--resume container">
          <div>
            <p className="eyebrow">RESUME / {profile.name.toUpperCase()}</p>
            <h1>{profile.title}</h1>
            <p className="page-hero__lead">AI experience design and software engineering, grounded in nearly four years of applied AI and product delivery.</p>
            <div className="resume-actions">
              <button className="button button--primary" type="button" onClick={() => window.print()}>Print / Save as PDF <span aria-hidden="true">↗</span></button>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
            </div>
          </div>
          <div className="resume-contact-card">
            <span className="eyebrow">CONTACT</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a>
            <span>{profile.location}</span>
          </div>
        </section>

        <section className="section container resume-content">
          <div className="resume-section">
            <p className="eyebrow">PROFILE</p>
            <p className="resume-profile">{profile.summary}</p>
          </div>
          <div className="resume-section">
            <p className="eyebrow">EXPERIENCE</p>
            <div className="resume-experience-list">
              {experience.map((item) => (
                <article className="resume-experience" key={`${item.company}-${item.period}`}>
                  <div><span>{item.period}</span><span>{item.location}</span></div>
                  <div className="resume-experience__body">
                    {item.marks && item.marks.length > 0 && (
                      <div className={`resume-experience__marks ${item.marks.length > 1 ? "resume-experience__marks--stack" : ""}`}>
                        {item.marks.map((mark) => (
                          <img
                            key={mark.src}
                            className={`timeline-item__mark resume-experience__mark ${mark.tone === "dark" ? "timeline-item__mark--dark" : ""} ${mark.padded ? "timeline-item__mark--padded" : ""}`.trim()}
                            src={mark.src}
                            alt={`${mark.alt} logo`}
                            title={mark.alt}
                            width={42}
                            height={42}
                            loading="lazy"
                            decoding="async"
                          />
                        ))}
                      </div>
                    )}
                    <div><h2>{item.role}</h2><h3>{item.company}</h3><p>{item.detail}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="resume-lower-grid">
            <div className="resume-section">
              <p className="eyebrow">EDUCATION</p>
              {education.map((item) => <div className="resume-education" key={item.school}><h3>{item.school}</h3><p>{item.program}</p><span>{item.period}</span></div>)}
            </div>
            <div className="resume-section">
              <p className="eyebrow">CERTIFICATIONS & LANGUAGES</p>
              <ul className="resume-list">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="language-row"><span>Persian <small>Native</small></span><span>English <small>Advanced</small></span></div>
            </div>
          </div>
          <div className="resume-section">
            <p className="eyebrow">CORE SKILLS & TOOLS</p>
            <div className="resume-skills-grid">
              {skillGroups.map((group) => <div key={group.title}><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></div>)}
            </div>
          </div>
          <p className="resume-print-note">Use the button above, then choose “Save as PDF” in your browser’s print dialog. The phone number from the source résumé is omitted from this web view pending public-use confirmation.</p>
        </section>
      </main>
    </SiteLayout>
  );
}
