import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import { blogPosts } from "@/data";

export const metadata: Metadata = {
  title: "Mehndi Design Blog — Tips, Tutorials & Trends",
  description:
    "Read the latest mehndi design articles — bridal tips, arabic tutorials, eid ideas, and expert mehndi advice.",
  alternates: { canonical: "https://mehndidesignpics.com/blog" },
  openGraph: {
    title: "Mehndi Blog — Tips, Guides & Design Ideas 2026",
    description: "Mehndi tips, aftercare guides, festival ideas and design inspiration from MehndiDesignPics.",
    url: "https://mehndidesignpics.com/blog",
    siteName: "MehndiDesignPics",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "MehndiDesignPics" }],
  },
  keywords: ["mehndi blog","mehndi tips","henna tutorial","bridal mehndi tips","arabic mehndi tutorial","mehndi aftercare","dark mehndi tips","mehndi for beginners"],
};

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-henna-900 dark:text-henna-100 mb-3">
          Mehndi Blog
        </h1>
        <p className="text-henna-600 dark:text-henna-400 max-w-xl mx-auto">
          Tips, tutorials, trends and inspiration — everything about mehndi in one place.
        </p>
      </div>

      {/* Latest articles as cards; full archive as compact links below.
          Rendering all 111 cards made this page ~976 KB of HTML. */}
      <h2 className="sr-only">Latest mehndi articles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.slice(0, 24).map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <h2 className="font-serif text-2xl font-semibold text-henna-900 dark:text-henna-100 mt-14 mb-4">
        All Mehndi Articles
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
        {blogPosts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.slug}`} className="text-sm text-henna-700 dark:text-henna-300 hover:text-henna-500 hover:underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
