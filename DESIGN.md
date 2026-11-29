# Design System

## Direction

An intimate, nocturnal luxury-editorial film and photography journal for Zainab, built around deep midnight grounds, warm ivory typography, muted rose and champagne accents, 35mm film grain, and six distinct photographic compositions.

## Palette & Surface Tokens

- **Primary Canvas (`--bg-midnight`):** `#0b0a0c`
- **Secondary Surface (`--bg-charcoal`):** `#131114`
- **Elevated Print Surface (`--bg-elevated`):** `#1b171b`
- **Primary Ink (`--ink-ivory`):** `#f4efe6`
- **Secondary Ink (`--ink-muted`):** `#b8afa3`
- **Muted / Inactive Ink (`--ink-dim`):** `#7b7268`
- **Primary Warm Accent (`--accent-champagne`):** `#d6bfa0`
- **Romantic Secondary Accent (`--accent-rose`):** `#c98e92`
- **Hairline Rule (`--rule-hairline`):** `rgba(214, 191, 160, 0.16)`

## Typography

- **Display / Emotional Headings (`.font-display`):** `Bodoni Moda`, Georgia, serif (tracking `-0.02em` to `-0.015em`)
- **Letter & Poetic Prose (`.font-letter`):** `EB Garamond`, Georgia, serif (leading `1.7`–`1.75`, max-width `65ch`)
- **UI Controls, Indices & Metadata (`.font-sans-ui`):** `Manrope`, sans-serif (with `tabular-nums` on `01`–`06` photograph indices)

## Photographic Treatment & Provenance

- All six featured photographs (`public/photos/memory-01.jpg` through `memory-06.jpg`) and the atmospheric backdrop (`public/photos/promise-bg.jpg`) are sourced directly from the creator's original photographs in the workspace root.
- **Film treatment (`.photo-film`):** `contrast(1.03) saturate(0.94) brightness(0.96)` resting state, easing to full brightness on hover.
- **Six distinct memory layouts:** `cinematic-bleed`, `asymmetric-folio`, `polaroid-study`, `diptych-offset`, `portrait-atelier`, and `horizon-spread`.

## Motion & Accessibility

- Smooth scrolling via `Lenis` synchronized with `GSAP ScrollTrigger`.
- Subtle 35mm film grain via offscreen `<canvas>` noise pattern and floating dust motes canvas.
- Custom desktop cursor (`pointer: fine` only).
- All animations and particle loops respect `prefers-reduced-motion: reduce`.
- Browser surfaces (selection, focus-visible ring, scrollbar) are themed from the palette.

