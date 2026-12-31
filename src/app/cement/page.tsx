import type { Metadata } from "next";
import OrderSystem from "@/components/cement/OrderSystem";

export const metadata: Metadata = {
  title: "Cement Prices | Yusfaith Cement Depot",
  description:
    "Request prices for Dangote, HBM, BUA, Mangal and Purechem cement from Yusfaith for delivery or pickup.",
};

export default function CementOrderPage() {
  return <OrderSystem />;
}