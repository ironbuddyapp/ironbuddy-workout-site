import { pageList } from "@/lib/pages";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * The same page list as sitemap.xml, as a plain-text sitemap: one absolute URL per line, UTF-8
 * (https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#text).
 *
 * Why it exists (J-20261214-3): Search Console showed "Couldn't fetch" for every sitemap.xml submitted for this
 * domain since 27 Sep 2026, although the live test fetches it fine and Googlebot crawls the pages. Submitting the
 * same list under a new address and format gives Google a fresh sitemap record to read. Keep both files.
 */
export function GET() {
  const text = pageList.map((page) => absoluteUrl(page.path)).join("\n") + "\n";
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
