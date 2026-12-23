export type Gender = "male" | "female";

export type Category = "open" | "obc" | "sc" | "st" | "ews";

export const JOB_LISTING_CATEGORIES = [
  { value: "all_india_govt_jobs", label: "All India Govt Jobs" },
  { value: "state_govt_jobs", label: "State Govt Jobs" },
  { value: "bank_jobs", label: "Bank Jobs" },
  { value: "teaching_jobs", label: "Teaching Jobs" },
  { value: "engineering_jobs", label: "Engineering Jobs" },
  { value: "railway_jobs", label: "Railway Jobs" },
  { value: "police_defence_jobs", label: "Police/Defence Jobs" },
] as const;

export type JobListingCategory = (typeof JOB_LISTING_CATEGORIES)[number]["value"];

/** Custom homepage links added later from the admin panel and stored in Supabase. */
export interface HomepageCustomNavigationLink {
  id: string;
  label: string;
  href: string;
  isActive: boolean;
  sortOrder: number;
}

export type Qualification =
  | "10th"
  | "12th"
  | "iti"
  | "diploma"
  | "graduate"
  | "post_graduate"
  | "engineering"
  | "law"
  | "medical"
  | "any_graduate";

export type JobType =
  | "government"
  | "private"
  | "contract"
  | "apprenticeship"
  | "internship";

export type JobStatus = "draft" | "scheduled" | "published" | "expired";

export interface VacancyRow {
  post: string;
  qualification?: string;
  category: string;
  count: number;
  applyOnline?: string;
}

export interface JobPosting {
  id: string;
  slug: string;
  title: string;
  organization: string;
  department: string;
  advertisementNumber: string;
  logoUrl?: string;

  totalVacancies: number;
  vacancyBreakdown: VacancyRow[];

  location: {
    state: string;
    district?: string;
    allIndia: boolean;
  };

  eligibility: {
    genders: Gender[];
    categories: Category[];
    qualifications: Qualification[];
    minAge?: number;
    maxAge?: number;
    ageRelaxation?: string;
  };

  jobType: JobType;
  /** Admin-selected public browse categories. */
  jobCategories?: JobListingCategory[];
  salary?: string;
  applicationFee?: string;

  /** Operational flags are stored separately from editable page content. */
  lastDateExtended?: boolean;
  noticeDetailsPending?: boolean;

  dates: {
    startDate?: string;
    lastDate?: string;
    examDate?: string;
  };

  links: {
    applyOnline?: string;
    officialNotification?: string;
    officialWebsite?: string;
  };

  content: {
    eligibility?: string;
    /** Plain-text, admin-managed article guidance rendered below Eligibility Details. */
    additionalDetails?: string;
  };

  seo: {
    title?: string;
    metaDescription?: string;
  };

  featured: boolean;
  status: JobStatus;
  publishAt?: string;
  createdAt: string;
  updatedAt: string;
  views: number;
}

export interface HomepageJobSummary {
  id: string;
  slug: string;
  title: string;
  organization: string;
  jobType: JobType;
  status: JobStatus;
  noticeDetailsPending?: boolean;
  totalVacancies: number;
  vacancyBreakdown: { count: number }[];
  dates: { lastDate?: string };
}

export interface JobFilters {
  q?: string;
  gender?: "all" | "male" | "female" | "both";
  categories?: Category[];
  qualifications?: Qualification[];
  jobType?: JobType[];
  jobCategory?: JobListingCategory;
  includeExpired?: boolean;
  state?: string;
  district?: string;
  minAge?: number;
  maxAge?: number;
  lastDate?: "today" | "week" | "month" | "upcoming";
  featuredOnly?: boolean;
  status?: JobStatus | "all";
  sort?: "latest" | "closing_soon" | "most_viewed" | "last_date_latest";
  page?: number;
  pageSize?: number;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  open: "Open / General",
  obc: "OBC",
  sc: "SC",
  st: "ST",
  ews: "EWS",
};

export const QUALIFICATION_LABELS: Record<Qualification, string> = {
  "10th": "10th Pass",
  "12th": "12th Pass",
  iti: "ITI",
  diploma: "Diploma",
  graduate: "Graduate",
  post_graduate: "Post Graduate",
  engineering: "Engineering",
  law: "Law",
  medical: "Medical",
  any_graduate: "Any Graduate",
};

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  government: "Government Job",
  private: "Private Job",
  contract: "Contract Job",
  apprenticeship: "Apprenticeship",
  internship: "Internship",
};
