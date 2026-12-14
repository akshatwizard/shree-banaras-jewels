import jewellery from "./jewellery";
import diamond from "./diamond";
import gold from "./gold";
import gemstone from "./gemstone";
import { platinum, silver } from "./platinum-silver";

// Same order as the main menu.
export const CATEGORIES = [jewellery, diamond, gold, gemstone, platinum, silver];

export function categoryHref(cat) {
  return `/category/${cat.slug}`;
}

export function subHref(cat, sub) {
  return `/category/${cat.slug}/${sub.slug}`;
}

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getSub(catSlug, subSlug) {
  const cat = getCategory(catSlug);
  const sub = cat?.subs.find((s) => s.slug === subSlug);
  return cat && sub ? { cat, sub } : null;
}

export function allPaths() {
  const paths = [];
  for (const cat of CATEGORIES) {
    paths.push(categoryHref(cat));
    for (const sub of cat.subs) paths.push(subHref(cat, sub));
  }
  return paths;
}
