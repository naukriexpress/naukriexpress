import type { Metadata } from "next";
import PublicUpdatesList from "@/components/PublicUpdatesList";
import { getPublicSiteUpdates } from "@/lib/public-content-cache";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Latest Government Exam Answer Keys",
  description: "Check the latest government exam answer keys, response sheets and objection details, with links to official recruitment-board notices.",
  alternates: {
    canonical: "https://www.naukriexpress.space/answer-key",
  },
  openGraph: {
    type: "website",
    siteName: "NaukriExpress",
    title: "Latest Government Exam Answer Keys | NaukriExpress",
    description: "Check the latest government exam answer keys, response sheets and objection details, with links to official recruitment-board notices.",
    url: "https://www.naukriexpress.space/answer-key",
  },
  twitter: {
    card: "summary",
    title: "Latest Government Exam Answer Keys | NaukriExpress",
    description: "Check the latest government exam answer keys, response sheets and objection details, with links to official recruitment-board notices.",
  },
};

export default async function AnswerKeyPage() {
  const items = await getPublicSiteUpdates("answer-key").catch((error) => {
    console.error("Answer Key page data could not be loaded:", error);
    return [];
  });

  return (
    <main className="container-page py-10">
      <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
        Answer Key
      </h1>

      <PublicUpdatesList category="answer-key" initialItems={items} />
    </main>
  );
}
