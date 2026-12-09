import Image from "next/image";
import Link from "next/link";
import CtaButton from "@/components/cta-button";
import InstagramFeed from "@/components/instagram-feed";
import Parallax from "@/components/parallax";
import Reveal from "@/components/reveal";
import MethodTimeline from "@/components/method-timeline";
import ServicesCarousel from "@/components/services-carousel";
import Testimonials from "@/components/testimonials";
import {
  FASHION_BREAKTHROUGH_LESSONS,
  POSTS,
  PRESS_LOGOS,
  WHAT_YOU_GET,
} from "@/lib/content";
import WordReveal from "@/components/word-reveal";

const Boxed = ({ className = "", children }: { className?: string; children: React.ReactNode }) => (
  <section className={`mx-auto max-w-[95vw] px-5 ${className}`}>{children}</section>
);

const EyebrowLg = ({ children }: { children: React.ReactNode }) => (
  <h4 className="eyebrow text-[1.75rem] md:text-[3rem]"><WordReveal>{children}</WordReveal></h4>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="display text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>{children}</WordReveal></h2>
);

export default function Home() {
  return (
    <>
      {/* 01 — hero */}
      <section className="flex h-[calc(100dvh-80px)] max-lg:min-h-[600px] max-md:h-auto max-md:min-h-0 max-md:flex-col-reverse">
        <div className="flex w-full flex-col justify-center md:w-1/2">
          <div className="px-5 pb-5 pt-5 md:px-0 md:pl-[5%] md:pr-0">
            <h1 className="display text-[3rem] md:text-[6rem] lg:text-[7vw]"><WordReveal>
              Prakriti Osti
            </WordReveal></h1>
            <h4 className="eyebrow text-[2.5rem] leading-[0.95em] lg:max-w-[7.8em] lg:text-[3.6vw]"><WordReveal>
              <b>Styling </b>
              <i>coach and</i> <b>Fashion </b>
              <i>consultant</i>
            </WordReveal></h4>
            <p className="lede mt-6 max-w-[460px]">
              I’m Prakriti Osti, a fashion stylist passionate about creating
              distinctive looks that express individuality, confidence, and
              personal style. From everyday elegance to editorial fashion, I
              bring creativity and attention to detail to every styling
              experience.
            </p>
            <CtaButton href="/book" className="mt-8">
              Book a consultation
            </CtaButton>
          </div>
        </div>
        <div className="relative w-full overflow-hidden max-md:min-h-[400px] md:w-1/2">
          <Parallax
            className="absolute -top-[25%] h-[150%] w-full bg-cover bg-center"
            style={{ backgroundImage: "url(/images/hero_image_v2.jpg)" }}
          />
        </div>
      </section>

      {/* 02 — portrait intro */}
      <section className="flex bg-sand max-lg:flex-col">
        <div className="w-full lg:w-1/3">
          <div className="relative h-[300px] overflow-hidden lg:h-full lg:min-h-[560px]">
            <Parallax className="absolute -top-[25%] h-[150%] w-full">
              <Image
                src="/images/women-in-this-town.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </Parallax>
          </div>
        </div>
        <div className="flex w-full items-stretch justify-between max-lg:flex-col lg:w-2/3 max-md:items-start max-md:pt-10">
          <div className="flex w-full items-center justify-center px-8 max-md:pb-[30px] lg:w-3/5">
            <h4 className="eyebrow text-[3rem] lg:text-[4.4vw]"><WordReveal>
              <b>Fashion </b>
              <i>has always been</i> <b>my language</b>
            </WordReveal></h4>
          </div>
          <div className="mb-[50px] mr-[50px] self-end text-right max-md:self-start max-md:text-left">
            <div className="relative h-[220px] w-[170px] overflow-hidden lg:h-[340px] lg:w-[300px]">
              <Parallax className="absolute -top-[25%] h-[150%] w-full">
                <Image
                  src="/images/contact-hero-pic-896x1024.jpg"
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-[center_right]"
                />
              </Parallax>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — about me */}
      <Boxed className="max-md:flex-col-reverse lg:flex">
        <div className="w-full p-[8%] max-lg:p-[4%] max-md:p-[30px_0] md:w-1/2">
          <EyebrowLg>
            <i>a few quirks</i>
          </EyebrowLg>
          <H2>About Me</H2>
          <p className="lede mt-8">
            I’m Prakriti, a Paris-based personal stylist and shopper passionate
            about helping people express their individuality through style.
          </p>
          <p className="mt-6">
            After years working with international brands and trend agencies, I
            founded my studio in Paris to help others discover their authentic
            style.
          </p>
          <p className="mt-6">
            Whether in person or online, my approach blends intuition and
            expertise to create wardrobes that feel effortless, intentional,
            and entirely personal.
          </p>
          <CtaButton href="/about" className="mt-8">
            Read more
          </CtaButton>
        </div>
        <div className="relative w-full overflow-hidden bg-sand md:w-1/2 max-md:min-h-[400px]">
          <Parallax
            className="absolute -top-[25%] h-[150%] w-full bg-cover bg-top"
            style={{ backgroundImage: "url(/images/about-me-intro-v2.jpg)" }}
          />
        </div>
      </Boxed>

      {/* 04 — statement + featured in */}
      <section className="bg-sand px-[8%] pb-0 pt-[8%] max-md:px-5 max-md:py-[60px]">
        <h4 className="eyebrow text-[3rem] lg:text-[4.4vw]"><WordReveal>
          <i>I work</i> with <b>professionals, travelers and creatives </b>who
          want to <i>rediscover</i> their <i>personal style.</i>
        </WordReveal></h4>
        <div className="flex items-center pb-[2%] pt-[4%] max-md:pb-0 max-md:pt-10">
          <span className="w-[150px] shrink-0 font-medium max-md:w-auto">Featured in</span>
          <div className="group flex w-full overflow-hidden">
            <div className="flex w-max animate-[marquee_25s_linear_infinite] items-center gap-[60px] pr-[60px] group-hover:[animation-play-state:paused] max-md:gap-[30px] max-md:pr-[30px]">
              {[...PRESS_LOGOS, ...PRESS_LOGOS].map((src, i) => (
                <img key={i} src={src} alt="" className="h-10 w-auto shrink-0" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 — services header */}
      <Boxed className="mt-20 flex max-md:flex-col">
        <div className="w-full md:w-9/12">
          <EyebrowLg>
            <i>explore</i>
          </EyebrowLg>
          <H2>My Services</H2>
          <p className="lede max-w-[620px]">
            Personalized styling and shopping experiences designed to reveal
            your authentic elegance.
          </p>
        </div>
      </Boxed>

      {/* 06 — services carousel */}
      <section id="services" className="bg-cream pb-[100px] pt-10 max-md:pb-[60px] max-md:pt-5">
        <ServicesCarousel />
      </section>

      {/* 07 — fashion breakthrough class */}
      <section id="class" className="bg-sand">
        <div className="flex">
          <div className="w-full flex-1 px-5 py-[70px] md:py-[100px] lg:pl-[4%] lg:pr-[6%]">
            <h4 className="eyebrow text-[1.75rem] md:text-[2.4rem]"><WordReveal>
              <i>one-week online class</i>
            </WordReveal></h4>
            <h3 className="display mt-2 max-w-[16ch] text-[2.3rem] md:text-[4.4rem] leading-[1.02]"><WordReveal>
              Fashion Breakthrough
            </WordReveal></h3>
            <p className="lede mt-5 max-w-[620px]">
              A focused class that teaches you how fashion works and how to
              style it for you. In one week, you’ll learn the essentials of fit,
              colour and proportion, then turn them into outfits you can
              actually wear.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="meta-label rounded-full border border-ink/30 px-4 py-2 text-ink/60">1 week</span>
              <span className="meta-label rounded-full border border-ink/30 px-4 py-2 text-ink/60">online</span>
              <span className="meta-label rounded-full border border-ink/30 px-4 py-2 text-ink/60">fashion &amp; styling</span>
            </div>
            <div className="mt-10 grid gap-8 border-t border-ink/20 pt-8 sm:grid-cols-2">
              {FASHION_BREAKTHROUGH_LESSONS.map((lesson) => (
                <div key={lesson.n}>
                  <span className="display text-[1.5rem] leading-none text-ink/35">{lesson.n}</span>
                  <h5 className="display mt-3 text-[1.3rem] md:text-[1.6rem]"><WordReveal>{lesson.title}</WordReveal></h5>
                  <p className="mt-2 max-w-[36ch] text-[1rem] leading-[1.55em] text-ink/75">
                    {lesson.text}
                  </p>
                </div>
              ))}
            </div>
            <CtaButton href="/contact" className="mt-12">
              Join the class
            </CtaButton>
          </div>
          <div className="relative hidden w-[26%] shrink-0 overflow-hidden lg:block">
            <Parallax className="absolute -top-[25%] h-[150%] w-full">
              <Image
                src="/images/my-story-3-v2.jpg"
                alt="Fashion styling class"
                fill
                sizes="26vw"
                className="object-cover object-[45%_top]"
              />
            </Parallax>
          </div>
        </div>
      </section>

      {/* 08 + 09 — method: image left, header + timeline right */}
      <Boxed className="pb-[120px] pt-20 max-md:pb-[70px] max-md:pt-10">
        <div id="method" className="grid gap-14 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="max-w-[520px]">
              <EyebrowLg>
                <i>explore</i>
              </EyebrowLg>
              <H2>My Method</H2>
              <p className="lede mt-4 max-w-[34ch]">
                A structured yet intuitive approach to dressing with clarity,
                confidence, and intention.
              </p>
            </div>
            <div className="relative mt-8 lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-sand">
                <Parallax className="absolute -top-[25%] h-[150%] w-full">
                  <Image
                    src="/images/my-method-3.jpg"
                    alt="Prakriti Osti styling a client"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <div className="mt-16 md:mt-24">
              <MethodTimeline />
            </div>
          </div>
        </div>
      </Boxed>

      {/* 10 — free guide cta */}
      <section id="guide" className="relative flex min-h-[600px] flex-col-reverse overflow-hidden p-[4%] max-md:p-5 md:flex-row-reverse">
        <Parallax
          className="absolute -top-[15%] left-0 h-[130%] w-full bg-cover bg-center"
          style={{ backgroundImage: "url(/images/get-your-guide-bg-v2.jpg)" }}
        />
        <div className="absolute inset-0 bg-white/75" />
        <div className="relative z-10 flex w-full items-center justify-center px-[8%] max-lg:px-0 md:w-1/2">
          <div>
            <h4 className="eyebrow text-[3rem] text-ink lg:text-[4.4vw]"><WordReveal>
              <b>Get </b>
              <i>your free</i>
              <br />
              <b>Fashion Guide</b>
            </WordReveal></h4>
            <p className="mt-4 max-w-[400px] text-ink">
              Get your free Fashion Guide and discover effortless styling tips,
              timeless pieces, and smart wardrobe choices that elevate your
              everyday look.
            </p>
            <div className="mt-[30px]" />
            <a href="#" className="btn rounded-full px-6 py-4">
              free download
            </a>
          </div>
        </div>
        <div className="relative z-10 min-h-[350px] w-full md:min-h-[600px] md:w-1/2">
          <Parallax
            speed={0.25}
            className="absolute -top-[25%] h-[150%] w-full bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url(/images/get-your-guide-devices-v2.png)" }}
          />
        </div>
      </section>

      {/* 11 — recognition */}
      <section className="bg-primary">
        <Boxed className="flex items-center gap-[120px] pb-[65px] pt-10 max-lg:flex-col max-md:pb-5 max-md:pt-[60px]">
          <h2 className="display max-lg:[writing-mode:horizontal-tb] lg:[writing-mode:vertical-rl] lg:rotate-180 text-[2.3rem] text-white md:text-[4rem] lg:text-[5.6rem] max-lg:w-full max-lg:pl-2.5 lg:w-[60px]"><WordReveal>
            Recognition
          </WordReveal></h2>
          <div className="w-full lg:w-4/5">
            <Testimonials />
          </div>
        </Boxed>
      </section>

      {/* 12 — every season */}
      <section className="bg-sand">
        <Boxed className="max-lg:flex-col lg:flex lg:gap-[100px]">
          <div className="flex w-full flex-col justify-center py-[8%] max-lg:py-[4%] max-md:py-[30px] md:w-1/2 lg:sticky lg:top-20 lg:w-[calc(50%-50px)] lg:self-start">
            <EyebrowLg>
              <i>style for</i>
            </EyebrowLg>
            <H2>Every Season</H2>
            <p className="lede">
              Whether you need a quick refresh or a full wardrobe update, I
              tailor everything to you, your taste, your lifestyle, and the
              trends that truly fit.
            </p>
            <div className="h-10 max-md:h-[20px]" />
            <div>
              <p className="font-bold">What you get</p>
              <ul className="mt-[15px] flex flex-col gap-[5px]">
                {WHAT_YOU_GET.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[0.55em] h-[7px] w-[7px] shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#" className="btn mt-[30px]">
                Plan your look
              </a>
            </div>
          </div>
          <div className="flex w-full overflow-hidden md:w-1/2 lg:w-[calc(50%-50px)] max-md:min-h-[400px]">
            <div className="flex w-1/2 flex-col gap-5">
              {[
                { src: "/images/seasons-pic-1-768x1024.jpg", h: "h-[400px] max-md:h-[250px]" },
                { src: "/images/seasons-pic-2-683x1024.jpg", h: "h-[300px] max-md:h-[200px]" },
                { src: "/images/seasons-pic-3-683x1024.jpg", h: "h-[200px] max-md:h-[100px]" },
                { src: "/images/seasons-pic-6.jpg", h: "h-[300px] max-md:h-[150px]" },
                { src: "/images/blog-post-1-683x1024.jpg", h: "h-[400px] max-md:h-[200px]" },
                { src: "/images/my-story-1-v2.jpg", h: "h-[250px] max-md:h-[120px]" },
              ].map((img, i) => (
                <div key={i} className={`relative w-full overflow-hidden ${img.h}`}>
                  <Parallax className="absolute -top-[25%] h-[150%] w-full">
                    <Image src={img.src} alt="" fill sizes="20vw" className="object-cover" />
                  </Parallax>
                </div>
              ))}
            </div>
            <div className="flex w-1/2 flex-col gap-5">
              {[
                { src: "/images/seasons-pic-6.jpg", h: "h-[200px] max-md:h-[100px]" },
                { src: "/images/seasons-pic-7-683x1024.jpg", h: "h-[300px] max-md:h-[200px]" },
                { src: "/images/elevate-v2-684x1024.jpg", h: "h-[400px] max-md:h-[250px]" },
                { src: "/images/elevate-v2-1-684x1024.jpg", h: "h-[250px] max-md:h-[120px]" },
                { src: "/images/my-story-2-v2.jpg", h: "h-[400px] max-md:h-[200px]" },
                { src: "/images/blog-post-4.jpg", h: "h-[300px] max-md:h-[150px]" },
              ].map((img, i) => (
                <div key={i} className={`relative w-full overflow-hidden ${img.h}`}>
                  <Parallax className="absolute -top-[25%] h-[150%] w-full">
                    <Image src={img.src} alt="" fill sizes="20vw" className="object-cover" />
                  </Parallax>
                </div>
              ))}
            </div>
          </div>
        </Boxed>
      </section>

      {/* 14 — blog / trending */}
      <Boxed className="grid gap-5 py-[100px] md:grid-cols-2 md:gap-[60px]">
        <div>
          <div className="flex flex-col border-2 border-primary p-[30px]">
            <h5 className="meta-label text-primary"><WordReveal>Fashion</WordReveal></h5>
            <h3 className="display mt-2 text-[2.3rem]"><WordReveal>
              The Art of Dressing Effortlesly
            </WordReveal></h3>
            <div className="relative mt-5 h-[600px] overflow-hidden max-md:h-[300px]">
              <Parallax className="absolute -top-[25%] h-[150%] w-full">
                <Image src="/images/blog-post-1-683x1024.jpg" alt="" fill sizes="50vw" className="object-cover" />
              </Parallax>
            </div>
            <p className="mt-5">
              True style isn’t about trying harde, it’s about knowing what works
              and wearing it with confidence.
            </p>
            <Link href="/blog" className="link-more mt-5">
              Read more
            </Link>
          </div>
        </div>
        <div className="flex flex-col justify-between pt-[30px]">
          <h3 className="display border-b-2 border-primary pb-5 text-[1.75rem] md:text-[3rem]"><WordReveal>
            Trending Now
          </WordReveal></h3>
          <div>
            {POSTS.map((p) => (
              <article
                key={p.slug}
                className="group mb-5 border-b-2 border-primary pb-5 px-2.5"
              >
                <Link href={`/blog/${p.slug}`} className="flex transition-colors duration-300 group-hover:bg-primary">
                  <div className="relative aspect-[3/1] w-[30%] shrink-0 overflow-hidden">
                    <Parallax className="absolute -top-[25%] h-[150%] w-full">
                      <Image src={p.image} alt="" fill sizes="220px" className="object-cover" />
                    </Parallax>
                  </div>
                  <div className="flex flex-col px-[30px] pt-5">
                    <h4 className="font-sans text-[2.2rem] font-bold italic leading-[1.1em] tracking-[-0.05em]"><WordReveal>
                      {p.title}
                    </WordReveal></h4>
                    <p className="mb-[30px]">{p.excerpt}</p>
                    <span className="link-more mb-5">Read More</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Boxed>

      {/* 14 — instagram feed */}
      <InstagramFeed />
    </>
  );
}
