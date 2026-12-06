import type { ReactNode } from "react";
import { profile } from "../data";
import { ArrowUpRight, LinkedInIcon } from "./Icons";
import { Navigation } from "./Navigation";

export function SiteLayout({ children, active = "" }: { children: ReactNode; active?: string }) {
  return (
    <>
      <Navigation active={active} />
      {children}
      <footer className="site-footer">
        <div className="container site-footer__top">
          <a className="footer-wordmark" href="/">Arian Ganji<span>®</span></a>
          <p>Designing intelligent experiences.<br />Engineering them into reality.</p>
          <div className="footer-links">
            <a href={`mailto:${profile.email}`}>Email <ArrowUpRight /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <LinkedInIcon /></a>
          </div>
        </div>
        <div className="container site-footer__bottom">
          <span>© {new Date().getFullYear()} Arian Ganji</span>
          <span>Tehran, Iran · {profile.title}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
