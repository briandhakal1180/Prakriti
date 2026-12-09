"use client";

import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      5000
    );
    return () => clearInterval(t);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className={i === index ? "block" : "hidden"}
            aria-hidden={i !== index}
          >
            <blockquote className="mb-[50px] font-serif text-[2rem] font-bold leading-[1.1em] tracking-[-0.05em] text-ink md:text-[3.6rem]">
              {t.quote}
            </blockquote>
            <figcaption className="flex items-end justify-between gap-5">
              <div>
                <div className="meta-label mb-0 text-black">{t.name}</div>
                <div className="text-ink">{t.meta}</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink text-2xl leading-none text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
                >
                  ←
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink text-2xl leading-none text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
                >
                  →
                </button>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
