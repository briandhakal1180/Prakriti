export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Method", href: "/method" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const PRESS_LOGOS = [1, 2, 3, 4, 5, 6, 7].map(
  (n) => `/images/logo-ipsum-${n}.png`
);

export const STYLING_SERVICES = [
  {
    n: "01",
    title: "Personal Styling",
    text: "Helping individuals discover their personal style through carefully selected outfits, colors, and clothing combinations.",
    image: "/images/service-2.jpg",
    price: "$350/3 hours",
    includes: [
      "Personal color palette",
      "Outfit formulas for daily dressing",
      "Shape and silhouette guidance",
    ],
  },
  {
    n: "02",
    title: "Photoshoot Styling",
    text: "Creating visually striking outfits and fashion concepts for professional photoshoots, magazines, campaigns, and creative projects.",
    image: "/images/service-1.jpg",
    includes: [
      "Concept direction and mood boards",
      "Look-by-look outfit styling",
      "On-set adjustments and final checks",
    ],
  },
  {
    n: "03",
    title: "Wardrobe Styling",
    text: "Organizing, refining, and transforming wardrobes to create versatile outfits that suit individual lifestyles.",
    image: "/images/services-1-1.jpg",
    price: "$250/3 hours",
    includes: [
      "Full closet review and categorization",
      "Capsule wardrobe planning",
      "Gaps and redundant pieces report",
    ],
  },
  {
    n: "04",
    title: "Fashion Consultation",
    text: "Providing professional fashion advice on outfits, color combinations, silhouettes, accessories, and overall appearance.",
    image: "/images/footer-pic-v3.jpg",
    includes: [
      "One-to-one advice session",
      "Color, fit and accessory direction",
      "Personalized shopping notes",
    ],
  },
  {
    n: "05",
    title: "Event & Occasion Styling",
    text: "Creating distinctive looks for special occasions, parties, celebrations, weddings, and formal events.",
    image: "/images/my-story-2-v2.jpg",
    includes: [
      "Occasion and dress-code research",
      "Outfit and accessory selection",
      "Backup looks and timeline planning",
    ],
  },
  {
    n: "06",
    title: "Personal Shopping",
    text: "Experience a personalized shopping day, from hidden boutiques to luxury showrooms. I handpick the locations and collections that best reflect your style, needs, and budget.",
    image: "/images/services-3-1.jpg",
    price: "$850/3 hours",
    includes: [
      "Closet review",
      "Outfit planning for work & casual looks",
      "Personalized color & fit recommendations",
    ],
  },
];

export const FASHION_BREAKTHROUGH_LESSONS = [
  {
    n: "01",
    title: "Find your style",
    text: "Identify what you love, what works, and the references that feel like you.",
  },
  {
    n: "02",
    title: "Understand fashion",
    text: "Learn fit, colour, fabric and proportion so trends stop feeling confusing.",
  },
  {
    n: "03",
    title: "Style your wardrobe",
    text: "Build repeatable outfits for work, weekends and evenings from the pieces you own.",
  },
  {
    n: "04",
    title: "Shop with purpose",
    text: "Create a focused shopping list that fits your body, lifestyle and budget.",
  },
];

export const METHOD_STEPS = [
  {
    n: "01",
    title: "Understanding Your Vision",
    text: "Understanding your requirements, preferences, personality, and styling goals. We start with who you are, what your days look like, and where you want to go, so every recommendation that follows is built around you. Expect a real conversation about the clothes you love, the ones you never wear, the colors that lift you, and the silhouettes you feel strongest in. We also look at your wardrobe, your schedule, your budget, and the places you travel, because good styling has to fit a real life and not a fantasy.",
  },
  {
    n: "02",
    title: "Concept & Inspiration",
    text: "Developing styling concepts, mood boards, color palettes, and outfit inspirations. I turn your vision into a visual direction you can react to, which keeps the creative process clear, collaborative, and never guesswork. We explore proportions, textures, and the references that match your character, then narrow them down into two or three directions so you can choose with confidence instead of drowning in options. Nothing is locked in at this stage — it stays a conversation, and your feedback shapes everything that comes after it.",
  },
  {
    n: "03",
    title: "Styling & Coordination",
    text: "Selecting outfits, accessories, fabrics, and other elements to bring the concept together. Every piece is checked for fit, colour, and practicality, so the finished look works in real life and not just on a mood board. I work through what you already own first, then source only what is genuinely missing, coordinating separates, shoes, jewelry, and bags so the whole outfit reads as one thought. Fittings and adjustments happen here too, because proportion is what turns a good idea into a great look.",
  },
  {
    n: "04",
    title: "Final Look",
    text: "Delivering a complete, polished look that reflects your vision and personal style. You leave with a clear plan, a considered wardrobe, and the confidence to wear it without second-guessing. Every choice is documented in a way you can repeat, with notes on why each piece works and how to wear it again. For shoots and events, we finish with a final check on the day itself, so hair, make-up, and styling all speak the same language.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sofia L.",
    meta: "Milan",
    quote: (
      <>
        <em>Prakriti</em> completely transformed the way I dress. She helped me
        understand what <em>truly suits me</em>, now my wardrobe feels{" "}
        <em>effortless and perfectly me</em>.
      </>
    ),
  },
  {
    name: "Clara M.",
    meta: "London",
    quote: (
      <>
        <em>Prakriti</em> completely changed the way I approach my wardrobe. She
        helped me understand what truly works for me, and now getting dressed
        feels effortless.
      </>
    ),
  },
  {
    name: "Camille R.",
    meta: "Paris",
    quote: (
      <>
        Her eye for detail and ability to simplify without losing elegance is
        incredible. Thanks to <em>Prakriti</em>, my style finally feels refined
        and perfectly aligned with my lifestyle.
      </>
    ),
  },
];

export const POSTS = [
  {
    slug: "why-less-clothing-creates-better-style",
    title: "Why Less Clothing Creates Better Style",
    excerpt:
      "A refined wardrobe isn’t about having more, it’s about choosing better.",
    image: "/images/blog-post-6-683x1024.jpg",
  },
  {
    slug: "editing-your-closet-like-a-stylist",
    title: "Editing Your Closet Like a Stylist",
    excerpt:
      "Less clutter, more clarity and outfits that finally make sense.",
    image: "/images/blog-post-5-683x1024.jpg",
  },
  {
    slug: "the-power-of-fit-why-it-changes-everything",
    title: "The Power of Fit: Why It Changes Everything",
    excerpt: "Perfect fit can elevate even the simplest outfit.",
    image: "/images/blog-post-4.jpg",
  },
  {
    slug: "how-to-build-a-capsule-wardrobe",
    title: "How to Build a Capsule Wardrobe",
    excerpt: "Fewer pieces, more outfits, and a wardrobe that works harder.",
    image: "/images/blog-post-1-683x1024.jpg",
  },
  {
    slug: "dressing-for-your-shape",
    title: "Dressing for Your Shape",
    excerpt: "Learn the proportions that make your clothes feel made for you.",
    image: "/images/elevate-v2-684x1024.jpg",
  },
  {
    slug: "five-outfits-one-weekend-away",
    title: "Five Outfits, One Weekend Away",
    excerpt: "A small packing plan that covers every plan on the calendar.",
    image: "/images/seasons-pic-2-683x1024.jpg",
  },
];

export const WHAT_YOU_GET = [
  "Pieces that match your goals and personal style",
  "Trend guidance tailored to you",
  "A versatile, cohesive wardrobe that feels effortless",
];
