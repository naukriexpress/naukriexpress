import type { Metadata } from "next";
import SchemeDirectory from "@/components/SchemeDirectory";
import { MAHARASHTRA_SCHEMES } from "@/data/maharashtra-schemes";

export const metadata: Metadata = {
  title: "Maharashtra Government Schemes 2027 | Eligibility, Benefits & Documents",
  description: "Search Maharashtra government welfare schemes for women, girls, students, senior citizens, farmers, health, disability and social security. Check eligibility, required documents and official apply links.",
  alternates: { canonical: "https://www.naukriexpress.space/schemes" },
};

export default function SchemesPage() {
  return <SchemeDirectory schemes={MAHARASHTRA_SCHEMES} />;
}
