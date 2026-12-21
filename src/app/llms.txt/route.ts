import { NextResponse } from "next/server";
import { blogPosts, categories } from "@/data";

// llms.txt — a plain-text map for AI assistants/answer engines that look
// for one. Generated from the same catalogue as the sitemap so it can
// never drift from the real URLs. It complements (never replaces) the
// crawlable HTML, canonicals and structured data on every page.
export const dynamic = "force-static";

export function GET() {
  const base = "https://mehndidesignpics.com";
  const designCount = 12 + categories.length * 20;
  const lines = [
    "# MehndiDesignPics",
    "",
    `> Free mehndi (henna) design gallery: ${designCount.toLocaleString("en-US")} design pages across ${categories.length} categories, plus ${blogPosts.length} guides. Designs are for personal inspiration/reference; some photos are licensed stock and some are Wikimedia Commons images credited on each design page.`,
    "",
    "## Main pages",
    "",
    `- [Homepage](${base}/): latest designs and popular categories`,
    `- [All categories](${base}/categories): browse every mehndi style`,
    `- [Blog](${base}/blog): tutorials, aftercare and design guides`,
    `- [About](${base}/about): what the site is`,
    `- [Sitemap](${base}/sitemap.xml): every indexable URL`,
    `- [Image sitemap](${base}/sitemap-images.xml): design images with titles/captions`,
    "",
    "## Design categories",
    "",
    ...categories.map((c) => `- [${c.name} Mehndi Designs](${base}/${c.slug}): ${c.description}`),
    "",
    "## Guides",
    "",
    ...blogPosts.map((p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.excerpt}`),
    "",
  ];
  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
