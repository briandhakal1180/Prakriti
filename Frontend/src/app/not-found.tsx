import Link from "next/link";
import WordReveal from "@/components/word-reveal";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[95vw] flex-col items-center px-5 py-[120px] text-center">
      <h1 className="display text-[3rem] md:text-[7vw]"><WordReveal>404</WordReveal></h1>
      <h4 className="eyebrow mt-4 text-[3rem]"><WordReveal>
        <i>this page has gone out of style</i>
      </WordReveal></h4>
      <p className="lede mt-6 max-w-[500px]">
        The page you’re looking for doesn’t exist — but your next favorite look
        is waiting.
      </p>
      <Link href="/" className="btn mt-12">
        Back to home
      </Link>
    </section>
  );
}
