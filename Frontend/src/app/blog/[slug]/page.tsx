import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/cta-band";
import Parallax from "@/components/parallax";
import { POSTS } from "@/lib/content";
import WordReveal from "@/components/word-reveal";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="mx-auto max-w-[900px] px-5 py-16">
        <Link href="/blog" className="link-more mb-8">
          Back to blog
        </Link>
        <h1 className="display mt-8 text-[3rem] md:text-[4.5rem]"><WordReveal>{post.title}</WordReveal></h1>
        <p className="lede mt-6">{post.excerpt}</p>
        <div className="relative mt-10 aspect-[2/3] max-h-[800px] w-full overflow-hidden">
          <Parallax className="absolute -top-[25%] h-[150%] w-full">
            <Image src={post.image} alt={post.title} fill sizes="900px" className="object-cover" priority />
          </Parallax>
        </div>
        <div className="mt-10 flex flex-col gap-5">
          <p>
            True style isn’t about trying harder, it’s about knowing what works
            and wearing it with confidence. Every piece in your wardrobe should
            earn its place — fitting your body, your life, and the way you want
            to be seen.
          </p>
          <p>
            Start by keeping the pieces you reach for most. Notice the shapes
            and colors you love. Build outfits around them, and let go of what
            no longer serves you. Style becomes effortless when your wardrobe
            finally makes sense.
          </p>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
