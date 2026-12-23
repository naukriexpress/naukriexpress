"use server";

import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { createSession, destroySession, verifyCredentials } from "./auth";
import { createJob, deleteJob, getJobById, updateJob } from "./db";
import { stripChatGptUtmSource } from "./url-utils";
import type {
  Category,
  Gender,
  JobListingCategory,
  JobPosting,
  JobStatus,
  JobType,
  Qualification,
  VacancyRow,
} from "./types";

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/admin/dashboard");

  const ok = await verifyCredentials(username, password);
  if (!ok) {
    redirect(`/admin/login?error=1&next=${encodeURIComponent(next)}`);
  }

  await createSession(username);
  redirect(next.startsWith("/admin") ? next : "/admin/dashboard");
}

export async function logoutAction() {
  destroySession();
  redirect("/admin/login");
}

function parseCheckboxList<T extends string>(
  formData: FormData,
  name: string
): T[] {
  return formData.getAll(name).map((v) => String(v)) as T[];
}

function parseVacancyRows(formData: FormData): VacancyRow[] {
  const posts = formData.getAll("vacancy_post").map(String);
  const cats = formData.getAll("vacancy_category").map(String);
  const counts = formData.getAll("vacancy_count").map(String);
  const applyLinks = formData.getAll("vacancy_applyOnline").map(String);
  const qualifications = formData.getAll("vacancy_qualification").map(String);

  const rows: VacancyRow[] = [];

  for (let i = 0; i < posts.length; i++) {
    if (!posts[i]?.trim()) continue;

    rows.push({
      post: posts[i].trim(),
      qualification: qualifications[i]?.trim() || "",
      category: cats[i] || "",
      count: Math.max(0, Number(counts[i]) || 0),
      applyOnline: stripChatGptUtmSource(applyLinks[i]) || "",
    } as VacancyRow);
  }

  return rows;
}

function buildJobFromForm(formData: FormData) {
  const genders = parseCheckboxList<Gender>(formData, "gender");
  const categories = parseCheckboxList<Category>(formData, "category");
  const qualifications = parseCheckboxList<Qualification>(
    formData,
    "qualification"
  );
  const jobCategories = parseCheckboxList<JobListingCategory>(formData, "jobCategories");

  const vacancyBreakdown = parseVacancyRows(formData);

  // Total vacancies are calculated automatically from trade-wise rows.
  const totalVacancies = vacancyBreakdown.reduce(
    (sum, row) => sum + (Number(row.count) || 0),
    0
  );

  const publishMode = String(formData.get("publishMode") || "publish");

  let status: JobStatus = "published";
  if (publishMode === "draft") status = "draft";
  else if (publishMode === "schedule") status = "scheduled";

  const publishAtValue = String(formData.get("publishAt") || "");

  const job: Omit<
    JobPosting,
    "id" | "slug" | "createdAt" | "updatedAt" | "views"
  > = {
    title: String(formData.get("title") || ""),
    organization: String(formData.get("organization") || ""),
    department: String(formData.get("department") || ""),
    advertisementNumber: String(formData.get("advertisementNumber") || ""),
    logoUrl: String(formData.get("logoUrl") || ""),

    totalVacancies,
    vacancyBreakdown,

    location: {
      state: String(formData.get("state") || "Maharashtra"),
      district: String(formData.get("district") || "") || undefined,
      allIndia: formData.get("allIndia") === "on",
    },

    eligibility: {
      genders: genders.length ? genders : ["male", "female"],
      categories,
      qualifications,
      minAge: formData.get("minAge")
        ? Number(formData.get("minAge"))
        : undefined,
      maxAge: formData.get("maxAge")
        ? Number(formData.get("maxAge"))
        : undefined,
      ageRelaxation:
        String(formData.get("ageRelaxation") || "") || undefined,
    },

    jobType: String(formData.get("jobType") || "government") as JobType,
    jobCategories,
    salary: String(formData.get("salary") || "") || undefined,
    applicationFee:
      String(formData.get("applicationFee") || "") || undefined,

    dates: {
      startDate: String(formData.get("startDate") || "") || undefined,
      lastDate: String(formData.get("lastDate") || "") || undefined,
      examDate: String(formData.get("examDate") || "") || undefined,
    },

    links: {
      applyOnline:
        stripChatGptUtmSource(String(formData.get("applyOnline") || "")) || undefined,
      officialNotification:
        stripChatGptUtmSource(String(formData.get("officialNotification") || "")) || undefined,
      officialWebsite:
        stripChatGptUtmSource(String(formData.get("officialWebsite") || "")) || undefined,
    },

    lastDateExtended: formData.get("lastDateExtended") === "on",
    noticeDetailsPending: formData.get("noticeDetailsPending") === "on",

    content: {
      eligibility:
        String(formData.get("content_eligibility") || "") || undefined,
      additionalDetails:
        String(formData.get("content_additional_details") || "").trim() || undefined,
    },

    seo: {
      title: String(formData.get("seoTitle") || "") || undefined,
      metaDescription:
        String(formData.get("seoDescription") || "") || undefined,
    },

    featured: formData.get("featured") === "on",
    status,

    publishAt:
      publishMode === "schedule" && publishAtValue
        ? new Date(publishAtValue).toISOString()
        : undefined,
  };

  return job;
}

export async function createJobAction(formData: FormData) {
  const job = buildJobFromForm(formData);
  const created = await createJob(job);

  revalidateTag("homepage-job-highlights");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/apprentice");
  revalidatePath("/jobs");
  revalidatePath("/apprentice");
  revalidatePath("/");

  const adminPath =
    job.jobType === "apprenticeship" ? "/admin/apprentice" : "/admin/jobs";
  redirect(`${adminPath}?created=${created.slug}`);
}

export async function updateJobAction(id: string, formData: FormData) {
  const job = buildJobFromForm(formData);
  await updateJob(id, job);

  revalidateTag("homepage-job-highlights");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/apprentice");
  revalidatePath("/jobs");
  revalidatePath("/apprentice");
  revalidatePath("/");

  const adminPath =
    job.jobType === "apprenticeship" ? "/admin/apprentice" : "/admin/jobs";
  redirect(`${adminPath}?updated=${id}`);
}

export async function deleteJobAction(formData: FormData) {
  const id = String(formData.get("id") || "");

  if (id) await deleteJob(id);

  revalidateTag("homepage-job-highlights");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/apprentice");
  revalidatePath("/jobs");
  revalidatePath("/apprentice");
  revalidatePath("/");
}

export async function toggleFeaturedAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  const job = await getJobById(id);

  if (job) {
    await updateJob(id, { featured: !job.featured });
  }

  revalidateTag("homepage-job-highlights");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/apprentice");
  revalidatePath("/");
}

export async function toggleExpiredAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  const job = await getJobById(id);

  if (job) {
    await updateJob(id, {
      status: job.status === "expired" ? "published" : "expired",
    });
  }

  revalidateTag("homepage-job-highlights");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/apprentice");
  revalidatePath("/jobs");
  revalidatePath("/");
}
