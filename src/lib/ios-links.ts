import { appStoreUrl } from "@/lib/iphone";
import { escapeHtml, html, js, page } from "@/lib/smart-links";
import { siteConfig } from "@/lib/site";

/*
 * iPhone store links for social bios (Mike, 2026-10-27): the same three sources as /get, /get-fb and /get-ig,
 * for the App Store only. Google Play has its own links (/get, /get-fb, /get-ig, /play*), so these pages show no
 * Google Play badge. Since the iPhone app is live (2026-12-25, J-20261225-1): iPhone and iPad count the visit and
 * go straight to the App Store; everyone else sees Apple's badge as the link, with Apple's trademark line, and a
 * click on it counts the same event. No price, no date.
 * Plain HTML outside the site layout: noindex, not in the sitemap, linked from nowhere. scripts/check-seo.mjs
 * skips the pages by their `ironbuddy-page: forward` meta tag.
 */

type IosLink = {
  /** GoatCounter event for a visit to this page. */
  visitEvent: string;
  /** The visit event's title in GoatCounter. */
  title: string;
};

export const iosLinks = {
  "get-ios": { visitEvent: "ios-bio-app-store", title: "iPhone link: Instagram bio" },
  "get-ios-fb": { visitEvent: "ios-bio-app-store-fb", title: "iPhone link: Facebook page" },
  "get-ios-ig": { visitEvent: "ios-bio-app-store-personal", title: "iPhone link: Instagram personal" },
} satisfies Record<string, IosLink>;

export type IosLinkName = keyof typeof iosLinks;

/** The Apple badge: a plain image until the app is live, the App Store link after. */
export const appStoreBadgeHtml = () =>
  appStoreUrl
    ? `<a class="badge" href="${escapeHtml(appStoreUrl)}"><img src="/badges/app-store-badge.svg" alt="Download on the App Store" width="159" height="53"></a>`
    : `<img class="appstore" src="/badges/app-store-badge.svg" alt="IronBuddy: Workout Tracker on the App Store" width="159" height="53">`;

export const appleTrademarkHtml = `<p class="tm">Apple, the Apple logo, iPhone and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.</p>`;

export const appleBadgeStyle = `<style>.appstore{display:block;margin:.5rem auto;height:40px;width:auto}.tm{font-size:.75rem;color:#7c8594}</style>\n`;

/** /get-ios, /get-ios-fb, /get-ios-ig. */
export function iosLinkPage(name: IosLinkName) {
  const link = iosLinks[name];
  // Runs before the page paints: iPhone and iPad (iPadOS reports itself as a Mac with a touch screen) see
  // "Opening the App Store" instead of the badge.
  const head = `${appleBadgeStyle}<script>
(function () {
  var ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) document.documentElement.className = "iphone";
})();
</script>
`;
  const body = `<h1>${escapeHtml(siteConfig.fullName)}</h1>
<p class="opening">Opening the App Store&hellip; <a href="${escapeHtml(appStoreUrl)}">Tap here if nothing happens</a></p>
<div class="store">
${appStoreBadgeHtml()}
<p>On the App Store for iPhone.</p>
${appleTrademarkHtml}
</div>`;
  // iPhone and iPad: count the visit, then leave (the same timings as /get). Others: count a click on the badge.
  const script = `  var event = { event: true, path: ${js(link.visitEvent)}, title: ${js(link.title)} };
  if (document.documentElement.className === "iphone") {
    var done = false;
    var go = function () { if (!done) { done = true; location.replace(${js(appStoreUrl)}); } };
    count(event);
    if (window.goatcounter && window.goatcounter.count) setTimeout(go, 250);
    else gc.addEventListener("load", function () { setTimeout(go, 250); });
    setTimeout(go, 1500);
  } else {
    document.querySelector(".badge").addEventListener("click", function () { count(event); });
  }`;
  return html(page({ title: siteConfig.fullName, head, body, script }));
}
