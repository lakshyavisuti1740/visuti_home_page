"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { MOTION_TIMINGS } from "@/constants";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Global Motion configuration honoring the user's reduced-motion preference.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: MOTION_TIMINGS.base, ease: MOTION_TIMINGS.enter }}
    >
      {children}
    </MotionConfig>
  );
}
