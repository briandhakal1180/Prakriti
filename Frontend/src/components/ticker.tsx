const ITEMS = [
  ["Start your", "Transformation"],
  ["Rediscover", "Your Style"],
];

export default function Ticker() {
  return (
    <div className="group flex w-full overflow-hidden">
      <div className="flex w-max animate-[marquee_20s_linear_infinite] items-center gap-[60px] pr-[60px] group-hover:[animation-play-state:paused] max-md:gap-[30px] max-md:pr-[30px]">
        {[...ITEMS, ...ITEMS].map(([a, b], i) => (
          <span
            key={i}
            className="shrink-0 whitespace-nowrap font-serif text-[2.2rem] font-medium leading-[1.1em] tracking-[-0.05em]"
          >
            <i>{a}</i> <b className="not-italic">{b}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
