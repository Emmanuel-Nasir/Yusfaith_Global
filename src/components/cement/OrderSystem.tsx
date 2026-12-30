import ShopStore, { type ShopConfig } from "@/components/shop/ShopStore";
import { BRANDS, PRODUCTS } from "@/lib/cement/catalog";

const config: ShopConfig = {
  business: "Cement Depot",
  idPrefix: "YC",
  title: "Cement Depot",
  intro: "Dangote, HBM, BUA, Mangal and Purechem cement, from a few bags to a full truck. Pick what you need and we send you today's price.",
  heroImage: "/images/corporate/yusfaith-depot-truck.jpeg",
  products: PRODUCTS.map((p) => ({ ...p, category: p.brand, unit: "bag" })),
  filters: BRANDS,
  imageFit: "contain",
  notesPlaceholder: "e.g. Call before arriving at the site",
};

export default function OrderSystem() {
  return <ShopStore config={config} />;
}
