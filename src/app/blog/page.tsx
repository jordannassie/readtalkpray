import type { Metadata } from "next";
import Link from "next/link";
import { AppCard } from "@/components/blog/AppCard";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SHARE_IMAGE } from "@/components/brand/logos";
import { listPublishedBlogPosts } from "@/lib/blog/published";
import { formatPostDate } from "@/lib/blog/posts";
import { BLOG_DESCRIPTION, BLOG_TITLE, jsonLdScript } from "@/lib/blog/seo";
import { SITE } from "@/lib/groups/seo";

const url = `${SITE}/blog`;

export const metadata: Metadata = {
  title: `${BLOG_TITLE}: Start or Find a Bible Study · Read Talk Pray`,
  description: BLOG_DESCRIPTION,
  alternates: { canonical: url, types: { "application/rss+xml": `${SITE}/feed.xml` } },
  openGraph: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url,
    siteName: "Read Talk Pray",
    type: "website",
    images: [{ url: SHARE_IMAGE, alt: "Read Talk Pray" }],
  },
  twitter: { card: "summary_large_image", title: BLOG_TITLE, description: BLOG_DESCRIPTION, images: [SHARE_IMAGE] },
};

export const revalidate = 3600;

export default async function BlogIndexPage() {
  const posts = await listPublishedBlogPosts();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: `Read Talk Pray ${BLOG_TITLE}`,
        description: BLOG_DESCRIPTION,
        url,
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${SITE}/blog/${post.slug}`,
          datePublished: post.date,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: url },
        ],
      },
    ],
  };
  return (
    <>
      <SiteHeader activeHref="/blog" />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
        <section className="bg-[linear-gradient(100deg,#1565d8_0%,#3d9bff_46%,#1a6fe0_100%)] px-5 py-14 text-white sm:py-20">
          <div className="mx-auto max-w-[1080px]">
            <p className="text-xs font-semibold tracking-[0.18em] text-white/90">READ TALK PRAY BLOG</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Start a Bible study. Find your people. Follow Jesus together.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/95">{BLOG_DESCRIPTION}</p>
          </div>
        </section>
        <div className="mx-auto max-w-[1080px] px-5 py-12 sm:py-16">
          <ul className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex h-full flex-col rounded-3xl border border-black/10 bg-white p-6 transition hover:border-[#1976F3] hover:shadow-[0_16px_40px_-28px_rgba(25,118,243,0.8)]"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1976F3]">{post.category}</span>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#111]">{post.title}</h2>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-[#444]">{post.description}</p>
                  <p className="mt-4 text-sm text-[#666]">
                    {formatPostDate(post.date)} · {post.readingMinutes} min read
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <AppCard />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
