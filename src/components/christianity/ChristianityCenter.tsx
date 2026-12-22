"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import { FEATURED, TOPIC_PILLARS, articleSearchIndex, filterArticles, type ArticleSearchItem } from "@/lib/christianity/articles";
import { ES_FEATURED, ES_QUESTION_CARDS } from "@/lib/christianity/es-articles";
import { QUESTION_CARDS } from "@/lib/christianity/questions";
import { TOPIC_HUBS, topicHubForName, topicPath } from "@/lib/seo/topics";

const SEED_ARTICLES = articleSearchIndex();

// /christianity?q= is the search URL advertised in the site's SearchAction markup.
const subscribeToUrl = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const readUrlQuery = () => new URLSearchParams(window.location.search).get("q") ?? "";
const serverUrlQuery = () => "";

type FeaturedCard = { slug: string; title: string; description: string; button: string; image: string };
type QuestionCard = { slug: string; title: string; image: string };

const COPY = {
  en: {
    title: "Questions About Christianity?",
    subtitle: "Simple, Bible-based answers to life's biggest questions.",
    search: "Search questions",
    placeholder: (count: number) => `Search ${count.toLocaleString()} Bible questions...`,
    articlesAvailableLabel: "articles available",
    empty: "No questions match that search.",
    browse: "Browse by topic",
    answers: "Answers by topic",
    oneAnswer: "1 answer",
    nAnswers: (n: number) => `${n} answers`,
  },
  es: {
    title: "¿Preguntas sobre el cristianismo?",
    subtitle: "Respuestas sencillas y bíblicas a las grandes preguntas de la vida.",
    search: "Buscar preguntas",
    placeholder: (count: number) => `Buscar en ${count.toLocaleString()} preguntas bíblicas...`,
    articlesAvailableLabel: "artículos disponibles",
    empty: "Ninguna pregunta coincide con esa búsqueda.",
    browse: "Explorar por tema",
    answers: "Respuestas por tema",
    oneAnswer: "1 respuesta",
    nAnswers: (n: number) => `${n} respuestas`,
  },
} as const;

export function ChristianityCenter({
  heading = "h1",
  library = true,
  articles = SEED_ARTICLES,
  locale = "en",
}: {
  heading?: "h1" | "h2";
  library?: boolean;
  articles?: ArticleSearchItem[];
  locale?: "en" | "es";
}) {
  const Title = heading;
  const copy = COPY[locale];
  const base = locale === "es" ? "/es/christianity" : "/christianity";
  const featured = (locale === "es" ? ES_FEATURED : FEATURED) as readonly FeaturedCard[];
  const questionCards = (locale === "es" ? ES_QUESTION_CARDS : QUESTION_CARDS) as readonly QuestionCard[];
  const articleCount = articles.length;
  const urlQuery = useSyncExternalStore(subscribeToUrl, readUrlQuery, serverUrlQuery);
  const [typed, setQuery] = useState<string | null>(null);
  const query = typed ?? (library ? urlQuery : "");
  const results = useMemo(() => filterArticles(articles, query), [articles, query]);
  const searching = query.trim().length > 0;

  return (
    <>
      <section className="bg-gradient-to-b from-[#1d74e0] to-[#0e4ea8] text-white">
        <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <Title className="text-4xl font-semibold tracking-tight sm:text-5xl">{copy.title}</Title>
            <p className="mt-3 text-base text-white/90 sm:text-lg">{copy.subtitle}</p>
            {articleCount > 0 ? (
              <p className="mt-4 inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm text-white/95 ring-1 ring-white/25 sm:text-base">
                <strong className="font-semibold tabular-nums">{articleCount.toLocaleString()}</strong>
                <span className="ml-1.5 font-normal">{copy.articlesAvailableLabel}</span>
              </p>
            ) : null}
            <label className="relative mx-auto mt-6 block max-w-xl text-left">
              <span className="sr-only">{copy.search}</span>
              <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#667085]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.placeholder(articleCount)}
                className="h-12 w-full rounded-full border border-white/40 bg-white pr-4 pl-11 text-base text-[#142033] outline-none placeholder:text-[#667085] focus:border-white"
              />
            </label>
          </div>
          {searching ? (
            <div className="mx-auto mt-6 max-w-xl text-left" aria-live="polite">
              {results.length === 0 ? <p className="text-center text-sm text-white">{copy.empty}</p> : null}
              {results.length > 0 ? (
                <ul className="overflow-hidden rounded-3xl bg-white">
                  {results.map((article) => (
                    <li key={article.slug} className="border-b border-[#e6ebf2] last:border-b-0">
                      <Link href={`${base}/${article.slug}`} className="block px-5 py-4 hover:bg-[#f8fafc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1976F3]">
                        <span className="block text-base font-semibold text-[#142033]">{article.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-[#52627a]">{article.intro}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : (
            <>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {featured.map((card) => (
                  <li key={card.slug}>
                    <article className="relative h-[460px] overflow-hidden rounded-[28px] sm:h-[520px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={card.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                        <h2 className="text-3xl font-semibold tracking-tight text-white">{card.title}</h2>
                        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/90">{card.description}</p>
                        <Link
                          href={`${base}/${card.slug}`}
                          className="mt-4 inline-flex h-11 items-center gap-2 rounded-full border border-white px-4 text-sm font-semibold text-white transition duration-200 hover:bg-white hover:text-[#142033] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {card.button}
                          <ArrowRight size={16} aria-hidden />
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
              {library ? (
                <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
                  {questionCards.map((card) => (
                    <li key={card.slug} className="min-w-0">
                      <Link
                        href={`${base}/${card.slug}`}
                        className="group relative block h-44 overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-52"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={card.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
                        <span className="absolute inset-x-0 bottom-0 p-3 pr-12 text-sm font-semibold leading-snug text-white sm:text-base">{card.title}</span>
                        <span className="absolute right-3 bottom-3 grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/50">
                          <ArrowRight size={16} aria-hidden />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          )}
        </div>
      </section>
      {library && !searching ? (
        <section className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-[#142033]">{copy.browse}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {TOPIC_HUBS.map((hub) => {
              const count = articles.filter(
                (article) => article.topicSlug === hub.slug || hub.aliases.includes(article.topic) || hub.articles.includes(article.slug),
              ).length;
              return (
                <li key={hub.slug}>
                  <Link
                    href={topicPath(hub.slug, locale)}
                    className="block h-full rounded-3xl border border-[#e6ebf2] bg-white px-5 py-4 hover:border-[#1976F3] hover:bg-[#f8fafc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1976F3]"
                  >
                    <h3 className="text-base font-semibold text-[#142033]">{hub.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#52627a]">{hub.description}</p>
                    {count ? (
                      <p className="mt-2 text-sm font-semibold text-[#1976F3]">{count === 1 ? copy.oneAnswer : copy.nAnswers(count)}</p>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <h2 className="mt-12 text-2xl font-semibold tracking-tight text-[#142033]">{copy.answers}</h2>
          <div className="mt-6 space-y-8">
            {TOPIC_PILLARS.map((pillar) => {
              const topic = pillar.label;
              const items = articles.filter((article) => article.topic === topic);
              if (!items.length) return null;
              const hub = topicHubForName(topic);
              return (
                <section key={topic}>
                  <h3 className="text-sm font-semibold tracking-wide text-[#1976F3]">
                    {hub ? (
                      <Link href={topicPath(hub.slug, locale)} className="hover:underline">
                        {topic}
                      </Link>
                    ) : (
                      topic
                    )}
                  </h3>
                  <ul className="mt-3 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2] bg-white">
                    {items.map((article) => (
                      <li key={article.slug}>
                        <Link
                          href={`${base}/${article.slug}`}
                          className="block px-5 py-4 hover:bg-[#f8fafc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1976F3]"
                        >
                          <span className="block text-base font-semibold text-[#142033]">{article.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-[#52627a]">{article.intro}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
          {locale === "en" ? (
            <section className="mt-12 rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">KEEP GROWING</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#142033] sm:text-2xl">
                Free Bible course, life help &amp; prayers
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52627a] sm:text-base">
                Take a self-paced 12-lesson course, open a short life guide, or pray through a ready-made prayer for today.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/bible-study/course"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
                >
                  Free 12-lesson course
                </Link>
                <Link
                  href="/help"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
                >
                  Explore Life Help
                </Link>
                <Link
                  href="/prayers"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
                >
                  Browse prayers
                </Link>
              </div>
            </section>
          ) : null}
        </section>
      ) : null}
    </>
  );
}
