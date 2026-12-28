import type { MetadataRoute } from "next";
import { slugs } from "../lib/site.mjs";
import profile from "../data/profile.json";
const root = (process.env.NEXT_PUBLIC_SITE_URL || profile.origin).replace(
  /\/$/,
  "",
);
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: root, changeFrequency: "monthly", priority: 1 },
    ...slugs.map((slug: string) => ({
      url: `${root}/work/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
