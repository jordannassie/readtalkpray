import { SHARE_IMAGE } from "@/components/brand/logos";
import { SITE } from "@/lib/groups/seo";
import type { BlogPost } from "./types";

export const BLOG_TITLE = "Bible Study Blog";
export const BLOG_DESCRIPTION =
  "Simple, Bible-based guides to start a Bible study, find a Bible study group, and follow Jesus with people near you. Read the Bible. Talk about it. Pray together.";

export function postUrl(slug: string) {
  return `${SITE}/blog/${slug}`;
}

export function postJsonLd(post: BlogPost) {
  const url = postUrl(post.slug);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.dateModified ?? post.date,
      mainEntityOfPage: url,
      url,
      image: SHARE_IMAGE,
      keywords: post.tags.join(", "),
      articleSection: post.category,
      wordCount: post.wordCount,
      author: { "@type": "Person", name: post.author },
      publisher: {
        "@type": "Organization",
        name: "Read Talk Pray",
        url: `${SITE}/`,
        logo: { "@type": "ImageObject", url: SHARE_IMAGE },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Christianity", item: `${SITE}/christianity` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
