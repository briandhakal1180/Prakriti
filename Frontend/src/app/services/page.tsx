import Link from "next/link";
import CtaTrio from "@/components/cta-trio";
import CtaButton from "@/components/cta-button";
import SplitHero from "@/components/split-hero";
import Parallax from "@/components/parallax";
import Ticker from "@/components/ticker";
import { STYLING_SERVICES } from "@/lib/content";
import WordReveal from "@/components/word-reveal";

const FAQS = [
  {
    q: "Do you work online or only in person?",
    a: "I offer both online and in-person sessions. Virtual styling is just as personalized and effective, wherever you are.",
  },
  {
    q: "What if I’m not sure about my style yet?",
    a: "That’s completely normal. Defining your style is part of the process, and we build it together step by step.",
  },
  {
    q: "How much time does the process take?",
    a: "Timelines vary by service. Some sessions take a few hours, while full transformations unfold over multiple sessions.",
  },
  {
    q: "Do you work with all body types and budgets?",
    a: "Yes. Every service is tailored to your body type, lifestyle and budget, without compromising on quality or style.",
  },
];

function ServiceSection({
  s,
  flip,
}: {
  s: (typeof STYLING_SERVICES)[number];
  flip: boolean;
}) {
  const img = (
    <div className="relative overflow-hidden max-md:min-h-[350px]">
      <Parallax
        className="absolute -top-[25%] h-[150%] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${s.image})` }}
      />
    </div>
  );
  const text = (
    <div className={`py-[90px] max-md:py-10 ${flip ? "md:pl-[50px]" : "md:pr-[50px]"}`}>
      <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
        <i>{s.n}</i>
      </WordReveal></h4>
      <h2 className="display text-[2.1rem] md:text-[3.6rem] lg:text-[5rem]"><WordReveal>
        {s.title}
      </WordReveal></h2>
      <p className="lede mt-6 max-w-[500px]">{s.text}</p>
      <div className="h-10" />
      <p className="font-medium">Package Includes</p>
      <ul className="mt-[15px] flex flex-col gap-[5px]">
        {s.includes.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-[0.55em] h-[7px] w-[7px] shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Link href="/book" className="btn">
          Book now
        </Link>
      </div>
    </div>
  );
  return (
    <section className={flip ? "" : "bg-sand"}>
      <div className="mx-auto grid max-w-[1350px] max-md:px-5 md:grid-cols-2">
        {flip ? (
          <>
            {img}
            {text}
          </>
        ) : (
          <>
            {text}
            {img}
          </>
        )}
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* hero */}
      <SplitHero
        left={{ src: "/images/blog-post-1.jpg", width: 683, height: 1024 }}
        rightTop={{
          src: "/images/services-hero-pic2-1.jpg",
          width: 683,
          height: 1024,
        }}
        rightBottom={{ src: "/images/footer-pic-v3.jpg", width: 800, height: 600 }}
      >
        <div>
          <h1 className="display text-[3rem] md:text-[5rem] lg:text-[6vw]"><WordReveal>
            Style that<br />turns Heads
          </WordReveal></h1>
          <h4 className="eyebrow max-w-[320px] text-[1.8rem] leading-[0.95em] md:max-w-[420px] md:text-[2.4rem]"><WordReveal>
            <b>Personal styling</b> <i>for a wardrobe</i> <b>that works</b>
          </WordReveal></h4>
          <CtaButton
            href="/contact"
            className="mt-8 !border-white hover:!border-white"
          >
            Book a discovery call
          </CtaButton>
        </div>
      </SplitHero>

      {/* fold card */}
      <section className="mx-auto max-w-[1350px] px-5 py-[90px] max-md:py-10">
        <div className="grid md:grid-cols-2 md:gap-[60px]">
          <div className="relative overflow-hidden max-md:min-h-[350px]">
            <Parallax
              className="absolute -top-[25%] h-[150%] w-full bg-cover bg-center"
              style={{
                backgroundImage: "url(/images/elevate-v2-1-684x1024.jpg)",
              }}
            />
          </div>
          <div className="py-[90px] max-md:py-10">
            <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
              <i>the fastest way to</i>
            </WordReveal></h4>
            <h2 className="display mt-2 text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>
              Elevate Your Wardrobe
            </WordReveal></h2>
            <p className="lede mt-6 max-w-[500px]">
              I offer streamlined, high-impact styling services built to simplify
              your wardrobe and elevate your everyday look. Each service is
              designed to give you clarity, confidence, and a curated style that
              feels effortless from the moment you get dressed.
            </p>
          </div>
        </div>
      </section>

      {/* ticker */}
      <section className="bg-primary px-5 py-[30px] text-ink">
        <Ticker />
      </section>

      {/* service sections */}
      {STYLING_SERVICES.map((s, i) => (
        <ServiceSection key={s.title} s={s} flip={i % 2 === 1} />
      ))}

      {/* faq */}
      <section className="mx-auto flex max-w-[95vw] flex-col px-5 py-[8%] max-md:py-10 md:flex-row md:gap-[8%]">
        <div className="md:w-1/2">
          <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
            <i>questions?</i>
          </WordReveal></h4>
          <h2 className="display text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>
            FAQ
          </WordReveal></h2>
          <p className="lede mt-6 max-w-[500px]">
            A quick, no-fluff guide to how I work, what to expect and how
            styling sessions unfold — so you can book with total confidence.
          </p>
          <div className="h-10" />
          <Link href="/contact" className="btn-dark">
            Start your style journey
          </Link>
          <div className="h-10" />
        </div>
        <div className="md:w-1/2">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group border-b border-primary py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-sans text-[1.3rem] font-medium leading-[1.4em] tracking-[-0.05em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-[1.6rem] leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1350px] max-md:px-5">
        <CtaTrio />
      </div>
    </>
  );
}
