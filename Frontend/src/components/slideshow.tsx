"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Parallax from "@/components/parallax";

const SLIDES = [
  "/images/my-story-1-v2.jpg",
  "/images/my-story-2-v2.jpg",
  "/images/my-story-3-v2.jpg",
];

export default function Slideshow() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative min-h-[500px] w-full overflow-hidden max-md:min-h-[400px]">
      <Parallax className="absolute -top-[25%] h-[150%] w-full">
        {SLIDES.map((src, n) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={n === 0}
            className={`object-cover transition-opacity duration-300 ${
              n === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </Parallax>
    </div>
  );
}
