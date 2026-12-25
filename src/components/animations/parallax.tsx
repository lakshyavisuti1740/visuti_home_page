"use client";

import { useRef, type ReactNode } from "react";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Vertical displacement in percent during scroll scrub (GPU-only transform). */
  yPercent?: number;
}

/**
 * Subtle scroll-scrubbed parallax container powered by GSAP ScrollTrigger.
 * Disabled automatically when the user prefers reduced motion.
 */
export function Parallax({ children, className, yPercent = -10 }: ParallaxProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const trigger = outerRef.current;
      const target = innerRef.current;
      if (!trigger || !target) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(target, {
          yPercent,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: outerRef },
  );

  return (
    <div ref={outerRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
