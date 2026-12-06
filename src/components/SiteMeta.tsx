import { useEffect } from "react";
import { profile } from "../data";

export function SiteMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    const siteBase = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, "");
    const setMeta = (selector: string, content: string, attribute = "content") => {
      let node = document.head.querySelector<HTMLMetaElement>(selector);
      if (!node) {
        node = document.createElement("meta");
        const [, key, value] = selector.match(/\[(name|property)="([^"]+)"\]/) ?? [];
        if (key && value) node.setAttribute(key, value);
        document.head.appendChild(node);
      }
      node.setAttribute(attribute, content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', `${siteBase}${window.location.pathname}`);
    setMeta('meta[property="og:image"]', `${siteBase}/og-image.svg`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${siteBase}${window.location.pathname}`;

    const person = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title,
      description,
      url: siteBase,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Tehran", addressCountry: "IR" },
      sameAs: [profile.linkedin],
    };
    let structuredData = document.head.querySelector<HTMLScriptElement>('script[data-person-schema="true"]');
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.type = "application/ld+json";
      structuredData.dataset.personSchema = "true";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify(person);
  }, [description, title]);

  return null;
}
