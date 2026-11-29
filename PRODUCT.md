# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + Tailwind CSS + GSAP (with ScrollTrigger) + Lenis + Lucide icons

## Users

- **Primary user:** Zainab (the creator's girlfriend), experiencing this as an intimate, private anniversary gift.
- **Secondary user:** The creator, who will customize copy, dates, captions, and optional music via a centralized configuration file.

## Product Purpose

An interactive, single-page digital anniversary experience titled *"For Zainab ❤️ — A Story That Is Still Being Written"* with the theme *"If I Could Relive It, I'd Still Choose You."* It combines an interactive digital love letter, a cinematic short film, and an intimate photography journal into a cohesive, emotionally resonant keepsake belonging to two people.

## Positioning

Unlike generic Valentine's or anniversary templates with pink palettes, floating hearts, and repetitive grids, this is a mature, luxury-editorial, cinematically choreographed story built around six real photographs of the couple and specific shared memories.

## Operating Context

- Viewed on both mobile phones and desktop browsers as a private, single-page scrolling and interactive experience.
- Optional background instrumental music is controlled discreetly by the user (play, pause, mute) and never autoplays.
- Content (her name, anniversary message, photograph paths/titles/captions, timeline entries, music file path) lives in an easy-to-edit configuration file so it can be updated without touching components.

## Capabilities and Constraints

- **Seven choreographed scenes:**
  1. Opening ("Some stories don't need a perfect beginning." / "Just the right person." / "Zainab, this one is ours." + `[ ENTER OUR LITTLE WORLD ]`)
  2. The Letter ("To my favourite person." with scroll-linked progressive reveal)
  3. Six Photographs, Six Memories (six visually distinct photographic journal moments, numbered 01–06, with titles and sincere poetic captions)
  4. The Little Things ("Things I Hope You Never Forget." — six staggered, typographic statements)
  5. Our Story Is Still Being Written (interactive glowing-line journey timeline including: The beginning of our story, Our first tea at Concordia 2, The little memories around NUST Medical Centre and NSTP, The moments that made us closer, Today — using editable date placeholders, never invented dates)
  6. A Promise ("I can't promise a perfect story." — grounded, mature reflection)
  7. The Final Surprise ("Happy Anniversary, Zainab. ❤️" + `[ ONE LAST THING... ]` revealing the final personal message)
- **Motion & interaction:** Lenis smooth scroll, GSAP ScrollTrigger, image reveals, subtle parallax, text masking, custom desktop cursor, delicate floating particles, page-loading experience, mobile touch support, progress indicator, and `prefers-reduced-motion` support.
- **Strict factual integrity:** Never invent specific events, dates, or claims about the photographs; use editable placeholders for exact dates in the timeline.

## Brand Commitments

- **Palette & mood:** Deep midnight black / warm charcoal backgrounds, warm ivory typography, muted rose and champagne accents, soft film grain, delicate light effects.
- **Typography:** Elegant serif for emotional headings; modern sans-serif for supporting text.
- **Anti-patterns:** No pink templates, no floating hearts, no excessive glassmorphism, no repetitive rounded cards, no emojis as the main design language, no stock/AI-generated people.

## Evidence on Hand

- Seven WhatsApp JPEG photographs in the workspace root (`C:\Users\huzai\Pictures\zainab an me`); six real photographs of the couple are to be featured as the visual heart of the experience (no stock photos or AI-generated people).
- Specific real-world touchpoints provided by the creator: Concordia 2 (first tea), NUST Medical Centre, and NSTP.
- No music file is currently in the workspace; an editable placeholder path for a romantic instrumental track is required.

## Product Principles

1. **Make her feel six memories, not just view six photos:** Each photograph gets its own distinct editorial composition and transition.
2. **Intimacy over spectacle:** Restraint, negative space, film grain, and quiet pacing carry more emotional weight than loud effects.
3. **Truthful storytelling:** Preserve the creator's exact words and real places without fabricating dates or backstories.
4. **Effortless customization:** Keep all personal copy, media paths, and timeline dates in one clean configuration file.
5. **Accessible, fluid craft:** Respect reduced-motion preferences, optimize images and animations for average smartphones, and eliminate horizontal overflow.

