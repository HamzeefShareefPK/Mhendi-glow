import DesignCard from "@/components/gallery/DesignCard";
import BlogCard from "@/components/blog/BlogCard";
import { designs, blogPosts } from "@/data";
import { getAllDesigns } from "@/data/generator";
import { Search } from "lucide-react";

// Server-side search over the full catalogue (curated + generated designs
// and all blog posts). Previously this was a client component importing
// the whole data barrel, which shipped every blog article body in the
// client JS bundle and only searched the 12 curated designs.
export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q || "").trim().toLowerCase();

  const seen = new Set<string>();
  const allDesigns = [...designs, ...getAllDesigns(20)].filter((d) => {
    if (seen.has(d.slug)) return false;
    seen.add(d.slug);
    return true;
  });

  const matchedDesigns = q
    ? allDesigns.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q.replace(/\s+/g, "-")) ||
          d.tags.some((t) => t.toLowerCase().includes(q)),
      )
    : [];

  const matchedPosts = q
    ? blogPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q),
      )
    : [];

  const shownDesigns = matchedDesigns.slice(0, 48);
  const shownPosts = matchedPosts.slice(0, 24);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Search size={18} className="text-henna-400" />
          <h1 className="font-serif text-2xl font-semibold text-henna-900 dark:text-henna-100">
            Search Results
          </h1>
        </div>
        <p className="text-henna-600 dark:text-henna-400 text-sm">
          {matchedDesigns.length + matchedPosts.length} results for &ldquo;
          <strong>{searchParams.q || ""}</strong>&rdquo;
        </p>
      </div>

      {shownDesigns.length > 0 && (
        <div className="mb-12">
          <h2 className="section-title">Designs ({matchedDesigns.length})</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {shownDesigns.map((d) => (
              <DesignCard key={d.id} design={d} />
            ))}
          </div>
        </div>
      )}

      {shownPosts.length > 0 && (
        <div>
          <h2 className="section-title">Articles ({matchedPosts.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shownPosts.map((p) => (
              <BlogCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      )}

      {matchedDesigns.length === 0 && matchedPosts.length === 0 && (
        <div className="text-center py-20">
          <span className="text-5xl mb-4 block">🌸</span>
          <h2 className="font-serif text-xl font-semibold text-henna-900 dark:text-henna-100 mb-2">
            No results found for &ldquo;{searchParams.q || ""}&rdquo;
          </h2>
          <p className="text-henna-500 text-sm">
            Try searching for bridal, arabic, eid, or minimal mehndi
          </p>
        </div>
      )}
    </div>
  );
}
