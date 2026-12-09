import Image from "next/image";
import Link from "next/link";
import Counter from "@/components/counter";
import CtaBannerQuote from "@/components/cta-banner-quote";
import CtaTrio from "@/components/cta-trio";
import Parallax from "@/components/parallax";
import Slideshow from "@/components/slideshow";
import Testimonials from "@/components/testimonials";
import { PRESS_LOGOS } from "@/lib/content";
import WordReveal from "@/components/word-reveal";

const STATS = [
  {
    to: 10,
    big: true,
    label: "Years in the Fashion Industry",
    text: "Over a decade of refining silhouettes, colors and timeless combinations.",
  },
  {
    to: 250,
    label: "Clients dressed Impeccably",
    text: "Personalized looks curated with precision, confidence and everyday elegance.",
  },
  {
    to: 3,
    label: "Languages I Communicate In",
    text: "Connecting with clients worldwide through clear, effortless communication.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* hero */}
      <section className="pt-20 max-md:pt-10">
        <div className="text-center max-md:px-5">
          <h1 className="display text-[2rem] text-primary md:text-[3rem]"><WordReveal>
            Bonjour! I’m Prakriti
          </WordReveal></h1>
          <h2 className="font-serif text-[10vw] font-bold leading-[1em] tracking-[-0.05em]"><WordReveal>
            Styling Coach
          </WordReveal></h2>
        </div>
        <div className="mx-auto mt-[4%] flex max-w-[95vw] justify-center px-5 max-lg:mt-10 max-lg:flex-col">
          <div className="flex w-[30%] flex-col justify-end px-[60px] py-10 max-lg:w-full max-lg:px-0">
            <h5 className="meta-label mb-5"><WordReveal>About</WordReveal></h5>
            <p>
              What began as simple advice to friends gradually became a calling.
              Their transformations showed me how powerful it is to help someone
              see themselves differently. After studying at the Institut
              Français de la Mode and working with international brands and
              trend agencies, I discovered my true purpose: bringing style back
              to its human essence.
            </p>
            <Link href="/services" className="link-more mt-8">
              Work with me
            </Link>
          </div>
          <div className="relative h-[800px] w-[50%] overflow-hidden max-lg:h-[400px] max-lg:w-full">
            <Parallax className="absolute -top-[25%] h-[150%] w-full">
              <Image
                src="/images/about-hero-pic-v2-683x1024.jpg"
                alt="Prakriti Osti portrait"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
                priority
              />
            </Parallax>
          </div>
          <div className="flex w-[30%] flex-col justify-end gap-10 px-[60px] py-10 max-lg:w-full max-lg:px-0">
            <p>
              I collaborate with professionals, creatives, and travelers who
              want to redefine how they present themselves with clarity,
              elegance, and authenticity.
            </p>
            <div className="flex items-center gap-5 max-md:flex-col max-md:items-start">
              <span className="w-[150px] shrink-0 font-medium max-md:w-auto">
                Featured in
              </span>
              <div className="group flex w-full overflow-hidden">
                <div className="flex w-max animate-[marquee_25s_linear_infinite] items-center gap-[30px] pr-[30px] group-hover:[animation-play-state:paused]">
                  {[...PRESS_LOGOS, ...PRESS_LOGOS].map((src, i) => (
                    <img key={i} src={src} alt="" className="h-8 w-auto shrink-0" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* recognition */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-[95vw] items-center gap-[120px] px-5 pb-[65px] pt-10 max-lg:flex-col max-md:pb-5 max-md:pt-[60px]">
          <h2 className="display max-lg:[writing-mode:horizontal-tb] lg:[writing-mode:vertical-rl] lg:rotate-180 text-[2.3rem] text-white md:text-[4rem] lg:text-[5.6rem] max-lg:w-full max-lg:pl-2.5 lg:w-[60px]"><WordReveal>
            Recognition
          </WordReveal></h2>
          <div className="w-full lg:w-4/5">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* my story */}
      <section className="mx-auto grid max-w-[95vw] gap-[100px] px-5 max-md:gap-0 md:grid-cols-2">
        <div className="py-[8%] max-md:py-10">
          <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
            <i>behind the style</i>
          </WordReveal></h4>
          <h2 className="display text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>
            My Story
          </WordReveal></h2>
          <p className="lede mt-8">
            Style has always felt like a quiet form of self-expression to me —
            intuitive, intentional, and powerful when it truly reflects who you
            are.
          </p>
          <div className="h-[50px]" />
          <p>
            I’ve always believed that style is less about trends and more about
            intention. The way we dress can quietly shape how we move through
            the world, influencing confidence, presence, and ease. For me,
            fashion has always been a form of thoughtful self-expression.
          </p>
          <p className="mt-6">
            Before working as a stylist, I spent years observing how people
            interact with their wardrobes — what they reach for, what they
            avoid, and why certain pieces make them feel more like themselves.
            That curiosity became the foundation of my approach: understanding
            the person first, then building the style around them.
          </p>
          <p className="mt-6">
            Today, I help clients simplify their wardrobes and refine their
            personal style through clarity and structure. My work blends
            intuition with strategy, creating looks that feel effortless,
            authentic, and aligned with real life — not just the moment.
          </p>
        </div>
        <Slideshow />
      </section>

      <CtaBannerQuote />

      <CtaTrio />

      {/* counters */}
      <section className="mx-auto max-w-[95vw] px-5">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="grid grid-cols-1 items-end gap-10 border-b border-primary py-[4%] last:border-b-0 max-md:items-start max-md:gap-5 md:grid-cols-[250px_2fr_1fr]"
          >
            <div className="display text-[6vw] leading-[1.1em] text-primary max-md:text-[3rem]">
              <Counter to={s.to} />
            </div>
            <h4 className="eyebrow text-[30px]"><WordReveal>{s.label}</WordReveal></h4>
            <p className="max-w-[300px] max-md:max-w-none">{s.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
