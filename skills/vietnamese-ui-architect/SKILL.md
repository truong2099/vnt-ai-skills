---
name: vietnamese-ui-architect
description: Design and ship polished Vietnamese-first web interfaces with clean diacritic typography, dual Light/Dark themes, desktop-gated 3D motion, and zero-overflow responsive layouts.
version: 1.0.0
tags: [frontend, ui-ux, css, vietnamese, responsive]
---

# Vietnamese UI Architect

## When to Use

Activate this skill when building or refining portfolios, landing pages, SaaS hubs, or interactive invitation websites targeting Vietnamese users on both mobile Safari/Chrome and desktop monitors.

## Workflow

1. **Typography with full Vietnamese diacritics**
   - Always choose fonts with verified `vietnamese` Unicode subsets (for example `Lora` + `Inter` + `JetBrains Mono`, or `Be Vietnam Pro` + `Plus Jakarta Sans`).
   - Verify stacked diacritics (`ế`, `ồ`, `ữ`, `ậ`) have adequate `line-height` (`>= 1.15` for display headings, `>= 1.55` for body prose) so marks never clip against container borders.

2. **Tokenized Light & Dark Modes**
   - Define semantic CSS custom properties on `:root` and override on `html[data-mode="dark"]` (never hardcode hex colors inside component rules).
   - Keep text contrast at WCAG AA or higher (`>= 4.5:1` for body text, `>= 3:1` for large text and interactive outlines).
   - Persist user preference in `localStorage` and avoid flash-of-wrong-theme by applying `data-mode` early.

3. **Hardware-Appropriate Micro-Interactions**
   - Gate pointer-tracking effects (3D card tilt, specular mouse sheen) behind `@media (hover: hover) and (pointer: fine)` and `prefers-reduced-motion: no-preference`.
   - Use GPU-composited `transform` and `opacity` transitions (`cubic-bezier(0.22, 1, 0.36, 1)`) instead of animating `top`, `left`, `width`, or `height`.

4. **Mobile-First Layout Discipline**
   - Add `min-width: 0` on CSS Grid and Flex children containing long URLs, code snippets, or monospace badges so they truncate instead of causing horizontal page scroll.
   - Collapse dense desktop grids cleanly at `1024px` and `720px` / `640px`, keeping touch targets at least `40px` tall.

## Verification Checklist

- [ ] Vietnamese diacritics render cleanly without fallback glyphs or clipped accents.
- [ ] Both Light and Dark modes have legible text, borders, inputs, and modals.
- [ ] 3D tilt / hover-only effects stay completely inactive on touchscreens and when `prefers-reduced-motion: reduce` is enabled.
- [ ] Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `390px`, `768px`, and `1440px`.
- [ ] Query-string cache busting (`?v=...`) is incremented on updated CSS/JS bundles.
