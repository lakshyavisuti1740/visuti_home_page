"use client";

import { useEffect, useState } from "react";

interface UseActiveSectionOptions {
  rootMargin?: string;
  threshold?: number | number[];
}

/**
 * Tracks the currently visible section ID for navigation highlighting.
 */
export function useActiveSection(
  sectionIds: readonly string[],
  options: UseActiveSectionOptions = {},
): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null);
  const { rootMargin = "-35% 0px -55% 0px", threshold = 0 } = options;
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin, threshold },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey, rootMargin, threshold]);

  return activeId;
}
