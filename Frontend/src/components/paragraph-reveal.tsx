"use client";

import { useEffect } from "react";

const KEYFRAMES = [
  { opacity: 0, transform: "translate3d(0, 24px, 0)" },
  { opacity: 1, transform: "none" },
];

const OPTIONS = {
  duration: 700,
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  fill: "forwards",
} as const;

export default function ParagraphReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.animate(KEYFRAMES, OPTIONS);
          io.unobserve(e.target);
        }
      },
      // positive bottom margin so content at the very end of the page
      // (footer legal bar) still falls inside the observed root
      { threshold: 0, rootMargin: "0px 0px 15% 0px" }
    );

    const seen = new WeakSet<Element>();
    const observe = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    };

    const scan = (root: ParentNode) => {
      root.querySelectorAll("p").forEach(observe);
    };

    scan(document);

    // catches paragraphs added later (route changes, contact form status, admin lists)
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of Array.from(m.addedNodes)) {
          if (!(node instanceof Element)) continue;
          if (node.tagName === "P") observe(node);
          scan(node);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
