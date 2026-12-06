import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const routes = [
  "/",
  "/about",
  "/resume",
  "/contact",
  "/work/captainorca",
  "/work/smart-hse",
  "/work/smart-pro",
  "/work/pejixfit",
  "/work/tavano",
  "/work/tavano-pay",
];

// Prepare static hosting files for GitHub Pages (SPA route 200 OK + 404 fallback + no Jekyll)
const indexHtml = resolve("dist/index.html");
await writeFile(resolve("dist/.nojekyll"), "", "utf8");
await copyFile(indexHtml, resolve("dist/404.html"));

for (const route of routes) {
  if (route === "/") continue;
  const routeDir = resolve("dist", route.replace(/^\/+/, ""));
  await mkdir(routeDir, { recursive: true });
  await copyFile(indexHtml, resolve(routeDir, "index.html"));
}

const configuredSite = process.env.SITE_URL?.trim();
if (!configuredSite) {
  console.warn("SITE_URL is unset; the build is ready for local review, but an absolute sitemap is skipped until the public domain is confirmed.");
  process.exit(0);
}

const site = new URL(configuredSite);
if (!site.protocol.startsWith("http")) {
  throw new Error("SITE_URL must start with http:// or https://");
}

const origin = site.origin.replace(/\/$/, "");
const entries = routes.map((route) => `  <url><loc>${origin}${route}</loc></url>`).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
await writeFile(resolve("dist/sitemap.xml"), sitemap, "utf8");

const robots = `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`;
await writeFile(resolve("dist/robots.txt"), robots, "utf8");
console.log(`Generated sitemap and robots.txt for ${origin}`);
