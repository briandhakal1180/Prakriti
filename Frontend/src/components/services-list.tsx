"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { STYLING_SERVICES } from "@/lib/content";
import WordReveal from "@/components/word-reveal";

export default function ServicesList() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = innerHeight * 0.35;
      let next = 0;
      rows.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setActive(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="w-full lg:w-7/12">
      {STYLING_SERVICES.map((s, i) => (
        <div
          key={s.n}
          ref={(el) => {
            rows.current[i] = el;
          }}
          className="group border-t-2 border-ink transition-colors duration-500 hover:bg-sand"
        >
          <div className="-mx-6 flex items-start gap-6 px-6 py-8">
            <span
              className={`font-serif text-[2rem] italic leading-none transition-colors duration-500 ${
                active === i ? "text-primary" : "text-ink"
              }`}
            >
              {s.n}
            </span>
            <div className="grow">
              <div className="flex items-start justify-between gap-6">
                <h3
                  className={`display text-[1.75rem] md:text-[2.3rem] transition-colors duration-500 ${
                    active === i ? "text-primary" : ""
                  }`}
                ><WordReveal>
                  {s.title}
                </WordReveal></h3>
                <Link
                  href="/services"
                  aria-label={`Learn more about ${s.title}`}
                  className={`link-more shrink-0 pt-2 transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  Learn more
                </Link>
              </div>
              <p className="mt-3 max-w-[520px] leading-[1.5em] text-ink/75">{s.text}</p>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[1.125rem]">
                    <span className="mt-[0.55em] h-[6px] w-[6px] shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
      <div className="border-t-2 border-ink" />
      <Link
        href="/book"
        className="btn mt-10 rounded-full text-cream hover:text-cream"
      >
        Book a consultation
      </Link>
    </div>
  );
}
