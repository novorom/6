import type { MetadataRoute } from "next"

const SITE_URL = "https://cersanit-spb.ru"

// No bot-specific allow-all groups: they would override common exclusions.
// The cart can be crawled so search engines can see its noindex directive.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin$", "/admin/", "/api/", "/*.json$", "/checkout"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
