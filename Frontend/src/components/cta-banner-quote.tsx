export default function CtaBannerQuote() {
  return (
    <section className="relative overflow-hidden px-[8%] py-[8%] ml-[10%] max-md:mx-0 max-md:px-5 max-md:py-16">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/about-cta-bg-scaled-1.jpg)" }}
      />
      <h4 className="eyebrow relative mx-auto max-w-[980px] text-center text-[2.6rem] text-primary lg:text-[4.4vw]">
        Fashion, has always been about more than clothes, it’s about
        self-expression, confidence and identity.
      </h4>
    </section>
  );
}
