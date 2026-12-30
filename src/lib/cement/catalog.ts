/*
  YUSFAITH CEMENT DEPOT: PRODUCTS
  No prices here: prices change with the market, so staff quote every request.
*/

export type CementBrand = "Dangote" | "HBM" | "BUA" | "Mangal" | "Purechem";

export type CementProduct = {
  id: string;
  name: string;
  brand: CementBrand;
  image: string;
  description: string;
};

export const PRODUCTS: CementProduct[] = [
  // ==========================================
  // DANGOTE CEMENT
  // Photos marked "real-" are Yusfaith's own stock photos.
  // ==========================================

  {
    id: "dangote-3x",
    name: "Dangote 3X 42.5N",
    brand: "Dangote",
    image: "/images/cement/official-dangote-3x.jpg",
    description:
      "Portland limestone cement made to be extra strong, with extra life and extra yield. A dependable 42.5N grade for general construction, concrete work and block making.",
  },

  {
    id: "dangote-3x-425r",
    name: "Dangote 3X 42.5R",
    brand: "Dangote",
    image: "/images/cement/official-dangote-3x-425r.jpg",
    description:
      "The rapid-strength 42.5R version of Dangote 3X. Gains strength faster, for structural concrete such as columns, beams, slabs and foundations.",
  },

  {
    id: "dangote-blockmaster",
    name: "Dangote BlocMaster",
    brand: "Dangote",
    image: "/images/cement/official-dangote-blocmaster.jpg",
    description:
      "Dangote's premium high-strength 42.5R Portland limestone cement, made for block moulding and higher-strength concrete such as columns, beams and slabs.",
  },

  {
    id: "dangote-falcon",
    name: "Dangote Falcon",
    brand: "Dangote",
    image: "/images/cement/official-dangote-falcon.jpg",
    description:
      "Portland limestone cement for plastering, rendering and screeding. Its binding power holds blocks firmly in walls and gives a smooth finish that needs less paint.",
  },

  // ==========================================
  // HBM (formerly Lafarge Africa)
  // Lafarge Africa Plc was renamed HBM Nigeria Plc in 2026; product brands kept their names.
  // ==========================================

  {
    id: "hbm-ecocem",
    name: "HBM Ecocem Elephant",
    brand: "HBM",
    image: "/images/cement/official-hbm-ecocem.jpg",
    description:
      "Nigeria's first multipurpose low-carbon cement: full performance with at least 30% lower carbon footprint than traditional cement. For concreting, plastering and on-site block making, from homes to large infrastructure.",
  },

  {
    id: "hbm-supaset",
    name: "HBM Elephant Supaset",
    brand: "HBM",
    image: "/images/cement/official-hbm-supaset.jpg",
    description:
      "Portland limestone cement made for sandcrete blocks and precast concrete: block making, poles, spun concrete pipes, culverts, interlocking tiles and bricks, and well rings. Meets NIS 444-1 and EN 197-1.",
  },

  {
    id: "hbm-powermax",
    name: "HBM Powermax",
    brand: "HBM",
    image: "/images/cement/official-hbm-powermax.jpg",
    description:
      "Premium technical cement (CEM II/A-L 42.5N), certified to BS EN 197-1 and NIS 444-1. Strong at all ages and durable, designed for high-performance concrete.",
  },

  {
    id: "hbm-ashakacem",
    name: "HBM AshakaCem",
    brand: "HBM",
    image: "/images/cement/official-hbm-ashakacem.jpg",
    description:
      "The 'Star of the North', made at HBM's Ashaka plant in North-East Nigeria. Strong at all ages, durable and easy to work, for general-purpose and structural concrete.",
  },

  {
    id: "hbm-watershield",
    name: "HBM WaterShield",
    brand: "HBM",
    image: "/images/cement/official-hbm-watershield.jpg",
    description:
      "Waterproof cement that blends Portland cement with waterproofing admixtures to stop water seepage, dampness and water getting into walls and floors. The first of its kind in Nigeria.",
  },

  {
    id: "hbm-supafix",
    name: "HBM Supafix Tile Adhesive",
    brand: "HBM",
    image: "/images/cement/real-hbm-supafix.jpg",
    description:
      "Supafix tile adhesive for fixing tiles on walls and floors, indoors and outdoors. 20 kg bag.",
  },

  {
    id: "hbm-supa-whyte",
    name: "HBM Supa Whyte Plaster of Paris",
    brand: "HBM",
    image: "/images/cement/real-supa-whyte.jpg",
    description:
      "Plaster of Paris for smooth interior finishes, ceilings and decorative work.",
  },

  // ==========================================
  // BUA CEMENT
  // ==========================================

  {
    id: "bua-cement",
    name: "BUA Cement",
    brand: "BUA",
    image: "/images/cement/bua-cement.png",
    description:
      "Portland limestone cement from BUA, Nigeria's second-largest cement maker, for general building and construction. Check the bag for the grade supplied.",
  },

  // ==========================================
  // MANGAL CEMENT
  // ==========================================

  {
    id: "mangal-cement",
    name: "Mangal Cement",
    brand: "Mangal",
    image: "/images/cement/mangal-cement.png",
    description:
      "Mangal cement for general building projects, available wholesale, retail and in bulk.",
  },

  // ==========================================
  // PURECHEM CEMENT
  // ==========================================

  {
    id: "purechem-cement",
    name: "Purechem Cement",
    brand: "Purechem",
    image: "/images/cement/purechem-cement.png",
    description:
      "Portland limestone cement made in Ogun State by PureChem, suited to plastering, rendering and general building work.",
  },

];

export const BRANDS: CementBrand[] = ["Dangote", "HBM", "BUA", "Mangal", "Purechem"];
