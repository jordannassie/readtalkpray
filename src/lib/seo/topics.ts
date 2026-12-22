export type TopicHub = {
  slug: string;
  name: string;
  description: string;
  /** Article `topic` labels that belong to this hub. */
  aliases: string[];
  /** Articles that belong here in addition to their own topic. */
  articles: string[];
};

export const TOPIC_HUBS: TopicHub[] = [
  {
    slug: "jesus-christ",
    name: "Jesus Christ",
    description: "Who Jesus is, why he died, whether he rose again, and what the Bible says about him.",
    aliases: ["Jesus", "Jesus Christ"],
    articles: [],
  },
  {
    slug: "salvation",
    name: "Salvation",
    description: "The gospel, grace, faith, repentance, forgiveness, and how a person is saved through Jesus.",
    aliases: ["Salvation"],
    articles: [],
  },
  {
    slug: "god-holy-spirit",
    name: "God & the Holy Spirit",
    description: "Who God is, what Christians mean by Father, Son, and Holy Spirit, and how the Spirit works.",
    aliases: ["God & the Holy Spirit", "God", "Holy Spirit"],
    articles: ["is-jesus-god", "how-do-i-grow-as-a-christian"],
  },
  {
    slug: "the-bible",
    name: "The Bible",
    description: "Why read the Bible, where to start, whether it can be trusted, and how to understand it.",
    aliases: ["Bible", "The Bible"],
    articles: [],
  },
  {
    slug: "prayer",
    name: "Prayer",
    description: "How to pray, whether God hears, and what to say when you do not know what to say.",
    aliases: ["Prayer"],
    articles: [],
  },
  {
    slug: "bible-study-groups",
    name: "Bible Study & Groups",
    description: "What happens in a Bible group, why to join one, and how to start one with a few friends.",
    aliases: ["Bible Groups", "Bible Study & Groups", "Bible Study"],
    articles: [],
  },
  {
    slug: "finding-a-church",
    name: "Finding a Church",
    description: "What the church is, why believers gather, and how to find Christian community near you.",
    aliases: ["Finding a Church", "Church"],
    articles: ["what-is-the-church", "how-can-i-find-community", "why-join-a-bible-group"],
  },
  {
    slug: "christian-living",
    name: "Christian Living",
    description: "Following Jesus day by day: purpose, hope, suffering, obedience, and growth.",
    aliases: ["Christian Living"],
    articles: [],
  },
  {
    slug: "apologetics",
    name: "Apologetics",
    description: "Honest answers to hard questions about the resurrection, the Bible, suffering, and faith.",
    aliases: ["Apologetics"],
    articles: ["did-jesus-rise-from-the-dead", "is-the-bible-trustworthy", "why-does-god-allow-suffering", "is-jesus-god"],
  },
  {
    slug: "end-times-eternity",
    name: "End Times & Eternity",
    description: "What the Bible says about death, resurrection, judgment, heaven, and eternal life.",
    aliases: ["End Times & Eternity", "End Times", "Eternity"],
    articles: ["what-happens-after-we-die", "did-jesus-rise-from-the-dead", "can-i-be-sure-i-belong-to-jesus"],
  },
  {
    slug: "new-christians",
    name: "New Christians",
    description: "First steps after trusting Jesus: baptism, prayer, reading the Bible, and walking with others.",
    aliases: ["New Christians", "Baptism"],
    articles: ["how-do-i-follow-jesus", "where-should-i-start-reading-the-bible", "how-do-i-pray", "how-do-i-grow-as-a-christian"],
  },
  {
    slug: "relationships-family",
    name: "Relationships & Family",
    description: "Friendship, community, marriage, and family life shaped by what the Bible teaches.",
    aliases: ["Relationships & Family", "Relationships", "Family"],
    articles: ["how-can-i-find-community"],
  },
];

export function topicPath(slug: string, locale: "en" | "es" = "en") {
  return locale === "es" ? `/es/christianity/topics/${slug}` : `/christianity/topics/${slug}`;
}

export function getTopicHub(slug: string) {
  return TOPIC_HUBS.find((hub) => hub.slug === slug);
}

export function topicHubForName(name: string) {
  return TOPIC_HUBS.find((hub) => hub.name === name) ?? TOPIC_HUBS.find((hub) => hub.aliases.includes(name));
}
