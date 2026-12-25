import { siteConfig } from "@/lib/site";

/**
 * IPHONE SWITCH. False until Mike says IronBuddy: Workout Tracker is live on the App Store. While it is false
 * every page builds exactly as before: Android wording, no App Store badge. Set it to true to switch the pages
 * to the iPhone wording and show the App Store badge; add `appStoreUrl` once Mike gives the App Store address.
 *
 * Kept out of src/lib/site.ts on purpose: site.ts is bundled into client code (GooglePlayButton), so a new field
 * there would change every page's script files even with the switch off. Import this file from server code only.
 */
export const iphoneListingLive = true as boolean;

/**
 * The App Store listing (the app's Apple ID is 6827257978): the canonical address the public page gives, checked
 * on 2026-12-25 (J-20261225-1). Empty means the badge shows as a plain image without a link and no App Store
 * address appears anywhere on the site.
 */
export const appStoreUrl = "https://apps.apple.com/us/app/ironbuddy-workout-tracker/id6827257978" as string;

/**
 * BADGE-ONLY SWITCH (Mike, 2026-10-27): shows the App Store badge, without a link, in the badge spots (home hero,
 * home Download card, the CTA banner and the top-of-page CTA) and adds Apple's trademark line to the footer, while
 * every other text stays as today. The full iPhone switch above turns the badge on as well.
 * Off since 2026-10-30 (J-20261030-1): Apple's badge licence covers only an app that is live on the App Store, so
 * until then the badge spots show Google Play alone and `iphoneSoonText` says the iPhone app is coming.
 */
export const appStoreBadgeOnly = false as boolean;

/** Plain text under the Google Play badge while the iPhone app is not live yet; never a badge or a date. */
export const iphoneSoonText = "iPhone app coming soon";

/** True when the App Store badge shows: with the badge-only switch or the full iPhone switch. */
export const showAppStoreBadge = iphoneListingLive || appStoreBadgeOnly;

/** The layout with the App Store badge while it shows, today's layout otherwise. */
export function withBadge<T>(badge: T, today: T): T {
  return showAppStoreBadge ? badge : today;
}

/** The iPhone wording while the switch is on, today's wording otherwise. */
export function onIphone<T>(iphone: T, today: T): T {
  return iphoneListingLive ? iphone : today;
}

/** FAQ answers (by id, see faqGroups in src/lib/content.ts) that change once the iPhone app is live. */
const iphoneFaqAnswers: Record<string, string> = {
  iphone:
    "Yes. IronBuddy: Workout Tracker is on the App Store for iPhone and on Google Play for Android. On both, your workouts are stored on your phone, with no account and no ads.",
  subscription: `No. IronBuddy has no subscriptions. It is free to download and includes a free trial (currently ${siteConfig.freeTrialDays} days). After the trial, a one-time in-app purchase through Google Play or the App Store is required to keep logging and editing after the trial.`,
};

/** The FAQ items with their iPhone answers while the switch is on; the same array otherwise. */
export function withIphoneFaqs<T extends { id: string; answer: string }>(items: T[]): T[] {
  if (!iphoneListingLive) return items;
  return items.map((item) => (item.id in iphoneFaqAnswers ? { ...item, answer: iphoneFaqAnswers[item.id] } : item));
}
