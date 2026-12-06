import { useState } from "react";
import { profile } from "../data";
import { ArrowUpRight, CopyIcon, LinkedInIcon } from "../components/Icons";
import { SiteLayout } from "../components/SiteLayout";

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <SiteLayout active="Contact">
      <main id="top" className="page-main contact-page">
        <section className="contact-page__hero container">
          <div className="contact-page__copy">
            <p className="eyebrow">CONTACT / TEHRAN, IRAN</p>
            <h1>Let’s make<br /><em>something useful.</em></h1>
            <p className="page-hero__lead">For conversations about AI experience design, product work, or software engineering, email is the simplest way to reach me.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight /></a>
            <div className="contact-actions">
              <button className="button button--primary" type="button" onClick={copyEmail}>
                <CopyIcon /> {copied ? "Email copied" : "Copy email"}
              </button>
              <a className="button button--outline" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn <ArrowUpRight /></a>
            </div>
            <span className="copy-status" aria-live="polite">{copied ? "Email copied to clipboard." : ""}</span>
          </div>
          <div className="contact-art" aria-hidden="true">
            <div className="contact-art__orbit contact-art__orbit--1" />
            <div className="contact-art__orbit contact-art__orbit--2" />
            <div className="contact-art__orbit contact-art__orbit--3" />
            <div className="contact-art__core">AG</div>
            <span className="contact-art__node contact-art__node--1" />
            <span className="contact-art__node contact-art__node--2" />
            <span className="contact-art__node contact-art__node--3" />
            <span className="contact-art__caption">A SIGNAL, A CONVERSATION</span>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
