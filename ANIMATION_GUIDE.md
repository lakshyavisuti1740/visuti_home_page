# Animation Guide

Visuti Tech uses a strict three-tier motion architecture to achieve smooth, GPU-friendly, accessible interactions without library conflicts.

## Responsibility Matrix

| Library                                          | Responsibility                                                                                                                      | Import Path               |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| **Motion** (`motion`)                            | Standard UI transitions, viewport reveals, hover/tap interactions, shared `layoutId` pills, stagger groups, top scroll progress bar | `motion/react`            |
| **GSAP + ScrollTrigger** (`gsap`, `@gsap/react`) | Complex timelines, hero sequences, scroll-driven reveals, scrub parallax, pinning, horizontal tracks, masked text reveals           | `@/lib/gsap`              |
| **Lenis** (`lenis`)                              | Optional smooth scrolling synchronized with GSAP's ticker and `ScrollTrigger.update`                                                | `@/components/animations` |

> **Golden Rule:** Never animate the same DOM element with both Motion and GSAP. Compose them on separate parent/child elements if needed.

## Core Safety Rules

1. **Respect `prefers-reduced-motion`:**
   - `<MotionProvider>` wraps the app in `<MotionConfig reducedMotion="user">`.
   - `<SmoothScrollProvider>` disables Lenis completely when reduced motion is enabled.
   - All GSAP components guard animations inside `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", ...)`.
   - `src/styles/motion.css` provides a CSS fallback disabling transitions/animations.
2. **Prevent duplicate ScrollTrigger instances:** Always import `gsap`, `ScrollTrigger`, and `useGSAP` from `@/lib/gsap` and call `registerGsap()` inside client effects/hooks.
3. **Always clean up:** Use `useGSAP(..., { scope: containerRef })` and return `() => mm.revert()` from `gsap.matchMedia()`.
4. **Animate compositor properties only:** Stick to `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, and `clip-path`. Avoid animating `width`, `height`, `top`, `left`, or `box-shadow`.
5. **Opt out nested scroll containers from Lenis:** Add `data-lenis-prevent` to dialogs, drawers, dropdown menus, or scrollable code panels so native scrolling works naturally inside them.

## Reusable Components (`@/components/animations`)

### Motion Components

- `<MotionProvider>` — Root Motion config provider (already mounted in `src/app/layout.tsx`).
- `<ScrollProgress />` — Fixed GPU-accelerated top scroll indicator bar.
- `<Reveal delay={0} y={18} once>` — Viewport-triggered entrance reveal.
- `<StaggerGroup stagger={0.08}>` & `<StaggerItem>` — Coordinated list/grid entrance animation.

### GSAP Components

- `<GsapReveal y={28} duration={0.75} start="top 85%">` — ScrollTrigger reveal with automatic cleanup.
- `<Parallax yPercent={-10}>` — Scroll-scrubbed vertical parallax container.
- `<TextReveal delay={0}>` — Masked upward reveal for section headings.

### Lenis Smooth Scroll

- `<SmoothScrollProvider enabled={true}>` — Mounted in `src/app/layout.tsx`.
- `useLenis()` — Returns a getter `() => Lenis | null` without forcing re-renders.

## Extending with Horizontal Scroll or Pinned Sections

For custom complex timelines or horizontal scroll tracks, create a focused `"use client"` component using `useGSAP`:

```tsx
"use client";

import { useRef } from "react";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

export function PinnedSection() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.to(".panel", {
          xPercent: -100,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            pin: true,
            scrub: 1,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return <section ref={ref}>{/* panels */}</section>;
}
```
