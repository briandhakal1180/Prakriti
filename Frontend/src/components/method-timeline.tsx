"use client";

import { useEffect, useRef, useState } from "react";
import { onScrollFrame } from "@/components/smooth-scroll";
import { METHOD_STEPS } from "@/lib/content";
import WordReveal from "@/components/word-reveal";

export default function MethodTimeline() {
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) (e.target as HTMLElement).dataset.in = "true";
        });
      },
      { threshold: 0.2 }
    );
    nodeRefs.current.forEach((n) => n && io.observe(n));

    const update = () => {
      const list = listRef.current;
      const fill = fillRef.current;
      if (!list || !fill) return;
      const nodes = nodeRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!nodes.length) return;
      const line = innerHeight * 0.45;
      let idx = 0;
      nodes.forEach((n, i) => {
        if (n.getBoundingClientRect().top <= line) idx = i;
      });
      setActive((a) => (a === idx ? a : idx));
      const listRect = list.getBoundingClientRect();
      const dot = dotRefs.current[idx];
      const nRect = (dot ?? nodes[idx]).getBoundingClientRect();
      const target = nRect.top - listRect.top + nRect.height / 2;
      fill.style.transform = `scaleY(${Math.min(1, Math.max(0, target / listRect.height)).toFixed(3)})`;
    };

    update();
    const off = onScrollFrame(update);
    return () => {
      io.disconnect();
      off();
    };
  }, []);

  return (
    <div ref={listRef} className="relative">
      <span
        aria-hidden
        className="absolute left-[23px] top-0 h-full w-[1.5px] rounded-full bg-ink/15 md:left-[27px]"
      />
      <span
        ref={fillRef}
        aria-hidden
        className="absolute left-[23px] top-0 h-full w-[1.5px] origin-top scale-y-0 rounded-full bg-primary md:left-[27px]"
      />
      <div className="relative flex flex-col gap-[64px] md:gap-[104px]">
        {METHOD_STEPS.map((s, i) => {
          const done = i <= active;
          return (
            <div
              key={s.n}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              className="flex items-start gap-6 opacity-0 translate-y-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] data-[in=true]:opacity-100 data-[in=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none"
            >
              <div
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 md:h-14 md:w-14 ${
                  done
                    ? "border-primary bg-primary text-cream shadow-[0_8px_24px_-8px_rgba(232,84,109,0.55)]"
                    : "border-ink/20 bg-cream text-ink/55"
                }`}
              >
                <span className="display text-[1.05rem] leading-none md:text-[1.25rem]">
                  {s.n}
                </span>
              </div>
              <div className="pt-1">
                <h3
                  className={`display text-[1.45rem] md:text-[2.1rem] transition-opacity duration-500 ${
                    done ? "opacity-100" : "opacity-40"
                  }`}
                ><WordReveal>
                  {s.title}
                </WordReveal></h3>
                <p
                  className={`mt-2 max-w-[46ch] text-[1.125rem] leading-[1.6em] transition-opacity duration-500 ${
                    done ? "text-ink/70" : "text-ink/35"
                  }`}
                >
                  {s.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
