import { useState } from "react";
import { CloseIcon, MenuIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Navigation({ active = "" }: { active?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-link" href="/" aria-label="Arian Ganji home">
          <strong className="brand-signature">Arian Ganji</strong>
          <small className="brand-roles">
            <span>AI Experience Designer</span>
            <span className="brand-roles__sep" aria-hidden="true">·</span>
            <span>Senior AI Engineer</span>
          </small>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav ${open ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {links.map((link) => {
            const label = link.href === "/#work" ? "Work" : link.label;
            return (
              <a
                key={link.href}
                href={link.href}
                className={active === label ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            );
          })}
          <ThemeToggle />
          <a
            className="nav-cta"
            href="mailto:aryanganji2003@gmail.com"
            data-cursor="label"
            data-cursor-label="EMAIL"
          >
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
