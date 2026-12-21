import type { MetadataRoute } from "next";
import { allProjects, siteUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/images/numan.webp`, `${siteUrl}/og-image.jpg`],
    },
    ...allProjects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: p.kind === "work" ? 0.8 : 0.6,
      ...(p.image ? { images: [`${siteUrl}${p.image.src}`] } : {}),
    })),
  ];
}
