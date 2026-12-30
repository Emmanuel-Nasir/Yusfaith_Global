import ShopStore, { type ShopConfig } from "@/components/shop/ShopStore";
import { CATEGORIES, PRODUCTS } from "@/lib/building-materials/catalog";

const config: ShopConfig = {
  business: "Building Materials",
  idPrefix: "YM",
  title: "Building Materials",
  intro: "Roofing, steel, blocks, plumbing, electrical, paints and timber. Pick what you need and we send you the price.",
  heroImage: "/images/building-materials/materials-warehouse.jpg",
  products: PRODUCTS,
  filters: CATEGORIES,
  imageFit: "cover",
  notesPlaceholder: "e.g. Sizes, colours or thickness you need",
};

export default function BuildingMaterialsStore() {
  return <ShopStore config={config} />;
}
