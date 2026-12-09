import Image from "next/image";
import Link from "next/link";
import Parallax from "@/components/parallax";
import { POSTS } from "@/lib/content";
import WordReveal from "@/components/word-reveal";
import SplitHero from "@/components/split-hero";
import CtaButton from "@/components/cta-button";

export const metadata = { title: "Blog — Prakriti Osti" };

export default function BlogPage() {
  return (
    <>
      <SplitHero
        left={{ src: "/images/blog-post-5-683x1024.jpg", width: 683, height: 1024 }}
        rightTop={{ src: "/images/blog-post-4.jpg", width: 1000, height: 629 }}
        rightBottom={{
          src: "/images/blog-post-6-683x1024.jpg",
          width: 683,
          height: 1024,
        }}
      >
        <div>
          <h1 className="display text-[3rem] md:text-[5rem] lg:text-[6vw]"><WordReveal>
            Style<br />Notes
          </WordReveal></h1>
          <h4 className="eyebrow max-w-[320px] text-[1.8rem] leading-[0.95em] md:max-w-[420px] md:text-[2.4rem]"><WordReveal>
            <b>Thoughts</b> <i>on style</i> <b>and dressing well</b>
          </WordReveal></h4>
          <CtaButton
            href="#posts"
            className="mt-8 !border-white hover:!border-white"
          >
            Read the journal
          </CtaButton>
        </div>
      </SplitHero>

      <section id="posts" className="mx-auto max-w-[95vw] px-5 py-24 max-md:py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {POSTS.map((p) => (
            <article key={p.slug} className="group flex flex-col">
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden">
                <Parallax className="absolute -top-[25%] h-[150%] w-full">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </Parallax>
              </Link>
              <h4 className="mt-5 font-sans text-[2.2rem] font-bold italic leading-[1.1em] tracking-[-0.05em]"><WordReveal>
                <Link href={`/blog/${p.slug}`} className="hover:text-primary">
                  {p.title}
                </Link>
              </WordReveal></h4>
              <p className="mt-2">{p.excerpt}</p>
              <Link href={`/blog/${p.slug}`} className="link-more mt-5">
                Read More
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
