import { unstable_cache } from "next/cache";
import { JOB_TYPE_LABELS, QUALIFICATION_LABELS } from "./types";
import type { JobPosting } from "./types";

type Language = "hi" | "en";

type MyMemoryResponse = {
  responseStatus?: number;
  responseDetails?: string;
  responseData?: { translatedText?: string };
};

let dailyQuotaExceeded = false;

function hasDevanagari(value: string): boolean {
  return /[\u0900-\u097F]/.test(value);
}

function isTranslatableEnglish(value: string): boolean {
  const text = value.trim();
  if (!text || hasDevanagari(text) || !/[A-Za-z]{2,}/.test(text)) return false;
  if (/^(?:https?:\/\/|www\.)/i.test(text)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return false;
  if (/^[\d\s.,₹$%/()–—+-]+$/.test(text)) return false;
  return true;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_match, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match, code: string) => String.fromCodePoint(parseInt(code, 16)));
}

function splitIntoSafeSegments(value: string, maxBytes = 420): string[] {
  const segments: string[] = [];
  let remaining = value.trim();

  while (remaining && new TextEncoder().encode(remaining).length > maxBytes) {
    let bytes = 0;
    let end = 0;
    let lastGoodBreak = 0;

    for (const character of remaining) {
      const nextBytes = new TextEncoder().encode(character).length;
      if (bytes + nextBytes > maxBytes) break;
      bytes += nextBytes;
      end += character.length;
      if (/\s|[.!?;:,।]/u.test(character)) lastGoodBreak = end;
    }

    const cut = lastGoodBreak > Math.floor(end * 0.55) ? lastGoodBreak : end;
    if (!cut) return [];
    const segment = remaining.slice(0, cut).trim();
    if (segment) segments.push(segment);
    remaining = remaining.slice(cut).trimStart();
  }

  if (remaining) segments.push(remaining);
  return segments;
}

const requestTranslationCached = unstable_cache(
  async (text: string, source: Language, target: Language): Promise<string> => {
    const url = new URL("https://api.mymemory.translated.net/get");
    url.searchParams.set("q", text);
    url.searchParams.set("langpair", `${source}|${target}`);
    url.searchParams.set("mt", "1");

    // Optional contact email increases MyMemory's published daily quota.
    // The email is supplied only through a Vercel environment variable.
    const contactEmail = process.env.MYMEMORY_CONTACT_EMAIL?.trim();
    if (contactEmail) url.searchParams.set("de", contactEmail);

    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4500),
      cache: "no-store",
    });

    if (!response.ok) {
      if (response.status === 429 || response.status === 403) dailyQuotaExceeded = true;
      throw new Error(`MyMemory request failed: HTTP ${response.status}`);
    }

    const payload = (await response.json()) as MyMemoryResponse;
    if (payload.responseStatus !== 200) {
      const details = payload.responseDetails || "MyMemory could not translate this segment.";
      if (/quota|daily|limit|exceed|403|429/i.test(details)) dailyQuotaExceeded = true;
      throw new Error(details);
    }

    const translated = decodeEntities(payload.responseData?.translatedText || "").trim();
    if (!translated || translated.toLocaleLowerCase() === text.toLocaleLowerCase()) {
      throw new Error("MyMemory returned an empty or unchanged translation.");
    }
    return translated;
  },
  ["naukriexpress-mymemory-segment-v3"],
  { revalidate: 60 * 60 * 24 * 30 }
);

async function translateSegment(text: string, source: Language, target: Language): Promise<string | null> {
  const trimmed = text.trim();
  if (!trimmed || new TextEncoder().encode(trimmed).length > 500 || dailyQuotaExceeded) return null;

  try {
    return await requestTranslationCached(trimmed, source, target);
  } catch (error) {
    if (error instanceof Error && /quota|daily|limit|exceed|403|429/i.test(error.message)) {
      dailyQuotaExceeded = true;
    }
    return null;
  }
}

/** Display titles as English | Hindi without changing the stored title. */
export async function getBilingualTitle(value: string): Promise<string> {
  const original = (value || "").trim();
  if (!original) return value;

  const separator = original.indexOf("|");
  if (separator >= 0) {
    const left = original.slice(0, separator).trim();
    const right = original.slice(separator + 1).trim();
    if (left && right && hasDevanagari(left) && !hasDevanagari(right)) return `${right} | ${left}`;
    if (left && right && !hasDevanagari(left) && hasDevanagari(right)) return `${left} | ${right}`;
  }

  const source: Language = hasDevanagari(original) ? "hi" : "en";
  const translated = await translateSegment(original, source, source === "hi" ? "en" : "hi");
  if (!translated) return original;
  return source === "hi" ? `${translated} | ${original}` : `${original} | ${translated}`;
}

/**
 * Translate one paragraph/line at a time. Long lines are split into safe
 * UTF-8 segments because the translation API limits each request to 500 bytes.
 * Newlines are preserved for recruitment guides and eligibility paragraphs.
 */
export async function translateToHindi(value: string): Promise<string> {
  const original = (value || "").trim();
  if (!isTranslatableEnglish(original) || dailyQuotaExceeded) return "";

  const output: string[] = [];
  for (const paragraph of original.split(/\r?\n/)) {
    if (!paragraph.trim()) {
      output.push("");
      continue;
    }
    if (!isTranslatableEnglish(paragraph)) {
      output.push(paragraph);
      continue;
    }

    const segments = splitIntoSafeSegments(paragraph);
    if (!segments.length) return "";

    const translatedSegments: string[] = [];
    for (const segment of segments) {
      const translated = await translateSegment(segment, "en", "hi");
      if (!translated) return "";
      translatedSegments.push(translated);
    }
    output.push(translatedSegments.join(" "));
  }

  return output.join("\n").trim();
}

/** Translate each distinct English field/paragraph once, with bounded concurrency. */
export async function translateHindiBatch(values: readonly string[]): Promise<Map<string, string>> {
  const uniqueValues = Array.from(new Set(values.map((value) => (value || "").trim())))
    .filter((value) => isTranslatableEnglish(value));
  const translations = new Map<string, string>();
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < uniqueValues.length && !dailyQuotaExceeded) {
      const index = nextIndex++;
      const source = uniqueValues[index];
      const translated = await translateToHindi(source);
      if (translated) translations.set(source, translated);
    }
  }

  await Promise.all(Array.from({ length: Math.min(3, uniqueValues.length) }, () => worker()));
  return translations;
}

/** Add bilingual list titles without mutating stored records. */
export async function addBilingualTitles<T extends { title: string }>(
  items: readonly T[]
): Promise<T[]> {
  const uniqueTitles = Array.from(new Set(items.map((item) => item.title)));
  const translations = new Map<string, string>();
  let nextIndex = 0;

  await Promise.all(
    Array.from({ length: Math.min(4, uniqueTitles.length) }, async () => {
      while (nextIndex < uniqueTitles.length) {
        const index = nextIndex++;
        const title = uniqueTitles[index];
        translations.set(title, await getBilingualTitle(title));
      }
    })
  );

  return items.map((item) => ({ ...item, title: translations.get(item.title) || item.title }));
}


type JobTranslationSource = Pick<
  JobPosting,
  | "title"
  | "organization"
  | "department"
  | "advertisementNumber"
  | "location"
  | "eligibility"
  | "jobType"
  | "salary"
  | "applicationFee"
  | "dates"
  | "vacancyBreakdown"
  | "content"
>;

function plainTextLinesFromHtml(value?: string): string[] {
  if (!value?.trim()) return [];
  const plain = value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/(?:p|div|li|h[1-6]|tr|td|th)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_match, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match, code: string) => String.fromCodePoint(parseInt(code, 16)));
  return plain.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}

function jobDateLabel(value?: string, short = false): string {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: short ? "short" : "long",
    year: "numeric",
  });
}

function jobAgeLabel(minAge?: number, maxAge?: number, short = false): string {
  const unit = short ? "yrs" : "years";
  if (minAge !== undefined && maxAge !== undefined) return `${minAge}–${maxAge} ${unit}`;
  if (minAge !== undefined) return `${minAge}+ ${unit}`;
  if (maxAge !== undefined) return `Up to ${maxAge} ${unit}`;
  return "As per official notification";
}

function jobGenderLabel(genders: JobPosting["eligibility"]["genders"]): string {
  if (genders.includes("male") && genders.includes("female")) return "Male & Female";
  if (genders.includes("male")) return "Male only";
  if (genders.includes("female")) return "Female only";
  return "—";
}

/**
 * Build all display translations once when an admin saves a post.
 * The returned dictionary is written to the jobs row and is never translated
 * during public page rendering or list queries.
 */
export async function buildJobHindiTranslations(
  job: JobTranslationSource
): Promise<Record<string, string>> {
  const values = new Set<string>();
  const add = (value?: string | null) => {
    const text = (value || "").trim();
    if (isTranslatableEnglish(text)) values.add(text);
  };

  add(job.title);
  add(job.organization);
  add(job.department);
  add(job.advertisementNumber);
  add(JOB_TYPE_LABELS[job.jobType]);
  add(job.location.allIndia ? "All India" : job.location.district || job.location.state);

  const genders = job.eligibility.genders.length
    ? job.eligibility.genders.join(" & ")
    : "As per official notification";
  const genderLabelValue = jobGenderLabel(job.eligibility.genders);
  const qualifications = job.eligibility.qualifications
    .map((qualification) => QUALIFICATION_LABELS[qualification])
    .filter(Boolean)
    .join(", ") || "As per official notification";
  const ageLimit = jobAgeLabel(job.eligibility.minAge, job.eligibility.maxAge);
  const ageLimitShort = jobAgeLabel(job.eligibility.minAge, job.eligibility.maxAge, true);

  add(genders);
  add(genderLabelValue);
  add(qualifications);
  add(ageLimit);
  add(ageLimitShort);
  add(job.eligibility.ageRelaxation);
  add(job.salary);
  add(job.applicationFee);
  add("As notified");
  add("As per notification");
  add("Not specified");
  add("Not announced");
  add("Not announced by the portal");
  add("Awaiting official notification");
  add("To be confirmed in official notification");
  add("Check official notification");
  add("Link not added");
  add("Vacancy Awaited");

  add(jobDateLabel(job.dates.startDate));
  add(jobDateLabel(job.dates.lastDate));
  add(jobDateLabel(job.dates.examDate));
  add(jobDateLabel(job.dates.lastDate, true));

  for (const row of job.vacancyBreakdown) {
    add(row.post);
    add(row.qualification);
  }

  for (const line of plainTextLinesFromHtml(job.content.eligibility)) {
    add(line);
    const separator = line.indexOf("|");
    if (separator > 0) {
      add(line.slice(0, separator));
      add(line.slice(separator + 1));
    }
  }

  for (const line of (job.content.additionalDetails || "").split(/\r?\n/)) {
    add(line);
  }

  const sourceValues = Array.from(values);
  if (!sourceValues.length) return { __complete: "1" };

  // Save successful individual fields even if a long guide reaches the daily
  // provider quota. Long Hindi blocks are rendered only when every line exists.
  const translated = await translateHindiBatch(sourceValues);
  const output = Object.fromEntries(translated.entries());
  if (sourceValues.every((value) => translated.has(value))) {
    output.__complete = "1";
  }
  return output;
}
