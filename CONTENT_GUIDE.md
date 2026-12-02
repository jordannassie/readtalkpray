# Read Talk Pray Blog — Content Guide

The blog at `/blog` exists to help people **read the Bible, talk about it, and pray together**, and to rank for real searches such as "bible study", "how to start a bible study", "find a bible study near me", "small group bible study", "find a church", and "who is Jesus". Every post should also point readers to the Read Talk Pray app and to finding or starting a group.

## Voice

- Warm, simple, and hopeful. Write like a friend who loves Jesus and loves the Bible.
- Biblical and non-denominational. "Only the Bible." Avoid denominational debates, celebrity pastors, and church politics.
- Plain words. Short paragraphs (1–3 sentences). No insider jargon without a short explanation.
- Encourage action: read, talk, pray, join, start.

## Hard rules (enforced by `npm run seo:check`)

| Rule | Detail |
| --- | --- |
| File | `content/blog/<slug>.mdx`, slug lowercase-kebab, matches the target keyword |
| Title | under 60 characters, includes the primary keyword |
| Description | 150–160 characters, includes the primary keyword |
| Date | `YYYY-MM-DD` |
| Author | `Jordan Nassie` |
| Tags | 3–6 tags |
| Category | one of the categories below |
| Length | 1,200–1,800 words |
| Opening | the first paragraph is a **bold, answer-first** summary (featured-snippet style) |
| Headings | no H1 in the body (the page renders the title as H1); use `##` and `###` |
| FAQ | a `## FAQ` section with at least 3 `###` questions (becomes FAQPage JSON-LD) |
| Conclusion | a `## Conclusion` section that ends with a CTA to find a group (`/#groups`) and start a group (`/app/start`) |
| Internal links | at least 3, including one `/christianity/*` article, `/#groups`, and `/app/start` |
| Uniqueness | no duplicate titles or descriptions; slug must not reuse a `/christianity/*` slug |
| Placeholders | no TODO, TBD, or lorem ipsum |

### Never name groups that don't exist

The Nashville groups in `src/lib/groups/demo.ts` are **templates, not real groups**. Never name a specific Read Talk Pray group, venue, leader, day, or time in a post. A general Nashville / Middle Tennessee angle is fine ("If you're new to Nashville…"), but always send readers to the live group finder (`/#groups`). The check script fails a post that contains any demo group or leader name.

### Scripture

- Quote the **KJV** or **WEB** (both public domain) word-for-word, and cite as `(Book 1:2, KJV)`.
- Double-check every quote and reference. If unsure, paraphrase and cite ("see Acts 2:42") instead of quoting.
- Read passages in context. Do not proof-text.

### Don't cannibalize `/christianity/*`

The `/christianity` pages already target belief questions (who is Jesus, what is the gospel, how do I pray…). Blog posts should target **how-to, group, audience, and life-situation** searches, and **link to** the matching `/christianity` article instead of re-answering it at length.

## Post structure

1. Bold answer-first opening paragraph (40–60 words).
2. A short intro (why this matters to the reader).
3. `##` sections with `###` subsections: steps, lists, examples, Scripture.
4. Internal links woven in naturally.
5. `## FAQ` with 3–6 `###` questions answered in 1–3 sentences each.
6. `## Conclusion` with "Read the Bible. Talk about it. Pray together." and links to `/#groups` and `/app/start`.

The page template automatically adds: breadcrumb, H1, date and read time, the "Get the Read Talk Pray app" card, the conclusion CTA, related posts, canonical/OG/Twitter tags, and Article + FAQPage + BreadcrumbList JSON-LD.

## Categories

- Bible Study Basics
- Start a Group
- Find a Group
- Lead a Group
- Bible Study for Women
- Bible Study for Men
- Bible Study for Couples
- Prayer
- Reading the Bible
- Faith Questions (link to `/christianity/*`, don't duplicate)

## Internal link targets

- Group finder: `/#groups`
- Start a group: `/app/start`
- `/christianity/*`: who-is-jesus, what-is-the-gospel, how-do-i-pray, why-read-the-bible, where-should-i-start-reading-the-bible, how-do-i-read-the-bible, is-the-bible-trustworthy, what-is-the-church, how-can-i-find-community, why-join-a-bible-group, what-happens-in-a-read-talk-pray-group, can-i-start-a-bible-group, how-do-i-grow-as-a-christian, what-is-my-purpose-in-life, and more (see `src/lib/christianity`).
- Other pages: `/statement-of-faith`, `/leader-commitments`
- Other blog posts: `/blog/<slug>`

## App links

Store URLs live in **one place**: `src/lib/appLinks.ts` (`APP_STORE_URL`, `PLAY_STORE_URL`). They default to `/app` until the real App Store and Google Play listings exist. Update them there and every badge (footer, blog app card, CTA) updates.

## Workflow

1. Pick the next topic from `EDITORIAL_CALENDAR.md` (or `content/ideas.md`).
2. Write `content/blog/<slug>.mdx` following this guide.
3. Run `npm run seo:check` (content checks) — must pass with 0 failures.
4. Run `npm run lint` and `npm run build`.
5. Optional: `npx next start -p 3100` then `node scripts/seo-check.mjs http://localhost:3100` (site checks).
6. Open a PR. CI (`.github/workflows/seo-validation.yml`) runs the same checks plus the Netlify deploy preview.
7. Move the topic to "Published" in `EDITORIAL_CALENDAR.md` and `content/ideas.md`.
