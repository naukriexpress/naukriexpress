import {
  getEducationDirectory,
  getPublicAdmitCardLinks,
  getPublicSiteUpdates,
} from "@/lib/public-content-cache";

export type HomePanelItem = { id: string | number; title: string; href: string };

export type HomePanelData = {
  admitCards: HomePanelItem[];
  allAdmitCards: HomePanelItem[];
  results: HomePanelItem[];
  syllabus: HomePanelItem[];
  education: HomePanelItem[];
  answerKey: HomePanelItem[];
  scholarship: HomePanelItem[];
};

function toItem(id: string | number, title: string, href: string): HomePanelItem {
  return { id, title, href };
}

function newestFirst<T extends { publish_date?: string | null }>(items: T[]): T[] {
  return [...items].sort((a, b) =>
    String(b.publish_date || "").localeCompare(String(a.publish_date || ""))
  );
}

/** Shared server-side data source for homepage panels and the public API. */
export async function getHomepagePanelData(): Promise<HomePanelData> {
  const [admitCards, results, syllabus, education, answerKey, scholarship] = await Promise.all([
    getPublicAdmitCardLinks(),
    getPublicSiteUpdates("results"),
    getPublicSiteUpdates("syllabus"),
    getEducationDirectory(),
    getPublicSiteUpdates("answer-key"),
    getPublicSiteUpdates("scholarship"),
  ]);

  const todayParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  const upcomingEducation = [...education]
    .filter((item) => !item.last_date || item.last_date >= todayParts)
    .sort((a, b) => String(a.last_date || "9999-12-31").localeCompare(String(b.last_date || "9999-12-31")));

  return {
    admitCards: admitCards.slice(0, 7).map((item) => toItem(item.id, item.title, "/updates/admit-card/" + item.id)),
    allAdmitCards: admitCards.map((item) => toItem(item.id, item.title, "/updates/admit-card/" + item.id)),
    results: newestFirst(results).slice(0, 7).map((item) => toItem(item.id, item.title, "/updates/results/" + item.id)),
    syllabus: newestFirst(syllabus).slice(0, 7).map((item) => toItem(item.id, item.title, "/updates/syllabus/" + item.id)),
    education: upcomingEducation.slice(0, 7).map((item) => toItem(item.id, item.title, "/updates/education/" + item.id)),
    answerKey: newestFirst(answerKey).slice(0, 7).map((item) => toItem(item.id, item.title, "/updates/answer-key/" + item.id)),
    scholarship: newestFirst(scholarship).slice(0, 7).map((item) => toItem(item.id, item.title, "/updates/scholarship/" + item.id)),
  };
}
