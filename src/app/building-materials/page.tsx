import type { Metadata } from "next";
import BuildingMaterialsStore from "@/components/building-materials/BuildingMaterialsStore";

export const metadata: Metadata = {
  title: "Yusfaith Building Materials | Roofing, Steel, Blocks & More",
  description:
    "Roofing, iron rods, blocks, plumbing, electrical, paints, finishing and timber from Yusfaith Building Materials, with delivery by our own trucks across Ogun, Lagos, Oyo and Osun States.",
};

export default function BuildingMaterialsPage() {
  return <BuildingMaterialsStore />;
}
