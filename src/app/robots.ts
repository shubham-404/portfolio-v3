import type { MetadataRoute } from "next";
import profile from "../data/profile.json";
const root = (process.env.NEXT_PUBLIC_SITE_URL || profile.origin).replace(
  /\/$/,
  "",
);
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${root}/sitemap.xml`,
    host: root,
  };
}
