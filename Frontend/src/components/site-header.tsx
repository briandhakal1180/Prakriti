"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/content";
import CtaButton from "@/components/cta-button";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href !== "#" && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="relative z-50 shadow-[0_4px_12px_-6px_rgba(45,42,38,0.22)]">
      <div className="flex h-20 items-center justify-between px-5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="self-center font-sans text-[1.1875rem] font-bold uppercase leading-none tracking-[0.05em] transition-colors duration-300 hover:text-primary"
        >
          Prakriti Osti
        </Link>

        {/* desktop nav */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-8 min-[992px]:flex"
        >
          <ul className="flex flex-wrap items-start justify-end font-sans text-[0.9rem] font-bold uppercase leading-none tracking-[0.05em]">
            {NAV.map((item) => (
              <li key={item.label} className="group relative flex">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`px-[1.2em] py-[0.5em] transition-colors duration-300 hover:text-primary ${
                    isActive(item.href) ? "text-primary" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <CtaButton href="/contact" size="compact">
            Free consultation
          </CtaButton>
        </nav>

        {/* mobile trigger */}
        <button
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex items-center gap-4 py-[15px] font-sans text-xs font-medium uppercase tracking-[2px] min-[992px]:hidden"
        >
          {open ? "Close" : "Menu"}
          {!open && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.5 6H19.5V7.5H4.5V6ZM4.5 12H19.5V13.5H4.5V12ZM19.5 18H4.5V19.5H19.5V18Z"
                fill="currentColor"
              />
            </svg>
          )}
        </button>
      </div>

      {/* mobile panel */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[999] flex flex-col items-stretch bg-cream p-5"
        >
          <div className="flex justify-end py-[15px]">
            <button
              onClick={() => setOpen(false)}
              className="font-sans text-xs font-medium uppercase tracking-[2px] text-ink"
            >
              Close ✕
            </button>
          </div>
          <ul className="mt-6 flex flex-col items-stretch font-sans text-[0.9rem] font-bold uppercase leading-none tracking-[0.05em] text-ink">
            {NAV.map((item) => (
              <li key={item.label} className="flex flex-col">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <CtaButton href="/contact" size="compact" className="mt-8 self-start">
            Free consultation
          </CtaButton>
        </div>
      )}
    </header>
  );
}
