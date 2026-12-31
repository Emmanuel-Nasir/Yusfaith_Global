import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";

export const dynamic = "force-static";

const PAGES = [
  "/",
  "/about/",
  "/businesses/",
  "/cement/",
  "/building-materials/",
  "/bakery/",
  "/logistics/",
  "/logistics/spare-parts/",
  "/real-estate/",
  "/projects/",
  "/contact/",
];

/* List of pages for Google. Empty until SITE_URL is filled in. */
export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_URL ? PAGES.map((page) => ({ url: `${SITE_URL}${page}` })) : [];
}
