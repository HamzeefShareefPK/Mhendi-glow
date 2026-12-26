/** @type {import('next').NextConfig} */
const nextConfig = {
  // ── Image optimization ────────────────────────────────
  images: {
    // Serve images directly from their CDNs (Unsplash/Commons URLs are
    // already sized). Running the Next image optimizer inside the
    // Cloudflare Worker burned the free-plan CPU budget (Cloudflare
    // reported 1,000+ CPU-limit exceedances on 2026-12-23) and can
    // return 4xx to crawlers under load.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
    formats: ["image/avif", "image/webp"],   // Serve WebP/AVIF automatically
    minimumCacheTTL: 60 * 60 * 24 * 30,     // Cache images 30 days
    deviceSizes: [384, 512, 640, 750, 828, 1080, 1200],
    imageSizes:  [128, 256, 384],
  },

  // ── Compression ───────────────────────────────────────
  compress: true,

  // ── Headers: security + SEO + performance ─────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",     value: "nosniff" },
          { key: "X-Frame-Options",             value: "DENY" },
          { key: "X-XSS-Protection",            value: "1; mode=block" },
          { key: "Referrer-Policy",             value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",          value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // CSP in REPORT-ONLY mode first — it surfaces violations in the
          // console without breaking GA, inline styles or framer-motion.
          // Promote to "Content-Security-Policy" (enforcing) once the report
          // is clean. 'unsafe-inline' is required by the inline GA snippet and
          // Tailwind/framer inline styles; fonts are self-hosted (font-src self).
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "img-src 'self' https://images.unsplash.com https://res.cloudinary.com https://pagead2.googlesyndication.com https://*.googleads.g.doubleclick.net data:",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://*.googleads.g.doubleclick.net",
              "connect-src 'self' https://www.google-analytics.com https://api.indexnow.org https://pagead2.googlesyndication.com",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "frame-src https://googleads.g.doubleclick.net https://*.googlesyndication.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
      // Public static HTML: allow shared/edge caching so repeat and
      // crawler hits do not re-run the Worker (free CPU budget).
      {
        source: "/((?!api/|_next/static/|images/).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
          },
          { key: "CDN-Cache-Control", value: "public, s-maxage=86400" },
        ],
      },
      // Cache static assets aggressively
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  // ── Redirects for SEO ─────────────────────────────────
  async redirects() {
    return [
      // Redirect www → non-www (root first: /:path* alone leaves a
      // literal ":path*" in the destination for the homepage)
      {
        source: "/",
        has: [{ type: "host", value: "www.mehndidesignpics.com" }],
        destination: "https://mehndidesignpics.com/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.mehndidesignpics.com" }],
        destination: "https://mehndidesignpics.com/:path*",
        permanent: true,
      },
    ];
  },

  // ── Poweredby header remove ───────────────────────────
  poweredByHeader: false,

  // ── Trailing slash canonical ──────────────────────────
  trailingSlash: false,
};

module.exports = nextConfig;
