import BlogCard from "@/components/blog/BlogCard";
import { blogPosts } from "@/data";
import { getRelatedPosts } from "@/lib/related";
import type { BlogPost } from "@/types";

// Internal-linking module: surfaces related blog posts. Pass a `post` to get
// scored related articles, or a `category` to surface posts in that area.
// This is what creates blog→blog and gallery→blog links that didn't exist.
export default function RelatedArticles({
  post,
  category,
  seed,
  heading = "Related Mehndi Guides & Articles",
  limit = 3,
}: {
  post?: BlogPost;
  category?: string;
  seed?: string;
  heading?: string;
  limit?: number;
}) {
  let picks: BlogPost[] = [];

  if (post) {
    picks = getRelatedPosts(post, blogPosts, limit);
  } else if (category) {
    const stem = category.toLowerCase().replace(/-mehndi-design$/, "").replace(/-/g, " ");
    const words = stem.split(" ").filter((w) => w.length > 2);
    const scored = blogPosts
      .map((p) => {
        const hay = `${p.title} ${p.excerpt} ${p.category} ${(p.tags ?? []).join(" ")}`.toLowerCase();
        let score = 0;
        if (hay.includes(stem)) score += 10;
        for (const w of words) if (hay.includes(w)) score += 3;
        return { p, score };
      })
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((s) => s.p);
    const evergreen = blogPosts.filter((p) =>
      /tips|safety|guide|how to|aftercare|darker/i.test(`${p.category} ${p.title}`),
    );
    const ranked = [...scored, ...evergreen.filter((p) => !scored.some((s) => s.id === p.id))];
    if (ranked.length) {
      const pool = ranked.slice(0, Math.max(limit, 9));
      const key = seed ?? category;
      let h = 0;
      for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
      const off = pool.length > limit ? h % pool.length : 0;
      picks = Array.from({ length: Math.min(limit, pool.length) }, (_, i) => pool[(off + i) % pool.length]);
    }
  } else {
    picks = blogPosts.slice(0, limit);
  }

  if (picks.length === 0) return null;

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 py-10 border-t border-henna-200 dark:border-henna-800"
      aria-label={heading}
    >
      <h2 className="section-title">{heading}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {picks.map((p) => (
          <BlogCard key={p.id} post={p} />
        ))}
      </div>
    </section>
  );
}
