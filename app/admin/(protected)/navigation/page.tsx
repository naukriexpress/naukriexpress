import type { Metadata } from "next";
import AdminNavigationLinksManager from "@/components/admin/AdminNavigationLinksManager";
import fixedSectionLinks from "@/data/homepage-static-section-links.json";

export const metadata: Metadata = {
  title: "Manage Homepage Navigation",
  robots: { index: false, follow: false },
};

export default function AdminNavigationPage() {
  return <AdminNavigationLinksManager staticLinks={fixedSectionLinks} />;
}
