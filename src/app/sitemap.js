import { allPaths } from "@/data/catalog";
import { SITE } from "@/data/site";

export default function sitemap() {
  const now = new Date();
  const pages = ["/", "/wedding-jewellery-varanasi", "/about-us", ...allPaths()];
  return pages.map((p) => ({
    url: `${SITE.url}${p === "/" ? "" : p}`,
    lastModified: now,
    changeFrequency: p === "/" || p.startsWith("/wedding") ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.startsWith("/wedding") ? 0.9 : p.split("/").length === 3 ? 0.8 : 0.6,
  }));
}
