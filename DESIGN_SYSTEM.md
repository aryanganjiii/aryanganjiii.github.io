# Arian Ganji Portfolio — Design System

## Creative direction

**Intelligent systems × human experience.** The portfolio uses a spacious editorial grid with a restrained Swiss influence. One cobalt signal color carries navigation and action states. A darker spatial field is reserved for the signature 3D object, where several fine paths converge into a central node. The object stands for turning a person's intent into a useful digital experience; it is not a literal brain or a product screenshot.

The information flow is story-led: identity → selected evidence → working approach → experience → contact. Recruiters can identify the role, strongest projects, and evidence without waiting for animation.

## Foundation tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-background` | `#F7F7F5` | Warm editorial canvas |
| `--color-surface` | `#FFFFFF` | Cards and reading surfaces |
| `--color-ink` | `#101114` | Primary copy and dark panels |
| `--color-muted` | `#555A66` | Secondary copy |
| `--color-border` | `#E4E4E7` | Hairlines and image frames |
| `--color-accent` | `#2563EB` | Links, active states, primary actions |
| `--color-accent-soft` | `#E8EDFF` | Quiet blue surface |
| `--color-signal-mint` | `#94D4C0` | 3D scene detail only |
| `--color-danger` | `#B42318` | Errors and destructive states |

The built-in UI/UX Pro Max search returned a minimal Swiss style, a monochrome-plus-blue palette, the `Archivo` / `Space Grotesk` pairing, a spacious 4–96px spacing scale, and a story-led portfolio pattern. A second portfolio query surfaced scroll-triggered storytelling and a more raw style; the narrative pattern is retained, while the raw style is softened to fit the premium, recruiter-friendly brief.

## Typography

- **Display and headings:** Archivo, 600–700; fallback `Arial, sans-serif`.
- **Body and interface:** Space Grotesk, 400–600; fallback `Arial, sans-serif`.
- **Body baseline:** 16px with 1.5 line-height. Secondary labels stay at or above 12px.
- **Display scale:** `clamp(3rem, 7vw, 6.5rem)`; H2 `clamp(2rem, 4vw, 3.5rem)`; H3 `1.25rem`.
- Use short line lengths, generous paragraph spacing, and tabular numerals for metrics.

## Layout and spacing

- Desktop grid: 12 columns; tablet: 8; mobile: 4.
- Content max width: 1280px; text measure: 66ch.
- Spacing scale: 4, 8, 24, 32, 48, 64, and 96px.
- Use asymmetrical image and text compositions for featured work. Keep standard panels square-edged or lightly rounded; reserve larger radii for the hero scene and interactive demo.
- Mobile uses a single-column reading order, a compact navigation panel, and static visual fallbacks for 3D.

## Visual and evidence rules

- The signature visual is an abstract signal lattice made from a central faceted form, two thin orbits, and a small set of connected points.
- Product screenshots must be authentic and legible. Do not invent product interfaces, testimonials, research, client names, or outcomes.
- Reconstructed CaptainOrca interfaces must carry the exact disclosure requested in the project brief and label all property records as sample data.
- Until sanitized exports and publication permission are confirmed, the supplied project screenshots stay in `review-assets/` and are not part of the public asset directory.
- Case-study diagrams that describe unconfirmed architecture must say that the relationships are illustrative and under review.

## Motion

- Use short 300–450ms reveals and hover transitions only where they clarify hierarchy or feedback.
- No scroll hijacking, required waiting, or continuous motion on mobile.
- Observe `prefers-reduced-motion`; render the final static state and use a static SVG fallback when motion is reduced.
- Lazy-load the WebGL scene, keep device pixel ratio near 1–1.5, avoid textures and real-time shadows, and stop drawing when the scene is outside the viewport.

## Accessibility and interaction

- Text contrast target: at least 4.5:1 for normal text.
- Every action has a visible keyboard focus ring; tab order follows visual order.
- Touch targets are at least 44×44px with clear spacing.
- Use semantic headings, landmarks, descriptive image text, and live regions for demo feedback.
- Preserve browser zoom and native navigation. The interactive demo discloses that it is not connected to an AI service.

## UI/UX Pro Max checks used

- System search: `designer portfolio immersive editorial dark` and `portfolio spatial 3D dark creative`.
- Accessibility search: `visible focus keyboard reduced motion` (`ux` domain).
- React search: `rerender memo list` (`react` stack). It recommends stable keys for list items and treating memoization as a measured optimization.
- The React stack search `responsive animation bundle accessibility` returned no matches; the narrower retry succeeded.

## Implementation notes

- React + TypeScript + Vite is the chosen architecture for this content-first portfolio. Vite transforms TS/TSX but does not type-check, so the build also runs `tsc --noEmit`.
- The 3D hero uses React Three Fiber + Three.js with a low-complexity scene. React Three Fiber v9 pairs with React 19; the scene uses the `Canvas` renderer and will be split from the main bundle.
- No backend, external AI call, contact form, or analytics service is part of the draft.

## Reference links

- [React Three Fiber installation](https://r3f.docs.pmnd.rs/getting-started/installation)
- [React Three Fiber first scene](https://r3f.docs.pmnd.rs/getting-started/your-first-scene)
- [Vite features and TypeScript guidance](https://vite.dev/guide/features.html)
- [Three.js scene setup](https://threejs.org/manual/pages/creating-a-scene.html)
