"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface SmoothScrollContextValue {
  getLenis: () => Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  getLenis: () => null,
});

/**
 * Returns a getter for the active Lenis instance without forcing re-renders.
 */
export function useLenis() {
  return useContext(SmoothScrollContext).getLenis;
}

interface SmoothScrollProviderProps {
  children: ReactNode;
  enabled?: boolean;
}

/**
 * Provides optional Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Automatically disables smooth scrolling when the user prefers reduced motion.
 */
export function SmoothScrollProvider({ children, enabled = true }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    registerGsap();

    if (!enabled || prefersReducedMotion) {
      return;
    }

    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      prevent: (node) => node.hasAttribute("data-lenis-prevent"),
    });

    instance.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;

    return () => {
      gsap.ticker.remove(onTick);
      instance.off("scroll", ScrollTrigger.update);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [enabled, prefersReducedMotion]);

  const getLenis = useCallback(() => lenisRef.current, []);
  const contextValue = useMemo(() => ({ getLenis }), [getLenis]);

  return (
    <SmoothScrollContext.Provider value={contextValue}>{children}</SmoothScrollContext.Provider>
  );
}
