import { CATEGORIES, categoryHref, subHref } from "@/data/catalog";
import { SITE } from "@/data/site";

const img = (p) => `${SITE.url}${p}`;

export default function sitemap() {
  const lastModified = new Date();
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly", images: ["/media/sbj/showroom-bridal-wall.webp", "/media/sbj/showroom-interior-wide.webp"] },
    { path: "/wedding-jewellery-varanasi", priority: 0.9, changeFrequency: "weekly", images: ["/media/sbj/banner-wedding-hero.webp", "/media/sbj/banner-aap-humare-khaas-hai.webp"] },
    { path: "/about-us", priority: 0.5, changeFrequency: "yearly", images: ["/media/sbj/showroom-necklace-wall.webp"] },
  ];
  for (const c of CATEGORIES) {
    pages.push({ path: categoryHref(c), priority: 0.8, changeFrequency: "monthly", images: [c.image] });
    for (const s of c.subs) pages.push({ path: subHref(c, s), priority: 0.6, changeFrequency: "monthly", images: [s.image] });
  }
  return pages.map((p) => ({
    url: `${SITE.url}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
    images: [...new Set(p.images)].map(img),
  }));
}
