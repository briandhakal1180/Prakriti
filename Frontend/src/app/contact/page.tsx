import ContactForm from "@/components/contact-form";
import CtaButton from "@/components/cta-button";
import WordReveal from "@/components/word-reveal";
import SplitHero from "@/components/split-hero";

export default function ContactPage() {
  return (
    <>
      {/* hero */}
      <SplitHero
        left={{
          src: "/images/contact-hero-pic.jpg",
          width: 1400,
          height: 1600,
        }}
        rightTop={{
          src: "/images/women-in-this-town.jpg",
          width: 1000,
          height: 954,
        }}
        rightBottom={{
          src: "/images/contact-hero-pic-896x1024.jpg",
          width: 896,
          height: 1024,
        }}
      >
        <div>
          <h1 className="display text-[3rem] md:text-[5rem] lg:text-[6vw]"><WordReveal>
            Let&apos;s Connect
          </WordReveal></h1>
          <h4 className="eyebrow max-w-[320px] text-[1.8rem] leading-[0.95em] md:max-w-[420px] md:text-[2.4rem]"><WordReveal>
            <b>Personal styling</b> <i>and shopping</i> <b>in Paris</b>{" "}
            <i>and online</i>
          </WordReveal></h4>
          <CtaButton
            href="mailto:style@prakritiosti.com"
            className="mt-8 !border-white hover:!border-white"
          >
            Book a discovery call
          </CtaButton>
        </div>
      </SplitHero>

      {/* form */}
      <section className="mx-auto max-w-[900px] px-5 py-[8%] max-md:py-10">
        <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>
          <i>have a question?</i>
        </WordReveal></h4>
        <h2 className="display text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>
          I’d love to hear from you
        </WordReveal></h2>
        <p className="lede mt-6 max-w-[500px]">
          Share a few details about what you’re looking for, and I’ll guide you
          toward the right next step.
        </p>
        <div className="mt-12">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
