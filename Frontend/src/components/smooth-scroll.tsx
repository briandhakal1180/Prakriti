"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const listeners = new Set<() => void>();

export function onScrollFrame(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.4,
      wheelMultiplier: 1.25,
    });
    lenis.on("scroll", () => listeners.forEach((fn) => fn()));
    return () => lenis.destroy();
  }, []);
  return null;
}
