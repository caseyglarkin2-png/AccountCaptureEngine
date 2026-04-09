"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export function useSectionDepth(sectionId: string) {
  const elementRef = useRef<HTMLElement | null>(null);
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element || typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry?.isIntersecting || hasTrackedRef.current) {
          return;
        }

        hasTrackedRef.current = true;
        trackEvent(`section_depth_${sectionId}`);
        observer.disconnect();
      },
      {
        rootMargin: "0px 0px -15% 0px",
        threshold: 0.35,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [sectionId]);

  return elementRef;
}