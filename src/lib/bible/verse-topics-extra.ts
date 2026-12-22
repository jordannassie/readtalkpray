import type { VerseRef, VerseTopic } from "./verse-topics-types";

const v = (bookSlug: string, chapter: number, verse: number, endVerse?: number): VerseRef => ({
  bookSlug,
  chapter,
  verse,
  ...(endVerse ? { endVerse } : {}),
});

export const EXTRA_VERSE_TOPICS: VerseTopic[] = [
  {
    slug: "burnout",
    name: "Burnout",
    title: "Bible Verses About Burnout",
    answerSummary:
      "The Bible does not use the word burnout, yet it speaks to weary people. God invites the exhausted to rest in him, renew strength, and share burdens with the church. Work and care matter, but they are not meant to crush the soul without Sabbath rhythm and prayerful dependence.",
    relatedChristianitySlugs: ["how-do-i-pray","how-can-i-find-hope"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about burnout. Mark what God promises and what he asks.",
      talk: "Where does burnout show up in your life this week? What would trust look like?",
      pray: "Ask God for help with burnout, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about burnout?",
                  answer: "Scripture speaks honestly about burnout and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about burnout?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "joy",
    name: "Joy",
    title: "Bible Verses About Joy",
    answerSummary:
      "Biblical joy is deeper than mood. It flows from God’s presence, salvation in Christ, and hope that suffering is not the end of the story. Scripture calls believers to rejoice in the Lord and share gladness with one another even on hard days.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about joy. Mark what God promises and what he asks.",
      talk: "Where does joy show up in your life this week? What would trust look like?",
      pray: "Ask God for help with joy, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about joy?",
                  answer: "Scripture speaks honestly about joy and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about joy?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "recovery",
    name: "Recovery",
    title: "Bible Verses About Recovery",
    answerSummary:
      "Recovery is a long walk of repentance, healing, and renewed habits under God’s care. The Bible offers forgiveness, new identity in Christ, and community that helps the weak. Progress is often slow, but grace meets people who keep turning back to him.",
    relatedChristianitySlugs: ["can-god-forgive-me","how-can-i-be-saved"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about recovery. Mark what God promises and what he asks.",
      talk: "Where does recovery show up in your life this week? What would trust look like?",
      pray: "Ask God for help with recovery, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about recovery?",
                  answer: "Scripture speaks honestly about recovery and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about recovery?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "addiction",
    name: "Addiction",
    title: "Bible Verses About Addiction",
    answerSummary:
      "Scripture names slavery to sin and the freedom Christ gives. Addiction is more than a private habit; it needs truth, confession, accountability, and often wise help. God forgives, strengthens, and places people in communities that walk toward holiness together. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["can-god-forgive-me","what-is-grace"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about addiction. Mark what God promises and what he asks.",
      talk: "Where does addiction show up in your life this week? What would trust look like?",
      pray: "Ask God for help with addiction, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about addiction?",
                  answer: "Scripture speaks honestly about addiction and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about addiction?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "worry",
    name: "Worry",
    title: "Bible Verses About Worry",
    answerSummary:
      "Jesus tells anxious hearts not to worry about tomorrow, but to seek God’s kingdom first. The Bible redirects worry into prayer with thanksgiving and trust in the Father who knows needs. Peace grows as cares are cast on him with others who pray.",
    relatedChristianitySlugs: ["how-do-i-pray","does-god-hear-my-prayers"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about worry. Mark what God promises and what he asks.",
      talk: "Where does worry show up in your life this week? What would trust look like?",
      pray: "Ask God for help with worry, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about worry?",
                  answer: "Scripture speaks honestly about worry and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about worry?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "comfort",
    name: "Comfort",
    title: "Bible Verses About Comfort",
    answerSummary:
      "God comforts the brokenhearted and draws near to the crushed in spirit. In Christ, comfort is not denial of pain but presence, promise, and hope. Believers also comfort one another with the comfort they have received from God. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about comfort. Mark what God promises and what he asks.",
      talk: "Where does comfort show up in your life this week? What would trust look like?",
      pray: "Ask God for help with comfort, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about comfort?",
                  answer: "Scripture speaks honestly about comfort and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about comfort?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "contentment",
    name: "Contentment",
    title: "Bible Verses About Contentment",
    answerSummary:
      "Contentment is learned trust that God is enough in plenty and in need. Scripture warns against greed and invites gratitude, generosity, and rest in Christ’s strength. Joy grows when desire is trained by thanksgiving rather than comparison. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about contentment. Mark what God promises and what he asks.",
      talk: "Where does contentment show up in your life this week? What would trust look like?",
      pray: "Ask God for help with contentment, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about contentment?",
                  answer: "Scripture speaks honestly about contentment and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about contentment?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "rest",
    name: "Rest",
    title: "Bible Verses About Rest",
    answerSummary:
      "From Sabbath to Jesus’ invitation to the weary, the Bible treats rest as gift and command. Rest is more than sleep; it is trusting God’s finished work and refusing restless self-salvation. Christ gives rest for souls that come to him.",
    relatedChristianitySlugs: ["who-is-jesus","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about rest. Mark what God promises and what he asks.",
      talk: "Where does rest show up in your life this week? What would trust look like?",
      pray: "Ask God for help with rest, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about rest?",
                  answer: "Scripture speaks honestly about rest and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about rest?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "sleep",
    name: "Sleep",
    title: "Bible Verses About Sleep",
    answerSummary:
      "Scripture pictures peaceful sleep as a gift for those who trust the Lord. Anxiety can steal rest, but God watches through the night. Praying Psalms and casting cares on him can quiet a racing mind before bed. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about sleep. Mark what God promises and what he asks.",
      talk: "Where does sleep show up in your life this week? What would trust look like?",
      pray: "Ask God for help with sleep, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about sleep?",
                  answer: "Scripture speaks honestly about sleep and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about sleep?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "sadness",
    name: "Sadness",
    title: "Bible Verses About Sadness",
    answerSummary:
      "The Bible makes room for tears. Lament psalms teach honest sorrow before God without pretending. Jesus wept, and he promises comfort to mourners. Sadness is not faithlessness; it can become prayer that waits for hope. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about sadness. Mark what God promises and what he asks.",
      talk: "Where does sadness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with sadness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about sadness?",
                  answer: "Scripture speaks honestly about sadness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about sadness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "shame",
    name: "Shame",
    title: "Bible Verses About Shame",
    answerSummary:
      "Shame says you are beyond love; the gospel says Christ covers guilt and restores dignity. Scripture distinguishes conviction that leads to life from condemnation that crushes. In Jesus, confessed sin meets mercy and a new name. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["can-god-forgive-me","what-is-grace"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about shame. Mark what God promises and what he asks.",
      talk: "Where does shame show up in your life this week? What would trust look like?",
      pray: "Ask God for help with shame, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about shame?",
                  answer: "Scripture speaks honestly about shame and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about shame?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "guilt",
    name: "Guilt",
    title: "Bible Verses About Guilt",
    answerSummary:
      "Guilt is a real response to real sin, and God provides real cleansing through Jesus. Confession and faith receive forgiveness; lingering accusation can be resisted by the finished work of the cross. Freedom grows in honest repentance and trusted community.",
    relatedChristianitySlugs: ["can-god-forgive-me","what-is-the-gospel"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about guilt. Mark what God promises and what he asks.",
      talk: "Where does guilt show up in your life this week? What would trust look like?",
      pray: "Ask God for help with guilt, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about guilt?",
                  answer: "Scripture speaks honestly about guilt and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about guilt?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "jealousy",
    name: "Jealousy",
    title: "Bible Verses About Jealousy",
    answerSummary:
      "Jealousy compares and covets what God has given another. Scripture calls it works of the flesh and invites contentment, love, and prayer for the other person’s good. God’s faithful jealousy for his people is different from envy that destroys. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about jealousy. Mark what God promises and what he asks.",
      talk: "Where does jealousy show up in your life this week? What would trust look like?",
      pray: "Ask God for help with jealousy, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about jealousy?",
                  answer: "Scripture speaks honestly about jealousy and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about jealousy?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "envy",
    name: "Envy",
    title: "Bible Verses About Envy",
    answerSummary:
      "Envy resents another’s blessing. The Bible warns that envy rots the bones and divides communities. Grace trains hearts to rejoice with those who rejoice and to seek treasure in Christ rather than restless comparison. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about envy. Mark what God promises and what he asks.",
      talk: "Where does envy show up in your life this week? What would trust look like?",
      pray: "Ask God for help with envy, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about envy?",
                  answer: "Scripture speaks honestly about envy and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about envy?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "bitterness",
    name: "Bitterness",
    title: "Bible Verses About Bitterness",
    answerSummary:
      "Bitterness grows when wounds are rehearsed without forgiveness. Scripture urges putting away bitterness and being kind as God in Christ forgave you. Healing is costly and often gradual, but grace makes room for release and prayer. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["can-god-forgive-me"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about bitterness. Mark what God promises and what he asks.",
      talk: "Where does bitterness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with bitterness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about bitterness?",
                  answer: "Scripture speaks honestly about bitterness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about bitterness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "trauma",
    name: "Trauma",
    title: "Bible Verses About Trauma",
    answerSummary:
      "The Bible knows violence, betrayal, and fear. God sees, remembers, and heals broken people in his time. Scripture invites lament, wise help, and patient community care while holding hope that Jesus binds up the wounded. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","does-god-hear-my-prayers"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about trauma. Mark what God promises and what he asks.",
      talk: "Where does trauma show up in your life this week? What would trust look like?",
      pray: "Ask God for help with trauma, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about trauma?",
                  answer: "Scripture speaks honestly about trauma and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about trauma?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "rejection",
    name: "Rejection",
    title: "Bible Verses About Rejection",
    answerSummary:
      "Jesus was despised and rejected, yet chosen by God. Believers who face rejection can find belonging in Christ and his people. Scripture comforts the cast-off and calls the church to welcome the lonely with steadfast love. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["who-is-jesus","how-can-i-find-hope"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about rejection. Mark what God promises and what he asks.",
      talk: "Where does rejection show up in your life this week? What would trust look like?",
      pray: "Ask God for help with rejection, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about rejection?",
                  answer: "Scripture speaks honestly about rejection and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about rejection?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "insecurity",
    name: "Insecurity",
    title: "Bible Verses About Insecurity",
    answerSummary:
      "Insecurity asks whether you are enough. The gospel answers with adoption, gift-righteousness, and God’s steady love in Christ. Scripture redirects identity from shifting approval to the unchanging Father who calls his children beloved. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["what-is-grace","who-is-jesus"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about insecurity. Mark what God promises and what he asks.",
      talk: "Where does insecurity show up in your life this week? What would trust look like?",
      pray: "Ask God for help with insecurity, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about insecurity?",
                  answer: "Scripture speaks honestly about insecurity and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about insecurity?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "overwhelm",
    name: "Overwhelm",
    title: "Bible Verses About Overwhelm",
    answerSummary:
      "When burdens stack high, Scripture invites casting cares on God and sharing loads with others. Jesus offers rest to the weary. Prayer, wise limits, and simple obedience for today can replace panic with dependent trust. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about overwhelm. Mark what God promises and what he asks.",
      talk: "Where does overwhelm show up in your life this week? What would trust look like?",
      pray: "Ask God for help with overwhelm, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about overwhelm?",
                  answer: "Scripture speaks honestly about overwhelm and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about overwhelm?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "panic",
    name: "Panic",
    title: "Bible Verses About Panic",
    answerSummary:
      "Sudden fear can seize the body and mind. The Psalms give language for terror and trust. God is a present help; breathing prayer and remembering his nearness can steady a racing heart while you seek wise care if needed. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about panic. Mark what God promises and what he asks.",
      talk: "Where does panic show up in your life this week? What would trust look like?",
      pray: "Ask God for help with panic, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about panic?",
                  answer: "Scripture speaks honestly about panic and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about panic?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "mental-health",
    name: "Mental Health",
    title: "Bible Verses About Mental Health",
    answerSummary:
      "The Bible takes the whole person seriously—body, mind, and spirit. It never shames honest struggle. Prayer, Scripture, friendship, and professional help can work together as gifts from God for those who suffer mentally and emotionally. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about mental health. Mark what God promises and what he asks.",
      talk: "Where does mental health show up in your life this week? What would trust look like?",
      pray: "Ask God for help with mental health, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about mental health?",
                  answer: "Scripture speaks honestly about mental health and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about mental health?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "emotional-healing",
    name: "Emotional Healing",
    title: "Bible Verses About Emotional Healing",
    answerSummary:
      "God heals the brokenhearted and binds up wounds. Emotional healing often unfolds through truth, lament, forgiveness, and patient community. Christ meets people in pain and leads them toward peace without denying what hurt them. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about emotional healing. Mark what God promises and what he asks.",
      talk: "Where does emotional healing show up in your life this week? What would trust look like?",
      pray: "Ask God for help with emotional healing, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about emotional healing?",
                  answer: "Scripture speaks honestly about emotional healing and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about emotional healing?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "parenting",
    name: "Parenting",
    title: "Bible Verses About Parenting",
    answerSummary:
      "Scripture calls parents to teach God’s words diligently, discipline in love, and model faith at home. Children are a heritage from the Lord. Parenting leans on grace, patience, and prayer more than perfect technique. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about parenting. Mark what God promises and what he asks.",
      talk: "Where does parenting show up in your life this week? What would trust look like?",
      pray: "Ask God for help with parenting, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about parenting?",
                  answer: "Scripture speaks honestly about parenting and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about parenting?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "motherhood",
    name: "Motherhood",
    title: "Bible Verses About Motherhood",
    answerSummary:
      "The Bible honors mothers who fear the Lord and nurture life. From Hannah’s prayers to Mary’s faith, motherhood is portrayed as costly love under God’s care. Strength for mothers comes from the Lord who sees unseen labor. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about motherhood. Mark what God promises and what he asks.",
      talk: "Where does motherhood show up in your life this week? What would trust look like?",
      pray: "Ask God for help with motherhood, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about motherhood?",
                  answer: "Scripture speaks honestly about motherhood and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about motherhood?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "fatherhood",
    name: "Fatherhood",
    title: "Bible Verses About Fatherhood",
    answerSummary:
      "Fathers are called to take responsibility without harshness, training children in the Lord’s instruction. God reveals himself as Father, so earthly fatherhood matters deeply. Grace restores imperfect dads who turn and lead with humility. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about fatherhood. Mark what God promises and what he asks.",
      talk: "Where does fatherhood show up in your life this week? What would trust look like?",
      pray: "Ask God for help with fatherhood, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about fatherhood?",
                  answer: "Scripture speaks honestly about fatherhood and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about fatherhood?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "friendship",
    name: "Friendship",
    title: "Bible Verses About Friendship",
    answerSummary:
      "Biblical friendship is loyal, honest, and sharpening. Proverbs praises a friend who sticks closer than a brother. In Christ, friendship becomes mutual care, truth-telling, and shared prayer that outlasts convenience. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about friendship. Mark what God promises and what he asks.",
      talk: "Where does friendship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with friendship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about friendship?",
                  answer: "Scripture speaks honestly about friendship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about friendship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "dating",
    name: "Dating",
    title: "Bible Verses About Dating",
    answerSummary:
      "The Bible does not describe modern dating, yet it gives clear wisdom for purity, honor, and seeking a spouse who fears God. Love is patient and holy. Believers date with integrity, counsel, and Christ at the center. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about dating. Mark what God promises and what he asks.",
      talk: "Where does dating show up in your life this week? What would trust look like?",
      pray: "Ask God for help with dating, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about dating?",
                  answer: "Scripture speaks honestly about dating and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about dating?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "singleness",
    name: "Singleness",
    title: "Bible Verses About Singleness",
    answerSummary:
      "Scripture honors singleness as a gift for undivided devotion to the Lord. Jesus and Paul lived single and fruitful lives. The church is family for those who are unmarried, widowed, or waiting with hope. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about singleness. Mark what God promises and what he asks.",
      talk: "Where does singleness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with singleness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about singleness?",
                  answer: "Scripture speaks honestly about singleness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about singleness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "divorce",
    name: "Divorce",
    title: "Bible Verses About Divorce",
    answerSummary:
      "Jesus takes marriage covenants seriously and speaks soberly about divorce. Scripture also names hard realities like hardness of heart and abandonment. God cares for the wounded and calls his people to truth, mercy, and wise counsel. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about divorce. Mark what God promises and what he asks.",
      talk: "Where does divorce show up in your life this week? What would trust look like?",
      pray: "Ask God for help with divorce, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about divorce?",
                  answer: "Scripture speaks honestly about divorce and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about divorce?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "conflict",
    name: "Conflict",
    title: "Bible Verses About Conflict",
    answerSummary:
      "Conflict is inevitable among sinners, but Scripture charts a path of gentle honesty, quick listening, and peacemaking. Forgiveness and clear speech can restore relationships. Christ makes peace and teaches his people to pursue it. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about conflict. Mark what God promises and what he asks.",
      talk: "Where does conflict show up in your life this week? What would trust look like?",
      pray: "Ask God for help with conflict, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about conflict?",
                  answer: "Scripture speaks honestly about conflict and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about conflict?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "children",
    name: "Children",
    title: "Bible Verses About Children",
    answerSummary:
      "Children matter to Jesus, who welcomed them and warned against causing them to stumble. Scripture calls adults to protect, teach, and bless the young. Faith is meant to be passed on generation to generation. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about children. Mark what God promises and what he asks.",
      talk: "Where does children show up in your life this week? What would trust look like?",
      pray: "Ask God for help with children, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about children?",
                  answer: "Scripture speaks honestly about children and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about children?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "husbands",
    name: "Husbands",
    title: "Bible Verses About Husbands",
    answerSummary:
      "Husbands are called to love their wives as Christ loved the church—sacrificially and with understanding. Leadership in marriage means service, not domination. Grace reshapes selfish habits into steady care. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about husbands. Mark what God promises and what he asks.",
      talk: "Where does husbands show up in your life this week? What would trust look like?",
      pray: "Ask God for help with husbands, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about husbands?",
                  answer: "Scripture speaks honestly about husbands and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about husbands?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "wives",
    name: "Wives",
    title: "Bible Verses About Wives",
    answerSummary:
      "Scripture calls wives to respectful partnership and love within the marriage covenant. Mutual honor, prayer, and shared faith strengthen a home. Christ is the model for every spouse’s humility and steadfast kindness. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about wives. Mark what God promises and what he asks.",
      talk: "Where does wives show up in your life this week? What would trust look like?",
      pray: "Ask God for help with wives, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about wives?",
                  answer: "Scripture speaks honestly about wives and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about wives?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "kindness",
    name: "Kindness",
    title: "Bible Verses About Kindness",
    answerSummary:
      "Kindness is fruit of the Spirit and a mark of people shaped by God’s mercy. Scripture ties kindness to forgiveness and everyday generosity. Small acts become powerful witnesses when done in Jesus’ name. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about kindness. Mark what God promises and what he asks.",
      talk: "Where does kindness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with kindness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about kindness?",
                  answer: "Scripture speaks honestly about kindness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about kindness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "compassion",
    name: "Compassion",
    title: "Bible Verses About Compassion",
    answerSummary:
      "God is compassionate and gracious. Jesus was moved with compassion for crowds and sufferers. Believers learn to notice need, act mercifully, and refuse hard-heartedness toward neighbors near and far. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about compassion. Mark what God promises and what he asks.",
      talk: "Where does compassion show up in your life this week? What would trust look like?",
      pray: "Ask God for help with compassion, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about compassion?",
                  answer: "Scripture speaks honestly about compassion and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about compassion?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "neighbor",
    name: "Neighbor",
    title: "Bible Verses About Neighbor",
    answerSummary:
      "Love your neighbor as yourself summarizes the law’s relational call. Jesus expands neighbor to include the unlikely person in need. Ordinary faithfulness looks like mercy on your street and in your routines. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about neighbor. Mark what God promises and what he asks.",
      talk: "Where does neighbor show up in your life this week? What would trust look like?",
      pray: "Ask God for help with neighbor, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about neighbor?",
                  answer: "Scripture speaks honestly about neighbor and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about neighbor?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "reconciliation",
    name: "Reconciliation",
    title: "Bible Verses About Reconciliation",
    answerSummary:
      "God reconciled the world to himself through Christ and gave the ministry of reconciliation. Broken relationships may need truth, time, and boundaries, yet the gospel fuels peacemaking wherever repentance and grace meet. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","relationships-family"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about reconciliation. Mark what God promises and what he asks.",
      talk: "Where does reconciliation show up in your life this week? What would trust look like?",
      pray: "Ask God for help with reconciliation, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about reconciliation?",
                  answer: "Scripture speaks honestly about reconciliation and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about reconciliation?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "unity",
    name: "Unity",
    title: "Bible Verses About Unity",
    answerSummary:
      "Jesus prayed for unity among his people. Scripture urges humility, patience, and one mind in the gospel. True unity is truth-shaped love, not shallow agreement that ignores Christ. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups","christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about unity. Mark what God promises and what he asks.",
      talk: "Where does unity show up in your life this week? What would trust look like?",
      pray: "Ask God for help with unity, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about unity?",
                  answer: "Scripture speaks honestly about unity and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about unity?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "community",
    name: "Community",
    title: "Bible Verses About Community",
    answerSummary:
      "From Acts onward, Christians share life—teaching, meals, prayer, and mutual care. Isolation starves faith; community strengthens it. Simple groups that read, talk, and pray embody the church’s everyday shape. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups","finding-a-church"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about community. Mark what God promises and what he asks.",
      talk: "Where does community show up in your life this week? What would trust look like?",
      pray: "Ask God for help with community, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about community?",
                  answer: "Scripture speaks honestly about community and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about community?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    title: "Bible Verses About Hospitality",
    answerSummary:
      "Hospitality welcomes strangers and friends as people Christ loves. Scripture commands showing hospitality without grumbling. Open tables become places where the gospel is tasted in food, listening, and prayer. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","bible-study-groups"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about hospitality. Mark what God promises and what he asks.",
      talk: "Where does hospitality show up in your life this week? What would trust look like?",
      pray: "Ask God for help with hospitality, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about hospitality?",
                  answer: "Scripture speaks honestly about hospitality and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about hospitality?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "fasting",
    name: "Fasting",
    title: "Bible Verses About Fasting",
    answerSummary:
      "Fasting is a humble way to seek God with focused hunger for him. Jesus assumed his followers would fast with sincerity, not show. Paired with prayer, fasting trains desire toward God’s will. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about fasting. Mark what God promises and what he asks.",
      talk: "Where does fasting show up in your life this week? What would trust look like?",
      pray: "Ask God for help with fasting, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about fasting?",
                  answer: "Scripture speaks honestly about fasting and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about fasting?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "mercy",
    name: "Mercy",
    title: "Bible Verses About Mercy",
    answerSummary:
      "Mercy is God’s compassionate withholding of what sinners deserve and his active help for the needy. The merciful are blessed, and believers show mercy because they have received it richly in Christ. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about mercy. Mark what God promises and what he asks.",
      talk: "Where does mercy show up in your life this week? What would trust look like?",
      pray: "Ask God for help with mercy, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about mercy?",
                  answer: "Scripture speaks honestly about mercy and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about mercy?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "repentance",
    name: "Repentance",
    title: "Bible Verses About Repentance",
    answerSummary:
      "Repentance is a Spirit-enabled turning from sin to God. It includes grief over sin and faith toward Jesus. Scripture celebrates repentance as the path into life, refreshment, and restored fellowship. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","new-christians"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about repentance. Mark what God promises and what he asks.",
      talk: "Where does repentance show up in your life this week? What would trust look like?",
      pray: "Ask God for help with repentance, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about repentance?",
                  answer: "Scripture speaks honestly about repentance and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about repentance?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "baptism",
    name: "Baptism",
    title: "Bible Verses About Baptism",
    answerSummary:
      "Baptism publicly identifies a believer with Jesus’ death and resurrection. It is obedience that pictures cleansing and new life. Scripture ties baptism to discipleship, not as a way to earn salvation but to confess it. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","new-christians"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about baptism. Mark what God promises and what he asks.",
      talk: "Where does baptism show up in your life this week? What would trust look like?",
      pray: "Ask God for help with baptism, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about baptism?",
                  answer: "Scripture speaks honestly about baptism and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about baptism?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "holy-spirit",
    name: "Holy Spirit",
    title: "Bible Verses About Holy Spirit",
    answerSummary:
      "The Holy Spirit is God who convicts, regenerates, indwells, and empowers believers. He produces fruit and gives gifts for the common good. Life in the Spirit means walking by his leading day by day. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","christian-living"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about holy spirit. Mark what God promises and what he asks.",
      talk: "Where does holy spirit show up in your life this week? What would trust look like?",
      pray: "Ask God for help with holy spirit, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about holy spirit?",
                  answer: "Scripture speaks honestly about holy spirit and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about holy spirit?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "worship",
    name: "Worship",
    title: "Bible Verses About Worship",
    answerSummary:
      "Worship is valuing God above all—with heart, mind, voice, and life. Jesus said true worshipers worship in spirit and truth. Gathered praise and everyday obedience both belong to worship. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about worship. Mark what God promises and what he asks.",
      talk: "Where does worship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with worship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about worship?",
                  answer: "Scripture speaks honestly about worship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about worship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "obedience",
    name: "Obedience",
    title: "Bible Verses About Obedience",
    answerSummary:
      "Love for Jesus shows itself in keeping his commands. Obedience is not the root of salvation but its fruit. Grace teaches people to say no to ungodliness and yes to good works prepared by God. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","new-christians"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about obedience. Mark what God promises and what he asks.",
      talk: "Where does obedience show up in your life this week? What would trust look like?",
      pray: "Ask God for help with obedience, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about obedience?",
                  answer: "Scripture speaks honestly about obedience and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about obedience?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "discernment",
    name: "Discernment",
    title: "Bible Verses About Discernment",
    answerSummary:
      "Discernment tests spirits, ideas, and choices by God’s word. Mature believers train senses to distinguish good from evil. Prayer and Scripture keep intuition from becoming the highest authority. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about discernment. Mark what God promises and what he asks.",
      talk: "Where does discernment show up in your life this week? What would trust look like?",
      pray: "Ask God for help with discernment, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about discernment?",
                  answer: "Scripture speaks honestly about discernment and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about discernment?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "humility",
    name: "Humility",
    title: "Bible Verses About Humility",
    answerSummary:
      "Humility is the mind of Christ who emptied himself to serve. God opposes the proud and gives grace to the humble. Scripture calls believers to count others more significant and receive correction. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about humility. Mark what God promises and what he asks.",
      talk: "Where does humility show up in your life this week? What would trust look like?",
      pray: "Ask God for help with humility, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about humility?",
                  answer: "Scripture speaks honestly about humility and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about humility?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "perseverance",
    name: "Perseverance",
    title: "Bible Verses About Perseverance",
    answerSummary:
      "Perseverance keeps trusting Jesus through trials. Scripture promises that those who endure will see God’s faithfulness. Encouragement from the church and hope in glory sustain weary saints. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("romans", 5, 3, 5),
      v("james", 1, 2, 4),
      v("2-corinthians", 4, 16, 18),
      v("1-peter", 4, 12, 13),
      v("romans", 8, 18),
      v("psalms", 34, 19),
      v("john", 16, 33),
      v("2-timothy", 3, 12),
      v("1-peter", 5, 10),
      v("isaiah", 43, 2),
      v("psalms", 119, 71),
      v("hebrews", 12, 11),
    ],
    reflection: {
      read: "Read the key verses about perseverance. Mark what God promises and what he asks.",
      talk: "Where does perseverance show up in your life this week? What would trust look like?",
      pray: "Ask God for help with perseverance, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about perseverance?",
                  answer: "Scripture speaks honestly about perseverance and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about perseverance?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "holiness",
    name: "Holiness",
    title: "Bible Verses About Holiness",
    answerSummary:
      "God is holy and calls his people to be holy in all conduct. Holiness is set-apart love, not cold perfectionism. The Spirit shapes desires so that obedience becomes a glad response to grace. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about holiness. Mark what God promises and what he asks.",
      talk: "Where does holiness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with holiness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about holiness?",
                  answer: "Scripture speaks honestly about holiness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about holiness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "righteousness",
    name: "Righteousness",
    title: "Bible Verses About Righteousness",
    answerSummary:
      "Righteousness is right standing and right living. Believers receive Christ’s righteousness by faith and then practice justice and integrity. The gospel both declares and forms a righteous people. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about righteousness. Mark what God promises and what he asks.",
      talk: "Where does righteousness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with righteousness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about righteousness?",
                  answer: "Scripture speaks honestly about righteousness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about righteousness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "confession",
    name: "Confession",
    title: "Bible Verses About Confession",
    answerSummary:
      "Confession agrees with God about sin and receives cleansing. James urges confessing sins to one another and praying for healing. Hidden sin isolates; confessed sin finds mercy and light. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","prayer"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about confession. Mark what God promises and what he asks.",
      talk: "Where does confession show up in your life this week? What would trust look like?",
      pray: "Ask God for help with confession, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about confession?",
                  answer: "Scripture speaks honestly about confession and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about confession?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "discipleship",
    name: "Discipleship",
    title: "Bible Verses About Discipleship",
    answerSummary:
      "Discipleship is following Jesus—learning his words and ways with others. The Great Commission makes disciple-making normal Christianity. Simple habits of Scripture, community, and obedience grow lifelong followers. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["new-christians","bible-study-groups"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about discipleship. Mark what God promises and what he asks.",
      talk: "Where does discipleship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with discipleship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about discipleship?",
                  answer: "Scripture speaks honestly about discipleship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about discipleship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "evangelism",
    name: "Evangelism",
    title: "Bible Verses About Evangelism",
    answerSummary:
      "Evangelism shares the good news of Jesus with words and life. Scripture calls believers to be ready to give a reason for hope with gentleness. God opens hearts; we sow gospel seed. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","apologetics"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about evangelism. Mark what God promises and what he asks.",
      talk: "Where does evangelism show up in your life this week? What would trust look like?",
      pray: "Ask God for help with evangelism, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about evangelism?",
                  answer: "Scripture speaks honestly about evangelism and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about evangelism?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "missions",
    name: "Missions",
    title: "Bible Verses About Missions",
    answerSummary:
      "God’s heart is for the nations. From Abraham’s blessing to Jesus’ commission, mission is central. Ordinary believers participate by praying, going, sending, and welcoming people from every place. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","end-times-eternity"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about missions. Mark what God promises and what he asks.",
      talk: "Where does missions show up in your life this week? What would trust look like?",
      pray: "Ask God for help with missions, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about missions?",
                  answer: "Scripture speaks honestly about missions and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about missions?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "scripture",
    name: "Scripture",
    title: "Bible Verses About Scripture",
    answerSummary:
      "All Scripture is God-breathed and useful for teaching and training in righteousness. The word lights paths and reveals Christ. Reading the Bible with others strengthens faith and guards against error. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about scripture. Mark what God promises and what he asks.",
      talk: "Where does scripture show up in your life this week? What would trust look like?",
      pray: "Ask God for help with scripture, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about scripture?",
                  answer: "Scripture speaks honestly about scripture and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about scripture?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "truth",
    name: "Truth",
    title: "Bible Verses About Truth",
    answerSummary:
      "God never lies, and Jesus is the truth. Scripture calls people to speak truth in love and refuse deceit. In a confused age, God’s word anchors minds and frees captives. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","apologetics"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about truth. Mark what God promises and what he asks.",
      talk: "Where does truth show up in your life this week? What would trust look like?",
      pray: "Ask God for help with truth, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about truth?",
                  answer: "Scripture speaks honestly about truth and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about truth?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "belief",
    name: "Belief",
    title: "Bible Verses About Belief",
    answerSummary:
      "Belief is trusting God’s promises and the person of Jesus. Saving faith receives Christ and rests on his finished work. Scripture nurtures belief through hearing the word with the church. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","new-christians"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about belief. Mark what God promises and what he asks.",
      talk: "Where does belief show up in your life this week? What would trust look like?",
      pray: "Ask God for help with belief, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about belief?",
                  answer: "Scripture speaks honestly about belief and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about belief?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "unbelief",
    name: "Unbelief",
    title: "Bible Verses About Unbelief",
    answerSummary:
      "Unbelief refuses or delays trust in God’s word. Even disciples cried, “Help my unbelief.” Jesus meets doubters with evidence, patience, and a call to come and see. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["apologetics","salvation"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about unbelief. Mark what God promises and what he asks.",
      talk: "Where does unbelief show up in your life this week? What would trust look like?",
      pray: "Ask God for help with unbelief, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about unbelief?",
                  answer: "Scripture speaks honestly about unbelief and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about unbelief?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "idolatry",
    name: "Idolatry",
    title: "Bible Verses About Idolatry",
    answerSummary:
      "Idolatry trusts created things for what only God can give. Scripture warns that idols enslave. The gospel turns hearts from empty gods to the living God who satisfies in Christ. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about idolatry. Mark what God promises and what he asks.",
      talk: "Where does idolatry show up in your life this week? What would trust look like?",
      pray: "Ask God for help with idolatry, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about idolatry?",
                  answer: "Scripture speaks honestly about idolatry and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about idolatry?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "spiritual-warfare",
    name: "Spiritual Warfare",
    title: "Bible Verses About Spiritual Warfare",
    answerSummary:
      "Believers wrestle not only against flesh and blood but against spiritual forces of evil. Victory is in Christ’s finished work and the armor of God. Prayer and truth resist the devil’s schemes. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","christian-living"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about spiritual warfare. Mark what God promises and what he asks.",
      talk: "Where does spiritual warfare show up in your life this week? What would trust look like?",
      pray: "Ask God for help with spiritual warfare, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about spiritual warfare?",
                  answer: "Scripture speaks honestly about spiritual warfare and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about spiritual warfare?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "armor-of-god",
    name: "Armor of God",
    title: "Bible Verses About Armor of God",
    answerSummary:
      "Ephesians 6 describes truth, righteousness, gospel readiness, faith, salvation, and the word as armor. Spiritual protection is active dependence on God’s provision. Stand firm by prayer in the Spirit. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","christian-living"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about armor of god. Mark what God promises and what he asks.",
      talk: "Where does armor of god show up in your life this week? What would trust look like?",
      pray: "Ask God for help with armor of god, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about armor of god?",
                  answer: "Scripture speaks honestly about armor of god and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about armor of god?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "fruit-of-the-spirit",
    name: "Fruit of the Spirit",
    title: "Bible Verses About Fruit of the Spirit",
    answerSummary:
      "The Spirit grows love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Fruit is character formed by grace, not a checklist of self-improvement. Abiding in Christ bears lasting fruit. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","christian-living"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about fruit of the spirit. Mark what God promises and what he asks.",
      talk: "Where does fruit of the spirit show up in your life this week? What would trust look like?",
      pray: "Ask God for help with fruit of the spirit, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about fruit of the spirit?",
                  answer: "Scripture speaks honestly about fruit of the spirit and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about fruit of the spirit?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "spiritual-growth",
    name: "Spiritual Growth",
    title: "Bible Verses About Spiritual Growth",
    answerSummary:
      "Growth means increasing in Christlikeness through word, prayer, obedience, and community. Scripture compares it to a plant that needs light and water. God gives the growth as believers remain connected to Jesus. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["new-christians","christian-living"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about spiritual growth. Mark what God promises and what he asks.",
      talk: "Where does spiritual growth show up in your life this week? What would trust look like?",
      pray: "Ask God for help with spiritual growth, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about spiritual growth?",
                  answer: "Scripture speaks honestly about spiritual growth and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about spiritual growth?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "quiet-time",
    name: "Quiet Time",
    title: "Bible Verses About Quiet Time",
    answerSummary:
      "Quiet time is an unhurried daily meeting with God in Scripture and prayer. The Bible models morning and evening rhythms of seeking the Lord. Consistency matters more than impressive length. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","the-bible"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about quiet time. Mark what God promises and what he asks.",
      talk: "Where does quiet time show up in your life this week? What would trust look like?",
      pray: "Ask God for help with quiet time, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about quiet time?",
                  answer: "Scripture speaks honestly about quiet time and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about quiet time?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "meditation",
    name: "Meditation",
    title: "Bible Verses About Meditation",
    answerSummary:
      "Biblical meditation is lingering over God’s word so it shapes thought and action. Unlike emptying the mind, it fills the mind with truth. Delight in the law of the Lord day and night. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","prayer"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about meditation. Mark what God promises and what he asks.",
      talk: "Where does meditation show up in your life this week? What would trust look like?",
      pray: "Ask God for help with meditation, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about meditation?",
                  answer: "Scripture speaks honestly about meditation and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about meditation?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "praise",
    name: "Praise",
    title: "Bible Verses About Praise",
    answerSummary:
      "Praise declares who God is and what he has done. The Psalms invite loud, honest, and continual praise. Praise fights despair by remembering God’s steadfast love. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about praise. Mark what God promises and what he asks.",
      talk: "Where does praise show up in your life this week? What would trust look like?",
      pray: "Ask God for help with praise, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about praise?",
                  answer: "Scripture speaks honestly about praise and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about praise?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "thanksgiving",
    name: "Thanksgiving",
    title: "Bible Verses About Thanksgiving",
    answerSummary:
      "Thanksgiving turns gifts back into praise. Scripture commands giving thanks in all circumstances. Gratitude guards the heart against entitlement and opens the door to peace in prayer. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about thanksgiving. Mark what God promises and what he asks.",
      talk: "Where does thanksgiving show up in your life this week? What would trust look like?",
      pray: "Ask God for help with thanksgiving, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about thanksgiving?",
                  answer: "Scripture speaks honestly about thanksgiving and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about thanksgiving?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "surrender",
    name: "Surrender",
    title: "Bible Verses About Surrender",
    answerSummary:
      "Surrender yields control to Jesus as Lord. It is not passive resignation but active trust. Presenting your body as a living sacrifice is reasonable worship after mercy received. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about surrender. Mark what God promises and what he asks.",
      talk: "Where does surrender show up in your life this week? What would trust look like?",
      pray: "Ask God for help with surrender, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about surrender?",
                  answer: "Scripture speaks honestly about surrender and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about surrender?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "commitment",
    name: "Commitment",
    title: "Bible Verses About Commitment",
    answerSummary:
      "Commitment keeps covenant promises when feelings fade. Scripture calls for steadfast hearts, faithful marriage vows, and enduring discipleship. God’s own faithfulness empowers human commitment. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","new-christians"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about commitment. Mark what God promises and what he asks.",
      talk: "Where does commitment show up in your life this week? What would trust look like?",
      pray: "Ask God for help with commitment, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about commitment?",
                  answer: "Scripture speaks honestly about commitment and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about commitment?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "purity",
    name: "Purity",
    title: "Bible Verses About Purity",
    answerSummary:
      "Purity guards body and imagination for God’s glory. Jesus blesses the pure in heart. Grace trains believers to flee sexual immorality and pursue holiness with hope, not shame alone. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about purity. Mark what God promises and what he asks.",
      talk: "Where does purity show up in your life this week? What would trust look like?",
      pray: "Ask God for help with purity, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about purity?",
                  answer: "Scripture speaks honestly about purity and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about purity?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "self-control",
    name: "Self-Control",
    title: "Bible Verses About Self-Control",
    answerSummary:
      "Self-control is Spirit fruit that masters impulses for love’s sake. Scripture links it to wisdom and leadership. In Christ, power is available to say no to fleshly desires. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about self-control. Mark what God promises and what he asks.",
      talk: "Where does self-control show up in your life this week? What would trust look like?",
      pray: "Ask God for help with self-control, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about self-control?",
                  answer: "Scripture speaks honestly about self-control and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about self-control?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gentleness",
    name: "Gentleness",
    title: "Bible Verses About Gentleness",
    answerSummary:
      "Gentleness is strength under control, modeled by Jesus. It restores the fallen and answers opponents with humility. Harshness may win arguments while losing people; gentleness reflects the King. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about gentleness. Mark what God promises and what he asks.",
      talk: "Where does gentleness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with gentleness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about gentleness?",
                  answer: "Scripture speaks honestly about gentleness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about gentleness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "faithfulness",
    name: "Faithfulness",
    title: "Bible Verses About Faithfulness",
    answerSummary:
      "Faithfulness keeps showing up—trustworthy in little and much. God is faithful, and his people learn covenant loyalty. Small daily obediences form a life that can be counted on. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about faithfulness. Mark what God promises and what he asks.",
      talk: "Where does faithfulness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with faithfulness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about faithfulness?",
                  answer: "Scripture speaks honestly about faithfulness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about faithfulness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "goodness",
    name: "Goodness",
    title: "Bible Verses About Goodness",
    answerSummary:
      "Goodness reflects God’s moral beauty in generous action. Believers are created for good works. Scripture urges overcoming evil with good in public and private life. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about goodness. Mark what God promises and what he asks.",
      talk: "Where does goodness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with goodness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about goodness?",
                  answer: "Scripture speaks honestly about goodness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about goodness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "finances",
    name: "Finances",
    title: "Bible Verses About Finances",
    answerSummary:
      "Money is a tool and a test. Scripture teaches earning honestly, giving generously, avoiding greed, and trusting God as provider. Financial wisdom is spiritual discipleship, not merely technique. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about finances. Mark what God promises and what he asks.",
      talk: "Where does finances show up in your life this week? What would trust look like?",
      pray: "Ask God for help with finances, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about finances?",
                  answer: "Scripture speaks honestly about finances and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about finances?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "generosity",
    name: "Generosity",
    title: "Bible Verses About Generosity",
    answerSummary:
      "God loves a cheerful giver. Generosity mirrors the grace of Christ who became poor for our sake. Open hands loosen greed’s grip and meet real needs in Jesus’ name. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about generosity. Mark what God promises and what he asks.",
      talk: "Where does generosity show up in your life this week? What would trust look like?",
      pray: "Ask God for help with generosity, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about generosity?",
                  answer: "Scripture speaks honestly about generosity and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about generosity?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "tithing",
    name: "Tithing",
    title: "Bible Verses About Tithing",
    answerSummary:
      "Tithing in Scripture trained Israel to honor God first with increase. The New Testament emphasizes cheerful, proportional giving. Whether you tithe or give beyond, the heart posture is worshipful trust. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about tithing. Mark what God promises and what he asks.",
      talk: "Where does tithing show up in your life this week? What would trust look like?",
      pray: "Ask God for help with tithing, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about tithing?",
                  answer: "Scripture speaks honestly about tithing and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about tithing?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "work",
    name: "Work",
    title: "Bible Verses About Work",
    answerSummary:
      "Work predates the fall as dignified stewardship. Believers work as unto the Lord with integrity and diligence. Rest and worship keep work from becoming an idol. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about work. Mark what God promises and what he asks.",
      talk: "Where does work show up in your life this week? What would trust look like?",
      pray: "Ask God for help with work, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about work?",
                  answer: "Scripture speaks honestly about work and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about work?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "leadership",
    name: "Leadership",
    title: "Bible Verses About Leadership",
    answerSummary:
      "Biblical leadership serves. Jesus redefined greatness as washing feet. Elders and everyday leaders shepherd by example, truth, and love rather than domination. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","finding-a-church"],
    verses: [
      v("1-timothy", 3, 1, 2),
      v("proverbs", 11, 14),
      v("mark", 10, 42, 45),
      v("1-peter", 5, 2, 3),
      v("exodus", 18, 21),
      v("joshua", 1, 7),
      v("proverbs", 16, 12),
      v("titus", 1, 7, 9),
      v("matthew", 20, 26),
      v("hebrews", 13, 17),
      v("proverbs", 29, 2),
      v("2-timothy", 2, 2),
    ],
    reflection: {
      read: "Read the key verses about leadership. Mark what God promises and what he asks.",
      talk: "Where does leadership show up in your life this week? What would trust look like?",
      pray: "Ask God for help with leadership, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about leadership?",
                  answer: "Scripture speaks honestly about leadership and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about leadership?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "calling",
    name: "Calling",
    title: "Bible Verses About Calling",
    answerSummary:
      "Calling begins with belonging to Christ, then expressing gifts in love. Scripture dignifies ordinary vocations. Seek wisdom, counsel, and faithfulness more than a dramatic sign. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","new-christians"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about calling. Mark what God promises and what he asks.",
      talk: "Where does calling show up in your life this week? What would trust look like?",
      pray: "Ask God for help with calling, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about calling?",
                  answer: "Scripture speaks honestly about calling and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about calling?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "decision-making",
    name: "Decision Making",
    title: "Bible Verses About Decision Making",
    answerSummary:
      "God guides through his word, prayer, wise counsel, and providential circumstances. James promises wisdom to those who ask in faith. Peace grows when decisions aim at God’s glory and neighbor love. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about decision making. Mark what God promises and what he asks.",
      talk: "Where does decision making show up in your life this week? What would trust look like?",
      pray: "Ask God for help with decision making, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about decision making?",
                  answer: "Scripture speaks honestly about decision making and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about decision making?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "new-beginnings",
    name: "New Beginnings",
    title: "Bible Verses About New Beginnings",
    answerSummary:
      "God specializes in new beginnings—new hearts, new mercies, and a new creation in Christ. Past failure is not the final word. Turn to Jesus and take the next obedient step. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["new-christians","salvation"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about new beginnings. Mark what God promises and what he asks.",
      talk: "Where does new beginnings show up in your life this week? What would trust look like?",
      pray: "Ask God for help with new beginnings, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about new beginnings?",
                  answer: "Scripture speaks honestly about new beginnings and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about new beginnings?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "protection",
    name: "Protection",
    title: "Bible Verses About Protection",
    answerSummary:
      "God is a refuge and fortress for those who trust him. Protection does not mean a pain-free life, but a kept soul. Pray Scripture’s promises while taking wise action. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about protection. Mark what God promises and what he asks.",
      talk: "Where does protection show up in your life this week? What would trust look like?",
      pray: "Ask God for help with protection, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about protection?",
                  answer: "Scripture speaks honestly about protection and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about protection?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "exams",
    name: "Exams",
    title: "Bible Verses About Exams",
    answerSummary:
      "Students face pressure that can become anxiety. Scripture invites diligent work and prayerful trust. God cares about learning, integrity, and rest even in exam seasons. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about exams. Mark what God promises and what he asks.",
      talk: "Where does exams show up in your life this week? What would trust look like?",
      pray: "Ask God for help with exams, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about exams?",
                  answer: "Scripture speaks honestly about exams and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about exams?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "students",
    name: "Students",
    title: "Bible Verses About Students",
    answerSummary:
      "Student life is a formative mission field. Scripture calls young people to purity, diligence, and wisdom. Seek first God’s kingdom while you study, make friends, and serve. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","new-christians"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about students. Mark what God promises and what he asks.",
      talk: "Where does students show up in your life this week? What would trust look like?",
      pray: "Ask God for help with students, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about students?",
                  answer: "Scripture speaks honestly about students and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about students?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "aging",
    name: "Aging",
    title: "Bible Verses About Aging",
    answerSummary:
      "Gray hair is a crown of glory when found in righteousness. God carries his people even to old age. Aging saints can still bear fruit and mentor the next generation. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","end-times-eternity"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about aging. Mark what God promises and what he asks.",
      talk: "Where does aging show up in your life this week? What would trust look like?",
      pray: "Ask God for help with aging, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about aging?",
                  answer: "Scripture speaks honestly about aging and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about aging?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "death",
    name: "Death",
    title: "Bible Verses About Death",
    answerSummary:
      "Death entered through sin, yet Christ defeated death by rising. Believers grieve with hope. Scripture prepares people to die in faith and to comfort those who mourn. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","salvation"],
    verses: [
      v("john", 14, 1, 3),
      v("revelation", 21, 1, 4),
      v("philippians", 3, 20),
      v("colossians", 3, 1, 2),
      v("matthew", 6, 19, 20),
      v("2-corinthians", 5, 1),
      v("1-thessalonians", 4, 16, 17),
      v("hebrews", 11, 16),
      v("revelation", 22, 1, 5),
      v("romans", 8, 18),
      v("psalms", 16, 11),
      v("1-peter", 1, 3, 4),
    ],
    reflection: {
      read: "Read the key verses about death. Mark what God promises and what he asks.",
      talk: "Where does death show up in your life this week? What would trust look like?",
      pray: "Ask God for help with death, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about death?",
                  answer: "Scripture speaks honestly about death and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about death?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "success",
    name: "Success",
    title: "Bible Verses About Success",
    answerSummary:
      "The world measures success by status; Scripture measures faithfulness. Seek God’s approval, serve others, and hold achievements loosely. True success is hearing “well done” from Jesus. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about success. Mark what God promises and what he asks.",
      talk: "Where does success show up in your life this week? What would trust look like?",
      pray: "Ask God for help with success, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about success?",
                  answer: "Scripture speaks honestly about success and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about success?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "failure",
    name: "Failure",
    title: "Bible Verses About Failure",
    answerSummary:
      "Failure is not final for those in Christ. Peter’s denial met restoration; Paul’s past met grace. Confess, learn, and rise again by the mercy that is new every morning. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about failure. Mark what God promises and what he asks.",
      talk: "Where does failure show up in your life this week? What would trust look like?",
      pray: "Ask God for help with failure, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about failure?",
                  answer: "Scripture speaks honestly about failure and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about failure?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "time-management",
    name: "Time Management",
    title: "Bible Verses About Time Management",
    answerSummary:
      "Teach us to number our days. Scripture calls for wise use of time because days are evil and short. Prioritize worship, people, and faithfulness over frantic busyness. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about time management. Mark what God promises and what he asks.",
      talk: "Where does time management show up in your life this week? What would trust look like?",
      pray: "Ask God for help with time management, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about time management?",
                  answer: "Scripture speaks honestly about time management and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about time management?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "busyness",
    name: "Busyness",
    title: "Bible Verses About Busyness",
    answerSummary:
      "Busyness can hide empty souls. Jesus withdrew to pray and invited the weary to rest. Choose presence with God and people over a life that is full but fruitless. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about busyness. Mark what God promises and what he asks.",
      talk: "Where does busyness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with busyness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about busyness?",
                  answer: "Scripture speaks honestly about busyness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about busyness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "laziness",
    name: "Laziness",
    title: "Bible Verses About Laziness",
    answerSummary:
      "Proverbs warns that laziness leads to poverty and ruin. Diligence honors God and serves neighbors. Grace motivates work without turning productivity into an idol. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about laziness. Mark what God promises and what he asks.",
      talk: "Where does laziness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with laziness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about laziness?",
                  answer: "Scripture speaks honestly about laziness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about laziness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "diligence",
    name: "Diligence",
    title: "Bible Verses About Diligence",
    answerSummary:
      "Diligence steadily does good work. Scripture praises ant-like foresight and Spirit-empowered perseverance. Faithful diligence in small tasks prepares larger trust. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about diligence. Mark what God promises and what he asks.",
      talk: "Where does diligence show up in your life this week? What would trust look like?",
      pray: "Ask God for help with diligence, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about diligence?",
                  answer: "Scripture speaks honestly about diligence and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about diligence?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "integrity",
    name: "Integrity",
    title: "Bible Verses About Integrity",
    answerSummary:
      "Integrity is whole-hearted honesty before God and people. The blameless walk securely. In a cutting-corners culture, integrity becomes a bright witness to the gospel. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about integrity. Mark what God promises and what he asks.",
      talk: "Where does integrity show up in your life this week? What would trust look like?",
      pray: "Ask God for help with integrity, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about integrity?",
                  answer: "Scripture speaks honestly about integrity and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about integrity?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "honesty",
    name: "Honesty",
    title: "Bible Verses About Honesty",
    answerSummary:
      "God hates lying lips and delights in truth. Believers put away falsehood and speak truthfully to neighbors. Honesty builds trust that love requires. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about honesty. Mark what God promises and what he asks.",
      talk: "Where does honesty show up in your life this week? What would trust look like?",
      pray: "Ask God for help with honesty, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about honesty?",
                  answer: "Scripture speaks honestly about honesty and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about honesty?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "justice",
    name: "Justice",
    title: "Bible Verses About Justice",
    answerSummary:
      "The Lord loves justice and defends the oppressed. Scripture calls his people to do justice, love mercy, and walk humbly. Gospel justice is truthful, impartial, and compassionate. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","apologetics"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about justice. Mark what God promises and what he asks.",
      talk: "Where does justice show up in your life this week? What would trust look like?",
      pray: "Ask God for help with justice, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about justice?",
                  answer: "Scripture speaks honestly about justice and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about justice?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "poverty",
    name: "Poverty",
    title: "Bible Verses About Poverty",
    answerSummary:
      "God cares for the poor and warns against crushing them. Generosity, fair dealing, and presence matter. Jesus became poor so that many might become rich in grace. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about poverty. Mark what God promises and what he asks.",
      talk: "Where does poverty show up in your life this week? What would trust look like?",
      pray: "Ask God for help with poverty, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about poverty?",
                  answer: "Scripture speaks honestly about poverty and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about poverty?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "wealth",
    name: "Wealth",
    title: "Bible Verses About Wealth",
    answerSummary:
      "Wealth is a stewardship that can serve or snare. Scripture warns the rich not to trust uncertain riches but God. Hold money open-handedly for generosity and kingdom priorities. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about wealth. Mark what God promises and what he asks.",
      talk: "Where does wealth show up in your life this week? What would trust look like?",
      pray: "Ask God for help with wealth, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about wealth?",
                  answer: "Scripture speaks honestly about wealth and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about wealth?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "providence",
    name: "Providence",
    title: "Bible Verses About Providence",
    answerSummary:
      "Providence is God’s wise governing of all things for his glory and his people’s good. Joseph’s story shows evil intentions overruled for life. Trust grows as you remember who holds history. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about providence. Mark what God promises and what he asks.",
      talk: "Where does providence show up in your life this week? What would trust look like?",
      pray: "Ask God for help with providence, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about providence?",
                  answer: "Scripture speaks honestly about providence and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about providence?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "waiting",
    name: "Waiting",
    title: "Bible Verses About Waiting",
    answerSummary:
      "Waiting on the Lord renews strength. Scripture fills waiting with prayer, hope, and obedience in the present. Delay is not denial when God is faithful. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about waiting. Mark what God promises and what he asks.",
      talk: "Where does waiting show up in your life this week? What would trust look like?",
      pray: "Ask God for help with waiting, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about waiting?",
                  answer: "Scripture speaks honestly about waiting and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about waiting?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "change",
    name: "Change",
    title: "Bible Verses About Change",
    answerSummary:
      "Seasons change, but God does not. Scripture steadies people in transitions with promises of presence. Hold plans loosely and seek wisdom for the next faithful step. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about change. Mark what God promises and what he asks.",
      talk: "Where does change show up in your life this week? What would trust look like?",
      pray: "Ask God for help with change, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about change?",
                  answer: "Scripture speaks honestly about change and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about change?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "transitions",
    name: "Transitions",
    title: "Bible Verses About Transitions",
    answerSummary:
      "Moves, new jobs, and life stages stretch faith. God goes with his people into new places. Pray, seek counsel, and plant yourself in a local church quickly. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about transitions. Mark what God promises and what he asks.",
      talk: "Where does transitions show up in your life this week? What would trust look like?",
      pray: "Ask God for help with transitions, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about transitions?",
                  answer: "Scripture speaks honestly about transitions and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about transitions?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "future",
    name: "Future",
    title: "Bible Verses About Future",
    answerSummary:
      "The future belongs to God. Believers plan wisely yet say, “If the Lord wills.” Hope is anchored in Christ’s return more than in personal timelines. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about future. Mark what God promises and what he asks.",
      talk: "Where does future show up in your life this week? What would trust look like?",
      pray: "Ask God for help with future, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about future?",
                  answer: "Scripture speaks honestly about future and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about future?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "plans",
    name: "Plans",
    title: "Bible Verses About Plans",
    answerSummary:
      "Commit your work to the Lord and your plans will be established. Scripture affirms planning while warning against arrogant self-confidence. Seek God’s will in prayerful humility. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about plans. Mark what God promises and what he asks.",
      talk: "Where does plans show up in your life this week? What would trust look like?",
      pray: "Ask God for help with plans, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about plans?",
                  answer: "Scripture speaks honestly about plans and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about plans?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "goals",
    name: "Goals",
    title: "Bible Verses About Goals",
    answerSummary:
      "Goals can serve love when submitted to God. Paul pressed on toward the prize of knowing Christ. Aim at faithfulness and fruit, not empty ambition. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about goals. Mark what God promises and what he asks.",
      talk: "Where does goals show up in your life this week? What would trust look like?",
      pray: "Ask God for help with goals, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about goals?",
                  answer: "Scripture speaks honestly about goals and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about goals?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "dreams",
    name: "Dreams",
    title: "Bible Verses About Dreams",
    answerSummary:
      "God sometimes spoke through dreams in Scripture, yet he primarily guides by his written word. Test impressions by Scripture and counsel. Hope in God more than in private visions. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about dreams. Mark what God promises and what he asks.",
      talk: "Where does dreams show up in your life this week? What would trust look like?",
      pray: "Ask God for help with dreams, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about dreams?",
                  answer: "Scripture speaks honestly about dreams and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about dreams?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "identity",
    name: "Identity",
    title: "Bible Verses About Identity",
    answerSummary:
      "In Christ you are a new creation—adopted, forgiven, and sent. Identity is received before it is achieved. Scripture rewrites shame-based labels with gospel names. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","new-christians"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about identity. Mark what God promises and what he asks.",
      talk: "Where does identity show up in your life this week? What would trust look like?",
      pray: "Ask God for help with identity, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about identity?",
                  answer: "Scripture speaks honestly about identity and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about identity?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "self-worth",
    name: "Self-Worth",
    title: "Bible Verses About Self-Worth",
    answerSummary:
      "Worth is grounded in being made in God’s image and redeemed by Christ. Performance cannot secure it. Rest in the love that went to the cross for you. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about self-worth. Mark what God promises and what he asks.",
      talk: "Where does self-worth show up in your life this week? What would trust look like?",
      pray: "Ask God for help with self-worth, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about self-worth?",
                  answer: "Scripture speaks honestly about self-worth and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about self-worth?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "confidence",
    name: "Confidence",
    title: "Bible Verses About Confidence",
    answerSummary:
      "Confidence in the flesh fails; confidence in God stands. Hebrews invites bold approach to the throne of grace. Courage grows from knowing who holds you. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about confidence. Mark what God promises and what he asks.",
      talk: "Where does confidence show up in your life this week? What would trust look like?",
      pray: "Ask God for help with confidence, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about confidence?",
                  answer: "Scripture speaks honestly about confidence and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about confidence?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "comparison",
    name: "Comparison",
    title: "Bible Verses About Comparison",
    answerSummary:
      "Comparison steals joy and fuels envy. Paul warns against measuring yourselves by one another. Run your race with eyes on Jesus, rejoicing in others’ gifts. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about comparison. Mark what God promises and what he asks.",
      talk: "Where does comparison show up in your life this week? What would trust look like?",
      pray: "Ask God for help with comparison, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about comparison?",
                  answer: "Scripture speaks honestly about comparison and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about comparison?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "pride",
    name: "Pride",
    title: "Bible Verses About Pride",
    answerSummary:
      "Pride resists God and divides people. Scripture says God opposes the proud but gives grace to the humble. The cross crucifies boasting and creates grateful dependence. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about pride. Mark what God promises and what he asks.",
      talk: "Where does pride show up in your life this week? What would trust look like?",
      pray: "Ask God for help with pride, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about pride?",
                  answer: "Scripture speaks honestly about pride and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about pride?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "revenge",
    name: "Revenge",
    title: "Bible Verses About Revenge",
    answerSummary:
      "Do not repay evil for evil. Vengeance belongs to God. Overcoming evil with good frees hearts from bitterness and trusts God’s just judgment. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about revenge. Mark what God promises and what he asks.",
      talk: "Where does revenge show up in your life this week? What would trust look like?",
      pray: "Ask God for help with revenge, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about revenge?",
                  answer: "Scripture speaks honestly about revenge and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about revenge?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gossip",
    name: "Gossip",
    title: "Bible Verses About Gossip",
    answerSummary:
      "Gossip betrays confidences and kindles strife. Scripture calls words that build up. Refuse to pass along stories that tear down a neighbor’s name. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about gossip. Mark what God promises and what he asks.",
      talk: "Where does gossip show up in your life this week? What would trust look like?",
      pray: "Ask God for help with gossip, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about gossip?",
                  answer: "Scripture speaks honestly about gossip and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about gossip?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "speech",
    name: "Speech",
    title: "Bible Verses About Speech",
    answerSummary:
      "Death and life are in the power of the tongue. Believers speak truth in love, with grace seasoned speech. Ask God to guard your mouth daily. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about speech. Mark what God promises and what he asks.",
      talk: "Where does speech show up in your life this week? What would trust look like?",
      pray: "Ask God for help with speech, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about speech?",
                  answer: "Scripture speaks honestly about speech and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about speech?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "listening",
    name: "Listening",
    title: "Bible Verses About Listening",
    answerSummary:
      "Be quick to hear and slow to speak. Listening is love in action and wisdom in practice. God listens to prayer; his people learn to listen well. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about listening. Mark what God promises and what he asks.",
      talk: "Where does listening show up in your life this week? What would trust look like?",
      pray: "Ask God for help with listening, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about listening?",
                  answer: "Scripture speaks honestly about listening and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about listening?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "sabbath",
    name: "Sabbath",
    title: "Bible Verses About Sabbath",
    answerSummary:
      "Sabbath rest remembers God’s creation and redemption. Jesus is Lord of the Sabbath and gives rest to souls. Rhythms of worship and stopping work train trust. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about sabbath. Mark what God promises and what he asks.",
      talk: "Where does sabbath show up in your life this week? What would trust look like?",
      pray: "Ask God for help with sabbath, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about sabbath?",
                  answer: "Scripture speaks honestly about sabbath and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about sabbath?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "mornings",
    name: "Mornings",
    title: "Bible Verses About Mornings",
    answerSummary:
      "Morning by morning God’s mercies are new. Many psalms seek God early. Starting the day with Scripture and prayer sets attention on the Lord before demands arrive. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","the-bible"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about mornings. Mark what God promises and what he asks.",
      talk: "Where does mornings show up in your life this week? What would trust look like?",
      pray: "Ask God for help with mornings, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about mornings?",
                  answer: "Scripture speaks honestly about mornings and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about mornings?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "evenings",
    name: "Evenings",
    title: "Bible Verses About Evenings",
    answerSummary:
      "Evening prayer reviews the day with confession and thanksgiving. Scripture models night watches of trust. End the day casting cares on God and resting in his care. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about evenings. Mark what God promises and what he asks.",
      talk: "Where does evenings show up in your life this week? What would trust look like?",
      pray: "Ask God for help with evenings, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about evenings?",
                  answer: "Scripture speaks honestly about evenings and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about evenings?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "new-year",
    name: "New Year",
    title: "Bible Verses About New Year",
    answerSummary:
      "A new year invites reflection and renewed obedience. God’s faithfulness spans years. Seek first his kingdom as you plan, repent, and hope again. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about new year. Mark what God promises and what he asks.",
      talk: "Where does new year show up in your life this week? What would trust look like?",
      pray: "Ask God for help with new year, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about new year?",
                  answer: "Scripture speaks honestly about new year and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about new year?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "christmas",
    name: "Christmas",
    title: "Bible Verses About Christmas",
    answerSummary:
      "Christmas celebrates the Word becoming flesh. God with us is the heart of the season. Worship Jesus, the Savior born to save his people from their sins. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","salvation"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about christmas. Mark what God promises and what he asks.",
      talk: "Where does christmas show up in your life this week? What would trust look like?",
      pray: "Ask God for help with christmas, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about christmas?",
                  answer: "Scripture speaks honestly about christmas and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about christmas?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "easter",
    name: "Easter",
    title: "Bible Verses About Easter",
    answerSummary:
      "Easter proclaims that Jesus rose bodily from the dead. Resurrection hope changes grief, ethics, and mission. Because he lives, believers will live also. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","salvation"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about easter. Mark what God promises and what he asks.",
      talk: "Where does easter show up in your life this week? What would trust look like?",
      pray: "Ask God for help with easter, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about easter?",
                  answer: "Scripture speaks honestly about easter and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about easter?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "lent",
    name: "Lent",
    title: "Bible Verses About Lent",
    answerSummary:
      "Lent is a season many Christians use for repentance, fasting, and focus on the cross. Scripture always calls for sincere hearts. Draw near to God with humility. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about lent. Mark what God promises and what he asks.",
      talk: "Where does lent show up in your life this week? What would trust look like?",
      pray: "Ask God for help with lent, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about lent?",
                  answer: "Scripture speaks honestly about lent and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about lent?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "advent",
    name: "Advent",
    title: "Bible Verses About Advent",
    answerSummary:
      "Advent remembers Christ’s first coming and waits for his return. Hope, peace, joy, and love mark the season. Prepare room for Jesus in worship and life. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","end-times-eternity"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about advent. Mark what God promises and what he asks.",
      talk: "Where does advent show up in your life this week? What would trust look like?",
      pray: "Ask God for help with advent, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about advent?",
                  answer: "Scripture speaks honestly about advent and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about advent?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "suffering",
    name: "Suffering",
    title: "Bible Verses About Suffering",
    answerSummary:
      "Suffering is real in a fallen world, yet God is near to the brokenhearted. Christ suffered for sinners and walks with sufferers. Hope looks to glory that outweighs present pain. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","end-times-eternity"],
    verses: [
      v("romans", 5, 3, 5),
      v("james", 1, 2, 4),
      v("2-corinthians", 4, 16, 18),
      v("1-peter", 4, 12, 13),
      v("romans", 8, 18),
      v("psalms", 34, 19),
      v("john", 16, 33),
      v("2-timothy", 3, 12),
      v("1-peter", 5, 10),
      v("isaiah", 43, 2),
      v("psalms", 119, 71),
      v("hebrews", 12, 11),
    ],
    reflection: {
      read: "Read the key verses about suffering. Mark what God promises and what he asks.",
      talk: "Where does suffering show up in your life this week? What would trust look like?",
      pray: "Ask God for help with suffering, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about suffering?",
                  answer: "Scripture speaks honestly about suffering and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about suffering?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "trials",
    name: "Trials",
    title: "Bible Verses About Trials",
    answerSummary:
      "Trials test faith and produce steadfastness. James says to count them joy because God is at work. Ask for wisdom and endure with the church’s help. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("romans", 5, 3, 5),
      v("james", 1, 2, 4),
      v("2-corinthians", 4, 16, 18),
      v("1-peter", 4, 12, 13),
      v("romans", 8, 18),
      v("psalms", 34, 19),
      v("john", 16, 33),
      v("2-timothy", 3, 12),
      v("1-peter", 5, 10),
      v("isaiah", 43, 2),
      v("psalms", 119, 71),
      v("hebrews", 12, 11),
    ],
    reflection: {
      read: "Read the key verses about trials. Mark what God promises and what he asks.",
      talk: "Where does trials show up in your life this week? What would trust look like?",
      pray: "Ask God for help with trials, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about trials?",
                  answer: "Scripture speaks honestly about trials and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about trials?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "tribulation",
    name: "Tribulation",
    title: "Bible Verses About Tribulation",
    answerSummary:
      "Tribulation presses believers, but Jesus has overcome the world. Scripture prepares the church for hardship without despair. Hold fast to the testimony of Jesus. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","christian-living"],
    verses: [
      v("romans", 5, 3, 5),
      v("james", 1, 2, 4),
      v("2-corinthians", 4, 16, 18),
      v("1-peter", 4, 12, 13),
      v("romans", 8, 18),
      v("psalms", 34, 19),
      v("john", 16, 33),
      v("2-timothy", 3, 12),
      v("1-peter", 5, 10),
      v("isaiah", 43, 2),
      v("psalms", 119, 71),
      v("hebrews", 12, 11),
    ],
    reflection: {
      read: "Read the key verses about tribulation. Mark what God promises and what he asks.",
      talk: "Where does tribulation show up in your life this week? What would trust look like?",
      pray: "Ask God for help with tribulation, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about tribulation?",
                  answer: "Scripture speaks honestly about tribulation and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about tribulation?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "persecution",
    name: "Persecution",
    title: "Bible Verses About Persecution",
    answerSummary:
      "All who desire to live godly in Christ will face persecution. Bless those who persecute you and keep proclaiming Christ. God strengthens witnesses under pressure. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","christian-living"],
    verses: [
      v("romans", 5, 3, 5),
      v("james", 1, 2, 4),
      v("2-corinthians", 4, 16, 18),
      v("1-peter", 4, 12, 13),
      v("romans", 8, 18),
      v("psalms", 34, 19),
      v("john", 16, 33),
      v("2-timothy", 3, 12),
      v("1-peter", 5, 10),
      v("isaiah", 43, 2),
      v("psalms", 119, 71),
      v("hebrews", 12, 11),
    ],
    reflection: {
      read: "Read the key verses about persecution. Mark what God promises and what he asks.",
      talk: "Where does persecution show up in your life this week? What would trust look like?",
      pray: "Ask God for help with persecution, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about persecution?",
                  answer: "Scripture speaks honestly about persecution and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about persecution?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "miracles",
    name: "Miracles",
    title: "Bible Verses About Miracles",
    answerSummary:
      "Miracles in Scripture reveal God’s power and confirm his messengers, especially Jesus. God still hears prayer. Whether he heals now or later, trust his goodness. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","apologetics"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about miracles. Mark what God promises and what he asks.",
      talk: "Where does miracles show up in your life this week? What would trust look like?",
      pray: "Ask God for help with miracles, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about miracles?",
                  answer: "Scripture speaks honestly about miracles and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about miracles?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "angels",
    name: "Angels",
    title: "Bible Verses About Angels",
    answerSummary:
      "Angels are ministering spirits who serve God’s purposes. Scripture forbids worshiping them. Focus on the Lord they serve, not speculation. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","the-bible"],
    verses: [
      v("john", 14, 1, 3),
      v("revelation", 21, 1, 4),
      v("philippians", 3, 20),
      v("colossians", 3, 1, 2),
      v("matthew", 6, 19, 20),
      v("2-corinthians", 5, 1),
      v("1-thessalonians", 4, 16, 17),
      v("hebrews", 11, 16),
      v("revelation", 22, 1, 5),
      v("romans", 8, 18),
      v("psalms", 16, 11),
      v("1-peter", 1, 3, 4),
    ],
    reflection: {
      read: "Read the key verses about angels. Mark what God promises and what he asks.",
      talk: "Where does angels show up in your life this week? What would trust look like?",
      pray: "Ask God for help with angels, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about angels?",
                  answer: "Scripture speaks honestly about angels and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about angels?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "demons",
    name: "Demons",
    title: "Bible Verses About Demons",
    answerSummary:
      "Demons are real rebellious spirits opposed to God. Christ has authority over them. Believers resist the devil by faith, truth, and prayer without fascination with darkness. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","apologetics"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about demons. Mark what God promises and what he asks.",
      talk: "Where does demons show up in your life this week? What would trust look like?",
      pray: "Ask God for help with demons, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about demons?",
                  answer: "Scripture speaks honestly about demons and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about demons?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "devil",
    name: "Devil",
    title: "Bible Verses About Devil",
    answerSummary:
      "The devil is a liar and accuser whom Jesus defeated. Resist him, firm in the faith. Armor yourself with truth and stay close to Christ and his people. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","christian-living"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about devil. Mark what God promises and what he asks.",
      talk: "Where does devil show up in your life this week? What would trust look like?",
      pray: "Ask God for help with devil, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about devil?",
                  answer: "Scripture speaks honestly about devil and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about devil?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "hell",
    name: "Hell",
    title: "Bible Verses About Hell",
    answerSummary:
      "Hell is God’s just judgment on unrepentant sin. Jesus spoke of it soberly. The warning drives urgency in evangelism and gratitude for the cross that saves. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","salvation"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about hell. Mark what God promises and what he asks.",
      talk: "Where does hell show up in your life this week? What would trust look like?",
      pray: "Ask God for help with hell, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about hell?",
                  answer: "Scripture speaks honestly about hell and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about hell?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "resurrection",
    name: "Resurrection",
    title: "Bible Verses About Resurrection",
    answerSummary:
      "Jesus’ resurrection is the cornerstone of Christian faith. Believers will be raised like him. Hope beyond the grave fuels courage and holy living now. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","end-times-eternity"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about resurrection. Mark what God promises and what he asks.",
      talk: "Where does resurrection show up in your life this week? What would trust look like?",
      pray: "Ask God for help with resurrection, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about resurrection?",
                  answer: "Scripture speaks honestly about resurrection and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about resurrection?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "second-coming",
    name: "Second Coming",
    title: "Bible Verses About Second Coming",
    answerSummary:
      "Jesus will return visibly and gloriously. Watchfulness, holiness, and hope mark those who wait. Comfort one another with this promise. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","jesus-christ"],
    verses: [
      v("john", 14, 1, 3),
      v("revelation", 21, 1, 4),
      v("philippians", 3, 20),
      v("colossians", 3, 1, 2),
      v("matthew", 6, 19, 20),
      v("2-corinthians", 5, 1),
      v("1-thessalonians", 4, 16, 17),
      v("hebrews", 11, 16),
      v("revelation", 22, 1, 5),
      v("romans", 8, 18),
      v("psalms", 16, 11),
      v("1-peter", 1, 3, 4),
    ],
    reflection: {
      read: "Read the key verses about second coming. Mark what God promises and what he asks.",
      talk: "Where does second coming show up in your life this week? What would trust look like?",
      pray: "Ask God for help with second coming, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about second coming?",
                  answer: "Scripture speaks honestly about second coming and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about second coming?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "end-times",
    name: "End Times",
    title: "Bible Verses About End Times",
    answerSummary:
      "Scripture teaches a real future climax under Christ’s reign. Avoid fear-mongering; pursue faithfulness. The end of the age calls for endurance and gospel urgency. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity"],
    verses: [
      v("john", 14, 1, 3),
      v("revelation", 21, 1, 4),
      v("philippians", 3, 20),
      v("colossians", 3, 1, 2),
      v("matthew", 6, 19, 20),
      v("2-corinthians", 5, 1),
      v("1-thessalonians", 4, 16, 17),
      v("hebrews", 11, 16),
      v("revelation", 22, 1, 5),
      v("romans", 8, 18),
      v("psalms", 16, 11),
      v("1-peter", 1, 3, 4),
    ],
    reflection: {
      read: "Read the key verses about end times. Mark what God promises and what he asks.",
      talk: "Where does end times show up in your life this week? What would trust look like?",
      pray: "Ask God for help with end times, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about end times?",
                  answer: "Scripture speaks honestly about end times and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about end times?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "kingdom-of-god",
    name: "Kingdom of God",
    title: "Bible Verses About Kingdom of God",
    answerSummary:
      "God’s kingdom is his reign through Christ—already present and not yet complete. Seek it first. Live as citizens of heaven while serving on earth. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","christian-living"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about kingdom of god. Mark what God promises and what he asks.",
      talk: "Where does kingdom of god show up in your life this week? What would trust look like?",
      pray: "Ask God for help with kingdom of god, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about kingdom of god?",
                  answer: "Scripture speaks honestly about kingdom of god and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about kingdom of god?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "church",
    name: "Church",
    title: "Bible Verses About Church",
    answerSummary:
      "The church is Christ’s body—gathered worshipers who teach, baptize, break bread, and love. Belonging to a local church is normal Christianity. Jesus builds his church. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["finding-a-church","bible-study-groups"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about church. Mark what God promises and what he asks.",
      talk: "Where does church show up in your life this week? What would trust look like?",
      pray: "Ask God for help with church, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about church?",
                  answer: "Scripture speaks honestly about church and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about church?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "pastors",
    name: "Pastors",
    title: "Bible Verses About Pastors",
    answerSummary:
      "Pastors shepherd by teaching sound doctrine and modeling godliness. Scripture sets character qualifications. Pray for leaders and hold them to the word with grace. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["finding-a-church"],
    verses: [
      v("1-timothy", 3, 1, 2),
      v("proverbs", 11, 14),
      v("mark", 10, 42, 45),
      v("1-peter", 5, 2, 3),
      v("exodus", 18, 21),
      v("joshua", 1, 7),
      v("proverbs", 16, 12),
      v("titus", 1, 7, 9),
      v("matthew", 20, 26),
      v("hebrews", 13, 17),
      v("proverbs", 29, 2),
      v("2-timothy", 2, 2),
    ],
    reflection: {
      read: "Read the key verses about pastors. Mark what God promises and what he asks.",
      talk: "Where does pastors show up in your life this week? What would trust look like?",
      pray: "Ask God for help with pastors, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about pastors?",
                  answer: "Scripture speaks honestly about pastors and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about pastors?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "serving",
    name: "Serving",
    title: "Bible Verses About Serving",
    answerSummary:
      "Jesus came not to be served but to serve. Gifts are for building others up. Joy grows when believers take the towel and meet needs. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","bible-study-groups"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about serving. Mark what God promises and what he asks.",
      talk: "Where does serving show up in your life this week? What would trust look like?",
      pray: "Ask God for help with serving, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about serving?",
                  answer: "Scripture speaks honestly about serving and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about serving?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "volunteering",
    name: "Volunteering",
    title: "Bible Verses About Volunteering",
    answerSummary:
      "Freely you received; freely give. Volunteering time is love made practical. Serve as unto the Lord, not for applause. Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about volunteering. Mark what God promises and what he asks.",
      talk: "Where does volunteering show up in your life this week? What would trust look like?",
      pray: "Ask God for help with volunteering, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about volunteering?",
                  answer: "Scripture speaks honestly about volunteering and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about volunteering?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "giving",
    name: "Giving",
    title: "Bible Verses About Giving",
    answerSummary:
      "Giving is worship. God supplies seed to the sower and multiplies thanksgiving. Plan generosity and let grace make you cheerful. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about giving. Mark what God promises and what he asks.",
      talk: "Where does giving show up in your life this week? What would trust look like?",
      pray: "Ask God for help with giving, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about giving?",
                  answer: "Scripture speaks honestly about giving and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about giving?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "stewardship",
    name: "Stewardship",
    title: "Bible Verses About Stewardship",
    answerSummary:
      "Everything belongs to God; we manage it for him. Time, body, gifts, and money are trusts. Faithful stewards will give account with joy. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about stewardship. Mark what God promises and what he asks.",
      talk: "Where does stewardship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with stewardship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about stewardship?",
                  answer: "Scripture speaks honestly about stewardship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about stewardship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "talents",
    name: "Talents",
    title: "Bible Verses About Talents",
    answerSummary:
      "God distributes abilities for service. Parables warn against burying gifts in fear. Invest what you have for the Master’s joy. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about talents. Mark what God promises and what he asks.",
      talk: "Where does talents show up in your life this week? What would trust look like?",
      pray: "Ask God for help with talents, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about talents?",
                  answer: "Scripture speaks honestly about talents and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about talents?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gifts",
    name: "Gifts",
    title: "Bible Verses About Gifts",
    answerSummary:
      "Spiritual gifts differ but serve one body. Seek the good of others. Discover gifts in community by serving, not by endless self-analysis. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","bible-study-groups"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about gifts. Mark what God promises and what he asks.",
      talk: "Where does gifts show up in your life this week? What would trust look like?",
      pray: "Ask God for help with gifts, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about gifts?",
                  answer: "Scripture speaks honestly about gifts and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about gifts?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "spiritual-gifts",
    name: "Spiritual Gifts",
    title: "Bible Verses About Spiritual Gifts",
    answerSummary:
      "The Spirit gives gifts for the common good. No gift is for private boasting. Pursue love as the more excellent way while using gifts diligently. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","finding-a-church"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about spiritual gifts. Mark what God promises and what he asks.",
      talk: "Where does spiritual gifts show up in your life this week? What would trust look like?",
      pray: "Ask God for help with spiritual gifts, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about spiritual gifts?",
                  answer: "Scripture speaks honestly about spiritual gifts and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about spiritual gifts?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "body-of-christ",
    name: "Body of Christ",
    title: "Bible Verses About Body of Christ",
    answerSummary:
      "Believers are many members of one body. Each part is needed. Isolation hurts the body; mutual care displays Christ. Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups","finding-a-church"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about body of christ. Mark what God promises and what he asks.",
      talk: "Where does body of christ show up in your life this week? What would trust look like?",
      pray: "Ask God for help with body of christ, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about body of christ?",
                  answer: "Scripture speaks honestly about body of christ and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about body of christ?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "communion",
    name: "Communion",
    title: "Bible Verses About Communion",
    answerSummary:
      "The Lord’s Supper remembers Jesus’ body and blood until he comes. Examine yourself and share the meal in unity. Communion proclaims the gospel to the gathered church. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","finding-a-church"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about communion. Mark what God promises and what he asks.",
      talk: "Where does communion show up in your life this week? What would trust look like?",
      pray: "Ask God for help with communion, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about communion?",
                  answer: "Scripture speaks honestly about communion and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about communion?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "cross",
    name: "Cross",
    title: "Bible Verses About Cross",
    answerSummary:
      "The cross is where justice and mercy meet. Jesus bore sin there. Boast only in the cross that reconciles sinners to God. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","salvation"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about cross. Mark what God promises and what he asks.",
      talk: "Where does cross show up in your life this week? What would trust look like?",
      pray: "Ask God for help with cross, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about cross?",
                  answer: "Scripture speaks honestly about cross and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about cross?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "blood-of-jesus",
    name: "Blood of Jesus",
    title: "Bible Verses About Blood of Jesus",
    answerSummary:
      "Scripture says forgiveness flows through Jesus’ blood. Cleansing, access, and covenant peace come by his sacrifice. Draw near with confidence washed in his blood. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","jesus-christ"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about blood of jesus. Mark what God promises and what he asks.",
      talk: "Where does blood of jesus show up in your life this week? What would trust look like?",
      pray: "Ask God for help with blood of jesus, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about blood of jesus?",
                  answer: "Scripture speaks honestly about blood of jesus and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about blood of jesus?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "atonement",
    name: "Atonement",
    title: "Bible Verses About Atonement",
    answerSummary:
      "Atonement covers sin through a substitute. Jesus is the Lamb who takes away the sin of the world. Trust his finished work, not your efforts. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","jesus-christ"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about atonement. Mark what God promises and what he asks.",
      talk: "Where does atonement show up in your life this week? What would trust look like?",
      pray: "Ask God for help with atonement, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about atonement?",
                  answer: "Scripture speaks honestly about atonement and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about atonement?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "redemption",
    name: "Redemption",
    title: "Bible Verses About Redemption",
    answerSummary:
      "Redemption is freedom purchased at a price. Christ redeemed people from sin’s slavery. Live as those bought with a price for God’s glory. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about redemption. Mark what God promises and what he asks.",
      talk: "Where does redemption show up in your life this week? What would trust look like?",
      pray: "Ask God for help with redemption, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about redemption?",
                  answer: "Scripture speaks honestly about redemption and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about redemption?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "justification",
    name: "Justification",
    title: "Bible Verses About Justification",
    answerSummary:
      "Justification is God’s declaration that a sinner is righteous through faith in Jesus. It is by grace, not works. Peace with God begins here. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about justification. Mark what God promises and what he asks.",
      talk: "Where does justification show up in your life this week? What would trust look like?",
      pray: "Ask God for help with justification, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about justification?",
                  answer: "Scripture speaks honestly about justification and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about justification?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "sanctification",
    name: "Sanctification",
    title: "Bible Verses About Sanctification",
    answerSummary:
      "Sanctification is being set apart and made holy over time. The Spirit uses word, prayer, and community. Cooperate with grace in putting off sin and putting on Christ. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","god-holy-spirit"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about sanctification. Mark what God promises and what he asks.",
      talk: "Where does sanctification show up in your life this week? What would trust look like?",
      pray: "Ask God for help with sanctification, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about sanctification?",
                  answer: "Scripture speaks honestly about sanctification and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about sanctification?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "eternal-life",
    name: "Eternal Life",
    title: "Bible Verses About Eternal Life",
    answerSummary:
      "Eternal life is knowing God and Jesus Christ—beginning now and lasting forever. It is a gift received by faith. Death cannot cancel what Christ secured. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","end-times-eternity"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about eternal life. Mark what God promises and what he asks.",
      talk: "Where does eternal life show up in your life this week? What would trust look like?",
      pray: "Ask God for help with eternal life, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about eternal life?",
                  answer: "Scripture speaks honestly about eternal life and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about eternal life?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "born-again",
    name: "Born Again",
    title: "Bible Verses About Born Again",
    answerSummary:
      "Jesus said you must be born again by the Spirit. New birth is God’s regenerating work, not self-reform. Those born of God receive and follow Jesus. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","new-christians"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about born again. Mark what God promises and what he asks.",
      talk: "Where does born again show up in your life this week? What would trust look like?",
      pray: "Ask God for help with born again, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about born again?",
                  answer: "Scripture speaks honestly about born again and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about born again?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gospel",
    name: "Gospel",
    title: "Bible Verses About Gospel",
    answerSummary:
      "The gospel is the good news that Christ died for sins and rose again. It is God’s power for salvation. Believe it, rest in it, and share it. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","jesus-christ"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about gospel. Mark what God promises and what he asks.",
      talk: "Where does gospel show up in your life this week? What would trust look like?",
      pray: "Ask God for help with gospel, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about gospel?",
                  answer: "Scripture speaks honestly about gospel and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about gospel?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "good-news",
    name: "Good News",
    title: "Bible Verses About Good News",
    answerSummary:
      "Good news announces what God has done in Jesus for sinners. It creates joy and mission. Keep the message clear: grace through faith in Christ. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about good news. Mark what God promises and what he asks.",
      talk: "Where does good news show up in your life this week? What would trust look like?",
      pray: "Ask God for help with good news, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about good news?",
                  answer: "Scripture speaks honestly about good news and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about good news?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "light",
    name: "Light",
    title: "Bible Verses About Light",
    answerSummary:
      "God is light, and Jesus is the light of the world. Believers walk in the light and shine before others. Darkness flees where Christ is welcomed. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["jesus-christ","christian-living"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about light. Mark what God promises and what he asks.",
      talk: "Where does light show up in your life this week? What would trust look like?",
      pray: "Ask God for help with light, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about light?",
                  answer: "Scripture speaks honestly about light and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about light?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "darkness",
    name: "Darkness",
    title: "Bible Verses About Darkness",
    answerSummary:
      "Darkness images sin, ignorance, and despair. God calls people out of darkness into marvelous light. Expose deeds of darkness and live as children of light. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about darkness. Mark what God promises and what he asks.",
      talk: "Where does darkness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with darkness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about darkness?",
                  answer: "Scripture speaks honestly about darkness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about darkness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "freedom",
    name: "Freedom",
    title: "Bible Verses About Freedom",
    answerSummary:
      "Christ sets people free from sin’s slavery for obedience and joy. Freedom is not license. Stand firm in the liberty of the gospel. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about freedom. Mark what God promises and what he asks.",
      talk: "Where does freedom show up in your life this week? What would trust look like?",
      pray: "Ask God for help with freedom, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about freedom?",
                  answer: "Scripture speaks honestly about freedom and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about freedom?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "bondage",
    name: "Bondage",
    title: "Bible Verses About Bondage",
    answerSummary:
      "Bondage to sin, fear, or lies yields to Christ’s truth. Scripture names slavery and announces release. Seek help, confess, and walk in the Spirit’s power. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about bondage. Mark what God promises and what he asks.",
      talk: "Where does bondage show up in your life this week? What would trust look like?",
      pray: "Ask God for help with bondage, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about bondage?",
                  answer: "Scripture speaks honestly about bondage and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about bondage?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "victory",
    name: "Victory",
    title: "Bible Verses About Victory",
    answerSummary:
      "Victory belongs to the Lord. Believers overcome by the blood of the Lamb and the word of their testimony. Fight from Christ’s triumph, not for it. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about victory. Mark what God promises and what he asks.",
      talk: "Where does victory show up in your life this week? What would trust look like?",
      pray: "Ask God for help with victory, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about victory?",
                  answer: "Scripture speaks honestly about victory and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about victory?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "breakthrough",
    name: "Breakthrough",
    title: "Bible Verses About Breakthrough",
    answerSummary:
      "Scripture shows God opening ways through seas and prisons. Persist in prayer and obedience while you wait. Breakthrough is God’s timing meeting faithful trust. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about breakthrough. Mark what God promises and what he asks.",
      talk: "Where does breakthrough show up in your life this week? What would trust look like?",
      pray: "Ask God for help with breakthrough, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about breakthrough?",
                  answer: "Scripture speaks honestly about breakthrough and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about breakthrough?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "mountains",
    name: "Mountains",
    title: "Bible Verses About Mountains",
    answerSummary:
      "Mountains in Scripture can mean obstacles or places of meeting God. Faith can move mountains by prayer according to God’s will. Keep eyes on the Mountain-Maker. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living", "prayer"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about mountains. Mark what God promises and what he asks.",
      talk: "Where does mountains show up in your life this week? What would trust look like?",
      pray: "Ask God for help with mountains, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about mountains?",
                  answer: "Scripture speaks honestly about mountains and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about mountains?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "valleys",
    name: "Valleys",
    title: "Bible Verses About Valleys",
    answerSummary:
      "Even in the valley of the shadow of death, God is with his people. Valleys refine trust. Fear no evil when the Shepherd walks beside you. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about valleys. Mark what God promises and what he asks.",
      talk: "Where does valleys show up in your life this week? What would trust look like?",
      pray: "Ask God for help with valleys, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about valleys?",
                  answer: "Scripture speaks honestly about valleys and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about valleys?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "storms",
    name: "Storms",
    title: "Bible Verses About Storms",
    answerSummary:
      "Storms test whether you remember who is in the boat. Jesus stills winds and waves. Cry out to him and trust his presence in chaos. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about storms. Mark what God promises and what he asks.",
      talk: "Where does storms show up in your life this week? What would trust look like?",
      pray: "Ask God for help with storms, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about storms?",
                  answer: "Scripture speaks honestly about storms and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about storms?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "wilderness",
    name: "Wilderness",
    title: "Bible Verses About Wilderness",
    answerSummary:
      "Wilderness seasons strip false securities and teach dependence. God led Israel and Jesus through wilderness with purpose. Man does not live by bread alone. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about wilderness. Mark what God promises and what he asks.",
      talk: "Where does wilderness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with wilderness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about wilderness?",
                  answer: "Scripture speaks honestly about wilderness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about wilderness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "promises",
    name: "Promises",
    title: "Bible Verses About Promises",
    answerSummary:
      "God’s promises are yes and amen in Christ. Stand on what he has spoken. Memory of promises fuels patience in delay. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","salvation"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about promises. Mark what God promises and what he asks.",
      talk: "Where does promises show up in your life this week? What would trust look like?",
      pray: "Ask God for help with promises, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about promises?",
                  answer: "Scripture speaks honestly about promises and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about promises?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "covenants",
    name: "Covenants",
    title: "Bible Verses About Covenants",
    answerSummary:
      "God relates by covenant—binding promises of grace. The new covenant in Jesus’ blood secures forgiveness and the Spirit. Read the Bible as covenant story. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","jesus-christ"],
    verses: [
      v("john", 3, 16),
      v("romans", 10, 9),
      v("ephesians", 2, 8, 9),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("romans", 5, 8),
      v("1-timothy", 2, 5),
      v("2-corinthians", 5, 21),
      v("john", 1, 12),
    ],
    reflection: {
      read: "Read the key verses about covenants. Mark what God promises and what he asks.",
      talk: "Where does covenants show up in your life this week? What would trust look like?",
      pray: "Ask God for help with covenants, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about covenants?",
                  answer: "Scripture speaks honestly about covenants and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about covenants?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "blessing",
    name: "Blessing",
    title: "Bible Verses About Blessing",
    answerSummary:
      "Blessing is God’s favor and life-giving word. Believers bless enemies and seek the good of others. Every spiritual blessing is already ours in Christ. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about blessing. Mark what God promises and what he asks.",
      talk: "Where does blessing show up in your life this week? What would trust look like?",
      pray: "Ask God for help with blessing, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about blessing?",
                  answer: "Scripture speaks honestly about blessing and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about blessing?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "favor",
    name: "Favor",
    title: "Bible Verses About Favor",
    answerSummary:
      "God’s favor is grace, not luck. Scripture shows favor for the humble who trust him. Seek God’s smile more than people’s applause. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about favor. Mark what God promises and what he asks.",
      talk: "Where does favor show up in your life this week? What would trust look like?",
      pray: "Ask God for help with favor, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about favor?",
                  answer: "Scripture speaks honestly about favor and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about favor?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "open-doors",
    name: "Open Doors",
    title: "Bible Verses About Open Doors",
    answerSummary:
      "Paul asked for open doors for the word. God directs paths and opportunities. Pray for boldness when a door opens and patience when one closes. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about open doors. Mark what God promises and what he asks.",
      talk: "Where does open doors show up in your life this week? What would trust look like?",
      pray: "Ask God for help with open doors, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about open doors?",
                  answer: "Scripture speaks honestly about open doors and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about open doors?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "closed-doors",
    name: "Closed Doors",
    title: "Bible Verses About Closed Doors",
    answerSummary:
      "Closed doors can be God’s protection and redirection. Trust his wisdom when plans fail. Keep praying and obey the light you have. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about closed doors. Mark what God promises and what he asks.",
      talk: "Where does closed doors show up in your life this week? What would trust look like?",
      pray: "Ask God for help with closed doors, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about closed doors?",
                  answer: "Scripture speaks honestly about closed doors and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about closed doors?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "morning-prayer",
    name: "Morning Prayer",
    title: "Bible Verses About Morning Prayer",
    answerSummary:
      "Morning prayer offers the day to God before distractions speak. Psalms model early seeking. Begin with praise, Scripture, and simple requests. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about morning prayer. Mark what God promises and what he asks.",
      talk: "Where does morning prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with morning prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about morning prayer?",
                  answer: "Scripture speaks honestly about morning prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about morning prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "bedtime",
    name: "Bedtime",
    title: "Bible Verses About Bedtime",
    answerSummary:
      "Bedtime is a chance to release the day. Search me, O God, and know my heart. Sleep in peace knowing the Lord sustains you. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about bedtime. Mark what God promises and what he asks.",
      talk: "Where does bedtime show up in your life this week? What would trust look like?",
      pray: "Ask God for help with bedtime, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about bedtime?",
                  answer: "Scripture speaks honestly about bedtime and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about bedtime?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "youth",
    name: "Youth",
    title: "Bible Verses About Youth",
    answerSummary:
      "Don’t let anyone despise your youth—set an example in speech, love, and purity. God uses young people. Seek mentors and Scripture early. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["new-christians","christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about youth. Mark what God promises and what he asks.",
      talk: "Where does youth show up in your life this week? What would trust look like?",
      pray: "Ask God for help with youth, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about youth?",
                  answer: "Scripture speaks honestly about youth and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about youth?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "teens",
    name: "Teens",
    title: "Bible Verses About Teens",
    answerSummary:
      "Teenage years need identity in Christ, wise friends, and patient parents. Scripture speaks to desire, courage, and belonging. Follow Jesus with your whole heart now. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["new-christians","relationships-family"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about teens. Mark what God promises and what he asks.",
      talk: "Where does teens show up in your life this week? What would trust look like?",
      pray: "Ask God for help with teens, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about teens?",
                  answer: "Scripture speaks honestly about teens and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about teens?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "elderly",
    name: "Elderly",
    title: "Bible Verses About Elderly",
    answerSummary:
      "The righteous still bear fruit in old age. Honor older saints and learn from their faith. God does not abandon his people when strength fades. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about elderly. Mark what God promises and what he asks.",
      talk: "Where does elderly show up in your life this week? What would trust look like?",
      pray: "Ask God for help with elderly, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about elderly?",
                  answer: "Scripture speaks honestly about elderly and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about elderly?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "widows",
    name: "Widows",
    title: "Bible Verses About Widows",
    answerSummary:
      "God is a defender of widows. The church must care for them in practical love. Grief is real, and so is God’s sustaining presence. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about widows. Mark what God promises and what he asks.",
      talk: "Where does widows show up in your life this week? What would trust look like?",
      pray: "Ask God for help with widows, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about widows?",
                  answer: "Scripture speaks honestly about widows and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about widows?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "orphans",
    name: "Orphans",
    title: "Bible Verses About Orphans",
    answerSummary:
      "Pure religion cares for orphans in their distress. God sets the lonely in families. Reflect his heart with advocacy, adoption, and generous support. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about orphans. Mark what God promises and what he asks.",
      talk: "Where does orphans show up in your life this week? What would trust look like?",
      pray: "Ask God for help with orphans, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about orphans?",
                  answer: "Scripture speaks honestly about orphans and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about orphans?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "strangers",
    name: "Strangers",
    title: "Bible Verses About Strangers",
    answerSummary:
      "Welcome strangers, for some have entertained angels unaware. Hospitality to outsiders images the gospel that welcomed you. Love the sojourner as yourself. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about strangers. Mark what God promises and what he asks.",
      talk: "Where does strangers show up in your life this week? What would trust look like?",
      pray: "Ask God for help with strangers, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about strangers?",
                  answer: "Scripture speaks honestly about strangers and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about strangers?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "peacemaking",
    name: "Peacemaking",
    title: "Bible Verses About Peacemaking",
    answerSummary:
      "Blessed are the peacemakers. Pursue peace and build bridges without surrendering truth. Christ’s cross makes peace possible between God and people. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about peacemaking. Mark what God promises and what he asks.",
      talk: "Where does peacemaking show up in your life this week? What would trust look like?",
      pray: "Ask God for help with peacemaking, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about peacemaking?",
                  answer: "Scripture speaks honestly about peacemaking and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about peacemaking?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "enemies",
    name: "Enemies",
    title: "Bible Verses About Enemies",
    answerSummary:
      "Love your enemies and pray for those who persecute you. The gospel disarms revenge. Overcome evil with good as your Father is merciful. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about enemies. Mark what God promises and what he asks.",
      talk: "Where does enemies show up in your life this week? What would trust look like?",
      pray: "Ask God for help with enemies, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about enemies?",
                  answer: "Scripture speaks honestly about enemies and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about enemies?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "love-enemies",
    name: "Loving Enemies",
    title: "Bible Verses About Loving Enemies",
    answerSummary:
      "Jesus’ command to love enemies reveals kingdom ethics. Pray blessing instead of cursing. Such love witnesses to a supernatural Father. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","jesus-christ"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about loving enemies. Mark what God promises and what he asks.",
      talk: "Where does loving enemies show up in your life this week? What would trust look like?",
      pray: "Ask God for help with loving enemies, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about loving enemies?",
                  answer: "Scripture speaks honestly about loving enemies and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about loving enemies?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "healing-prayer",
    name: "Healing Prayer",
    title: "Bible Verses About Healing Prayer",
    answerSummary:
      "James tells the sick to call for prayer. God heals according to his will and wisdom. Pray boldly and trust him with tears when waiting continues. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about healing prayer. Mark what God promises and what he asks.",
      talk: "Where does healing prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with healing prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about healing prayer?",
                  answer: "Scripture speaks honestly about healing prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about healing prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "anxiety-prayer",
    name: "Anxiety and Prayer",
    title: "Bible Verses About Anxiety and Prayer",
    answerSummary:
      "Do not be anxious about anything; pray about everything. Thanksgiving turns panic into petition. God’s peace guards hearts and minds in Christ Jesus. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about anxiety and prayer. Mark what God promises and what he asks.",
      talk: "Where does anxiety and prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with anxiety and prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about anxiety and prayer?",
                  answer: "Scripture speaks honestly about anxiety and prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about anxiety and prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "forgiveness-others",
    name: "Forgiving Others",
    title: "Bible Verses About Forgiving Others",
    answerSummary:
      "Forgive as the Lord forgave you. Forgiveness releases debt without denying hurt. It may take time, boundaries, and help—but bitterness need not win. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about forgiving others. Mark what God promises and what he asks.",
      talk: "Where does forgiving others show up in your life this week? What would trust look like?",
      pray: "Ask God for help with forgiving others, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about forgiving others?",
                  answer: "Scripture speaks honestly about forgiving others and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about forgiving others?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gods-will",
    name: "God's Will",
    title: "Bible Verses About God's Will",
    answerSummary:
      "God’s will is revealed in Scripture for holy living and sought in wisdom for personal decisions. Offer yourself to God and renew your mind. He guides willing hearts. Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about god's will. Mark what God promises and what he asks.",
      talk: "Where does god's will show up in your life this week? What would trust look like?",
      pray: "Ask God for help with god's will, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about god's will?",
                  answer: "Scripture speaks honestly about god's will and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about god's will?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gods-love",
    name: "God's Love",
    title: "Bible Verses About God's Love",
    answerSummary:
      "God’s love is steadfast, sacrificial, and shown supremely at the cross. Nothing can separate believers from it. Rest and then reflect that love to others. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","god-holy-spirit"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about god's love. Mark what God promises and what he asks.",
      talk: "Where does god's love show up in your life this week? What would trust look like?",
      pray: "Ask God for help with god's love, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about god's love?",
                  answer: "Scripture speaks honestly about god's love and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about god's love?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gods-presence",
    name: "God's Presence",
    title: "Bible Verses About God's Presence",
    answerSummary:
      "God is with his people—Emmanuel. His presence comforts, convicts, and empowers. Seek him in word and prayer; he draws near to the humble. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","god-holy-spirit"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about god's presence. Mark what God promises and what he asks.",
      talk: "Where does god's presence show up in your life this week? What would trust look like?",
      pray: "Ask God for help with god's presence, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about god's presence?",
                  answer: "Scripture speaks honestly about god's presence and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about god's presence?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gods-power",
    name: "God's Power",
    title: "Bible Verses About God's Power",
    answerSummary:
      "God’s power raised Jesus and strengthens weak saints. It is made perfect in weakness. Depend on power from on high rather than self-reliance. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["god-holy-spirit","prayer"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about god's power. Mark what God promises and what he asks.",
      talk: "Where does god's power show up in your life this week? What would trust look like?",
      pray: "Ask God for help with god's power, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about god's power?",
                  answer: "Scripture speaks honestly about god's power and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about god's power?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "creation",
    name: "Creation",
    title: "Bible Verses About Creation",
    answerSummary:
      "In the beginning God created the heavens and the earth. Creation displays his glory and calls for stewardship. Worship the Creator, not the created. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","apologetics"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about creation. Mark what God promises and what he asks.",
      talk: "Where does creation show up in your life this week? What would trust look like?",
      pray: "Ask God for help with creation, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about creation?",
                  answer: "Scripture speaks honestly about creation and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about creation?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "sabbath-rest",
    name: "Sabbath Rest",
    title: "Bible Verses About Sabbath Rest",
    answerSummary:
      "Sabbath rest trusts God’s provision enough to stop. Christ fulfills rest and invites weary souls. Practice stopping so work remains gift, not master. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about sabbath rest. Mark what God promises and what he asks.",
      talk: "Where does sabbath rest show up in your life this week? What would trust look like?",
      pray: "Ask God for help with sabbath rest, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about sabbath rest?",
                  answer: "Scripture speaks honestly about sabbath rest and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about sabbath rest?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "marriage-love",
    name: "Marriage Love",
    title: "Bible Verses About Marriage Love",
    answerSummary:
      "Marriage love is covenant faithfulness that mirrors Christ and the church. It is patient, kind, and persevering. Keep investing affection, prayer, and honesty. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about marriage love. Mark what God promises and what he asks.",
      talk: "Where does marriage love show up in your life this week? What would trust look like?",
      pray: "Ask God for help with marriage love, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about marriage love?",
                  answer: "Scripture speaks honestly about marriage love and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about marriage love?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "parenting-teens",
    name: "Parenting Teens",
    title: "Bible Verses About Parenting Teens",
    answerSummary:
      "Parenting teens needs patience, clear truth, and warm presence. Proverbs and Ephesians guide discipline without provocation. Keep the gospel central as independence grows. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about parenting teens. Mark what God promises and what he asks.",
      talk: "Where does parenting teens show up in your life this week? What would trust look like?",
      pray: "Ask God for help with parenting teens, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about parenting teens?",
                  answer: "Scripture speaks honestly about parenting teens and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about parenting teens?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "workplace",
    name: "Workplace",
    title: "Bible Verses About Workplace",
    answerSummary:
      "The workplace is a mission field for integrity and kindness. Work heartily as for the Lord. Let speech and excellence adorn the gospel among coworkers. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("colossians", 3, 23),
      v("proverbs", 16, 3),
      v("ecclesiastes", 9, 10),
      v("proverbs", 14, 23),
      v("2-thessalonians", 3, 10),
      v("ephesians", 2, 10),
      v("proverbs", 12, 11),
      v("genesis", 2, 15),
      v("1-corinthians", 10, 31),
      v("proverbs", 22, 29),
      v("psalms", 90, 17),
      v("ephesians", 4, 28),
    ],
    reflection: {
      read: "Read the key verses about workplace. Mark what God promises and what he asks.",
      talk: "Where does workplace show up in your life this week? What would trust look like?",
      pray: "Ask God for help with workplace, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about workplace?",
                  answer: "Scripture speaks honestly about workplace and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about workplace?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "leadership-home",
    name: "Leadership at Home",
    title: "Bible Verses About Leadership at Home",
    answerSummary:
      "Home leadership means responsibility, gentleness, and shared prayer. Husbands and parents shepherd without harshness. Christlike authority protects and serves. Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about leadership at home. Mark what God promises and what he asks.",
      talk: "Where does leadership at home show up in your life this week? What would trust look like?",
      pray: "Ask God for help with leadership at home, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about leadership at home?",
                  answer: "Scripture speaks honestly about leadership at home and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about leadership at home?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "spiritual-dryness",
    name: "Spiritual Dryness",
    title: "Bible Verses About Spiritual Dryness",
    answerSummary:
      "Dry seasons still belong to God. The Psalms teach honest thirst. Keep ordinary means of grace—word, prayer, fellowship—while you wait for renewed joy. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about spiritual dryness. Mark what God promises and what he asks.",
      talk: "Where does spiritual dryness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with spiritual dryness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about spiritual dryness?",
                  answer: "Scripture speaks honestly about spiritual dryness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about spiritual dryness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "revival",
    name: "Revival",
    title: "Bible Verses About Revival",
    answerSummary:
      "Revival is God awakening his people to repentance and fresh love. Pray for soft hearts and bold witness. Begin with personal repentance and public faithfulness. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","god-holy-spirit"],
    verses: [
      v("john", 14, 26),
      v("acts", 1, 8),
      v("galatians", 5, 22, 23),
      v("romans", 8, 26),
      v("ephesians", 1, 13, 14),
      v("john", 16, 13),
      v("acts", 2, 38),
      v("1-corinthians", 12, 4, 7),
      v("romans", 8, 14),
      v("2-timothy", 1, 14),
      v("ephesians", 5, 18),
      v("john", 3, 5, 6),
    ],
    reflection: {
      read: "Read the key verses about revival. Mark what God promises and what he asks.",
      talk: "Where does revival show up in your life this week? What would trust look like?",
      pray: "Ask God for help with revival, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about revival?",
                  answer: "Scripture speaks honestly about revival and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about revival?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "repentance-prayer",
    name: "Repentance Prayer",
    title: "Bible Verses About Repentance Prayer",
    answerSummary:
      "Repentance prayers confess specifically and receive mercy. Psalm 51 models clean-heart requests. God is faithful to forgive and cleanse. Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","salvation"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about repentance prayer. Mark what God promises and what he asks.",
      talk: "Where does repentance prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with repentance prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about repentance prayer?",
                  answer: "Scripture speaks honestly about repentance prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about repentance prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "intercession",
    name: "Intercession",
    title: "Bible Verses About Intercession",
    answerSummary:
      "Intercession carries others to God in prayer. Jesus ever lives to intercede. Join him by naming people and needs with faith and persistence. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about intercession. Mark what God promises and what he asks.",
      talk: "Where does intercession show up in your life this week? What would trust look like?",
      pray: "Ask God for help with intercession, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about intercession?",
                  answer: "Scripture speaks honestly about intercession and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about intercession?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "worship-songs",
    name: "Worship Songs",
    title: "Bible Verses About Worship Songs",
    answerSummary:
      "Songs teach and admonish with thankfulness. Scripture-filled worship shapes memory and affection. Sing to the Lord a new song with the church. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about worship songs. Mark what God promises and what he asks.",
      talk: "Where does worship songs show up in your life this week? What would trust look like?",
      pray: "Ask God for help with worship songs, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about worship songs?",
                  answer: "Scripture speaks honestly about worship songs and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about worship songs?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "bible-reading",
    name: "Bible Reading",
    title: "Bible Verses About Bible Reading",
    answerSummary:
      "Faith comes by hearing the word of Christ. Daily Bible reading feeds souls. Read in context, ask good questions, and obey what you see. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","new-christians"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about bible reading. Mark what God promises and what he asks.",
      talk: "Where does bible reading show up in your life this week? What would trust look like?",
      pray: "Ask God for help with bible reading, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about bible reading?",
                  answer: "Scripture speaks honestly about bible reading and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about bible reading?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "memorizing-scripture",
    name: "Memorizing Scripture",
    title: "Bible Verses About Memorizing Scripture",
    answerSummary:
      "Store up God’s word in your heart to resist sin and encourage others. Memorization is love that lingers. Start with short verses and review often. Scripture invites trust, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["the-bible","christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about memorizing scripture. Mark what God promises and what he asks.",
      talk: "Where does memorizing scripture show up in your life this week? What would trust look like?",
      pray: "Ask God for help with memorizing scripture, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about memorizing scripture?",
                  answer: "Scripture speaks honestly about memorizing scripture and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about memorizing scripture?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "family-worship",
    name: "Family Worship",
    title: "Bible Verses About Family Worship",
    answerSummary:
      "Family worship can be simple: read, talk, and pray. Deuteronomy calls for words on hearts at home. Short and consistent beats rare and impressive. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","the-bible"],
    verses: [
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("deuteronomy", 6, 6, 7),
      v("psalms", 127, 3),
      v("colossians", 3, 18, 21),
      v("joshua", 24, 15),
      v("proverbs", 1, 8),
      v("1-timothy", 5, 8),
      v("genesis", 2, 24),
      v("psalms", 128, 1, 4),
      v("exodus", 20, 12),
      v("malachi", 4, 6),
    ],
    reflection: {
      read: "Read the key verses about family worship. Mark what God promises and what he asks.",
      talk: "Where does family worship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with family worship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about family worship?",
                  answer: "Scripture speaks honestly about family worship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about family worship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "christian-friendship",
    name: "Christian Friendship",
    title: "Bible Verses About Christian Friendship",
    answerSummary:
      "Christian friendship sharpens faith and bears burdens. Spur one another to love and good works. Choose friends who help you follow Jesus. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups","relationships-family"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about christian friendship. Mark what God promises and what he asks.",
      talk: "Where does christian friendship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with christian friendship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about christian friendship?",
                  answer: "Scripture speaks honestly about christian friendship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about christian friendship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "accountability",
    name: "Accountability",
    title: "Bible Verses About Accountability",
    answerSummary:
      "Accountability is loving truth-telling in trusted relationships. Confess sins and invite follow-up. Grace makes honesty safer than hiding. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups","christian-living"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about accountability. Mark what God promises and what he asks.",
      talk: "Where does accountability show up in your life this week? What would trust look like?",
      pray: "Ask God for help with accountability, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about accountability?",
                  answer: "Scripture speaks honestly about accountability and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about accountability?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "mentorship",
    name: "Mentorship",
    title: "Bible Verses About Mentorship",
    answerSummary:
      "Older believers teach younger ones by life and word. Paul mentored Timothy. Look for someone to learn from and someone to encourage. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["new-christians","bible-study-groups"],
    verses: [
      v("1-timothy", 3, 1, 2),
      v("proverbs", 11, 14),
      v("mark", 10, 42, 45),
      v("1-peter", 5, 2, 3),
      v("exodus", 18, 21),
      v("joshua", 1, 7),
      v("proverbs", 16, 12),
      v("titus", 1, 7, 9),
      v("matthew", 20, 26),
      v("hebrews", 13, 17),
      v("proverbs", 29, 2),
      v("2-timothy", 2, 2),
    ],
    reflection: {
      read: "Read the key verses about mentorship. Mark what God promises and what he asks.",
      talk: "Where does mentorship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with mentorship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about mentorship?",
                  answer: "Scripture speaks honestly about mentorship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about mentorship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "hospitality-home",
    name: "Home Hospitality",
    title: "Bible Verses About Home Hospitality",
    answerSummary:
      "Open your home as a gospel outpost. Share meals, listen well, and pray. Imperfection is welcome; presence matters more than presentation. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups","christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("john", 13, 34, 35),
      v("1-john", 4, 7, 8),
      v("romans", 5, 8),
      v("john", 3, 16),
      v("ephesians", 4, 2),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("matthew", 22, 37, 39),
      v("romans", 12, 9, 10),
      v("galatians", 5, 22),
      v("1-john", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about home hospitality. Mark what God promises and what he asks.",
      talk: "Where does home hospitality show up in your life this week? What would trust look like?",
      pray: "Ask God for help with home hospitality, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about home hospitality?",
                  answer: "Scripture speaks honestly about home hospitality and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about home hospitality?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "caregiving",
    name: "Caregiving",
    title: "Bible Verses About Caregiving",
    answerSummary:
      "Caregivers reflect God’s compassion in tiring work. Scripture honors those who serve the weak. Ask for help and receive care yourself. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["relationships-family","christian-living"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about caregiving. Mark what God promises and what he asks.",
      talk: "Where does caregiving show up in your life this week? What would trust look like?",
      pray: "Ask God for help with caregiving, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about caregiving?",
                  answer: "Scripture speaks honestly about caregiving and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about caregiving?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "chronic-illness",
    name: "Chronic Illness",
    title: "Bible Verses About Chronic Illness",
    answerSummary:
      "Chronic illness invites lament and dependent trust. God’s grace is sufficient in weakness. The church should carry sufferers with practical love. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about chronic illness. Mark what God promises and what he asks.",
      talk: "Where does chronic illness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with chronic illness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about chronic illness?",
                  answer: "Scripture speaks honestly about chronic illness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about chronic illness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "disability",
    name: "Disability",
    title: "Bible Verses About Disability",
    answerSummary:
      "Every person bears God’s image. The body of Christ needs every member. Honor dignity, pursue inclusion, and remember Jesus’ care for the overlooked. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about disability. Mark what God promises and what he asks.",
      talk: "Where does disability show up in your life this week? What would trust look like?",
      pray: "Ask God for help with disability, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about disability?",
                  answer: "Scripture speaks honestly about disability and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about disability?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "grief-hope",
    name: "Grief and Hope",
    title: "Bible Verses About Grief and Hope",
    answerSummary:
      "Christians grieve with hope because Jesus rose. Tears are welcome; despair need not reign. Comfort others with the comfort you receive. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","christian-living"],
    verses: [
      v("psalms", 23, 4),
      v("psalms", 34, 18),
      v("psalms", 46, 1),
      v("isaiah", 41, 10),
      v("matthew", 11, 28, 30),
      v("2-corinthians", 1, 3, 4),
      v("john", 14, 27),
      v("romans", 8, 38, 39),
      v("psalms", 119, 50),
      v("1-peter", 5, 7),
      v("isaiah", 40, 1),
      v("psalms", 94, 19),
    ],
    reflection: {
      read: "Read the key verses about grief and hope. Mark what God promises and what he asks.",
      talk: "Where does grief and hope show up in your life this week? What would trust look like?",
      pray: "Ask God for help with grief and hope, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about grief and hope?",
                  answer: "Scripture speaks honestly about grief and hope and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about grief and hope?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "fear-of-god",
    name: "Fear of God",
    title: "Bible Verses About Fear of God",
    answerSummary:
      "The fear of the Lord is the beginning of wisdom—reverent awe, not cringing terror for those in Christ. It produces humility and obedience. Scripture invites trust, prayer, and Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","the-bible"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about fear of god. Mark what God promises and what he asks.",
      talk: "Where does fear of god show up in your life this week? What would trust look like?",
      pray: "Ask God for help with fear of god, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about fear of god?",
                  answer: "Scripture speaks honestly about fear of god and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about fear of god?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "courage-faith",
    name: "Courage and Faith",
    title: "Bible Verses About Courage and Faith",
    answerSummary:
      "Courage acts while trusting God amid fear. Be strong and courageous; the Lord is with you. Faith looks at God’s presence more than threats. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about courage and faith. Mark what God promises and what he asks.",
      talk: "Where does courage and faith show up in your life this week? What would trust look like?",
      pray: "Ask God for help with courage and faith, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about courage and faith?",
                  answer: "Scripture speaks honestly about courage and faith and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about courage and faith?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "hope-suffering",
    name: "Hope in Suffering",
    title: "Bible Verses About Hope in Suffering",
    answerSummary:
      "Suffering produces endurance and character and hope. Hope does not put us to shame. Lift eyes to the glory coming with Jesus. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","end-times-eternity"],
    verses: [
      v("romans", 5, 3, 5),
      v("james", 1, 2, 4),
      v("2-corinthians", 4, 16, 18),
      v("1-peter", 4, 12, 13),
      v("romans", 8, 18),
      v("psalms", 34, 19),
      v("john", 16, 33),
      v("2-timothy", 3, 12),
      v("1-peter", 5, 10),
      v("isaiah", 43, 2),
      v("psalms", 119, 71),
      v("hebrews", 12, 11),
    ],
    reflection: {
      read: "Read the key verses about hope in suffering. Mark what God promises and what he asks.",
      talk: "Where does hope in suffering show up in your life this week? What would trust look like?",
      pray: "Ask God for help with hope in suffering, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about hope in suffering?",
                  answer: "Scripture speaks honestly about hope in suffering and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about hope in suffering?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "peace-anxiety",
    name: "Peace for Anxiety",
    title: "Bible Verses About Peace for Anxiety",
    answerSummary:
      "God’s peace surpasses understanding and guards hearts. Bring anxieties to him with thanksgiving. Practice trust in community, not alone. Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("psalms", 29, 11),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("2-thessalonians", 3, 16),
      v("numbers", 6, 24, 26),
      v("psalms", 4, 8),
      v("ephesians", 2, 14),
    ],
    reflection: {
      read: "Read the key verses about peace for anxiety. Mark what God promises and what he asks.",
      talk: "Where does peace for anxiety show up in your life this week? What would trust look like?",
      pray: "Ask God for help with peace for anxiety, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about peace for anxiety?",
                  answer: "Scripture speaks honestly about peace for anxiety and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about peace for anxiety?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "trust-god",
    name: "Trusting God",
    title: "Bible Verses About Trusting God",
    answerSummary:
      "Trust in the Lord with all your heart. Lean not on your own understanding. Acknowledge him, and he will make paths straight. Scripture invites trust, prayer, and faithful Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8, 9),
      v("2-corinthians", 5, 7),
      v("mark", 9, 23),
      v("matthew", 17, 20),
      v("romans", 1, 17),
      v("galatians", 2, 20),
      v("james", 2, 17),
      v("hebrews", 12, 2),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read the key verses about trusting god. Mark what God promises and what he asks.",
      talk: "Where does trusting god show up in your life this week? What would trust look like?",
      pray: "Ask God for help with trusting god, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about trusting god?",
                  answer: "Scripture speaks honestly about trusting god and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about trusting god?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "gods-faithfulness",
    name: "God's Faithfulness",
    title: "Bible Verses About God's Faithfulness",
    answerSummary:
      "Great is God’s faithfulness—new every morning. He keeps covenant forever. Remember past mercies to fuel present trust. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","salvation"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about god's faithfulness. Mark what God promises and what he asks.",
      talk: "Where does god's faithfulness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with god's faithfulness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about god's faithfulness?",
                  answer: "Scripture speaks honestly about god's faithfulness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about god's faithfulness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "new-mercies",
    name: "New Mercies",
    title: "Bible Verses About New Mercies",
    answerSummary:
      "Mercies are new every morning. Yesterday’s failure does not cancel today’s grace. Begin again with confession and hope. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about new mercies. Mark what God promises and what he asks.",
      talk: "Where does new mercies show up in your life this week? What would trust look like?",
      pray: "Ask God for help with new mercies, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about new mercies?",
                  answer: "Scripture speaks honestly about new mercies and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about new mercies?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "psalms-prayer",
    name: "Praying the Psalms",
    title: "Bible Verses About Praying the Psalms",
    answerSummary:
      "The Psalms give words for every emotion before God. Pray them aloud. Let inspired prayers tutor your own. Scripture Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","the-bible"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about praying the psalms. Mark what God promises and what he asks.",
      talk: "Where does praying the psalms show up in your life this week? What would trust look like?",
      pray: "Ask God for help with praying the psalms, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about praying the psalms?",
                  answer: "Scripture speaks honestly about praying the psalms and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about praying the psalms?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "lords-prayer",
    name: "Lord's Prayer",
    title: "Bible Verses About Lord's Prayer",
    answerSummary:
      "Jesus taught his disciples to pray: Father, kingdom, provision, forgiveness, deliverance. Use it as pattern and petition. It keeps prayer God-centered. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","jesus-christ"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about lord's prayer. Mark what God promises and what he asks.",
      talk: "Where does lord's prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with lord's prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about lord's prayer?",
                  answer: "Scripture speaks honestly about lord's prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about lord's prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "fasting-prayer",
    name: "Fasting and Prayer",
    title: "Bible Verses About Fasting and Prayer",
    answerSummary:
      "Fasting and prayer together seek God with focused hunger. Humble yourself and ask. Let the physical reminder push spiritual dependence. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about fasting and prayer. Mark what God promises and what he asks.",
      talk: "Where does fasting and prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with fasting and prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about fasting and prayer?",
                  answer: "Scripture speaks honestly about fasting and prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about fasting and prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "worship-life",
    name: "Life of Worship",
    title: "Bible Verses About Life of Worship",
    answerSummary:
      "Present your bodies as living sacrifices. Worship is all-of-life allegiance. Sunday praise and Monday faithfulness belong together. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together. Let the church help you practice what Scripture teaches in ordinary, steady ways this week.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("psalms", 95, 1, 6),
      v("john", 4, 23, 24),
      v("romans", 12, 1),
      v("psalms", 100, 1, 4),
      v("hebrews", 13, 15),
      v("psalms", 150, 6),
      v("revelation", 4, 11),
      v("psalms", 29, 2),
      v("colossians", 3, 16),
      v("psalms", 96, 9),
      v("isaiah", 6, 3),
      v("matthew", 4, 10),
    ],
    reflection: {
      read: "Read the key verses about life of worship. Mark what God promises and what he asks.",
      talk: "Where does life of worship show up in your life this week? What would trust look like?",
      pray: "Ask God for help with life of worship, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about life of worship?",
                  answer: "Scripture speaks honestly about life of worship and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about life of worship?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "holy-living",
    name: "Holy Living",
    title: "Bible Verses About Holy Living",
    answerSummary:
      "Holy living matches talk with walk. Grace trains us to renounce ungodliness. Pursue purity, love, and good works as God’s people. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","new-christians"],
    verses: [
      v("john", 1, 1),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("acts", 4, 12),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
      v("revelation", 1, 17, 18),
    ],
    reflection: {
      read: "Read the key verses about holy living. Mark what God promises and what he asks.",
      talk: "Where does holy living show up in your life this week? What would trust look like?",
      pray: "Ask God for help with holy living, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about holy living?",
                  answer: "Scripture speaks honestly about holy living and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about holy living?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "overcoming-fear",
    name: "Overcoming Fear",
    title: "Bible Verses About Overcoming Fear",
    answerSummary:
      "Perfect love casts out fear. God has not given a spirit of fear but of power, love, and self-control. Face threats with God’s presence in view. Scripture invites Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer","christian-living"],
    verses: [
      v("isaiah", 40, 31),
      v("philippians", 4, 13),
      v("ephesians", 6, 10),
      v("psalms", 28, 7),
      v("joshua", 1, 9),
      v("2-timothy", 1, 7),
      v("psalms", 46, 1),
      v("nehemiah", 8, 10),
      v("exodus", 15, 2),
      v("isaiah", 41, 10),
      v("psalms", 18, 2),
      v("ephesians", 3, 16),
    ],
    reflection: {
      read: "Read the key verses about overcoming fear. Mark what God promises and what he asks.",
      talk: "Where does overcoming fear show up in your life this week? What would trust look like?",
      pray: "Ask God for help with overcoming fear, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about overcoming fear?",
                  answer: "Scripture speaks honestly about overcoming fear and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about overcoming fear?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "financial-peace",
    name: "Financial Peace",
    title: "Bible Verses About Financial Peace",
    answerSummary:
      "Financial peace grows from contentment, diligence, generosity, and trust. Owe no one anything except love where possible. Seek first the kingdom. Scripture invites trust, prayer, and faithful obedience Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living"],
    verses: [
      v("matthew", 6, 19, 21),
      v("proverbs", 3, 9, 10),
      v("1-timothy", 6, 10),
      v("hebrews", 13, 5),
      v("malachi", 3, 10),
      v("luke", 6, 38),
      v("2-corinthians", 9, 7),
      v("proverbs", 11, 24, 25),
      v("matthew", 6, 24),
      v("philippians", 4, 19),
      v("proverbs", 22, 7),
      v("acts", 20, 35),
    ],
    reflection: {
      read: "Read the key verses about financial peace. Mark what God promises and what he asks.",
      talk: "Where does financial peace show up in your life this week? What would trust look like?",
      pray: "Ask God for help with financial peace, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about financial peace?",
                  answer: "Scripture speaks honestly about financial peace and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about financial peace?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "wise-counsel",
    name: "Wise Counsel",
    title: "Bible Verses About Wise Counsel",
    answerSummary:
      "Plans fail for lack of counsel. Invite trusted believers to speak into decisions. Humility that asks for help is strength. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","relationships-family"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 4, 7),
      v("colossians", 2, 3),
      v("psalms", 111, 10),
      v("proverbs", 2, 6),
      v("ecclesiastes", 12, 13),
      v("proverbs", 16, 16),
      v("job", 28, 28),
      v("proverbs", 1, 7),
      v("ephesians", 5, 15, 17),
    ],
    reflection: {
      read: "Read the key verses about wise counsel. Mark what God promises and what he asks.",
      talk: "Where does wise counsel show up in your life this week? What would trust look like?",
      pray: "Ask God for help with wise counsel, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about wise counsel?",
                  answer: "Scripture speaks honestly about wise counsel and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about wise counsel?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "patience-waiting",
    name: "Patience in Waiting",
    title: "Bible Verses About Patience in Waiting",
    answerSummary:
      "Patience waits without resentful control. Fruit of the Spirit includes patience. Trust God’s timing while doing the next right thing. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["christian-living","prayer"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about patience in waiting. Mark what God promises and what he asks.",
      talk: "Where does patience in waiting show up in your life this week? What would trust look like?",
      pray: "Ask God for help with patience in waiting, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about patience in waiting?",
                  answer: "Scripture speaks honestly about patience in waiting and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about patience in waiting?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "courageous-prayer",
    name: "Courageous Prayer",
    title: "Bible Verses About Courageous Prayer",
    answerSummary:
      "The early church prayed for boldness and was filled with the Spirit. Ask big prayers aligned with God’s word. Courage grows on your knees. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["prayer"],
    verses: [
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 17),
      v("matthew", 6, 9, 13),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("psalms", 145, 18),
      v("matthew", 7, 7),
      v("1-john", 5, 14),
      v("romans", 8, 26),
      v("colossians", 4, 2),
      v("luke", 18, 1),
      v("psalms", 55, 17),
    ],
    reflection: {
      read: "Read the key verses about courageous prayer. Mark what God promises and what he asks.",
      talk: "Where does courageous prayer show up in your life this week? What would trust look like?",
      pray: "Ask God for help with courageous prayer, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about courageous prayer?",
                  answer: "Scripture speaks honestly about courageous prayer and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about courageous prayer?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "healing-forgiveness",
    name: "Healing and Forgiveness",
    title: "Bible Verses About Healing and Forgiveness",
    answerSummary:
      "Spiritual healing and relational healing often travel with forgiveness. Confess, release debts, and receive mercy. Jesus still makes people whole. Scripture invites trust, prayer, and faithful obedience with Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["salvation","christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("matthew", 18, 21, 22),
      v("micah", 7, 18, 19),
      v("acts", 3, 19),
      v("luke", 23, 34),
      v("hebrews", 8, 12),
    ],
    reflection: {
      read: "Read the key verses about healing and forgiveness. Mark what God promises and what he asks.",
      talk: "Where does healing and forgiveness show up in your life this week? What would trust look like?",
      pray: "Ask God for help with healing and forgiveness, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about healing and forgiveness?",
                  answer: "Scripture speaks honestly about healing and forgiveness and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about healing and forgiveness?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  },
  {
    slug: "hope-future",
    name: "Hope for the Future",
    title: "Bible Verses About Hope for the Future",
    answerSummary:
      "A future and a hope belong to those who trust God. Ultimate hope is Christ himself. Plan faithfully and rest in his sovereign care. Scripture invites trust, prayer, Read these verses in context with a friend, talk about what you notice, and pray them back to God together.",
    relatedChristianitySlugs: ["how-can-i-find-hope","how-do-i-pray"],
    relatedTopicHubs: ["end-times-eternity","christian-living"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 5),
      v("jeremiah", 29, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 22, 23),
      v("psalms", 42, 11),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("colossians", 1, 27),
      v("psalms", 71, 5),
      v("titus", 2, 13),
    ],
    reflection: {
      read: "Read the key verses about hope for the future. Mark what God promises and what he asks.",
      talk: "Where does hope for the future show up in your life this week? What would trust look like?",
      pray: "Ask God for help with hope for the future, and thank him for one clear gift today.",
    },
    faqs: [
            {
                  question: "What does the Bible say about hope for the future?",
                  answer: "Scripture speaks honestly about hope for the future and points people to God’s character, Christ’s work, and Spirit-empowered obedience."
            },
            {
                  question: "Where should I start reading about hope for the future?",
                  answer: "Begin with the verses on this page, then read the surrounding chapters for context. Talk and pray with a trusted friend or Bible group."
            }
      ],
  }
];
