import type { Metadata } from "next";
import { notFound }    from "next/navigation";
import Image           from "next/image";
import Link            from "next/link";
import { Download, ArrowLeft, Tag, Calendar } from "lucide-react";
import ShareButton from "@/components/gallery/ShareButton";
import DesignCard      from "@/components/gallery/DesignCard";
import Breadcrumb      from "@/components/seo/Breadcrumb";
import JsonLd          from "@/components/seo/JsonLd";
import { imageObjectSchema } from "@/lib/seo";
import { designs, categories } from "@/data";
import { getAllDesigns } from "@/data/generator";
import RelatedCategories from "@/components/seo/RelatedCategories";
import RelatedArticles from "@/components/seo/RelatedArticles";
import FAQSection from "@/components/seo/FAQSection";
import { getCategoryArticle } from "@/data/categoryContent";
import { CATEGORY_FAQS } from "@/data/categoryFaqs";

// Map a design tag to the most relevant category page (crawlable internal link),
// falling back to search when no category matches.
const CATEGORY_SLUGS = new Set(categories.map((c) => c.slug));
function tagHref(tag: string): string {
  const t = tag.toLowerCase().trim();
  const direct = `${t.replace(/\s+/g, "-")}-mehndi-design`;
  if (CATEGORY_SLUGS.has(direct)) return `/${direct}`;
  const aliases: Record<string, string> = {
    bridal: "bridal-mehndi-design", dulhan: "dulhan-mehndi-design",
    wedding: "bridal-mehndi-design", arabic: "arabic-mehndi-design",
    pakistani: "pakistani-mehndi-design", indian: "indian-mehndi-design",
    eid: "eid-mehndi-design", floral: "floral-mehndi-design",
    flowers: "floral-mehndi-design", minimal: "minimal-mehndi-design",
    simple: "easy-mehndi-design", easy: "easy-mehndi-design",
    finger: "finger-mehndi-design", feet: "feet-mehndi-design",
    ankle: "feet-mehndi-design", kids: "kids-mehndi-design",
    stylish: "stylish-mehndi-design", modern: "stylish-mehndi-design",
    traditional: "rajasthani-mehndi-design", mandala: "mandala-mehndi-design",
    peacock: "peacock-mehndi-design", mor: "peacock-mehndi-design",
    jaal: "jaal-mehndi-design", net: "jaal-mehndi-design",
    khafif: "khafif-mehndi-design", shaded: "shaded-mehndi-design",
    tattoo: "mehndi-tattoo-design", "full hand": "bridal-mehndi-design",
    "back hand": "back-hand-mehndi-design", "front hand": "front-hand-mehndi-design",
    "half hand": "half-hand-mehndi-design", engagement: "engagement-mehndi-design",
    sagai: "engagement-mehndi-design", jewellery: "jewellery-mehndi-design",
    hathphool: "jewellery-mehndi-design", bracelet: "wrist-mehndi-design",
    wrist: "wrist-mehndi-design", moroccan: "moroccan-mehndi-design",
    rajasthani: "rajasthani-mehndi-design",
  };
  if (aliases[t]) return `/${aliases[t]}`;
  return `/search?q=${encodeURIComponent(tag)}`;
}

// Lookup must cover EVERY design a category page can render, otherwise those
// card links 404. Category pages render DESIGNS_PER_CATEGORY designs each
// (see [category]/page.tsx), so the lookup must match that number. Keep in
// sync with DESIGNS_PER_CATEGORY, sitemap.ts and sitemap-images.xml.
const LOOKUP_COUNT = 20;

// Merge hardcoded designs with all generated designs (deduplicated by slug)
function getMergedDesigns() {
  const generated = getAllDesigns(LOOKUP_COUNT);
  const existingSlugs = new Set(designs.map((d) => d.slug));
  const newDesigns = generated.filter((d) => !existingSlugs.has(d.slug));
  return [...designs, ...newDesigns];
}

// Cache at module level so it's computed once per server start
const allDesigns = getMergedDesigns();

// Some titles legitimately repeat (e.g. "Bridal Peacock Mehndi" exists in
// both the bridal and the peacock collections, as different designs with
// unique images/descriptions; a few repeat within one collection too). For
// those, the page <title> gets the collection name appended — plus an
// occurrence number if the same title repeats inside one collection — so
// every design page has a unique title tag. URLs/slugs never change.
function categoryTitleOf(category: string): string {
  const base = category.replace(/-mehndi-design$/, "").replace(/-mehndi$/, "").replace(/-/g, " ");
  return base.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
const displayTitleBySlug = new Map<string, string>();
{
  const byTitle = new Map<string, typeof allDesigns>();
  for (const d of allDesigns) {
    const group = byTitle.get(d.title) ?? [];
    group.push(d);
    byTitle.set(d.title, group);
  }
  for (const group of Array.from(byTitle.values())) {
    if (group.length < 2) continue;
    const seenInCategory = new Map<string, number>();
    for (const d of group) {
      const n = (seenInCategory.get(d.category) ?? 0) + 1;
      seenInCategory.set(d.category, n);
      displayTitleBySlug.set(
        d.slug,
        `${d.title} (${categoryTitleOf(d.category)} Mehndi)${n > 1 ? ` ${n}` : ""} — Free Download`,
      );
    }
  }
}

interface Props {
  params: { slug: string };
}

// Pre-render EVERY design at build time. Static (prerendered) pages are
// crawled and indexed far more reliably than on-demand server-rendered pages,
// so with the reduced per-category count we statically generate all of them.
export async function generateStaticParams() {
  const slugs = new Set<string>();
  [...designs, ...allDesigns].forEach((d) => slugs.add(d.slug));
  return Array.from(slugs, (slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = allDesigns.find((x) => x.slug === params.slug);
  if (!d) return {};
  const catDisplay = (categories.find((c) => c.slug === d.category)?.name ?? d.category.replace(/-mehndi-design$/, "").replace(/-/g, " ")).toLowerCase();
  const metaDesc = d.description.length > 150
    ? `${d.description.slice(0, 147).replace(/\s+\S*$/, "")}…`
    : d.description;
  const pageTitle = displayTitleBySlug.get(d.slug) ?? `${d.title} — Free Download`;
  return {
    title: pageTitle,
    description: `${metaDesc} Free ${catDisplay} mehndi design download.`,
    keywords: [
      ...d.tags,
      d.category.replace(/-/g, " "),
      d.title.toLowerCase(),
      `${d.title.toLowerCase()} download`,
      `${d.title.toLowerCase()} image`,
    ],
    alternates: { canonical: `https://mehndidesignpics.com/design/${d.slug}` },
    openGraph: {
      title: d.title,
      description: metaDesc,
      url: `https://mehndidesignpics.com/design/${d.slug}`,
      siteName: "MehndiDesignPics",
      locale: "en_US",
      images: [{ url: d.image, alt: d.alt }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: d.title,
      description: metaDesc,
      images: [d.image],
    },
  };
}

export default function DesignPage({ params }: Props) {
  const design = allDesigns.find((d) => d.slug === params.slug);
  if (!design) notFound();

  // Related: same category, different design
  const related = allDesigns
    .filter((d) => d.category === design.category && d.id !== design.id)
    .slice(0, 4);

  // More from same tags
  const moreLike = allDesigns
    .filter((d) => d.id !== design.id && d.tags.some((t) => design.tags.includes(t)))
    .slice(0, 4);

  const catName = categories.find((c) => c.slug === design.category)?.name ?? design.category.replace(/-mehndi-design$/, "").replace(/-/g, " ");

  // Curated designs (hand-written entries, numeric ids) carry real dates.
  // Generated designs only have a batch constant — asserting it as a
  // per-page publication date is a false freshness signal, so generated
  // pages show and claim no date.
  const isCurated = /^\d+$/.test(design.id);
  const category = categories.find((c) => c.slug === design.category);

  // ── Facts about THIS design, derived from its own catalogue data ──────
  // (title motifs, tag placement, tag occasions). Everything rendered from
  // these is a true statement about how this design is catalogued — it is
  // what differentiates one design page from its siblings.
  const PLACEMENT_TAGS = ["full hand", "back hand", "front hand", "half hand", "finger", "feet", "ankle", "wrist", "palm", "leg", "shoulder", "arm"];
  const placement = design.tags.find((t) => PLACEMENT_TAGS.includes(t.toLowerCase()));
  const MOTIF_WORDS = ["peacock", "lotus", "rose", "mandala", "paisley", "vine", "jaal", "tikki", "floral", "flower", "geometric", "heart", "dotwork", "leaf", "feather", "moon", "diamond", "star", "butterfly"];
  const titlePadded = ` ${design.title.toLowerCase()} `;
  const motifs = MOTIF_WORDS.filter((m) => titlePadded.includes(` ${m}`));
  const OCCASION_BY_TAG: Record<string, string> = {
    bridal: "weddings", wedding: "weddings", dulhan: "weddings",
    eid: "Eid", engagement: "engagements", sagai: "engagements",
    festive: "festive occasions", party: "parties",
    "karwa chauth": "Karwa Chauth", teej: "Teej", diwali: "Diwali",
    "godh bharai": "baby showers (Godh Bharai)", "baby shower": "baby showers (Godh Bharai)",
    // Batch 3 occasions — none of these tags exist on older categories,
    // so this changes no existing page's "Best for" line.
    "raksha bandhan": "Raksha Bandhan", rakhi: "Raksha Bandhan",
    haldi: "haldi ceremonies", sangeet: "sangeet nights",
    "mehndi night": "mehndi nights", anniversary: "anniversaries",
    navratri: "Navratri", holi: "Holi", "chand raat": "Chand Raat",
    "bhai dooj": "Bhai Dooj",
  };
  const occasions = Array.from(new Set(
    design.tags.map((t) => OCCASION_BY_TAG[t.toLowerCase()]).filter(Boolean) as string[],
  ));

  // This category's own FAQs (in-depth article FAQs where they exist, else
  // the hand-written category set) — real content shared with the category
  // page, shown on its design pages as supporting information.
  const catFaqs = (getCategoryArticle(design.category)?.faqs ?? CATEGORY_FAQS[design.category] ?? []).slice(0, 3);

  return (
    <>
      {/* Structured Data — ImageObject (breadcrumb schema comes from Breadcrumb component) */}
      <JsonLd data={[
        imageObjectSchema({
          name:        design.title,
          description: design.description,
          imageUrl:    design.image,
          slug:        design.slug,
          category:    design.category,
          tags:        design.tags,
          publishedAt: isCurated ? design.createdAt : undefined,
          credit: design.imageCredit,
        }),
      ]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        {/* Breadcrumb */}
        <Breadcrumb items={[
          { name: `${catName} Mehndi`,  url: `/${design.category}` },
          { name: design.title,         url: `/design/${design.slug}` },
        ]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

          {/* Image — with semantic figure/figcaption */}
          <figure className="relative rounded-2xl overflow-hidden border border-henna-200 dark:border-henna-800">
            <Image
              src={design.image}
              alt={design.alt}   // Keyword-rich alt text
              width={600}
              height={750}
              sizes="(max-width: 1024px) 100vw, 600px"
              className="w-full h-auto object-cover"
              priority
              itemProp="image"
            />
          </figure>

          {/* Info — semantic article */}
          <article
            itemScope
            itemType="https://schema.org/ImageObject"
            className="flex flex-col"
          >
            {/* Category badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="cat-badge capitalize" itemProp="about">{catName} Mehndi</span>
              {design.trending && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-henna-400 text-white">Trending</span>
              )}
              {design.featured && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-mehndi text-white">Featured</span>
              )}
            </div>

            {/* H1 — Primary keyword */}
            <h1
              className="font-serif text-2xl sm:text-3xl font-semibold text-henna-900 dark:text-henna-100 mb-3 leading-tight"
              itemProp="name"
            >
              {design.title}
            </h1>

            {/* Date — only for curated designs, whose dates are real */}
            {isCurated && (
              <div className="flex items-center gap-2 text-xs text-henna-500 mb-4">
                <Calendar size={12} />
                <time dateTime={design.createdAt} itemProp="datePublished">
                  {new Date(design.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </time>
              </div>
            )}

            {/* Description — semantic SEO paragraph */}
            <p
              className="text-henna-600 dark:text-henna-400 mb-4 leading-relaxed text-sm"
              itemProp="description"
            >
              {design.description}
            </p>

            {/* Extended description — composed from this design's own
                catalogue facts (placement, motifs, occasions), so it reads
                differently on every page instead of repeating one template */}
            <p className="text-henna-600 dark:text-henna-400 mb-6 leading-relaxed text-sm">
              {placement
                ? <>Drawn for the {placement}, this {catName} pattern
                  {motifs.length > 0
                    ? <> is built around {motifs.slice(0, 2).join(" and ")} motifs, with the detailing kept fine enough to copy line by line from the photo.</>
                    : <> balances its main motif against open space, which makes it straightforward to copy line by line from the photo.</>}
                  </>
                : <>This {catName} pattern
                  {motifs.length > 0
                    ? <> is built around {motifs.slice(0, 2).join(" and ")} motifs, with the detailing kept fine enough to copy line by line from the photo.</>
                    : <> balances its main motif against open space, which makes it straightforward to copy line by line from the photo.</>}
                  </>}
              {occasions.length > 0 && (
                <> It is most often chosen for {occasions.join(", ")}, and it works equally well as a full look on its own or as one hand paired with a simpler second design.</>
              )}
              {occasions.length === 0 && (
                <> It works equally well as a full look on its own or as one hand paired with a simpler second design.</>
              )}
              {" "}Download it for free and recreate it at home, or show it to your mehndi artist as a reference.
            </p>

            {design.imageCredit && (
              <p className="text-xs text-henna-500 dark:text-henna-400 mb-6">
                Photo: {design.imageCredit.author} via{" "}
                <a href={design.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2">
                  Wikimedia Commons
                </a>
                , licensed under{" "}
                <a href={design.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2">
                  {design.imageCredit.license}
                </a>
                .
              </p>
            )}

            {/* Design details — the facts of this design, from its own data */}
            <div className="mb-6 rounded-xl border border-henna-200 dark:border-henna-800 bg-henna-50 dark:bg-henna-900/40 p-4">
              <h2 className="text-sm font-semibold text-henna-900 dark:text-henna-100 mb-3">Design details</h2>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-henna-500">Style</dt>
                <dd className="text-henna-700 dark:text-henna-300 capitalize">{category?.name ?? catName} mehndi</dd>
                {placement && (
                  <>
                    <dt className="text-henna-500">Placement</dt>
                    <dd className="text-henna-700 dark:text-henna-300 capitalize">{placement}</dd>
                  </>
                )}
                {motifs.length > 0 && (
                  <>
                    <dt className="text-henna-500">Main motifs</dt>
                    <dd className="text-henna-700 dark:text-henna-300 capitalize">{motifs.slice(0, 3).join(", ")}</dd>
                  </>
                )}
                {occasions.length > 0 && (
                  <>
                    <dt className="text-henna-500">Best for</dt>
                    <dd className="text-henna-700 dark:text-henna-300 capitalize">{occasions.join(", ")}</dd>
                  </>
                )}
                <dt className="text-henna-500">Collection</dt>
                <dd className="text-henna-700 dark:text-henna-300">
                  <Link href={`/${design.category}`} className="underline decoration-dotted underline-offset-2 hover:text-henna-500">
                    {category?.name ?? catName} mehndi designs
                  </Link>
                  {category?.description ? <> — {category.description.charAt(0).toLowerCase() + category.description.slice(1)}</> : null}
                </dd>
              </dl>
            </div>

            {/* Tags — Semantic keywords */}
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="flex items-center gap-1 text-xs text-henna-500">
                <Tag size={12} />
                <span>Tags:</span>
              </div>
              {design.tags.map((tag) => (
                <Link
                  key={tag}
                  href={tagHref(tag)}
                  className="tag-pill text-xs capitalize"
                  rel="tag"
                  itemProp="keywords"
                >
                  {tag}
                </Link>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href={design.image}
                download={design.slug}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
                aria-label={`Download ${design.title}`}
              >
                <Download size={16} />
                Download Free
              </a>
              <ShareButton title={design.title} slug={design.slug} />
            </div>

            {/* Tip box */}
            <div className="p-4 bg-henna-100 dark:bg-henna-800 rounded-xl border-l-4 border-henna-400 text-sm">
              <p className="text-henna-700 dark:text-henna-300">
                <strong className="text-henna-400">📌 Pro Tip:</strong>{" "}
                Save this design on Pinterest to find it later easily. Share on WhatsApp with your mehndi artist!
              </p>
            </div>

            {/* Internal links — important for SEO */}
            <div className="mt-6 pt-5 border-t border-henna-200 dark:border-henna-800">
              <p className="text-xs text-henna-500 mb-2">More collections:</p>
              <div className="flex flex-wrap gap-2">
                {[design.category, "bridal-mehndi-design", "arabic-mehndi-design", "eid-mehndi-design"]
                  .filter((cat, i, arr) => arr.indexOf(cat) === i)
                  .slice(0, 3)
                  .map((cat) => (
                    <Link
                      key={cat}
                      href={`/${cat}`}
                      className="text-xs text-henna-600 dark:text-henna-300 hover:underline capitalize"
                    >
                      {cat.replace(/-/g, " ")} →
                    </Link>
                  ))}
              </div>
            </div>
          </article>
        </div>

        {/* Related Designs — same category */}
        {related.length > 0 && (
          <section className="mt-14" aria-label="Related mehndi designs">
            <h2 className="section-title">
              More {catName} Mehndi Designs
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((d) => <DesignCard key={d.id} design={d} />)}
            </div>
          </section>
        )}

        {/* You May Also Like — cross-category */}
        {moreLike.length > 0 && (
          <section className="mt-10" aria-label="Similar mehndi designs">
            <h2 className="section-title">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {moreLike.map((d) => <DesignCard key={d.id} design={d} />)}
            </div>
          </section>
        )}

        {/* Back link */}
        <div className="mt-8">
          <Link
            href={`/${design.category}`}
            className="inline-flex items-center gap-2 text-sm text-henna-600 dark:text-henna-300 hover:text-henna-700 font-medium transition-colors"
          >
            <ArrowLeft size={16} />
            Back to {catName} mehndi designs
          </Link>
        </div>
      </div>

      {/* Category FAQs — this design's style, answered (real category content) */}
      {catFaqs.length > 0 && (
        <FAQSection
          schema={false}
          faqs={catFaqs}
          title={`${category?.name ?? catName} Mehndi FAQs`}
        />
      )}

      {/* Related guides + sibling styles — internal linking */}
      <RelatedArticles category={design.category} />
      <RelatedCategories currentSlug={design.category} />
    </>
  );
}
