import Image from "next/image";
import Link from "next/link";
import Parallax from "@/components/parallax";
import WordReveal from "@/components/word-reveal";

const ROWS = [
  [
    {
      src: "/images/my-story-1-v2.jpg",
      alt: "Styling a client in Paris",
      span: "md:col-span-3",
    },
    {
      src: "/images/service-1.jpg",
      alt: "Editorial photoshoot styling",
      span: "md:col-span-2",
    },
    {
      src: "/images/elevate-v2-684x1024.jpg",
      alt: "A tailored look in the city",
      span: "md:col-span-3",
    },
    {
      src: "/images/seasons-pic-6.jpg",
      alt: "Wardrobe for every season",
      span: "md:col-span-2",
    },
    {
      src: "/images/blog-post-1.jpg",
      alt: "The art of dressing effortlessly",
      span: "md:col-span-2",
    },
  ],
  [
    {
      src: "/images/services-1-853x1024.jpg",
      alt: "Curated wardrobe pieces",
      span: "md:col-span-4",
    },
    {
      src: "/images/my-method-3.jpg",
      alt: "Working through a colour palette",
      span: "md:col-span-2",
    },
    {
      src: "/images/contact-hero-pic-896x1024.jpg",
      alt: "Portrait in a tailored look",
      span: "md:col-span-2",
    },
    {
      src: "/images/my-story-3-v2.jpg",
      alt: "Online styling session",
      span: "md:col-span-2",
    },
    {
      src: "/images/women-in-this-town.jpg",
      alt: "Styling for a city day",
      span: "md:col-span-2",
    },
  ],
];

export default function InstagramFeed() {
  return (
    <section className="border-t border-ink/15 px-5 pb-0 pt-[40px] max-md:pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="meta-label text-ink/60"><WordReveal>Follow along on Instagram</WordReveal></h2>
        <a
          href="#"
          className="meta-label text-ink/60 transition-colors duration-300 hover:text-primary"
        >
          @prakriti.osti
        </a>
      </div>
      <ul className="mt-3 flex flex-col gap-2 lg:gap-3">
        {ROWS.map((row, ri) => (
          <li
            key={ri}
            className="grid grid-cols-2 gap-2 md:grid-cols-12 lg:gap-3"
          >
            {row.map((item) => (
              <Link
                key={item.src}
                href="#"
                className={`group relative block h-[180px] overflow-hidden sm:h-[220px] lg:h-[280px] ${item.span}`}
              >
                <Parallax className="absolute -top-[25%] h-[150%] w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </Parallax>
              </Link>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}
