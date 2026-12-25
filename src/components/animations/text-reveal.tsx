"use client";

import { useRef, type ReactNode } from "react";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  start?: string;
}

/**
 * Masked upward text reveal powered by GSAP ScrollTrigger.
 * Ideal for headings and section intros. Respects prefers-reduced-motion.
 */
export function TextReveal({ children, className, delay = 0, start = "top 88%" }: TextRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const trigger = wrapperRef.current;
      const target = contentRef.current;
      if (!trigger || !target) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          target,
          { yPercent: 105, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.7,
            delay,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger,
              start,
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: wrapperRef },
  );

  return (
    <div ref={wrapperRef} className={cn("overflow-hidden", className)}>
      <div ref={contentRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
