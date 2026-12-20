// OpenNext configuration for Cloudflare (@opennextjs/cloudflare 1.15.0).
// Static-assets incremental cache: prerendered pages are served from Workers
// static assets, so no R2 bucket (and no payment card to activate R2) is
// needed. This app has no ISR revalidation (no revalidate anywhere), which
// is the case this cache is documented for. Deploy must use
// `npx opennextjs-cloudflare deploy` so populateCache copies the prerender
// cache into assets; a bare `wrangler deploy` would 404 SSG pages.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
});
