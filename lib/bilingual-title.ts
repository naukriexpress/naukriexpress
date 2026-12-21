import { unstable_cache } from "next/cache";

type Language = "hi" | "en";

type MyMemoryResponse = {
  responseStatus?: number;
  responseData?: { translatedText?: string };
};

function hasDevanagari(value: string): boolean {
  return /[\u0900-\u097F]/.test(value);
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

const translateSegment = unstable_cache(
  async (text: string, source: Language, target: Language): Promise<string | null> => {
    const trimmed = text.trim();
    // MyMemory's free GET endpoint accepts a maximum 500-byte source segment.
    if (!trimmed || new TextEncoder().encode(trimmed).length > 500) return null;

    const url = new URL("https://api.mymemory.translated.net/get");
    url.searchParams.set("q", trimmed);
    url.searchParams.set("langpair", `${source}|${target}`);
    url.searchParams.set("mt", "1");

    try {
      const response = await fetch(url.toString(), {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(4500),
        cache: "no-store",
      });
      if (!response.ok) return null;

      const payload = (await response.json()) as MyMemoryResponse;
      if (payload.responseStatus !== 200) return null;

      const translated = decodeEntities(payload.responseData?.translatedText || "").trim();
      if (!translated || translated.toLocaleLowerCase() === trimmed.toLocaleLowerCase()) {
        return null;
      }
      return translated;
    } catch {
      // Translation is an enhancement; never make public pages fail to render.
      return null;
    }
  },
  ["naukriexpress-bilingual-title-translation-v1"],
  { revalidate: 60 * 60 * 24 * 30 }
);

/** Display titles as English | Hindi without changing the title stored in the database. */
export async function getBilingualTitle(value: string): Promise<string> {
  const original = (value || "").trim();
  if (!original) return value;

  const separator = original.indexOf("|");
  if (separator >= 0) {
    const left = original.slice(0, separator).trim();
    const right = original.slice(separator + 1).trim();
    if (left && right && hasDevanagari(left) && !hasDevanagari(right)) {
      return `${right} | ${left}`;
    }
    // An existing English | Hindi value is already in the requested format.
    if (left && right && !hasDevanagari(left) && hasDevanagari(right)) {
      return `${left} | ${right}`;
    }
  }

  const source: Language = hasDevanagari(original) ? "hi" : "en";
  const target: Language = source === "hi" ? "en" : "hi";
  const translated = await translateSegment(original, source, target);
  if (!translated) return original;

  return source === "hi"
    ? `${translated} | ${original}`
    : `${original} | ${translated}`;
}

/** Translate unique titles with bounded concurrency to protect the free API quota. */
export async function addBilingualTitles<T extends { title: string }>(
  items: readonly T[]
): Promise<T[]> {
  const uniqueTitles = Array.from(new Set(items.map((item) => item.title)));
  const translatedByTitle = new Map<string, string>();
  let nextIndex = 0;
  const workerCount = Math.min(4, uniqueTitles.length);

  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextIndex < uniqueTitles.length) {
        const index = nextIndex++;
        const title = uniqueTitles[index];
        translatedByTitle.set(title, await getBilingualTitle(title));
      }
    })
  );

  return items.map((item) => ({
    ...item,
    title: translatedByTitle.get(item.title) || item.title,
  }));
}
