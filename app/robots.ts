import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data";

// One wildcard rule: search engines and AI answer engines (OAI-SearchBot,
// PerplexityBot, Claude-SearchBot, Googlebot, Bingbot...) may all read the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
