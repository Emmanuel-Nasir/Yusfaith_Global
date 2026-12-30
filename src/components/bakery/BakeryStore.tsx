import ShopStore, { type ShopConfig } from "@/components/shop/ShopStore";
import { BAKERY_CATEGORIES, BAKERY_PRODUCTS } from "@/lib/bakery/catalog";

const config: ShopConfig = {
  business: "Bakery",
  idPrefix: "YB",
  title: "Yusfaith Bakery",
  intro: "Bread, pastries, doughnuts and celebration cakes for homes, shops and events. Pick what you want and we send you the price.",
  heroImage: "/images/bakery/product-bread-assortment.jpg",
  products: BAKERY_PRODUCTS,
  filters: BAKERY_CATEGORIES,
  imageFit: "cover",
  notesPlaceholder: "e.g. The day you need it, or a name for the cake",
};

export default function BakeryStore() {
  return <ShopStore config={config} />;
}
