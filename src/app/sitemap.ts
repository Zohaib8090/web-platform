import type { MetadataRoute } from "next";

const SITE_URL = "https://streamverse.zohaibbaig.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/search", "/watchlist"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));
}
