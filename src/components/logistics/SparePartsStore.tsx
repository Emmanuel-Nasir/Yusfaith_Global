import ShopStore, { type ShopConfig } from "@/components/shop/ShopStore";
import { CATEGORY_IMAGES, PART_CATEGORIES, SPARE_PARTS } from "@/lib/logistics/spare-parts";

const config: ShopConfig = {
  business: "Truck Spare Parts",
  idPrefix: "YP",
  title: "Truck Spare Parts",
  intro: "Parts for heavy-duty trucks. Pick what you need, tell us your truck, and we confirm the fit and the price.",
  heroImage: "/images/logistics/yusfaith-truck-front.jpeg",
  products: SPARE_PARTS.map((part) => ({ ...part, image: CATEGORY_IMAGES[part.category] })),
  filters: PART_CATEGORIES,
  imageFit: "cover",
  notesPlaceholder: "Truck make, model and year, e.g. Sinotruk HOWO 2019",
};

export default function SparePartsStore() {
  return <ShopStore config={config} />;
}
