import type { Metadata } from "next";
import RealEstateContent from "@/components/real-estate/RealEstateContent";

export const metadata: Metadata = {
  title: "Yusfaith Real Estate | Property Enquiries",
  description:
    "Tell Yusfaith Real Estate the property, location and budget you have in mind, and our team will reply with what is available.",
};

export default function RealEstatePage() {
  return <RealEstateContent />;
}