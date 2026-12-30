/*
  YUSFAITH BAKERY: PRODUCTS
  No prices until Yusfaith confirms them; customers request a price.
*/

export type BakeryCategory = "Bread" | "Pastries" | "Doughnuts" | "Cakes";

export type BakeryProduct = {
  id: string;
  name: string;
  category: BakeryCategory;
  description: string;
  image: string;
  unit: string;
};

const root = "/images/bakery/";

export const BAKERY_CATEGORIES: BakeryCategory[] = [
  "Bread",
  "Pastries",
  "Doughnuts",
  "Cakes",
];

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  {
    id: "sliced-bread",
    name: "Sliced Bread",
    category: "Bread",
    description: "Soft, freshly baked sliced loaf for the family table.",
    image: root + "product-sliced-bread.jpg",
    unit: "loaf",
  },
  {
    id: "bread-rolls",
    name: "Bread Rolls",
    category: "Bread",
    description: "Golden rolls, perfect for breakfast or events.",
    image: root + "product-bread-rolls.jpg",
    unit: "pack of 6",
  },
  {
    id: "soft-buns",
    name: "Soft Buns",
    category: "Bread",
    description: "Light, fluffy buns baked fresh every morning.",
    image: root + "product-soft-buns.jpg",
    unit: "pack of 6",
  },
  {
    id: "bread-assortment",
    name: "Bread Assortment",
    category: "Bread",
    description: "A mixed selection of our breads for homes and shops.",
    image: root + "product-bread-assortment.jpg",
    unit: "basket",
  },
  {
    id: "meat-pie",
    name: "Meat Pie",
    category: "Pastries",
    description: "Flaky pastry filled with seasoned minced meat.",
    image: root + "product-meat-pie-reference.jpg",
    unit: "piece",
  },
  {
    id: "assorted-pastries",
    name: "Assorted Pastries",
    category: "Pastries",
    description: "A box of our favourite pastries for sharing.",
    image: root + "product-assorted-pastries.jpg",
    unit: "box of 8",
  },
  {
    id: "glazed-doughnuts",
    name: "Glazed Doughnuts",
    category: "Doughnuts",
    description: "Classic soft doughnuts with a sweet glaze.",
    image: root + "product-glazed-doughnuts.jpg",
    unit: "box of 6",
  },
  {
    id: "chocolate-doughnuts",
    name: "Chocolate Doughnuts",
    category: "Doughnuts",
    description: "Doughnuts dipped in rich chocolate.",
    image: root + "product-chocolate-doughnuts.jpg",
    unit: "box of 6",
  },
  {
    id: "doughnut-assortment",
    name: "Doughnut Assortment",
    category: "Doughnuts",
    description: "A mixed dozen for parties and offices.",
    image: root + "product-doughnut-assortment.jpg",
    unit: "box of 12",
  },
  {
    id: "cupcakes",
    name: "Cake & Cupcakes",
    category: "Cakes",
    description: "Celebration cake with matching cupcakes. Custom orders welcome.",
    image: root + "product-cake-cupcakes.jpg",
    unit: "set",
  },
];
