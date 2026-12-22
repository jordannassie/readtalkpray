-- Read Talk Pray content tables: topic pillars, articles, calendar, generation log, settings.
-- Run once in the Supabase SQL editor. Safe to run again: it keeps existing rows and settings.
-- Does not change any other table. The app reads only published articles with the public key;
-- admin and generation writes use SUPABASE_SERVICE_ROLE_KEY, which bypasses row level security.

create or replace function public.rtp_content_set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.rtp_content_topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  sort_order integer not null default 0,
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rtp_content_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  topic_slug text,
  keywords text[] not null default '{}',
  answer_summary text,
  intro text,
  body_markdown text,
  sections jsonb not null default '[]'::jsonb,
  "references" text[] not null default '{}',
  faq jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'pending', 'published', 'archived')),
  content_type text not null default 'christianity' check (content_type in ('christianity', 'blog')),
  locale text not null default 'en',
  author text,
  image_url text,
  cta jsonb,
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  source text not null default 'seed',
  unique (slug, locale)
);

create table if not exists public.rtp_content_links (
  id uuid primary key default gen_random_uuid(),
  from_slug text not null,
  to_slug text not null,
  link_type text not null default 'related',
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  unique (from_slug, to_slug, link_type, locale)
);

create table if not exists public.rtp_content_calendar (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  primary_keyword text,
  category text,
  content_type text not null default 'christianity' check (content_type in ('christianity', 'blog')),
  topic_slug text,
  priority integer not null default 100,
  status text not null default 'queued' check (status in ('queued', 'generating', 'pending', 'published', 'failed', 'skipped')),
  notes text,
  locale text not null default 'en',
  scheduled_for date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, locale)
);

create table if not exists public.rtp_content_generation_log (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid references public.rtp_content_calendar (id) on delete set null,
  slug text not null,
  model text,
  status text not null,
  attempt integer not null default 1,
  error text,
  quality_notes text,
  payload jsonb,
  locale text not null default 'en',
  created_at timestamptz not null default now()
);

create table if not exists public.rtp_content_settings (
  id integer primary key default 1 check (id = 1),
  auto_publish boolean not null default false,
  model text not null default 'gpt-4o-mini',
  locale text not null default 'en',
  updated_at timestamptz not null default now()
);

create index if not exists rtp_content_articles_published on public.rtp_content_articles (locale, published_at desc) where status = 'published';
create index if not exists rtp_content_calendar_queue on public.rtp_content_calendar (status, locale, priority);
create index if not exists rtp_content_generation_log_recent on public.rtp_content_generation_log (created_at desc);

drop trigger if exists rtp_content_topics_updated_at on public.rtp_content_topics;
create trigger rtp_content_topics_updated_at before update on public.rtp_content_topics
  for each row execute function public.rtp_content_set_updated_at();
drop trigger if exists rtp_content_articles_updated_at on public.rtp_content_articles;
create trigger rtp_content_articles_updated_at before update on public.rtp_content_articles
  for each row execute function public.rtp_content_set_updated_at();

alter table public.rtp_content_topics enable row level security;
alter table public.rtp_content_articles enable row level security;
alter table public.rtp_content_links enable row level security;
alter table public.rtp_content_calendar enable row level security;
alter table public.rtp_content_generation_log enable row level security;
alter table public.rtp_content_settings enable row level security;

revoke all on public.rtp_content_topics, public.rtp_content_articles, public.rtp_content_links,
  public.rtp_content_calendar, public.rtp_content_generation_log, public.rtp_content_settings
  from anon, authenticated;
grant select on public.rtp_content_topics, public.rtp_content_articles, public.rtp_content_links to anon, authenticated;
grant all on public.rtp_content_topics, public.rtp_content_articles, public.rtp_content_links,
  public.rtp_content_calendar, public.rtp_content_generation_log, public.rtp_content_settings
  to service_role;

drop policy if exists "anyone reads content topics" on public.rtp_content_topics;
create policy "anyone reads content topics" on public.rtp_content_topics
  for select to anon, authenticated using (true);

drop policy if exists "anyone reads published articles" on public.rtp_content_articles;
create policy "anyone reads published articles" on public.rtp_content_articles
  for select to anon, authenticated using (status = 'published');

drop policy if exists "anyone reads content links" on public.rtp_content_links;
create policy "anyone reads content links" on public.rtp_content_links
  for select to anon, authenticated using (true);

insert into public.rtp_content_topics (slug, name, description, sort_order) values
  ('jesus-christ', 'Jesus Christ', 'Who Jesus is, what he taught, why he died, and why he rose again.', 1),
  ('salvation', 'Salvation', 'The gospel, grace, repentance, faith, and how to be saved.', 2),
  ('god-holy-spirit', 'God and the Holy Spirit', 'Who God is, the Trinity, and the work of the Holy Spirit.', 3),
  ('the-bible', 'The Bible', 'What the Bible is, why it can be trusted, and how to read it.', 4),
  ('prayer', 'Prayer', 'How to pray, whether God hears, and what to do when answers are slow.', 5),
  ('bible-study-groups', 'Bible Study Groups', 'How to find, join, start, and lead a small Bible group.', 6),
  ('finding-a-church', 'Finding a Church', 'What the church is and how to find a healthy one near you.', 7),
  ('christian-living', 'Christian Living', 'Following Jesus day by day: purpose, hope, forgiveness, and obedience.', 8),
  ('apologetics', 'Apologetics', 'Honest answers to hard questions about faith, evidence, and suffering.', 9),
  ('end-times-eternity', 'End Times and Eternity', 'Heaven, hell, judgment, resurrection, and the return of Jesus.', 10),
  ('new-christians', 'New Christians', 'First steps after trusting Jesus, including baptism and daily habits.', 11),
  ('relationships-family', 'Relationships and Family', 'Marriage, parenting, friendship, and forgiveness through Scripture.', 12)
on conflict (slug) do nothing;

-- 54 questions and 12 editorial blog posts. Lower priority runs first.
insert into public.rtp_content_calendar
  (priority, slug, title, primary_keyword, category, content_type, topic_slug, scheduled_for, notes)
values
  (10, 'did-jesus-really-exist', 'Did Jesus Really Exist?', 'did jesus really exist', 'Jesus Christ', 'christianity', 'jesus-christ', null, null),
  (15, 'mens-bible-study', 'Men''s Bible Study: How to Start One That Lasts', 'men''s bible study', 'Bible Study for Men', 'blog', 'bible-study-groups', null, 'EDITORIAL_CALENDAR.md #11'),
  (20, 'what-does-it-mean-to-be-born-again', 'What Does It Mean to Be Born Again?', 'what does born again mean', 'Salvation', 'christianity', 'salvation', null, null),
  (25, 'online-bible-study-group', 'How to Join or Start an Online Bible Study Group', 'online bible study group', 'Find a Group', 'blog', 'bible-study-groups', null, 'EDITORIAL_CALENDAR.md #12'),
  (30, 'who-is-god', 'Who Is God?', 'who is god', 'God and the Holy Spirit', 'christianity', 'god-holy-spirit', null, null),
  (35, 'how-to-start-a-bible-study-at-home', 'How to Start a Bible Study at Home', 'how to start a bible study at home', 'Start a Group', 'blog', 'bible-study-groups', null, 'EDITORIAL_CALENDAR.md #13'),
  (40, 'what-is-the-bible', 'What Is the Bible?', 'what is the bible', 'The Bible', 'christianity', 'the-bible', null, null),
  (45, 'bible-study-questions', 'Bible Study Questions for Any Passage', 'bible study questions', 'Lead a Group', 'blog', 'bible-study-groups', null, 'EDITORIAL_CALENDAR.md #14'),
  (50, 'what-is-the-lords-prayer', 'What Is the Lord''s Prayer?', 'what is the lord''s prayer', 'Prayer', 'christianity', 'prayer', null, null),
  (55, 'small-group-bible-study-topics', 'Small Group Bible Study Topics and Questions', 'small group bible study topics and questions', 'Lead a Group', 'blog', 'bible-study-groups', null, 'EDITORIAL_CALENDAR.md #15'),
  (60, 'what-is-a-bible-study', 'What Is a Bible Study?', 'what is a bible study', 'Bible Study Groups', 'christianity', 'bible-study-groups', null, null),
  (65, 'bible-study-for-anxiety', 'Bible Study for Anxiety: Verses and Next Steps', 'bible study for anxiety', 'Bible Study Basics', 'blog', 'christian-living', null, 'EDITORIAL_CALENDAR.md #16'),
  (70, 'do-christians-have-to-go-to-church', 'Do Christians Have to Go to Church?', 'do christians have to go to church', 'Finding a Church', 'christianity', 'finding-a-church', null, null),
  (75, 'how-to-study-the-bible-alone', 'How to Start a Bible Study Alone', 'how to start a bible study alone', 'Reading the Bible', 'blog', 'the-bible', null, 'EDITORIAL_CALENDAR.md #17'),
  (80, 'how-do-i-forgive-someone-who-hurt-me', 'How Do I Forgive Someone Who Hurt Me?', 'how to forgive someone', 'Christian Living', 'christianity', 'christian-living', null, null),
  (85, 'bible-study-on-prayer', 'A Simple Bible Study About Prayer', 'bible study about prayer', 'Prayer', 'blog', 'prayer', null, 'EDITORIAL_CALENDAR.md #18'),
  (90, 'is-there-evidence-for-the-resurrection', 'Is There Evidence for the Resurrection?', 'evidence for the resurrection', 'Apologetics', 'christianity', 'apologetics', null, null),
  (95, 'how-to-find-a-church', 'How to Find a Church Near You', 'find a church', 'Find a Group', 'blog', 'finding-a-church', null, 'EDITORIAL_CALENDAR.md #19'),
  (100, 'what-is-heaven-like', 'What Is Heaven Like?', 'what is heaven like', 'End Times and Eternity', 'christianity', 'end-times-eternity', null, null),
  (105, 'bible-study-on-the-holy-spirit', 'A Bible Study About the Holy Spirit', 'bible study about the holy spirit', 'Bible Study Basics', 'blog', 'god-holy-spirit', null, 'EDITORIAL_CALENDAR.md #20'),
  (110, 'i-just-became-a-christian-what-now', 'I Just Became a Christian. What Now?', 'new christian what now', 'New Christians', 'christianity', 'new-christians', null, null),
  (115, 'bible-study-on-acts', 'Acts Bible Study: A Group Guide', 'bible study acts', 'Bible Study Basics', 'blog', 'the-bible', null, 'EDITORIAL_CALENDAR.md #21'),
  (120, 'what-does-the-bible-say-about-marriage', 'What Does the Bible Say About Marriage?', 'bible on marriage', 'Relationships and Family', 'christianity', 'relationships-family', null, null),
  (125, 'advent-bible-study', 'Advent Bible Study for Groups and Families', 'advent bible study', 'Bible Study Basics', 'blog', 'bible-study-groups', '2027-11-01', 'EDITORIAL_CALENDAR.md #22. Seasonal: publish by late November.'),
  (130, 'what-did-jesus-teach', 'What Did Jesus Teach?', 'what did jesus teach', 'Jesus Christ', 'christianity', 'jesus-christ', null, null),
  (140, 'what-is-grace', 'What Is Grace?', 'what is grace in the bible', 'Salvation', 'christianity', 'salvation', null, null),
  (150, 'what-is-the-trinity', 'What Is the Trinity?', 'what is the trinity', 'God and the Holy Spirit', 'christianity', 'god-holy-spirit', null, null),
  (160, 'who-wrote-the-bible', 'Who Wrote the Bible?', 'who wrote the bible', 'The Bible', 'christianity', 'the-bible', null, null),
  (170, 'why-does-god-not-answer-my-prayers', 'Why Does God Not Answer My Prayers?', 'why god does not answer prayers', 'Prayer', 'christianity', 'prayer', null, null),
  (180, 'do-i-need-to-know-the-bible-to-join-a-bible-study', 'Do I Need to Know the Bible to Join a Bible Study?', 'bible study for people who don''t know the bible', 'Bible Study Groups', 'christianity', 'bible-study-groups', null, null),
  (190, 'what-should-i-look-for-in-a-church', 'What Should I Look for in a Church?', 'what to look for in a church', 'Finding a Church', 'christianity', 'finding-a-church', null, null),
  (200, 'how-do-i-overcome-temptation', 'How Do I Overcome Temptation?', 'how to overcome temptation', 'Christian Living', 'christianity', 'christian-living', null, null),
  (210, 'has-the-bible-been-changed', 'Has the Bible Been Changed?', 'has the bible been changed', 'Apologetics', 'christianity', 'apologetics', null, null),
  (220, 'what-is-hell', 'What Is Hell?', 'what is hell according to the bible', 'End Times and Eternity', 'christianity', 'end-times-eternity', null, null),
  (230, 'how-do-i-get-baptized', 'How Do I Get Baptized?', 'how to get baptized', 'New Christians', 'christianity', 'new-christians', null, null),
  (240, 'how-do-i-pray-with-my-family', 'How Do I Pray With My Family?', 'how to pray as a family', 'Relationships and Family', 'christianity', 'relationships-family', null, null),
  (250, 'is-jesus-the-only-way-to-god', 'Is Jesus the Only Way to God?', 'is jesus the only way', 'Jesus Christ', 'christianity', 'jesus-christ', null, null),
  (260, 'do-good-works-save-you', 'Do Good Works Save You?', 'do good works save you', 'Salvation', 'christianity', 'salvation', null, null),
  (270, 'who-is-the-holy-spirit', 'Who Is the Holy Spirit?', 'who is the holy spirit', 'God and the Holy Spirit', 'christianity', 'god-holy-spirit', null, null),
  (280, 'what-is-the-difference-between-the-old-and-new-testament', 'What Is the Difference Between the Old and New Testament?', 'old testament vs new testament', 'The Bible', 'christianity', 'the-bible', null, null),
  (290, 'how-do-i-pray-when-i-am-anxious', 'How Do I Pray When I Am Anxious?', 'prayer for anxiety', 'Prayer', 'christianity', 'prayer', null, null),
  (300, 'what-do-you-talk-about-at-a-bible-study', 'What Do You Talk About at a Bible Study?', 'what do you do at a bible study', 'Bible Study Groups', 'christianity', 'bible-study-groups', null, null),
  (310, 'what-happens-at-a-church-service', 'What Happens at a Church Service?', 'what happens at church', 'Finding a Church', 'christianity', 'finding-a-church', null, null),
  (320, 'what-does-the-bible-say-about-anxiety', 'What Does the Bible Say About Anxiety?', 'what does the bible say about anxiety', 'Christian Living', 'christianity', 'christian-living', null, null),
  (330, 'can-science-and-faith-agree', 'Can Science and Faith Agree?', 'science and faith', 'Apologetics', 'christianity', 'apologetics', null, null),
  (340, 'what-is-the-second-coming-of-jesus', 'What Is the Second Coming of Jesus?', 'second coming of jesus', 'End Times and Eternity', 'christianity', 'end-times-eternity', null, null),
  (350, 'why-do-christians-still-sin', 'Why Do Christians Still Sin?', 'why do christians still sin', 'New Christians', 'christianity', 'new-christians', null, null),
  (360, 'how-do-i-teach-my-kids-about-jesus', 'How Do I Teach My Kids About Jesus?', 'how to teach kids about jesus', 'Relationships and Family', 'christianity', 'relationships-family', null, null),
  (370, 'why-is-jesus-called-the-son-of-god', 'Why Is Jesus Called the Son of God?', 'why is jesus called the son of god', 'Jesus Christ', 'christianity', 'jesus-christ', null, null),
  (380, 'what-is-sin', 'What Is Sin?', 'what is sin', 'Salvation', 'christianity', 'salvation', null, null),
  (390, 'does-god-love-me', 'Does God Love Me?', 'does god love me', 'God and the Holy Spirit', 'christianity', 'god-holy-spirit', null, null),
  (400, 'how-many-books-are-in-the-bible', 'How Many Books Are in the Bible?', 'how many books are in the bible', 'The Bible', 'christianity', 'the-bible', null, null),
  (410, 'what-is-fasting', 'What Is Fasting?', 'what is fasting in the bible', 'Prayer', 'christianity', 'prayer', null, null),
  (420, 'what-is-communion', 'What Is Communion?', 'what is communion', 'Finding a Church', 'christianity', 'finding-a-church', null, null),
  (430, 'how-do-i-know-gods-will', 'How Do I Know God''s Will?', 'how to know god''s will', 'Christian Living', 'christianity', 'christian-living', null, null),
  (440, 'are-all-religions-the-same', 'Are All Religions the Same?', 'are all religions the same', 'Apologetics', 'christianity', 'apologetics', null, null),
  (450, 'what-is-judgment-day', 'What Is Judgment Day?', 'what is judgment day', 'End Times and Eternity', 'christianity', 'end-times-eternity', null, null),
  (460, 'what-is-a-disciple-of-jesus', 'What Is a Disciple of Jesus?', 'what is a disciple', 'New Christians', 'christianity', 'new-christians', null, null),
  (470, 'what-does-the-bible-say-about-friendship', 'What Does the Bible Say About Friendship?', 'bible on friendship', 'Relationships and Family', 'christianity', 'relationships-family', null, null),
  (480, 'what-miracles-did-jesus-do', 'What Miracles Did Jesus Do?', 'miracles of jesus', 'Jesus Christ', 'christianity', 'jesus-christ', null, null),
  (490, 'is-god-real', 'Is God Real?', 'is god real', 'God and the Holy Spirit', 'christianity', 'god-holy-spirit', null, null),
  (500, 'which-bible-translation-should-i-read', 'Which Bible Translation Should I Read?', 'which bible translation should i read', 'The Bible', 'christianity', 'the-bible', null, null),
  (510, 'how-do-i-share-my-faith', 'How Do I Share My Faith?', 'how to share your faith', 'Christian Living', 'christianity', 'christian-living', null, null),
  (520, 'how-does-the-bible-say-to-handle-conflict', 'How Does the Bible Say to Handle Conflict?', 'biblical conflict resolution', 'Relationships and Family', 'christianity', 'relationships-family', null, null),
  (530, 'how-does-god-speak-to-us', 'How Does God Speak to Us?', 'how does god speak to us', 'God and the Holy Spirit', 'christianity', 'god-holy-spirit', null, null),
  (540, 'what-are-the-ten-commandments', 'What Are the Ten Commandments?', 'what are the ten commandments', 'Christian Living', 'christianity', 'christian-living', null, null)
on conflict (slug, locale) do nothing;

insert into public.rtp_content_settings (id, auto_publish, model) values (1, false, 'gpt-4o-mini')
on conflict (id) do nothing;
