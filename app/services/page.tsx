import type { Metadata } from "next";
import ServicesDirectory from "@/components/ServicesDirectory";
import { AAPLE_SARKAR_SERVICES } from "@/data/aaple-sarkar-services";

export const metadata: Metadata = {
  title: "Maharashtra Government Services & Certificate Documents",
  description: "Search Maharashtra online services, certificates, forms and official application links. Check document lists and apply through Aaple Sarkar.",
  alternates: { canonical: "https://www.naukriexpress.space/services" },
};

export default function ServicesPage() {
  return <ServicesDirectory services={AAPLE_SARKAR_SERVICES} />;
}
