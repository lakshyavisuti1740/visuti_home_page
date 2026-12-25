"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { MOTION_TIMINGS } from "@/constants";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  once?: boolean;
}

/**
 * Standard viewport-triggered UI reveal powered by Motion.
 * Do NOT combine with GSAP animations on the same element.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = MOTION_TIMINGS.base,
  y = 18,
  x = 0,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: MOTION_TIMINGS.enter }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
