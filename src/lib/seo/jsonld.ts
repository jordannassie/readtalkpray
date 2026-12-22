import { BLACK_LOGO_PNG, SHARE_IMAGE } from "@/components/brand/logos";
import { FACEBOOK_URL } from "@/components/brand/FacebookLink";
import { SITE } from "@/lib/groups/seo";

export { jsonLdScript } from "@/lib/blog/seo";

export type JsonLdNode = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
/** Stable CSS class for SpeakableSpecification CSS selectors. */
export const SPEAKABLE_ANSWER_CLASS = "rtp-speakable-answer";
const SITE_NAME = "Read Talk Pray";
const SITE_SUMMARY = "Simple, locally led Bible groups. Read the Bible, talk about it, and pray together.";

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return path === "/" || !path ? `${SITE}/` : `${SITE}${path}`;
}

function configuredSocialUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    if (host === "sending.church" || host.endsWith(".sending.church") || host.includes("sendingchurch")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/** Official Read Talk Pray social profiles for Organization.sameAs. */
export function officialSocialUrls() {
  const urls = [
    FACEBOOK_URL,
    configuredSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    configuredSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    configuredSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK),
    configuredSocialUrl(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
  ].filter((url): url is string => Boolean(url));
  return [...new Set(urls)];
}

const publisher = () => ({
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", url: absoluteUrl(BLACK_LOGO_PNG) },
});

export function organizationJsonLd(): JsonLdNode {
  return {
    ...publisher(),
    description: SITE_SUMMARY,
    image: SHARE_IMAGE,
    sameAs: officialSocialUrls(),
  };
}

/** SpeakableSpecification targeting the direct-answer / summary block. */
export function speakableJsonLd(cssSelector = `.${SPEAKABLE_ANSWER_CLASS}`): JsonLdNode {
  return {
    "@type": "SpeakableSpecification",
    cssSelector: [cssSelector],
  };
}

/** AudioObject for pages with the Listen player (on-demand TTS). */
export function audioObjectJsonLd(input: {
  name: string;
  description: string;
  path: string;
  type: "christianity" | "blog" | "course" | "help" | "people" | "prayers";
  slug: string;
}): JsonLdNode {
  const pageUrl = absoluteUrl(input.path);
  return {
    "@type": "AudioObject",
    "@id": `${pageUrl}#audio`,
    name: input.name,
    description: input.description,
    encodingFormat: "audio/mpeg",
    inLanguage: "en-US",
    url: pageUrl,
    contentUrl: absoluteUrl(`/api/content/audio?type=${encodeURIComponent(input.type)}&slug=${encodeURIComponent(input.slug)}`),
  };
}

/** Shared HowTo for starting a Read Talk Pray Bible study group. */
export function howToStartBibleStudyGroupJsonLd(place?: string): JsonLdNode {
  const where = place ? ` in ${place}` : "";
  return {
    "@type": "HowTo",
    name: "How to Start a Bible Study Group",
    description: `Start a simple Read Talk Pray Bible reading group${where} in a few minutes.`,
    step: [
      {
        "@type": "HowToStep",
        name: "Choose your city",
        text: "Open your city’s page or search the U.S. and global Bible study directory.",
      },
      {
        "@type": "HowToStep",
        name: "Reach out or create your account",
        text: "Message Jordan for personal help, or sign up and start a group yourself.",
      },
      {
        "@type": "HowToStep",
        name: "Gather friends around the Bible",
        text: "Meet for about an hour: read a chapter, talk about it, and pray together.",
      },
    ],
  };
}

export function websiteJsonLd(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE}/`,
    description: SITE_SUMMARY,
    inLanguage: "en-US",
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE}/christianity?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  author?: string;
  section?: string;
  keywords?: string[];
  speakable?: boolean | JsonLdNode;
  audio?: JsonLdNode | JsonLdNode[];
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  const author = input.author ?? SITE_NAME;
  const modified = input.dateModified ?? input.datePublished;
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: input.headline,
    description: input.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-US",
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...(input.section ? { articleSection: input.section } : {}),
    ...(input.keywords?.length ? { keywords: input.keywords.join(", ") } : {}),
    ...(input.speakable
      ? { speakable: input.speakable === true ? speakableJsonLd() : input.speakable }
      : {}),
    ...(input.audio ? { audio: input.audio } : {}),
    author: { "@type": author.startsWith(SITE_NAME) ? "Organization" : "Person", name: author },
    publisher: publisher(),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function qaPageJsonLd(question: string, answerText: string, url: string): JsonLdNode {
  const absolute = absoluteUrl(url);
  return {
    "@type": "QAPage",
    "@id": `${absolute}#qa`,
    url: absolute,
    mainEntity: {
      "@type": "Question",
      name: question,
      text: question,
      answerCount: 1,
      acceptedAnswer: { "@type": "Answer", text: answerText, url: absolute },
    },
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function collectionPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: input.name,
    description: input.description,
    url,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function courseJsonLd(input: {
  name: string;
  description: string;
  path: string;
  lessons: { name: string; path: string; position: number }[];
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: input.name,
    description: input.description,
    url,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    provider: { "@id": ORGANIZATION_ID },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT3H",
    },
    numberOfCredits: input.lessons.length,
    hasPart: input.lessons.map((lesson) => ({
      "@type": "LearningResource",
      position: lesson.position,
      name: lesson.name,
      url: absoluteUrl(lesson.path),
    })),
  };
}

export function learningResourceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  position?: number;
  timeRequired?: string;
  isPartOfPath?: string;
  speakable?: boolean | JsonLdNode;
  audio?: JsonLdNode | JsonLdNode[];
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    "@type": "LearningResource",
    "@id": `${url}#lesson`,
    name: input.name,
    description: input.description,
    url,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    learningResourceType: "Lesson",
    ...(input.position ? { position: input.position } : {}),
    ...(input.timeRequired ? { timeRequired: input.timeRequired } : {}),
    ...(input.isPartOfPath
      ? { isPartOf: { "@type": "Course", "@id": `${absoluteUrl(input.isPartOfPath)}#course` } }
      : {}),
    ...(input.speakable
      ? { speakable: input.speakable === true ? speakableJsonLd() : input.speakable }
      : {}),
    ...(input.audio ? { audio: input.audio } : {}),
    provider: { "@id": ORGANIZATION_ID },
  };
}

export function howToJsonLd(input: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}): JsonLdNode {
  return {
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    step: input.steps.map((step) => ({
      "@type": "HowToStep",
      name: step.name,
      text: step.text,
    })),
  };
}

export function jsonLdGraph(...nodes: (JsonLdNode | null | undefined | false)[]) {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}
