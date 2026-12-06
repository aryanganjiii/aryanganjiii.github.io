import { lazy, Suspense, useEffect, useState } from "react";
import { profile, projects } from "./data";
import { AnimatedCursor } from "./components/AnimatedCursor";
import { ArrowRight } from "./components/Icons";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { SiteLayout } from "./components/SiteLayout";
import { SiteMeta } from "./components/SiteMeta";
import { Home } from "./pages/Home";

const AboutPage = lazy(() => import("./pages/About").then((module) => ({ default: module.AboutPage })));
const CaseStudyPage = lazy(() => import("./pages/CaseStudy").then((module) => ({ default: module.CaseStudyPage })));
const ContactPage = lazy(() => import("./pages/Contact").then((module) => ({ default: module.ContactPage })));
const ResumePage = lazy(() => import("./pages/Resume").then((module) => ({ default: module.ResumePage })));

function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

function NotFound() {
  return (
    <SiteLayout>
      <main className="container not-found">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>Not every path<br /><em>is the right one.</em></h1>
        <a className="button button--primary" href="/">Return home <ArrowRight /></a>
      </main>
    </SiteLayout>
  );
}

function routeMeta(path: string) {
  if (path === "/") return { title: `${profile.name} — ${profile.title}`, description: profile.summary };
  if (path === "/about") return { title: `About ${profile.name} — ${profile.title}`, description: profile.summary };
  if (path === "/resume") return { title: `Resume — ${profile.name}`, description: `Experience, education, and capabilities of ${profile.name}.` };
  if (path === "/contact") return { title: `Contact ${profile.name}`, description: `Contact ${profile.name}, AI Experience Designer & Senior AI Engineer in Tehran, Iran.` };
  const slug = path.split("/").filter(Boolean).at(-1);
  const project = projects.find((item) => item.slug === slug);
  if (path.startsWith("/work/") && project) return { title: `${project.name} — Case Study by ${profile.name}`, description: project.summary };
  return { title: `Page not found — ${profile.name}`, description: "The requested portfolio page could not be found." };
}

export function App() {
  const [locationKey, setLocationKey] = useState(() => ({
    path: normalizePath(window.location.pathname),
    hash: window.location.hash,
  }));

  useEffect(() => {
    const syncFromWindow = () => {
      setLocationKey({
        path: normalizePath(window.location.pathname),
        hash: window.location.hash,
      });
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") ?? "";
      if (!rawHref || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;
      if (rawHref.startsWith("#")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const nextPath = normalizePath(url.pathname);
      const nextHash = url.hash;

      if (nextPath === normalizePath(window.location.pathname)) {
        if (nextHash) {
          event.preventDefault();
          window.history.pushState({}, "", `${nextPath}${nextHash}`);
          const el = document.querySelector(nextHash);
          el?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      event.preventDefault();
      window.history.pushState({}, "", `${nextPath}${nextHash}`);
      setLocationKey({ path: nextPath, hash: nextHash });
    };

    window.addEventListener("popstate", syncFromWindow);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", syncFromWindow);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (locationKey.hash) {
      window.requestAnimationFrame(() => {
        const target = document.querySelector(locationKey.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo(0, 0);
        }
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [locationKey]);

  const { path } = locationKey;
  const meta = routeMeta(path);

  let page;
  if (path === "/") page = <Home />;
  else if (path === "/about") page = <AboutPage />;
  else if (path === "/resume") page = <ResumePage />;
  else if (path === "/contact") page = <ContactPage />;
  else if (path.startsWith("/work/")) page = <CaseStudyPage slug={path.split("/").at(-1) ?? ""} />;
  else page = <NotFound />;

  return (
    <>
      <SiteMeta title={meta.title} description={meta.description} />
      <ScrollProgressBar />
      <AnimatedCursor />
      <Suspense fallback={<div className="route-loader" role="status">Loading portfolio page…</div>}>
        <div key={path} className="page-transition">
          {page}
        </div>
      </Suspense>
    </>
  );
}
