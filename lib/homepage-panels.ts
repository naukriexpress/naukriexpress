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
  allResults: HomePanelItem[];
  syllabus: HomePanelItem[];
  allSyllabus: HomePanelItem[];
  education: HomePanelItem[];
  allEducation: HomePanelItem[];
  answerKey: HomePanelItem[];
  allAnswerKey: HomePanelItem[];
  scholarship: HomePanelItem[];
  allScholarship: HomePanelItem[];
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
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const upcomingEducation = [...education]
    .filter((item) => !item.last_date || item.last_date >= todayParts)
    .sort((a, b) =>
      String(a.last_date || "9999-12-31").localeCompare(String(b.last_date || "9999-12-31"))
    );

  // Keep a short first-view list for each card, while sending the complete
  // category list so its own search field can find older published updates too.
  const allAdmitCards = admitCards.map((item) =>
    toItem(item.id, item.title, "/updates/admit-card/" + item.id)
  );
  const allResults = newestFirst(results).map((item) =>
    toItem(item.id, item.title, "/updates/results/" + item.id)
  );
  const allSyllabus = newestFirst(syllabus).map((item) =>
    toItem(item.id, item.title, "/updates/syllabus/" + item.id)
  );
  const allEducation = upcomingEducation.map((item) =>
    toItem(item.id, item.title, "/updates/education/" + item.id)
  );
  const allAnswerKey = newestFirst(answerKey).map((item) =>
    toItem(item.id, item.title, "/updates/answer-key/" + item.id)
  );
  const allScholarship = newestFirst(scholarship).map((item) =>
    toItem(item.id, item.title, "/updates/scholarship/" + item.id)
  );

  return {
    admitCards: allAdmitCards.slice(0, 4),
    allAdmitCards,
    results: allResults.slice(0, 4),
    allResults,
    syllabus: allSyllabus.slice(0, 4),
    allSyllabus,
    education: allEducation.slice(0, 4),
    allEducation,
    answerKey: allAnswerKey.slice(0, 4),
    allAnswerKey,
    scholarship: allScholarship.slice(0, 4),
    allScholarship,
  };
}
