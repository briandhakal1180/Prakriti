import Image from "next/image";
import CtaBannerQuote from "@/components/cta-banner-quote";
import CtaButton from "@/components/cta-button";
import Parallax from "@/components/parallax";
import Reveal from "@/components/reveal";
import Ticker from "@/components/ticker";
import { METHOD_STEPS } from "@/lib/content";
import WordReveal from "@/components/word-reveal";
import SplitHero from "@/components/split-hero";

const CARDS = [
  {
    title: "Why My Method Works?",
    desc: "A structured yet intuitive approach designed to bring clarity to the way you dress every single day.",
    image: "/images/service-2.jpg",
  },
  {
    title: "What You’ll Walk Away With?",
    desc: "Clarity, confidence, and a wardrobe that finally makes sense.",
    image: "/images/service-1.jpg",
  },
];

export default function MethodPage() {
  return (
    <>
      {/* hero */}
      <SplitHero
        left={{ src: "/images/service-2.jpg", width: 1000, height: 1500 }}
        rightTop={{
          src: "/images/my-method-3-1.jpg",
          width: 1000,
          height: 845,
        }}
        rightBottom={{ src: "/images/service-1.jpg", width: 1000, height: 1500 }}
      >
        <div>
          <h1 className="display text-[3rem] md:text-[5rem] lg:text-[6vw]"><WordReveal>
            My Proven<br />Method
          </WordReveal></h1>
          <h4 className="eyebrow max-w-[320px] text-[1.8rem] leading-[0.95em] md:max-w-[420px] md:text-[2.4rem]"><WordReveal>
            <b>for </b><i>effortless</i> <b>style every day</b>
          </WordReveal></h4>
          <CtaButton
            href="#process"
            className="mt-8 !border-white hover:!border-white"
          >
            Discover the process
          </CtaButton>
        </div>
      </SplitHero>

      {/* ticker */}
      <section className="bg-sand px-5 py-[30px] text-ink">
        <Ticker />
      </section>

      {/* process */}
      <section id="process" className="bg-sand px-[5%] py-[100px] max-md:px-5 max-md:py-16">
        <Reveal>
          <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
            <i>explore</i>
          </WordReveal></h4>
          <h2 className="display mt-2 whitespace-nowrap text-[clamp(1.2rem,4vw,3.6rem)]"><WordReveal>
            The Method Behind the Style
          </WordReveal></h2>
          <p className="lede mt-6 max-w-[65ch]">
            A clear, structured process designed to remove guesswork and create
            a wardrobe that feels effortless, intentional and entirely yours.
          </p>
        </Reveal>

        <div className="mt-16 grid items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-[6%]">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-cream max-lg:aspect-[5/4]">
              <Parallax className="absolute -top-[25%] h-[150%] w-full">
                <Image
                  src="/images/my-method-3.jpg"
                  alt="Prakriti Osti styling a client"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </Parallax>
              <div className="absolute inset-x-0 bottom-0 bg-ink/75 px-6 py-5 text-cream">
                <p className="meta-label">Four steps. One clear direction.</p>
              </div>
            </Reveal>
            <div className="mt-5 flex items-center gap-5">
              <span className="meta-label text-ink/50">The process</span>
              <span className="h-px flex-1 bg-ink/20" />
              <span className="meta-label text-ink/50">01 — 04</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-ink/20">
              {METHOD_STEPS.map((s) => (
                <Reveal
                  key={s.n}
                  className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b border-ink/20 py-8 md:grid-cols-[100px_1fr] md:py-10"
                >
                  <span className="display text-[2.4rem] leading-none text-primary transition-transform duration-500 group-hover:translate-x-1 md:text-[3.5rem]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="display text-[1.6rem] md:text-[2.4rem]"><WordReveal>
                      {s.title}
                    </WordReveal></h3>
                    <p className="mt-4 max-w-[62ch] text-[1rem] leading-[1.65em] text-ink/75 md:text-[1.0625rem]">
                      {s.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBannerQuote />

      {/* featured cards */}
      <section className="flex max-lg:flex-col">
        {CARDS.map((c) => (
          <div
            key={c.title}
            className="group relative flex h-[100vh] w-full flex-col items-start justify-end overflow-hidden text-left max-md:h-[400px] md:w-1/2"
          >
            <Parallax className="absolute -top-[25%] h-[150%] w-full">
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </Parallax>
            <div className="absolute inset-0 bg-white/70 transition-colors duration-300 group-hover:bg-white/50" />
            <div className="relative p-[50px] max-md:p-[30px]">
              <h4 className="display text-[1.75rem] text-ink md:text-[2.25rem]"><WordReveal>
                {c.title}
              </WordReveal></h4>
              <p className="mt-3 max-w-[560px] text-[1.125rem] font-medium text-ink">
                {c.desc}
              </p>
              <CtaButton href="/services" size="compact" className="mt-4">
                Explore services
              </CtaButton>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
