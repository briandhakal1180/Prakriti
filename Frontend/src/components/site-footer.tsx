"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, STYLING_SERVICES } from "@/lib/content";
import CtaButton from "@/components/cta-button";
import WordReveal from "@/components/word-reveal";

const EXPLORE = NAV.filter(
  (item) => !["Home", "Services"].includes(item.label)
);

const CONTACT_LINKS = [
  { label: "style@prakritiosti.com", href: "mailto:style@prakritiosti.com" },
  { label: "+33 6 00 00 00 00", href: "tel:+33600000000" },
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
];

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="meta-label border-t border-cream/25 pt-4 text-cream/55 capitalize font-normal"><WordReveal>
        {title}
      </WordReveal></h3>
      <ul className="mt-5 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="link-more capitalize text-cream hover:text-primary font-normal"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-6 bg-black">
      {/* newsletter + navigation */}
      <div className="grid gap-x-10 gap-y-14 px-5 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <h2 className="display text-[2.2rem] leading-[1.05] text-cream md:text-[3.4rem]"><WordReveal>
            Stay <i>in the know</i>
          </WordReveal></h2>
          <p className="lede mt-5 max-w-[40ch] text-cream/80">
            Styling tips, wardrobe inspiration and early access to new services.
            Leave your email on my contact page and I will add you to the list.
          </p>
          <CtaButton href="/contact" className="mt-9">
            Get the newsletter
          </CtaButton>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 md:col-span-7">
          <FooterColumn
            title="Services"
            items={STYLING_SERVICES.map((s) => ({
              label: s.title,
              href: "/services",
            }))}
          />
          <FooterColumn title="Explore" items={EXPLORE} />
          <FooterColumn title="Contact" items={CONTACT_LINKS} />
        </div>
      </div>

      {/* wordmark */}
      <div className="overflow-hidden border-t border-cream/15 px-5 pt-14">
        <Link href="/" aria-label="Prakriti Osti, back to home" className="block">
          <p className="display translate-y-[15%] whitespace-nowrap text-center text-[12.5vw] leading-[0.8] tracking-[-0.07em] text-cream">
            Prakriti Osti
          </p>
        </Link>
      </div>

      {/* legal bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 px-5 py-6 text-[0.85rem] text-cream/60">
        <p>© 2026 Prakriti Osti. All rights reserved.</p>
        <p>
          designed by{" "}
          <a
            href="#"
            className="text-cream transition-colors duration-300 hover:text-primary"
          >
            peak mind digital
          </a>
        </p>
        <a
          href="#top"
          className="meta-label text-cream/60 transition-colors duration-300 hover:text-primary"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
