"use client";

import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * Returns true when the user prefers reduced motion in OS/browser settings.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}
