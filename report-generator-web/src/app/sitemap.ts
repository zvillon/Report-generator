import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Only indexable routes belong here. Login and register are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
