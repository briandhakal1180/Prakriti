"use client";

import { useId } from "react";

export default function RotatingBadge({
  text,
  href = "#",
}: {
  text: string;
  href?: string;
}) {
  const pathId = `badge-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const label = `${text} • ${text} •`;
  return (
    <a href={href} className="group relative block h-[160px] w-[160px] max-md:h-[140px] max-md:w-[140px]">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full animate-[spin-slow_20s_linear_infinite] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-primary font-sans text-[8.2px] font-bold uppercase [letter-spacing:2.4px]">
          <textPath href={`#${pathId}`}>{label}</textPath>
        </text>
      </svg>
      <span className="meta-label absolute inset-0 flex items-center justify-center group-hover:text-primary">
        View all
      </span>
    </a>
  );
}
