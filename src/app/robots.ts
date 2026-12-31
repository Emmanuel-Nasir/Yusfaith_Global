import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";

export const dynamic = "force-static";

/* During the beta, each page itself asks Google not to list it (see layout.tsx). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
