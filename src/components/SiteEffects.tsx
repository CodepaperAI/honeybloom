"use client";

// Runs the motion layer once per route. useLayoutEffect so the hidden start
// states are set before the new page paints (no flash on client navigation).
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { initMagnetic, initMotion, markIntroSeen, prefersReducedMotion } from "@/lib/motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function SiteEffects() {
  const pathname = usePathname();
  const firstLoad = useRef(true);

  useIsoLayoutEffect(() => {
    const doc = document.documentElement;
    if (prefersReducedMotion()) {
      doc.classList.add("hero-ready");
      document.querySelector(".preloader")?.classList.add("is-done");
      markIntroSeen();
      return;
    }
    const cleanup = initMotion({ firstLoad: firstLoad.current });
    firstLoad.current = false;
    return cleanup;
  }, [pathname]);

  useEffect(() => initMagnetic(), []);

  return null;
}
