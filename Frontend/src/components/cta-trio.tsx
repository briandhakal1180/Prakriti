import Link from "next/link";
import Parallax from "@/components/parallax";
import WordReveal from "@/components/word-reveal";

export default function CtaTrio() {
  return (
    <section className="flex min-h-[400px] bg-primary max-lg:min-h-0 max-lg:flex-col">
      <div className="relative w-1/4 overflow-hidden max-lg:min-h-[300px] max-lg:w-full">
        <Parallax
          className="absolute -top-[25%] h-[150%] w-full bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero_image_v2.jpg)" }}
        />
      </div>
      <div className="flex w-[45%] flex-col items-center justify-center gap-4 p-[4%] text-center max-lg:w-full max-lg:py-10">
        <p className="lede text-white">Ready to elevate your Style?</p>
        <h4 className="eyebrow text-[2.3rem] lg:text-[4.4vw]"><WordReveal>
          Let’s create your signature look.
        </WordReveal></h4>
      </div>
      <div className="flex w-[30%] items-center justify-center max-lg:w-full max-lg:pb-10">
        <Link href="/contact" className="btn-dark">
          Start your style journey
        </Link>
      </div>
    </section>
  );
}
