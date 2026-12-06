# Arian Ganji Portfolio

An editorial React + TypeScript portfolio for **Arian Ganji — AI Experience Designer & Software Engineer**.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Each case study has a direct route under `/work/`, and `vercel.json` provides a single-page fallback for static deployment.

## Quality commands

```bash
npm run typecheck
npm run lint
npm run build
```

The production build type-checks and lints before bundling. Set both `VITE_SITE_URL` and `SITE_URL` to the confirmed public domain when preparing a deployment; the post-build script then creates an absolute sitemap and matching robots directive. No website has been deployed.

## Content and assets

- Update project summaries, verified roles, skills, career history, and education in `src/data.ts`.
- Update case-study narrative in `src/pages/CaseStudy.tsx`.
- The resume page is a web view with a **Print / Save as PDF** action; choose “Save as PDF” in the browser print dialog.
- The supplied raw screenshot archive is in ignored `review-assets/`. Several screenshots contain real employee, resident, health, financial, or operational details. They are not served from `public/`. Replace the visual evidence placeholders only with approved, sanitized exports.
- The CaptainOrca page uses a reconstructed portfolio demo. Its disclosure is part of the interface; sample property records and responses are simulated, and no AI service or live data source is connected.
- This project has no backend, fake contact form, analytics, or external AI calls.

## Pre-publication items

Review `ASSET_REQUESTS.md` for the outstanding screenshot exports, CaptainOrca architecture and evaluation questions, project mapping, contact permissions, and domain. The resume’s phone number is not included in the site pending explicit public-use confirmation.
