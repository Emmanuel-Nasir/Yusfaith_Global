/*
  YUSFAITH LOGISTICS — TRUCK SPARE PARTS
  Starter list for the website. Confirm with the logistics team which parts
  they stock, and for which truck makes. Staff quote every request, so there
  are no prices here.
*/

export type PartCategory =
  | "Engine & Filters"
  | "Brakes"
  | "Clutch & Transmission"
  | "Suspension & Steering"
  | "Electrical & Lighting"
  | "Tyres & Wheels"
  | "Oils & Lubricants"
  | "Body & Accessories";

export type SparePart = {
  id: string;
  name: string;
  category: PartCategory;
  description: string;
  unit: string;
};

/* One picture per category until Yusfaith sends photos of its stock */
export const CATEGORY_IMAGES: Record<PartCategory, string> = {
  "Engine & Filters": "/images/logistics/parts/engine-filters.jpg",
  Brakes: "/images/logistics/parts/brakes.jpg",
  "Clutch & Transmission": "/images/logistics/parts/clutch-transmission.jpg",
  "Suspension & Steering": "/images/logistics/parts/suspension-steering.jpg",
  "Electrical & Lighting": "/images/logistics/parts/electrical-lighting.jpg",
  "Tyres & Wheels": "/images/logistics/parts/tyres-wheels.jpg",
  "Oils & Lubricants": "/images/logistics/parts/oils-lubricants.jpg",
  "Body & Accessories": "/images/logistics/parts/body-accessories.jpg",
};

export const PART_CATEGORIES: PartCategory[] = [
  "Engine & Filters",
  "Brakes",
  "Clutch & Transmission",
  "Suspension & Steering",
  "Electrical & Lighting",
  "Tyres & Wheels",
  "Oils & Lubricants",
  "Body & Accessories",
];

export const SPARE_PARTS: SparePart[] = [
  // Engine & Filters
  { id: "oil-filter", name: "Oil filter", category: "Engine & Filters", description: "Keep engine oil clean between services.", unit: "piece" },
  { id: "fuel-filter", name: "Fuel filter and water separator", category: "Engine & Filters", description: "Protect the injection system from dirt and water in diesel.", unit: "piece" },
  { id: "air-filter", name: "Air filter", category: "Engine & Filters", description: "Clean air for better engine performance and fuel use.", unit: "piece" },
  { id: "fan-belt", name: "Fan belt", category: "Engine & Filters", description: "Drive belts for the fan, alternator and water pump.", unit: "piece" },
  { id: "water-pump", name: "Water pump", category: "Engine & Filters", description: "Keep coolant moving to prevent overheating.", unit: "piece" },
  { id: "radiator", name: "Radiator with hoses", category: "Engine & Filters", description: "Cooling system parts for long, hot journeys.", unit: "piece" },
  { id: "gasket-set", name: "Engine gasket set", category: "Engine & Filters", description: "Seals for engine repairs and overhauls.", unit: "set" },

  // Brakes
  { id: "brake-linings", name: "Brake shoes and linings (axle set)", category: "Brakes", description: "Reliable stopping power for loaded trucks.", unit: "set" },
  { id: "brake-drums", name: "Brake drum", category: "Brakes", description: "Heavy-duty drums for front and rear axles.", unit: "piece" },
  { id: "brake-chambers", name: "Brake chamber", category: "Brakes", description: "Air brake chambers and spring brakes.", unit: "piece" },
  { id: "brake-valves", name: "Air brake valve", category: "Brakes", description: "Relay, foot and hand brake valves for air systems.", unit: "piece" },

  // Clutch & Transmission
  { id: "clutch-plate", name: "Clutch plate", category: "Clutch & Transmission", description: "Clutch discs for smooth gear changes.", unit: "piece" },
  { id: "pressure-plate", name: "Pressure plate", category: "Clutch & Transmission", description: "Clutch covers matched to your clutch plate.", unit: "piece" },
  { id: "release-bearing", name: "Clutch release bearing", category: "Clutch & Transmission", description: "Bearings for a quiet, reliable clutch.", unit: "piece" },
  { id: "propeller-shaft", name: "Propeller shaft universal joint", category: "Clutch & Transmission", description: "Universal joints and centre bearings.", unit: "piece" },

  // Suspension & Steering
  { id: "leaf-springs", name: "Leaf spring", category: "Suspension & Steering", description: "Springs that carry heavy loads safely.", unit: "piece" },
  { id: "shock-absorbers", name: "Shock absorber", category: "Suspension & Steering", description: "A steadier ride for the cab and the load.", unit: "piece" },
  { id: "u-bolts", name: "U-bolts (set of 4)", category: "Suspension & Steering", description: "Hold springs and axles firmly in place.", unit: "set" },
  { id: "tie-rod-ends", name: "Tie rod end", category: "Suspension & Steering", description: "Precise steering and even tyre wear.", unit: "piece" },
  { id: "kingpin-kits", name: "King pin kit", category: "Suspension & Steering", description: "Restore tight, safe front-axle steering.", unit: "kit" },

  // Electrical & Lighting
  { id: "batteries", name: "Truck battery", category: "Electrical & Lighting", description: "Heavy-duty batteries for reliable starts.", unit: "piece" },
  { id: "headlamps", name: "Headlamp", category: "Electrical & Lighting", description: "Clear lighting for safe night driving.", unit: "piece" },
  { id: "tail-lamps", name: "Tail and indicator lamp", category: "Electrical & Lighting", description: "Rear lights and indicators to stay visible.", unit: "piece" },
  { id: "alternators", name: "Alternator", category: "Electrical & Lighting", description: "Keep batteries charged on the road.", unit: "piece" },
  { id: "starter-motors", name: "Starter motor", category: "Electrical & Lighting", description: "Dependable starting for diesel engines.", unit: "piece" },

  // Tyres & Wheels
  { id: "tyres", name: "Truck tyre", category: "Tyres & Wheels", description: "Tyres for trucks and trailers. Tell us your tyre size.", unit: "tyre" },
  { id: "wheel-bearings", name: "Wheel bearing and seal set", category: "Tyres & Wheels", description: "Smooth, safe wheel rotation under load.", unit: "set" },
  { id: "wheel-studs", name: "Wheel studs and nuts (set of 10)", category: "Tyres & Wheels", description: "Secure fixing for every wheel.", unit: "set" },

  // Oils & Lubricants
  { id: "engine-oil", name: "Diesel engine oil", category: "Oils & Lubricants", description: "Diesel engine oil for heavy-duty trucks.", unit: "25-litre keg" },
  { id: "gear-oil", name: "Gear and axle oil", category: "Oils & Lubricants", description: "Protects the gearbox and differential.", unit: "20-litre keg" },
  { id: "grease", name: "Grease", category: "Oils & Lubricants", description: "For bearings, king pins and moving joints.", unit: "15 kg bucket" },
  { id: "coolant", name: "Coolant", category: "Oils & Lubricants", description: "Prevents overheating and corrosion.", unit: "20-litre keg" },

  // Body & Accessories
  { id: "mirrors", name: "Side mirror", category: "Body & Accessories", description: "Replacement mirrors for a clear view.", unit: "piece" },
  { id: "wipers", name: "Wiper blades", category: "Body & Accessories", description: "Clear windscreens in the rainy season.", unit: "pair" },
  { id: "mud-flaps", name: "Mud flaps", category: "Body & Accessories", description: "Protect the truck and the vehicles behind it.", unit: "pair" },
  { id: "tarpaulins", name: "Tarpaulin with ropes", category: "Body & Accessories", description: "Cover and secure loads in transit.", unit: "piece" },
];
