import type { Metadata } from "next";
import { BulletList, Callout, ContentSection, PageBody, Strong, TextLink } from "@/components/content";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RelatedLinks } from "@/components/RelatedLinks";
import { RunInIronBuddy, SplitDayTable, WeekLayouts } from "@/components/SplitGuide";
import type { SplitDay, WeekLayout } from "@/components/SplitGuide";
import type { Faq } from "@/lib/content";
import { pages } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";
import { pageGraph, trail } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(pages.pushPull);

/** Mirrors IronBuddy's "Push / Pull (2×)" preset (src/lib/seed-data.ts, id tpl-pp2). */
const days: SplitDay[] = [
  {
    day: "Push A",
    focus: "Chest, quads, shoulders, triceps",
    exercises: [
      "Machine Chest Press 3×10–12",
      "Leg Press 3×10–12",
      "Incline Dumbbell Bench Press 3×10–12",
      "Machine Shoulder Press 2×10–12",
      "Dumbbell Lateral Raise 2×12–15",
      "Cable Triceps Pushdown 3×12–15",
    ],
  },
  {
    day: "Pull A",
    focus: "Back, hamstrings, biceps, calves",
    exercises: [
      "Lat Pulldown 3×10–12",
      "Chest-Supported Row 3×10–12",
      "Dumbbell Romanian Deadlift 3×10–12",
      "Seated Leg Curl 3×12–15",
      "Dumbbell Biceps Curl 3×12–15",
      "Standing Calf Raise 2×12–15",
    ],
  },
  {
    day: "Push B",
    focus: "Chest, quads, side delts, triceps",
    exercises: [
      "Incline Machine Chest Press 3×10–12",
      "Hack Squat 3×10–12",
      "Dumbbell Bench Press 2×10–12",
      "Dumbbell Lateral Raise 3×12–15",
      "Cable Fly 2×12–15",
      "Overhead Cable Triceps Extension 2×12–15",
    ],
  },
  {
    day: "Pull B",
    focus: "Back, glutes, hamstrings, biceps",
    exercises: [
      "Neutral-Grip Lat Pulldown 3×10–12",
      "Seated Cable Row 3×10–12",
      "Hip Thrust 3×10–12",
      "Lying Leg Curl 3×12–15",
      "Dumbbell Hammer Curl 3×12–15",
      "Seated Calf Raise 2×12–15",
    ],
  },
];

const layouts: WeekLayout[] = [
  {
    name: "Monday, Tuesday, Thursday, Friday",
    week: "Push A, Pull A, rest, Push B, Pull B, rest, rest",
    fits: "The split as written. Two days on, one off, two on, a free weekend. Every muscle is trained twice a week.",
  },
  {
    name: "Weekend lifter",
    week: "Push A Saturday, Pull A Sunday; Push B and Pull B on two weekday evenings, such as Tuesday and Wednesday",
    fits: "For people whose longest sessions fit on the weekend. Keep at least one rest day between the two pairs.",
  },
  {
    name: "Alternating, every other day",
    week: "Push, rest, Pull, rest, and so on, A and B in turn",
    fits: "Three or four sessions a week depending on where the rest days fall. More recovery between sessions, at the cost of a week that does not line up with the calendar.",
  },
  {
    name: "Three days a week",
    week: "Push, Pull, Push one week; Pull, Push, Pull the next",
    fits: "When only three days are free. Each half comes round three times a fortnight instead of four.",
  },
];

const faqs: Faq[] = [
  {
    id: "faq-push-pull-legs",
    question: "Where do legs go if there is no leg day?",
    answer:
      "Into the other two days. In IronBuddy's preset, the quad lifts (leg press, hack squat) go on push days, because they push the weight away, and the hamstring and glute lifts (Romanian deadlift, leg curls, hip thrust) go on pull days, because they bring the hips back. You train legs four times a week, with a moderate amount each time, instead of one hard leg day.",
  },
  {
    id: "faq-push-pull-vs-ppl",
    question: "Is a push pull split better than Push Pull Legs?",
    answer:
      "Neither is better in general; they fit different weeks. Two-way push and pull trains everything twice in four sessions. Push Pull Legs needs six sessions to do the same, or trains everything once in three. If you have four days, push pull fits them; if you have three or six, Push Pull Legs does.",
  },
  {
    id: "faq-push-pull-beginner",
    question: "Can a beginner run it?",
    answer:
      "Yes, if four days a week is realistic. The exercises in the preset are machine and dumbbell lifts that are easy to learn. A beginner with three days is usually better served by a full body plan, which trains everything three times a week with fewer exercises per session.",
  },
  {
    id: "faq-push-pull-session-length",
    question: "How long is each session?",
    answer:
      "Six exercises and 15 to 17 working sets a day, with the rest times in the preset (about 2 minutes after the main presses and leg lifts, 60 to 90 seconds after the rest), comes to roughly 60 to 70 minutes including warm-ups.",
  },
];

export default function PushPullSplitGuidePage() {
  const crumbs = trail(pages.home, pages.guides, pages.pushPull);

  return (
    <main id="main">
      <JsonLd data={pageGraph(pages.pushPull, { trail: crumbs, article: true, faqs })} />
      <PageHero
        trail={crumbs}
        eyebrow="Guide · training splits"
        title="The push pull split: two push days and two pull days a week"
        updated={pages.pushPull.modified}
        lead="A push pull split divides training by movement into two days: one for exercises that push weight away from you, one for exercises that pull it towards you. Run twice a week, it trains every muscle twice in four sessions, with legs shared between the two days. This guide covers the workout day by day, where legs go, four ways to lay out the week, and how to track it."
      />

      <PageBody toc>
        <Callout title="Key takeaways">
          <BulletList>
            <li>Two workouts, push and pull, each done twice a week: four sessions in total.</li>
            <li>There is no separate leg day: quads go with pushing, hamstrings and glutes with pulling.</li>
            <li>Every muscle is trained twice a week, the frequency most twice-a-week splits aim for.</li>
            <li>The A and B days use different exercises, so compare each day with its own last session.</li>
          </BulletList>
        </Callout>

        <ContentSection id="what-it-is" title="What a push pull split is">
          <p>
            A push day collects every pressing movement: chest presses, shoulder presses, triceps
            work and, for the legs, squats and leg presses. A pull day collects rows, pulldowns,
            curls and the hip-hinge leg lifts: Romanian deadlifts, leg curls and hip thrusts. The
            muscles that work together train together, so the shoulders and triceps that help on a
            bench press are not asked to work hard again the next day.
          </p>
          <p>
            It is <TextLink href={pages.pushPullLegs.path}>Push Pull Legs</TextLink> with the leg day
            folded into the other two. That turns a three-day cycle into a two-day one, so four
            sessions a week give every muscle two sessions, which PPL only reaches at six.
          </p>
        </ContentSection>

        <ContentSection id="each-day" title="The push pull split workout, day by day">
          <p>
            These are the four days of IronBuddy&apos;s Push / Pull (2×) preset. Each day has six
            exercises: two or three for the upper body&apos;s main movement, two for legs and one or
            two smaller lifts. Rest about 2 minutes after the first press and the leg lifts, 90
            seconds after rows and pulldowns, and a minute after isolation work.
          </p>
          <SplitDayTable days={days} caption="The four days of the Push / Pull (2×) preset with the exercises, sets and reps of each" />
          <p>
            The B days repeat the pattern with different angles: an incline press and a hack squat
            instead of a flat press and a leg press, a neutral grip and a cable row instead of a wide
            pulldown and a chest-supported row, and a hip thrust in place of the Romanian deadlift.
          </p>
        </ContentSection>

        <ContentSection id="weekly-layouts" title="Push pull split 4-day plan and other layouts">
          <WeekLayouts layouts={layouts} />
          <p>
            If you miss a session, do it next time instead of skipping ahead. Keeping push and pull
            alternating matters more than the weekday.
          </p>
        </ContentSection>

        <ContentSection id="who-it-suits" title="Who it suits">
          <BulletList>
            <li>
              <Strong>Four days a week.</Strong> It is one of the few common splits built for exactly
              four sessions with every muscle twice; the other is the{" "}
              <TextLink href={pages.upperLower.path}>Upper Lower split</TextLink>.
            </li>
            <li>
              <Strong>People who dread leg day.</Strong> Legs get four moderate doses a week instead of
              one exhausting session.
            </li>
            <li>
              <Strong>Not for:</Strong> anyone with three days or fewer (a{" "}
              <TextLink href={pages.fullBody.path}>three-day full body plan</TextLink> fits better), or
              lifters who want one long session for a single body part.
            </li>
          </BulletList>
        </ContentSection>

        <ContentSection id="compared" title="Push pull split vs Upper Lower and PPL">
          <BulletList>
            <li>
              <Strong>Upper Lower</Strong> also runs four days with everything twice, but splits the
              body at the waist. Its lower days put all the leg work in one session; push and pull
              days spread it over all four. See{" "}
              <TextLink href={pages.upperLower.path}>the Upper Lower split</TextLink>.
            </li>
            <li>
              <Strong>Push Pull Legs</Strong> gives legs their own day, so it needs six sessions for
              twice-a-week frequency. See{" "}
              <TextLink href={pages.pushPullLegs.path}>the Push Pull Legs split</TextLink>.
            </li>
            <li>
              <Strong>PHUL</Strong> is a four-day upper/lower split with two heavy days and two
              higher-rep days. See <TextLink href={pages.phul.path}>the PHUL workout</TextLink>.
            </li>
          </BulletList>
        </ContentSection>

        <ContentSection id="tracking" title="How to track it">
          <BulletList>
            <li>
              <Strong>A against A, B against B.</Strong> Each exercise appears on one day only, so
              IronBuddy&apos;s comparison with last time lines up with the right session by itself.
            </li>
            <li>
              <Strong>Check the legs.</Strong> With leg work spread over four days it is easy to lose
              track of it. Muscle Balance on IronBuddy&apos;s Home shows weekly sets per body area;
              the preset gives Legs 22 direct sets a week, split between quads, hamstrings,
              glutes and calves.
            </li>
            <li>
              <Strong>Progress the first two lifts each day.</Strong> When every set reaches the top of
              the rep range, add weight next time. The{" "}
              <TextLink href={pages.progressiveOverload.path}>progressive overload guide</TextLink>{" "}
              explains the method.
            </li>
            <li>
              <Strong>Count your weekly sets.</Strong> The{" "}
              <TextLink href={pages.setsPerWeek.path}>sets per muscle group guide</TextLink> gives the
              ranges to compare against.
            </li>
          </BulletList>
        </ContentSection>

        <ContentSection id="in-ironbuddy" title="Running it in IronBuddy">
          <RunInIronBuddy
            preset="Push / Pull (2×)"
            note="It is a four-day preset, Monday, Tuesday, Thursday and Friday; use Edit Week to move the days to the weekdays you train."
          />
        </ContentSection>

        <ContentSection id="faq" title="Common questions">
          <FaqList items={faqs} />
        </ContentSection>

        <Callout title="A note on safety">
          <p>
            This guide is general training information, not medical advice. Choose loads and a weekly
            layout that suit your experience and recovery, and speak to a qualified professional if
            you have an injury or a health condition.
          </p>
        </Callout>

        <CtaBanner />

        <RelatedLinks items={[pages.pushPullLegs, pages.upperLower, pages.setsPerWeek, pages.trainingSplits]} />
      </PageBody>
    </main>
  );
}
