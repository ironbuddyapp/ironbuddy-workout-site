import { appStoreUrl } from "@/lib/iphone";
import { siteConfig } from "@/lib/site";

/*
 * Smart store links for social bios (Marketing brief, 2026-10-23): one address per source that sends each visitor
 * to the right store, tags the visit and counts it in GoatCounter.
 *
 *   Android         → the tagged Google Play URL, exactly like the older forward pages /play, /play-fb, /play-ig
 *                     (public/play*), which stay as they are. Counted as the source's event before leaving.
 *   iPhone and iPad → the App Store listing (since 2026-12-25, J-20261225-1), counted as the source's iPhone event,
 *                     the same event as its /get-ios twin (/get-tt has its own).
 *   Everyone else   → a short page with both badges, App Store first; a click on a badge counts that store's event.
 *
 * The pages are plain HTML, outside the site layout: noindex, not in the sitemap, linked from nowhere on the site.
 * scripts/check-seo.mjs skips them by their `ironbuddy-page: forward` meta tag. Never state a price or a date.
 */

type SmartLink = {
  /** Play Console reads these from the URL-encoded `referrer` (Statistics → "Tracked channels (UTM)"). */
  utm: string;
  /** GoatCounter event name. bio-play, bio-play-fb and bio-play-personal are shared with /play, /play-fb, /play-ig. */
  event: string;
  /** The event's title in GoatCounter. */
  title: string;
  /** GoatCounter event for the App Store side of the same source (shared with /get-ios, /get-ios-fb, /get-ios-ig). */
  iosEvent: string;
  /** The App Store event's title in GoatCounter. */
  iosTitle: string;
};

export const smartLinks = {
  get: { utm: "utm_source=instagram&utm_medium=bio&utm_campaign=bio", event: "bio-play", title: "Instagram bio to Google Play", iosEvent: "ios-bio-app-store", iosTitle: "iPhone link: Instagram bio" },
  "get-fb": { utm: "utm_source=facebook&utm_medium=bio&utm_campaign=bio", event: "bio-play-fb", title: "Facebook bio to Google Play", iosEvent: "ios-bio-app-store-fb", iosTitle: "iPhone link: Facebook page" },
  "get-ig": { utm: "utm_source=instagram&utm_medium=personal&utm_campaign=bio", event: "bio-play-personal", title: "Instagram personal to Google Play", iosEvent: "ios-bio-app-store-personal", iosTitle: "iPhone link: Instagram personal" },
  /** For the TikTok bio once TikTok allows a link there (Marketing's table, D-6318 and D-9184, 2026-11-15). */
  "get-tt": { utm: "utm_source=tiktok&utm_medium=bio&utm_campaign=tt_bio", event: "bio-play-tt", title: "TikTok bio to Google Play", iosEvent: "ios-bio-app-store-tt", iosTitle: "iPhone link: TikTok bio" },
} satisfies Record<string, SmartLink>;

export type SmartLinkName = keyof typeof smartLinks;

const soonEvent = "soon-iphone-workout";
/** Apple's official badge, the same height as Google's, and Apple's trademark line (Apple's badge rules). */
const appStoreBadgeLink = (href: string) =>
  `<a class="badge ios" href="${escapeHtml(href)}"><img src="/badges/app-store-badge.svg" alt="Download on the App Store" width="159" height="53"></a>`;
const appleTrademark = `<p class="tm">Apple, the Apple logo, iPhone and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.</p>`;
export const playUrl = (utm: string) => `${siteConfig.playStoreUrl}&referrer=${encodeURIComponent(utm)}`;
export const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** A JSON value that is safe inside an inline <script>. */
export const js = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

const style = `@font-face{font-family:"Plus Jakarta Sans";font-weight:400 600;font-display:swap;src:url(/fonts/plus-jakarta-sans/latin.woff2) format("woff2")}
body{margin:0;background:#050b14;color:#a8b0bd;font:16px "Plus Jakarta Sans",system-ui,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center}
main{max-width:22rem;padding:2rem 1rem}h1{color:#fff;font-size:1.35rem;font-weight:600;margin:1rem 0 .75rem}p{line-height:1.5;margin:.75rem 0}a{color:#b7ff2a}
.badge{display:inline-block;margin:.5rem 0}.badge img{display:block}.badges{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:center}.tm{font-size:.75rem;color:#7c8594}
.opening{display:none}.android .opening,.iphone .opening{display:block}.android .store,.iphone .store{display:none}`;

export function page({ title, head = "", body, script }: { title: string; head?: string; body: string; script: string }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<meta name="ironbuddy-page" content="forward">
<title>${escapeHtml(title)}</title>
<link rel="icon" href="/favicon.ico">
<style>${style}</style>
${head}</head>
<body>
<main>
<img src="/logo-mark.png" alt="" width="64" height="64">
${body}
</main>
<script data-goatcounter="${siteConfig.goatcounterUrl}" data-goatcounter-settings='{"no_onload":true}' async src="//gc.zgo.at/count.js"></script>
<script>
(function () {
  var gc = document.querySelector("script[data-goatcounter]");
  function count(vars) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(vars);
    else gc.addEventListener("load", function () { window.goatcounter.count(vars); });
  }
${script}
})();
</script>
</body>
</html>
`;
}

export function html(markup: string) {
  return new Response(markup, { headers: { "content-type": "text/html; charset=utf-8" } });
}

/** /get, /get-fb, /get-ig, /get-tt. */
export function smartLinkPage(name: SmartLinkName) {
  const link = smartLinks[name];
  const target = playUrl(link.utm);
  // Runs before the page paints: iPhone and iPad swap the badges for "Opening the App Store", Android for
  // "Opening Google Play". iPadOS reports itself as a Mac, so a Mac with a touch screen counts as an iPad.
  const head = `<script>
(function () {
  var ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) document.documentElement.className = "iphone";
  else if (/Android/i.test(ua)) document.documentElement.className = "android";
})();
</script>
`;
  const body = `<h1>${escapeHtml(siteConfig.fullName)}</h1>
<p class="opening">Opening the store&hellip; <a class="go" href="${escapeHtml(target)}">Tap here if nothing happens</a></p>
<div class="store">
<div class="badges">
${appStoreBadgeLink(appStoreUrl)}
<a class="badge play" href="${escapeHtml(target)}"><img src="/badges/google-play-badge.svg" alt="Get it on Google Play" width="180" height="53"></a>
</div>
<p>On the App Store for iPhone and on Google Play for Android.</p>
${appleTrademark}
</div>`;
  // iPhone and Android: count the store's event, then leave (the same timings as /play). Others: count a click on
  // a badge (count.js sends with sendBeacon, so the click is recorded as the link leaves the page).
  const script = `  var play = { event: true, path: ${js(link.event)}, title: ${js(link.title)} };
  var ios = { event: true, path: ${js(link.iosEvent)}, title: ${js(link.iosTitle)} };
  var device = document.documentElement.className;
  if (device === "android" || device === "iphone") {
    var target = device === "iphone" ? ${js(appStoreUrl)} : ${js(target)};
    document.querySelector(".go").href = target;
    var done = false;
    var go = function () { if (!done) { done = true; location.replace(target); } };
    count(device === "iphone" ? ios : play);
    if (window.goatcounter && window.goatcounter.count) setTimeout(go, 250);
    else gc.addEventListener("load", function () { setTimeout(go, 250); });
    setTimeout(go, 1500);
  } else {
    document.querySelector(".play").addEventListener("click", function () { count(play); });
    document.querySelector(".ios").addEventListener("click", function () { count(ios); });
  }`;
  return html(page({ title: siteConfig.fullName, head, body, script }));
}

/**
 * /soon-iphone/: the smart links sent iPhone and iPad visitors here until the iOS app was live. Since 2026-12-25
 * (J-20261225-1) it forwards to the App Store, so any old link that still points here lands on the listing. It
 * still counts soon-iphone-workout, now titled as an old link, with the source when ?from= names one.
 */
export function soonIphonePage() {
  const body = `<h1>${escapeHtml(siteConfig.fullName)}</h1>
<p>Opening the App Store&hellip; <a href="${escapeHtml(appStoreUrl)}">Tap here if nothing happens</a></p>
<div class="badges">${appStoreBadgeLink(appStoreUrl)}</div>
${appleTrademark}`;
  const script = `  var from = new URLSearchParams(location.search).get("from");
  if (!(from && Object.prototype.hasOwnProperty.call(${js(smartLinks)}, from))) from = null;
  var done = false;
  var go = function () { if (!done) { done = true; location.replace(${js(appStoreUrl)}); } };
  count({ event: true, path: ${js(soonEvent)}, title: "Old iPhone link to the App Store" + (from ? " (/" + from + ")" : "") });
  if (window.goatcounter && window.goatcounter.count) setTimeout(go, 250);
  else gc.addEventListener("load", function () { setTimeout(go, 250); });
  setTimeout(go, 1500);`;
  return html(page({ title: `${siteConfig.name} on iPhone`, body, script }));
}
