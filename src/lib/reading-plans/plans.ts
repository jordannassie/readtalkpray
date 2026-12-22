import { distributeChapters, flattenChapters, booksBySlugs, allBooks, newTestamentBooks, chapterPassages } from "./build";
import type { ReadingPlan } from "./types";

export const READING_PLANS_PATH = "/bible/reading-plans";

export function readingPlanPath(slug: string) {
  return `${READING_PLANS_PATH}/${slug}`;
}

const SHARED_HOW_TO = [
  {
    name: "Choose your plan",
    text: "Pick a plan that fits your season—7 days to meet Jesus, 30 days in the Gospels or Psalms, 90 days in the New Testament, or a full year through the Bible.",
  },
  {
    name: "Read the day’s passages",
    text: "Open each linked chapter on Read Talk Pray, read slowly, and notice what God is showing you about Himself and your life.",
  },
  {
    name: "Talk and pray",
    text: "Talk about what you read with a friend or group, then pray simply—thank God, ask for help, and respond to what Scripture said.",
  },
  {
    name: "Check off the day",
    text: "Mark the day complete on this page. Your progress stays on this device so you can pick up where you left off.",
  },
];

function johnSevenDayPlan(): ReadingPlan {
  const john = booksBySlugs(["john"])[0];
  const days = [
    { day: 1, title: "The Word became flesh", from: 1, to: 3 },
    { day: 2, title: "Living water and true worship", from: 4, to: 6 },
    { day: 3, title: "Light, truth, and freedom", from: 7, to: 9 },
    { day: 4, title: "The Good Shepherd", from: 10, to: 12 },
    { day: 5, title: "Love one another", from: 13, to: 15 },
    { day: 6, title: "The Spirit and the hour", from: 16, to: 18 },
    { day: 7, title: "It is finished—and He is risen", from: 19, to: 21 },
  ].map((item) => ({
    day: item.day,
    title: item.title,
    passages: chapterPassages(john, item.from, item.to),
  }));

  return {
    slug: "7-day-who-is-jesus",
    title: '7-Day "Who Is Jesus?" Plan',
    shortTitle: "Who Is Jesus?",
    durationLabel: "7 days",
    dayCount: 7,
    description: "Meet Jesus in the Gospel of John—one week of clear, focused reading.",
    answerSummary:
      "This 7-day plan walks through the Gospel of John so you can meet Jesus as the Son of God who became flesh, died for sinners, and rose again. Each day links straight to the chapter pages so you can read, talk, and pray with confidence.",
    focus: "Gospel of John",
    faqs: [
      {
        question: "Who is this plan for?",
        answer: "Anyone who wants a short, clear introduction to Jesus. It is ideal for new readers, seekers, and anyone restarting Bible reading.",
      },
      {
        question: "How long does each day take?",
        answer: "About 15–25 minutes. Read the chapters, note one truth about Jesus, then pray about it.",
      },
      {
        question: "What if I miss a day?",
        answer: "Pick up with the next unread day. Progress is saved on this device—grace is the point, not perfection.",
      },
    ],
    howToSteps: SHARED_HOW_TO,
    days,
  };
}

function thirtyDayGospelsPlan(): ReadingPlan {
  const chapters = flattenChapters(booksBySlugs(["matthew", "mark", "luke", "john"]));
  return {
    slug: "30-day-gospels",
    title: "30-Day Gospels Plan",
    shortTitle: "The Gospels",
    durationLabel: "30 days",
    dayCount: 30,
    description: "Read Matthew, Mark, Luke, and John in one month.",
    answerSummary:
      "This 30-day plan takes you through all four Gospels so you see Jesus’ life, teaching, death, and resurrection from multiple angles. Every day links to the exact chapters in the Read Talk Pray Bible reader.",
    focus: "Matthew, Mark, Luke, John",
    faqs: [
      {
        question: "Why read all four Gospels?",
        answer: "Each Gospel highlights different facets of Jesus. Together they give a fuller picture of who He is and what He has done.",
      },
      {
        question: "How many chapters a day?",
        answer: "Usually about three chapters. Some days are a little lighter or heavier so every Gospel chapter is covered in 30 days.",
      },
      {
        question: "Can I use this with a group?",
        answer: "Yes. Read the day’s chapters, talk about what stood out, and pray together—the Read Talk Pray rhythm.",
      },
    ],
    howToSteps: SHARED_HOW_TO,
    days: distributeChapters(chapters, 30, (day) => `Gospels — Day ${day}`),
  };
}

function thirtyDayPeacePlan(): ReadingPlan {
  const chapters = flattenChapters(booksBySlugs(["psalms", "proverbs"]));
  return {
    slug: "30-day-peace-and-prayer",
    title: "30-Day Psalms & Proverbs Plan",
    shortTitle: "Peace & Prayer",
    durationLabel: "30 days",
    dayCount: 30,
    description: "Grow in peace and wisdom through Psalms and Proverbs.",
    answerSummary:
      "This 30-day plan moves through Psalms and Proverbs to shape prayer, worship, and everyday wisdom. Use it when you need peace, honesty before God, and practical guidance for life.",
    focus: "Psalms and Proverbs",
    faqs: [
      {
        question: "Why Psalms and Proverbs together?",
        answer: "Psalms teach you to pray with honesty; Proverbs teach you to walk with wisdom. Together they form a strong daily habit of peace and prayer.",
      },
      {
        question: "Is this good for anxiety or stress?",
        answer: "Many people use Psalms when they feel anxious. Read slowly, talk honestly with God, and invite a trusted friend to pray with you.",
      },
      {
        question: "Do I need to finish every chapter on hard days?",
        answer: "Do what you can. Even one psalm prayed sincerely is better than racing through unread pages.",
      },
    ],
    howToSteps: SHARED_HOW_TO,
    days: distributeChapters(chapters, 30, (day) => `Peace & Prayer — Day ${day}`),
  };
}

function ninetyDayNewTestamentPlan(): ReadingPlan {
  const chapters = flattenChapters(newTestamentBooks());
  return {
    slug: "90-day-new-testament",
    title: "90-Day New Testament Plan",
    shortTitle: "New Testament",
    durationLabel: "90 days",
    dayCount: 90,
    description: "Read the entire New Testament in three months.",
    answerSummary:
      "This 90-day plan covers every New Testament chapter—from Matthew through Revelation—so you can follow the story of Jesus, the early church, and the letters that shape Christian life. Each day links into the chapter reader.",
    focus: "Entire New Testament",
    faqs: [
      {
        question: "How much reading is each day?",
        answer: "About three chapters on most days. The plan balances the 260 New Testament chapters across 90 days.",
      },
      {
        question: "What if I fall behind?",
        answer: "Catch up a chapter or two when you can, or simply continue from your last checked day. Consistency beats speed.",
      },
      {
        question: "Should I take notes?",
        answer: "A simple note helps: one truth about Jesus, one thing to obey, one person to pray for.",
      },
    ],
    howToSteps: SHARED_HOW_TO,
    days: distributeChapters(chapters, 90, (day) => `New Testament — Day ${day}`),
  };
}

function oneYearWholeBiblePlan(): ReadingPlan {
  const chapters = flattenChapters(allBooks());
  const days = distributeChapters(chapters, 365, (day) => {
    const week = Math.ceil(day / 7);
    return `Week ${week} · Day ${day}`;
  });

  return {
    slug: "one-year-whole-bible",
    title: "1-Year Read the Whole Bible Plan",
    shortTitle: "Whole Bible",
    durationLabel: "365 days",
    dayCount: 365,
    description: "Read every chapter of the Bible in a year—checkable day by day.",
    answerSummary:
      "This one-year plan covers all 66 books of the Bible across 365 daily readings. Every day is checkable and every passage links to the Read Talk Pray chapter page, with weekly milestones to help you stay oriented through the year.",
    focus: "All 66 books",
    faqs: [
      {
        question: "How is the year structured?",
        answer: "You read through the Bible in order, a few chapters each day for 365 days. The checklist groups progress into 52 weekly milestones so you can see the year clearly.",
      },
      {
        question: "What if I miss several days?",
        answer: "Resume at your next unfinished day, or skim a summary and keep going. The goal is finishing with Jesus, not a perfect streak.",
      },
      {
        question: "Can I read with a group?",
        answer: "Yes. Many groups share the same day, talk about one insight, and pray together—simple Read Talk Pray.",
      },
    ],
    howToSteps: SHARED_HOW_TO,
    days,
  };
}

export const READING_PLANS: ReadingPlan[] = [
  johnSevenDayPlan(),
  thirtyDayGospelsPlan(),
  thirtyDayPeacePlan(),
  ninetyDayNewTestamentPlan(),
  oneYearWholeBiblePlan(),
];

export function getReadingPlan(slug: string) {
  return READING_PLANS.find((plan) => plan.slug === slug);
}

export function readingPlanSearchItems() {
  return READING_PLANS.map((plan) => ({
    title: plan.title,
    url: readingPlanPath(plan.slug),
    type: "reading-plans" as const,
    summary: plan.answerSummary,
    scriptureRefs: plan.focus.split(/,\s*/).filter(Boolean),
  }));
}
