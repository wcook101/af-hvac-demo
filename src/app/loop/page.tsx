import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

const title = "A&F HVAC | Heating, Cooling & Refrigeration | Walnutport, PA";
const description =
  "Family-owned A&F HVAC in Walnutport provides heating, cooling, heat pumps, the Carrier Infinity System, ductless mini-splits, Carrier side-discharge VRF, refrigeration, and water heater installation in Lehigh, Northampton, and Carbon counties.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function LoopPreview() {
  return <HomePage heroVideo />;
}
