import Link from "next/link";
import WordReveal from "@/components/word-reveal";

export default function CtaBand() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-[95vw] px-[8%] py-[8%] max-md:px-5 max-md:py-[60px]">
        <h4 className="eyebrow text-[3rem] lg:text-[4.4vw]"><WordReveal>
          Ready to <i>elevate your</i> Style?
        </WordReveal></h4>
        <h2 className="display mt-4 text-[2.3rem] md:text-[4rem] lg:text-[5.6rem]"><WordReveal>
          Let’s create your signature look.
        </WordReveal></h2>
        <Link href="/contact" className="btn mt-12">
          Start your style journey
        </Link>
      </div>
    </section>
  );
}
