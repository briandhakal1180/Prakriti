"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { STYLING_SERVICES } from "@/lib/content";
import Parallax from "@/components/parallax";
import WordReveal from "@/components/word-reveal";

const COUNT = STYLING_SERVICES.length;
const SLIDE_MS = 4500;

export default function ServicesCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const pos = useRef(0);

  const align = useCallback((i: number, behavior: ScrollBehavior) => {
    const el = track.current;
    const slide = slides.current[i];
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft, behavior });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      let best = 0;
      let dist = Infinity;
      slides.current.forEach((s, i) => {
        if (!s) return;
        const d = Math.abs(s.offsetLeft - el.scrollLeft);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      pos.current = best;
    };
    el.addEventListener("scroll", sync, { passive: true });
    return () => el.removeEventListener("scroll", sync);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      const next = pos.current + 1;
      if (next > COUNT) {
        pos.current = 0;
        align(0, "smooth");
        return;
      }
      pos.current = next;
      align(next, "smooth");
      if (next === COUNT) {
        // landed on the duplicated first slide: jump back silently to the original
        setTimeout(() => {
          pos.current = 0;
          align(0, "instant");
        }, 800);
      }
    }, SLIDE_MS);
    return () => clearInterval(t);
  }, [align]);

  return (
    <div
      ref={track}
      data-lenis-prevent-horizontal
      className="carousel-track relative flex snap-x snap-mandatory gap-[var(--gap)] overflow-x-auto overflow-y-hidden overscroll-x-contain [--per:1] md:[--per:2] lg:[--per:3] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {[...STYLING_SERVICES, ...STYLING_SERVICES].map((s, i) => (
        <article
          key={`${s.n}-${i}`}
          ref={(el) => {
            slides.current[i] = el;
          }}
          className="carousel-slide relative overflow-hidden bg-ink"
        >
          <div className="relative aspect-[5/7] w-full overflow-hidden">
            <Parallax className="absolute -top-[25%] h-[150%] w-full">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </Parallax>
            <div
              className="absolute inset-x-0 bottom-0 p-6 pt-24"
              style={{
                background:
                  "linear-gradient(to top, rgba(45,42,38,0.94), rgba(45,42,38,0.78) 45%, rgba(45,42,38,0))",
              }}
            >
              <h3 className="display text-[1.5rem] text-cream md:text-[1.9rem]"><WordReveal>
                {s.title}
              </WordReveal></h3>
              <p className="mt-3 line-clamp-2 leading-[1.5em] text-cream/85">
                {s.text}
              </p>
              <Link href="/book" className="btn mt-3 w-fit rounded-full px-6 py-3">
                Book now
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
