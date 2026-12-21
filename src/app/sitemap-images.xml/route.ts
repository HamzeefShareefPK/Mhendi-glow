import { NextResponse } from "next/server";
import { blogPosts, designs, categories } from "@/data";
import { getAllDesigns } from "@/data/generator";

// Escape characters that are illegal in XML text/attribute content.
// Critically, the Unsplash image URLs contain "&" (e.g. ?w=600&q=85) which
// MUST be escaped as "&amp;" or Google rejects the entire sitemap as invalid.
function xml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const dynamic = "force-static";

export async function GET() {
  const base = "https://mehndidesignpics.com";

  // Design pages: hardcoded designs + all 20 generated per category,
  // deduplicated by slug. Each entry exposes its image to Google Images.
  const seen = new Set<string>();
  const designEntries: string[] = [];

  // Image URLs must be absolute for Google; Commons images are stored
  // site-relative. License is only asserted where we actually hold the
  // credit record (Wikimedia Commons), never blanket-claimed.
  const abs = (u: string) => (u.startsWith("/") ? `${base}${u}` : u);
  const pushDesign = (
    slug: string,
    image: string,
    title: string,
    caption: string,
    licenseUrl?: string,
  ) => {
    if (seen.has(slug)) return;
    seen.add(slug);
    designEntries.push(`
  <url>
    <loc>${xml(`${base}/design/${slug}`)}</loc>
    <image:image>
      <image:loc>${xml(abs(image))}</image:loc>
      <image:title>${xml(title)}</image:title>
      <image:caption>${xml(caption)}</image:caption>${licenseUrl ? `
      <image:license>${xml(licenseUrl)}</image:license>` : ""}
    </image:image>
  </url>`);
  };

  designs.forEach((d) => pushDesign(d.slug, d.image, d.title, d.alt, d.imageCredit?.licenseUrl));
  getAllDesigns(20).forEach((d) => pushDesign(d.slug, d.image, d.title, d.alt, d.imageCredit?.licenseUrl));

  const categoryUrls = categories
    .map(
      (c) => `
  <url>
    <loc>${xml(`${base}/${c.slug}`)}</loc>
    <image:image>
      <image:loc>${xml(c.image.startsWith("/") ? `${base}${c.image}` : c.image)}</image:loc>
      <image:title>${xml(`${c.name} Mehndi Designs 2026`)}</image:title>
      <image:caption>${xml(c.description)}</image:caption>
    </image:image>
  </url>`,
    )
    .join("\n");

  const blogUrls = blogPosts
    .map(
      (post) => `
  <url>
    <loc>${xml(`${base}/blog/${post.slug}`)}</loc>
    <image:image>
      <image:loc>${xml(abs(post.coverImage))}</image:loc>
      <image:title>${xml(post.title)}</image:title>
      <image:caption>${xml(post.alt)}</image:caption>
    </image:image>
  </url>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${designEntries.join("\n")}
${categoryUrls}
${blogUrls}
</urlset>`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
