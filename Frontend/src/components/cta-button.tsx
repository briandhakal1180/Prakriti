import Link from "next/link";

const SIZES = {
  default:
    "px-[50px] py-[18px] text-[0.9rem] max-md:px-[25px] max-md:py-[12px] max-md:text-sm",
  compact: "px-6 py-3 text-[0.8rem]",
};

export default function CtaButton({
  href,
  children,
  className = "",
  size = "default",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: keyof typeof SIZES;
}) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-primary bg-primary text-center font-sans font-bold uppercase leading-none tracking-[0.05em] text-cream transition-colors duration-500 hover:border-ink ${SIZES[size]} ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
      <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
        {children}
      </span>
    </Link>
  );
}
