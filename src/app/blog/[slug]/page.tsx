import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleAudioPlayer } from "@/components/article/ArticleAudioPlayer";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { AppCard } from "@/components/blog/AppCard";
import { BlogCta } from "@/components/blog/BlogCta";
import { SHARE_IMAGE } from "@/components/brand/logos";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedBlogPost, listPublishedBlogPosts } from "@/lib/blog/published";
import { formatPostDate, getAllPosts } from "@/lib/blog/posts";
import { jsonLdScript, postJsonLd, postUrl } from "@/lib/blog/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogPost(slug);
  if (!post) return {};
  const url = postUrl(post.slug);
  return {
    title: `${post.title} · Read Talk Pray`,
    description: post.description,
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "Read Talk Pray",
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: SHARE_IMAGE, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [SHARE_IMAGE] },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPublishedBlogPost(slug);
  if (!post) notFound();
  const related = (await listPublishedBlogPosts())
    .filter((item) => item.slug !== post.slug)
    .map((item) => ({
      item,
      score: (item.category === post.category ? 2 : 0) + item.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ item }) => item);
  const shareUrl = postUrl(post.slug);

  return (
    <>
      <SiteHeader activeHref="/christianity" />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(postJsonLd(post)) }} />
        <article className="mx-auto max-w-[760px] px-5 pb-16 pt-10 sm:pt-14 lg:max-w-[860px]">
          <ArticleShareLayout url={shareUrl} title={post.title}>
            <nav aria-label="Breadcrumb" className="text-sm text-[#666]">
              <Link href="/" className="hover:text-[#1976F3]">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/christianity" className="hover:text-[#1976F3]">Christianity</Link>
            </nav>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#1976F3]">{post.category}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-[#111] sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-[#666]">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read · By {post.author}
            </p>
            <div className="mt-5 lg:hidden">
              <ArticleShareRail url={shareUrl} title={post.title} layout="horizontal" />
            </div>
            <ArticleAudioPlayer slug={post.slug} type="blog" label="article" className="mt-6" />
            <AppCard />
            <div className="rtp-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            <BlogCta />
            {related.length ? (
              <section className="mt-12">
                <h2 className="text-xl font-semibold tracking-tight text-[#111]">Keep reading</h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/blog/${item.slug}`}
                        className="block h-full rounded-2xl border border-black/10 p-4 text-[15px] font-semibold leading-6 text-[#111] transition hover:border-[#1976F3] hover:text-[#1976F3]"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </ArticleShareLayout>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
