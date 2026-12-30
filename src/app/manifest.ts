import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/* Lets customers add Yusfaith to their phone's Home Screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yusfaith Global Enterprises",
    short_name: "Yusfaith",
    description: "Request prices for cement, building materials, truck spare parts and bakery products.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f1a3d",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
