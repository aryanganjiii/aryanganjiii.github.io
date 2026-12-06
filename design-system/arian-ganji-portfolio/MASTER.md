# Arian Ganji Portfolio — Master Design System

**Product:** Personal portfolio for an AI Experience Designer & Software Engineer  
**Audience:** AI experience design hiring managers, UX and product leads, recruiters, and engineering partners  
**Direction:** Editorial Swiss grid + spatial signal lattice  
**Pattern:** Story-led case studies with evidence before decoration  
**Mode:** Light editorial canvas with a restrained dark 3D field

## Tokens

```css
:root {
  --color-background: #f7f7f5;
  --color-surface: #ffffff;
  --color-ink: #101114;
  --color-muted: #555a66;
  --color-border: #e4e4e7;
  --color-accent: #2563eb;
  --color-accent-soft: #e8edff;
  --color-signal-mint: #94d4c0;
  --color-danger: #b42318;
  --font-heading: "Archivo", Arial, sans-serif;
  --font-body: "Space Grotesk", Arial, sans-serif;
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 24px;
  --space-lg: 32px;
  --space-xl: 48px;
  --space-2xl: 64px;
  --space-3xl: 96px;
}
```

## Component rules

- Buttons and navigation targets are at least 44px tall.
- Project previews have distinct compositions and captions; no generic repeated bento grid.
- Screenshot frames use originals only after privacy review. Pending assets remain outside `public/`.
- Architecture maps state their verification status. Demo responses and property cards are always identified as simulated.
- All interactive controls include keyboard focus, labels, and visible state feedback.

## Motion rules

- 300–450ms for short reveals; use opacity and transform.
- The 3D scene is lazy, low-detail, low-power, viewport-aware, and replaced by a static SVG for reduced-motion and small-screen contexts.
- Motion never blocks reading or navigation.

See [`DESIGN_SYSTEM.md`](../../DESIGN_SYSTEM.md) for the rationale and evidence rules.
