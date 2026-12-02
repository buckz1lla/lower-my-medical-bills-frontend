import { guides } from "@/lib/guides";

const SITE_URL = "https://lowermymedicalbills.com";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/analyzer",
    "/guides",
    "/denial-codes",
    "/fair-price",
    "/templates",
    "/about",
    "/contact",
    "/editorial-policy",
    "/sources",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/affiliate-disclosure",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  const guideRoutes = guides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    lastModified: guide.updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // NOTE: The denial code library hub (/denial-codes) is indexed. Individual
  // denial-code pages and the procedure pages are excluded from the sitemap and
  // marked noindex, so the site is evaluated on its long-form guides, the code
  // library hub and its editorial/trust pages. To index the individual code
  // pages, change `robots` in denial-codes/[code]/page.js and add them here.
  return [...staticRoutes, ...guideRoutes];
}

