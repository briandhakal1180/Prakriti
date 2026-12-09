"use client";

import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/components/smooth-scroll";

export default function Parallax({
  speed = 0.5,
  className = "",
  style,
  children,
}: {
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const update = () => {
      const r = parent.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = Math.max(
        -0.6,
        Math.min(0.6, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)
      );
      const shift = -p * speed * r.height;
      // scale up so the oversized wrapper still covers the container at full shift
      const cover = Math.max(1, (r.height + 2 * Math.abs(shift)) / el.offsetHeight);
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${cover.toFixed(3)})`;
    };
    update();
    return onScrollFrame(update);
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform", ...style }}>
      {children}
    </div>
  );
}
