import { getHomepageJobSummaries, getTodayDashboardStats, type TodayDashboardStats } from "@/lib/db";
import type { HomepageJobSummary } from "@/lib/types";
import { getHomepagePanelData, type HomePanelData } from "@/lib/homepage-panels";
import HighestVacancyJobs from "./HighestVacancyJobs";
import HighestVacancyApprentice from "./HighestVacancyApprentice";
import HomepageQuickUpdates from "./HomepageQuickUpdates";
import TodayNaukriExpress from "./TodayNaukriExpress";
import ImportantLinks from "./ImportantLinks";

export default async function HighestVacancySections() {
  let jobs: HomepageJobSummary[] = [];
  let loadFailed = false;
  let panelData: HomePanelData | null = null;
  let panelLoadFailed = false;
  let dashboardStats: TodayDashboardStats | null = null;

  const [jobsResult, panelsResult, statsResult] = await Promise.allSettled([getHomepageJobSummaries(), getHomepagePanelData(), getTodayDashboardStats()]);
  if (jobsResult.status === "fulfilled") jobs = jobsResult.value;
  else {
    loadFailed = true;
    console.error("Homepage vacancy highlights could not be loaded:", jobsResult.reason);
  }
  if (statsResult.status === "fulfilled") dashboardStats = statsResult.value;
  else console.error("Homepage live dashboard stats could not be loaded:", statsResult.reason);
  if (panelsResult.status === "fulfilled") panelData = panelsResult.value;
  else {
    panelLoadFailed = true;
    console.error("Homepage quick updates could not be loaded:", panelsResult.reason);
  }

  return (
    <div className="container-page mt-6 sm:mt-8">
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        <div className="min-w-0 space-y-4">
          <HighestVacancyJobs jobs={jobs} loadFailed={loadFailed} />
          <HighestVacancyApprentice jobs={jobs} loadFailed={loadFailed} />
        </div>
        <div className="min-w-0 space-y-3">
          <ImportantLinks />
          <TodayNaukriExpress stats={dashboardStats} />
          <HomepageQuickUpdates initialData={panelData} initialLoadFailed={panelLoadFailed} />
        </div>
      </div>
    </div>
  );
}
