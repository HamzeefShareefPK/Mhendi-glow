import type { Metadata } from "next";
import Link from "next/link";
import HeroSection     from "@/components/home/HeroSection";
import SearchBar       from "@/components/home/SearchBar";
import TrendingSection from "@/components/home/TrendingSection";
import CategoryGrid    from "@/components/home/CategoryGrid";
import MasonryGallery  from "@/components/gallery/MasonryGallery";
import BlogSection     from "@/components/home/BlogSection";
import EidBanner       from "@/components/home/EidBanner";
import Newsletter      from "@/components/home/Newsletter";
import HomeContent     from "@/components/home/HomeContent";
import FAQSection      from "@/components/seo/FAQSection";
import JsonLd          from "@/components/seo/JsonLd";
import { buildMetadata, websiteSchema, organizationSchema } from "@/lib/seo";
import { generateCategoryDesigns } from "@/data/generator";
import { categories } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Mehndi Designs 2026 — Latest Beautiful Mehndi Design Photos for Hands",
  description: "Browse 1,900+ latest mehndi designs for hands — simple, bridal, Arabic, Pakistani, Eid, front hand and back hand mehndi design photos for girls and kids. Free to download, updated daily.",
  keywords: ["mehndi designs", "mehndi designs 2026", "mehndi designs for hands", "simple mehndi designs", "bridal mehndi designs", "arabic mehndi designs", "eid mehndi design", "henna designs"],
  image: "/images/og-image.jpg",
  imageAlt: "Latest mehndi designs 2026 — beautiful mehndi design photos for hands",
  imageWidth: 1200,
  imageHeight: 630,
  url: "/",
});

// Homepage FAQs — targets "People Also Ask" on Google
const HOME_FAQS = [
  {
    question: "What are the latest mehndi designs for 2026?",
    answer: "The latest mehndi trends for 2026 include minimal Arabic mehndi, geometric patterns, floral finger mehndi, and fusion bridal designs that combine Pakistani and Arabic styles. Minimal mehndi with negative space is especially popular this year.",
  },
  {
    question: "Which mehndi design is best for beginners?",
    answer: "For beginners, simple Arabic mehndi designs are the easiest to learn. Start with basic floral patterns, single stems, and leaf designs. Finger mehndi is also great for beginners as the designs are small and manageable.",
  },
  {
    question: "How long does mehndi last on hands?",
    answer: "Mehndi typically lasts 1–3 weeks on hands. The color starts as orange, darkens to deep brown/maroon within 24–48 hours, and gradually fades. Using natural henna, leaving it on for 6–8 hours, and avoiding water for the first 24 hours helps it last longer.",
  },
  {
    question: "What is the difference between Arabic and Pakistani mehndi?",
    answer: "Arabic mehndi features flowing floral patterns with lots of empty space between designs. Pakistani mehndi is more intricate and dense, with fine detailed patterns covering more of the hand. Pakistani bridal mehndi often includes more complex geometrical elements.",
  },
  {
    question: "How can I make my mehndi color darker?",
    answer: "To get a darker mehndi color: use natural henna paste, keep it on for 8+ hours, apply a lemon-sugar solution while drying, warm your hands near heat after removing, avoid water for 24 hours, and apply mustard oil or clove oil over dried mehndi.",
  },
  {
    question: "Is MehndiDesignPics free to use?",
    answer: "Yes! MehndiDesignPics is completely free. You can browse, download, and share all mehndi designs for personal use at no cost. We have 1,900+ designs across 90+ mehndi categories updated regularly.",
  },
];

// Generate a mixed set of mehndi designs from ALL categories for the
// homepage gallery (derived from data so new style pages are automatically
// represented). 48 keeps the serialized gallery payload lean — the previous
// 200-design payload was a major contributor to the homepage's 684 KB HTML.
const CATEGORIES = categories.map((c) => c.slug);

function getMixedDesigns(total: number) {
  const perCat = Math.ceil(total / CATEGORIES.length);
  const pool = CATEGORIES.flatMap((cat) => generateCategoryDesigns(cat, perCat));
  // Interleave categories so gallery looks varied
  const mixed = [];
  const cols = CATEGORIES.length;
  const rows = Math.ceil(pool.length / cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = c * rows + r;
      if (pool[idx]) mixed.push(pool[idx]);
    }
  }
  return mixed.slice(0, total);
}


// Highest-demand mehndi searches (Google autocomplete PK/IN, Dec 2026),
// each linked to its matching category or guide.
const POPULAR_SEARCHES = [
  { label: "Simple Mehndi Designs", href: "/simple-mehndi-design" },
  { label: "Mehndi Designs for Girls", href: "/girls-mehndi-design" },
  { label: "Aesthetic Mehndi Designs", href: "/aesthetic-mehndi-design" },
  { label: "Front Hand Mehndi Design", href: "/front-hand-mehndi-design" },
  { label: "Back Hand Mehndi Design", href: "/back-hand-mehndi-design" },
  { label: "Bridal Mehndi Designs", href: "/bridal-mehndi-design" },
  { label: "Dulhan Mehndi Design", href: "/dulhan-mehndi-design" },
  { label: "Arabic Mehndi Designs", href: "/arabic-mehndi-design" },
  { label: "Eid Mehndi Design 2026", href: "/eid-mehndi-design" },
  { label: "Chand Raat Mehndi Design", href: "/chand-raat-mehndi-design" },
  { label: "Mehndi Designs for Kids", href: "/kids-mehndi-design" },
  { label: "Finger Mehndi Designs", href: "/finger-mehndi-design" },
  { label: "Full Hand Mehndi Design", href: "/full-hand-mehndi-design" },
  { label: "Feet Mehndi Designs", href: "/feet-mehndi-design" },
  { label: "Tikki Mehndi Designs", href: "/gol-tikki-mehndi-design" },
  { label: "Easy Mehndi Designs for Beginners", href: "/easy-mehndi-design" },
  { label: "Pakistani Mehndi Designs", href: "/pakistani-mehndi-design" },
  { label: "Jewellery Mehndi Design", href: "/jewellery-mehndi-design" },
  { label: "Henna Tattoo Designs", href: "/mehndi-tattoo-design" },
  { label: "Mehndi Lagana Kaise Sikhe", href: "/blog/mehndi-lagana-kaise-sikhe" },
];

// 36 (was 48): homepage HTML crossed the 600 KB QA ceiling on 2026-12-22
// as categories/blog grew; the full gallery lives on the category pages.
const HOME_GALLERY = getMixedDesigns(36);

export default function HomePage() {
  return (
    <>
      {/* Structured Data — WebSite + Organization */}
      <JsonLd data={[websiteSchema(), organizationSchema()]} />

      {/* ── Semantic HTML structure ── */}

      {/* Hero */}
      <HeroSection />

      {/* Search */}
      <SearchBar />

      {/* Main content */}
      <div>
        {/* Trending — <section> with aria-label */}
        <TrendingSection />

        {/* Categories — nav landmark */}
        <CategoryGrid />


        {/* Popular searches — anchor-text links to the highest-demand
            categories (Google autocomplete, PK/IN, Dec 2026) */}
        <section aria-label="Popular mehndi searches" className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-henna-900 dark:text-henna-100 mb-4">
            Popular Mehndi Searches
          </h2>
          <ul className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium bg-henna-400/10 text-henna-700 dark:text-henna-200 border border-henna-400/25 hover:bg-henna-400/20 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery — 36 mixed designs from all categories */}
        <MasonryGallery
          designs={HOME_GALLERY}
          title="✦ Latest Mehndi Designs"
          showFilter={true}
        />

        {/* Blog */}
        <BlogSection />

        {/* Seasonal */}
        <EidBanner />

        {/* Long-form SEO content — 3000 words across 9 sections */}
        <HomeContent />

        {/* FAQ — targets People Also Ask */}
        <FAQSection faqs={HOME_FAQS} title="Mehndi Design FAQ" />

        {/* Newsletter */}
        <Newsletter />
      </div>
    </>
  );
}
