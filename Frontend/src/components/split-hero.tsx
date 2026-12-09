import Image from "next/image";
import Reveal from "@/components/reveal";

type HeroImage = { src: string; width: number; height: number };

export default function SplitHero({
  left,
  rightTop,
  rightBottom,
  children,
}: {
  left: HeroImage;
  rightTop: HeroImage;
  rightBottom: HeroImage;
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-[calc(100dvh-80px)] min-h-[600px] items-stretch bg-primary p-5 max-md:h-auto max-md:min-h-0 max-md:flex-col">
      <div className="w-1/3 max-md:hidden">
        <Reveal>
          <Image
            {...left}
            alt=""
            className="mt-20 h-[560px] w-full max-w-[380px] translate-y-20 object-cover"
          />
        </Reveal>
      </div>
      <div className="flex w-1/3 items-center justify-center text-center max-md:w-full max-md:justify-start max-md:text-left">
        {children}
      </div>
      <div className="w-1/3 max-md:hidden">
        <Reveal className="h-full">
          <div className="flex h-full flex-col justify-center">
            <Image {...rightTop} alt="" className="ml-auto h-auto w-[80%]" />
            <Image
              {...rightBottom}
              alt=""
              className="-mt-[35%] h-auto w-[55%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
