export type VerseRef = {
  bookSlug: string;
  chapter: number;
  verse: number;
  endVerse?: number;
};

export type VerseTopic = {
  slug: string;
  name: string;
  title: string;
  answerSummary: string;
  relatedChristianitySlugs: string[];
  relatedTopicHubs: string[];
  verses: VerseRef[];
  reflection: { read: string; talk: string; pray: string };
  faqs: { question: string; answer: string }[];
};

export const VERSE_TOPICS_HUB_PATH = "/bible/verses";

export function verseTopicPath(slug: string) {
  return `${VERSE_TOPICS_HUB_PATH}/${slug}`;
}

export function getVerseTopic(slug: string) {
  return VERSE_TOPICS.find((topic) => topic.slug === slug);
}

const v = (bookSlug: string, chapter: number, verse: number, endVerse?: number): VerseRef => ({
  bookSlug,
  chapter,
  verse,
  ...(endVerse ? { endVerse } : {}),
});

export const VERSE_TOPICS: VerseTopic[] = [
  {
    slug: "anxiety",
    name: "Anxiety",
    title: "Bible Verses About Anxiety",
    answerSummary:
      "The Bible invites anxious people to bring every worry to God in prayer, with thanksgiving. It promises a peace that guards hearts and minds in Christ, and it reminds us that God cares for us. Casting cares on him does not erase hard days, but it replaces lonely fear with trust.",
    relatedChristianitySlugs: ["how-do-i-pray", "does-god-hear-my-prayers", "how-can-i-find-hope"],
    relatedTopicHubs: ["prayer", "christian-living"],
    verses: [
      v("philippians", 4, 6, 7),
      v("1-peter", 5, 7),
      v("matthew", 6, 25, 27),
      v("matthew", 6, 34),
      v("psalms", 55, 22),
      v("psalms", 94, 19),
      v("isaiah", 41, 10),
      v("john", 14, 27),
      v("psalms", 56, 3),
      v("proverbs", 12, 25),
      v("2-timothy", 1, 7),
      v("psalms", 34, 4),
    ],
    reflection: {
      read: "Read Philippians 4:4–9 slowly. Circle every word that describes what to do with anxiety and what God promises.",
      talk: "Which worry keeps returning for you? What would it look like to hand that specific care to God this week?",
      pray: "Ask God for his peace over the situation you named, and thank him for one gift you can see today.",
    },
    faqs: [
      {
        question: "Does trusting God mean my anxiety will disappear?",
        answer:
          "Not always right away. Scripture calls us to bring worries to God again and again. Many people also need trusted friends or professional help alongside prayer.",
      },
      {
        question: "What Bible verse is most often shared for anxiety?",
        answer: "Philippians 4:6–7 is one of the clearest: pray about everything, and God’s peace will guard your heart and mind in Christ Jesus.",
      },
    ],
  },
  {
    slug: "hope",
    name: "Hope",
    title: "Bible Verses About Hope",
    answerSummary:
      "Biblical hope is confident expectation in God, not wishful thinking. Scripture ties hope to God’s character, the resurrection of Jesus, and a future without tears. Hope grows as we remember God’s promises, keep praying, and wait on him with other believers.",
    relatedChristianitySlugs: ["how-can-i-find-hope", "what-happens-after-we-die", "did-jesus-rise-from-the-dead"],
    relatedTopicHubs: ["christian-living", "end-times-eternity"],
    verses: [
      v("romans", 15, 13),
      v("romans", 5, 3, 5),
      v("jeremiah", 29, 11),
      v("psalms", 42, 11),
      v("hebrews", 6, 19),
      v("1-peter", 1, 3),
      v("lamentations", 3, 21, 23),
      v("isaiah", 40, 31),
      v("romans", 8, 24, 25),
      v("psalms", 71, 5),
      v("colossians", 1, 27),
      v("psalms", 130, 5),
    ],
    reflection: {
      read: "Read Romans 15:13 and 1 Peter 1:3. Notice where hope comes from and what it is rooted in.",
      talk: "Where have you been hoping in outcomes instead of in God himself?",
      pray: "Ask the God of hope to fill your group with joy and peace as you trust him.",
    },
    faqs: [
      {
        question: "What is the difference between hope and optimism?",
        answer:
          "Optimism expects things to go well. Christian hope trusts God even when things do not go well, because Jesus rose and God keeps his word.",
      },
      {
        question: "Where should I start reading about hope?",
        answer: "Romans 5 and 1 Peter 1 are strong starting places. Psalm 42 also gives honest language for a thirsty soul.",
      },
    ],
  },
  {
    slug: "forgiveness",
    name: "Forgiveness",
    title: "Bible Verses About Forgiveness",
    answerSummary:
      "The Bible says God forgives those who turn to him through Jesus, and he calls his people to forgive others as they have been forgiven. Forgiveness is costly, honest about sin, and free to the repentant. It does not erase every earthly consequence, but it opens the door to peace with God.",
    relatedChristianitySlugs: ["can-god-forgive-me", "how-can-i-be-saved", "what-is-the-gospel"],
    relatedTopicHubs: ["salvation", "christian-living"],
    verses: [
      v("1-john", 1, 9),
      v("ephesians", 4, 32),
      v("matthew", 6, 14, 15),
      v("colossians", 3, 13),
      v("psalms", 103, 10, 12),
      v("isaiah", 1, 18),
      v("luke", 6, 37),
      v("acts", 3, 19),
      v("matthew", 18, 21, 22),
      v("hebrews", 8, 12),
      v("micah", 7, 18, 19),
      v("luke", 23, 34),
    ],
    reflection: {
      read: "Read 1 John 1:5–10 and Ephesians 4:31–32. Mark what God does and what he asks of us.",
      talk: "Is there someone you need to forgive, or a sin you need to confess to God?",
      pray: "Thank Jesus for the cross, and ask for help to release bitterness or receive mercy.",
    },
    faqs: [
      {
        question: "Does God forgive every sin?",
        answer:
          "Scripture promises forgiveness to those who confess and trust Jesus. No sin is too dark for his mercy, and no one earns it by being good enough first.",
      },
      {
        question: "Do I have to forgive someone who is not sorry?",
        answer:
          "Jesus calls his followers to forgive as they have been forgiven. That can be a process, and it does not mean trusting an unsafe person again without wisdom.",
      },
    ],
  },
  {
    slug: "healing",
    name: "Healing",
    title: "Bible Verses About Healing",
    answerSummary:
      "The Bible shows God as a healer of bodies, minds, and relationships, and Jesus healed many who came to him. Scripture also teaches that not every illness ends in this life, yet God walks with the suffering and promises a future without pain. Prayer for healing belongs alongside wise care and community.",
    relatedChristianitySlugs: ["why-does-god-allow-suffering", "how-do-i-pray", "how-can-i-find-hope"],
    relatedTopicHubs: ["prayer", "christian-living"],
    verses: [
      v("james", 5, 14, 15),
      v("psalms", 147, 3),
      v("isaiah", 53, 5),
      v("jeremiah", 17, 14),
      v("psalms", 103, 2, 3),
      v("exodus", 15, 26),
      v("matthew", 9, 35),
      v("1-peter", 2, 24),
      v("psalms", 30, 2),
      v("3-john", 1, 2),
      v("mark", 5, 34),
      v("revelation", 21, 4),
    ],
    reflection: {
      read: "Read James 5:13–16. Notice how prayer, honesty, and the church body work together.",
      talk: "Where do you need healing—body, heart, or a broken relationship?",
      pray: "Pray for one another by name, and ask God for wisdom about next steps of care.",
    },
    faqs: [
      {
        question: "Should Christians only pray and skip medical help?",
        answer:
          "No. The Bible values prayer and also ordinary means of care. Seeking doctors and counselors can be part of trusting God with your body and mind.",
      },
      {
        question: "What if God does not heal me the way I ask?",
        answer:
          "Many faithful people wait. God is still near, and Revelation looks ahead to a day when he wipes away every tear.",
      },
    ],
  },
  {
    slug: "love",
    name: "Love",
    title: "Bible Verses About Love",
    answerSummary:
      "The Bible says God is love, and he showed that love by sending Jesus. Love is patient and kind, seeks the good of others, and fulfills God’s law. Christians are called to love God fully and to love neighbors—and even enemies—because they have first been loved.",
    relatedChristianitySlugs: ["who-is-jesus", "what-is-the-gospel", "how-do-i-follow-jesus"],
    relatedTopicHubs: ["jesus-christ", "christian-living"],
    verses: [
      v("1-corinthians", 13, 4, 7),
      v("1-john", 4, 7, 8),
      v("john", 3, 16),
      v("john", 13, 34, 35),
      v("romans", 5, 8),
      v("matthew", 22, 37, 39),
      v("1-john", 4, 19),
      v("ephesians", 5, 2),
      v("romans", 12, 9, 10),
      v("colossians", 3, 14),
      v("1-peter", 4, 8),
      v("galatians", 5, 22),
    ],
    reflection: {
      read: "Read 1 Corinthians 13:1–7. Replace “love” with your name and ask what needs to change.",
      talk: "Who is hard for you to love right now, and what is one concrete act of kindness you can offer?",
      pray: "Thank God for loving you first, and ask for help to love like Jesus this week.",
    },
    faqs: [
      {
        question: "What is the greatest commandment about love?",
        answer: "Jesus said to love the Lord your God with all your heart, soul, and mind, and to love your neighbor as yourself (Matthew 22:37–39).",
      },
      {
        question: "How did God show his love?",
        answer: "Romans 5:8 says God demonstrates his love in that while we were still sinners, Christ died for us.",
      },
    ],
  },
  {
    slug: "strength",
    name: "Strength",
    title: "Bible Verses About Strength",
    answerSummary:
      "Scripture teaches that real strength often begins with weakness admitted before God. He renews those who wait on him, strengthens the weary, and works through people who depend on him. Strength in the Bible is courage, endurance, and faith—not self-reliance alone.",
    relatedChristianitySlugs: ["how-can-i-find-hope", "how-do-i-grow-as-a-christian", "why-does-god-allow-suffering"],
    relatedTopicHubs: ["christian-living", "prayer"],
    verses: [
      v("philippians", 4, 13),
      v("isaiah", 40, 29, 31),
      v("joshua", 1, 9),
      v("ephesians", 6, 10),
      v("psalms", 46, 1),
      v("2-corinthians", 12, 9, 10),
      v("nehemiah", 8, 10),
      v("psalms", 28, 7),
      v("deuteronomy", 31, 6),
      v("isaiah", 41, 10),
      v("psalms", 18, 1, 2),
      v("exodus", 15, 2),
    ],
    reflection: {
      read: "Read Isaiah 40:28–31 and 2 Corinthians 12:9–10. Compare human strength with God’s power.",
      talk: "Where are you trying to be strong alone? What would depending on God look like today?",
      pray: "Ask God for strength for the specific task or trial in front of you.",
    },
    faqs: [
      {
        question: "What does “I can do all things through Christ” mean?",
        answer:
          "In Philippians 4, Paul is talking about contentment in plenty and in need. Christ strengthens believers to endure, not to chase every personal goal.",
      },
      {
        question: "Where can I find courage in the Bible?",
        answer: "Joshua 1:9 and Deuteronomy 31:6 remind God’s people that he goes with them, so they need not fear.",
      },
    ],
  },
  {
    slug: "marriage",
    name: "Marriage",
    title: "Bible Verses About Marriage",
    answerSummary:
      "The Bible presents marriage as a covenant between a man and a woman, reflecting Christ’s love for the church. Husbands and wives are called to love, honor, faithfulness, and mutual care. Marriage is a gift to treasure, not a tool for selfishness.",
    relatedChristianitySlugs: ["what-does-the-bible-say-about-marriage", "how-should-christians-treat-family", "how-can-i-find-community"],
    relatedTopicHubs: ["relationships-family", "christian-living"],
    verses: [
      v("genesis", 2, 24),
      v("ephesians", 5, 25, 28),
      v("ephesians", 5, 31, 33),
      v("1-corinthians", 13, 4, 7),
      v("colossians", 3, 18, 19),
      v("hebrews", 13, 4),
      v("proverbs", 18, 22),
      v("matthew", 19, 4, 6),
      v("1-peter", 3, 7),
      v("ecclesiastes", 4, 9, 12),
      v("proverbs", 31, 10, 11),
      v("song-of-solomon", 8, 7),
    ],
    reflection: {
      read: "Read Ephesians 5:21–33. Notice how Christ’s love sets the pattern for marriage.",
      talk: "What is one way you can honor your spouse—or prepare your heart for marriage—this week?",
      pray: "Pray for marriages in your group and for faithfulness, kindness, and humility.",
    },
    faqs: [
      {
        question: "What does the Bible say marriage is for?",
        answer:
          "Marriage joins husband and wife as one flesh, provides companionship, and points to Christ’s covenant love for his people.",
      },
      {
        question: "How should spouses treat each other?",
        answer: "With love, respect, faithfulness, and mutual care—looking to Jesus rather than cultural stereotypes.",
      },
    ],
  },
  {
    slug: "prayer",
    name: "Prayer",
    title: "Bible Verses About Prayer",
    answerSummary:
      "Prayer is talking with God—honestly, simply, and often. Jesus taught his followers how to pray, and Scripture invites believers to cast cares on God, give thanks, and ask boldly. God hears, though his answers may come as yes, no, or wait.",
    relatedChristianitySlugs: ["how-do-i-pray", "does-god-hear-my-prayers", "why-join-a-bible-group"],
    relatedTopicHubs: ["prayer", "bible-study-groups"],
    verses: [
      v("matthew", 6, 9, 13),
      v("philippians", 4, 6),
      v("1-thessalonians", 5, 16, 18),
      v("james", 5, 16),
      v("jeremiah", 33, 3),
      v("1-john", 5, 14, 15),
      v("psalms", 145, 18),
      v("luke", 11, 9, 10),
      v("romans", 8, 26),
      v("matthew", 7, 7, 8),
      v("psalms", 34, 17),
      v("colossians", 4, 2),
    ],
    reflection: {
      read: "Read Matthew 6:5–13. Notice what Jesus says to avoid and what he invites you to ask.",
      talk: "What keeps you from praying, and what would a simple daily prayer rhythm look like?",
      pray: "Pray the Lord’s Prayer together slowly, pausing after each line.",
    },
    faqs: [
      {
        question: "Does God hear every prayer?",
        answer:
          "God knows every word. Scripture especially assures those who trust him that he listens and cares, even when the answer is not what they expected.",
      },
      {
        question: "What if I do not know what to say?",
        answer: "Romans 8 says the Spirit helps us in our weakness. Start with honesty: thank you, help me, forgive me, and be with me.",
      },
    ],
  },
  {
    slug: "salvation",
    name: "Salvation",
    title: "Bible Verses About Salvation",
    answerSummary:
      "Salvation is God’s rescue from sin and death through Jesus Christ. It is a gift of grace received by faith, not earned by good works. Those who trust Jesus are forgiven, made new, and given eternal life with God forever.",
    relatedChristianitySlugs: ["how-can-i-be-saved", "what-is-the-gospel", "who-is-jesus"],
    relatedTopicHubs: ["salvation", "jesus-christ"],
    verses: [
      v("ephesians", 2, 8, 9),
      v("romans", 10, 9, 10),
      v("john", 3, 16, 17),
      v("acts", 4, 12),
      v("romans", 6, 23),
      v("titus", 3, 5),
      v("john", 14, 6),
      v("acts", 16, 31),
      v("2-corinthians", 5, 17),
      v("romans", 5, 1),
      v("1-john", 5, 11, 12),
      v("isaiah", 45, 22),
    ],
    reflection: {
      read: "Read Ephesians 2:1–10. Mark what you were, what God did, and how you respond.",
      talk: "In your own words, what is the gospel? Have you trusted Jesus yourself?",
      pray: "Thank God for grace, and ask him to make the good news clear to someone you love.",
    },
    faqs: [
      {
        question: "How can I be saved?",
        answer:
          "Turn from sin and trust Jesus, who died and rose for you. Confess him as Lord and believe God raised him from the dead (Romans 10:9).",
      },
      {
        question: "Is salvation by works?",
        answer: "No. Ephesians 2:8–9 says it is by grace through faith, not by works, so no one can boast.",
      },
    ],
  },
  {
    slug: "peace",
    name: "Peace",
    title: "Bible Verses About Peace",
    answerSummary:
      "The Bible’s peace is more than quiet circumstances. It is wholeness with God through Christ, and a settled heart that trusts him. Jesus gives peace the world cannot give, and he calls his people to live at peace with others as far as it depends on them.",
    relatedChristianitySlugs: ["how-can-i-find-hope", "how-do-i-pray", "what-is-the-gospel"],
    relatedTopicHubs: ["christian-living", "prayer"],
    verses: [
      v("john", 14, 27),
      v("philippians", 4, 7),
      v("isaiah", 26, 3),
      v("romans", 5, 1),
      v("colossians", 3, 15),
      v("matthew", 5, 9),
      v("romans", 12, 18),
      v("psalms", 29, 11),
      v("2-thessalonians", 3, 16),
      v("isaiah", 9, 6),
      v("galatians", 5, 22),
      v("numbers", 6, 24, 26),
    ],
    reflection: {
      read: "Read John 14:27 and Isaiah 26:3. What kind of peace does God offer?",
      talk: "Where is your life restless, and what would trusting God look like there?",
      pray: "Ask Jesus for his peace over your mind, home, and relationships.",
    },
    faqs: [
      {
        question: "What is the peace of God?",
        answer:
          "It is the calm and wholeness God gives to those who belong to Christ—often while problems remain—guarding heart and mind (Philippians 4:7).",
      },
      {
        question: "How do I get peace with God?",
        answer: "Romans 5:1 says we have peace with God through our Lord Jesus Christ, by faith.",
      },
    ],
  },
  {
    slug: "faith",
    name: "Faith",
    title: "Bible Verses About Faith",
    answerSummary:
      "Faith is trusting God and taking him at his word. It is how people receive salvation, and it grows as they hear Scripture and walk with Jesus. Faith is not pretending hard things are easy; it is relying on a faithful God.",
    relatedChristianitySlugs: ["how-can-i-be-saved", "how-do-i-follow-jesus", "is-the-bible-trustworthy"],
    relatedTopicHubs: ["salvation", "the-bible"],
    verses: [
      v("hebrews", 11, 1),
      v("hebrews", 11, 6),
      v("romans", 10, 17),
      v("ephesians", 2, 8),
      v("2-corinthians", 5, 7),
      v("mark", 11, 22, 24),
      v("james", 2, 17),
      v("proverbs", 3, 5, 6),
      v("matthew", 17, 20),
      v("galatians", 2, 20),
      v("romans", 1, 17),
      v("luke", 17, 5),
    ],
    reflection: {
      read: "Read Hebrews 11:1–6. List what faith believes about God.",
      talk: "Where is God inviting you to trust him with a next step?",
      pray: "Pray, “Lord, increase our faith,” and name one area of trust.",
    },
    faqs: [
      {
        question: "What is faith according to the Bible?",
        answer: "Hebrews 11:1 describes faith as assurance of things hoped for and conviction of things not seen—trust rooted in God’s character.",
      },
      {
        question: "How does faith grow?",
        answer: "Romans 10:17 says faith comes by hearing the word of God. Reading Scripture and obeying what you know grows trust.",
      },
    ],
  },
  {
    slug: "fear",
    name: "Fear",
    title: "Bible Verses About Fear",
    answerSummary:
      "The Bible often says “do not fear,” because God is with his people. Fear of the Lord—reverent awe—is wise, but crippling fear of circumstances is met with God’s presence, promises, and perfect love. Scripture gives courage without denying real danger.",
    relatedChristianitySlugs: ["how-can-i-find-hope", "does-god-hear-my-prayers", "who-is-god"],
    relatedTopicHubs: ["christian-living", "god-holy-spirit"],
    verses: [
      v("isaiah", 41, 10),
      v("2-timothy", 1, 7),
      v("joshua", 1, 9),
      v("psalms", 23, 4),
      v("psalms", 27, 1),
      v("1-john", 4, 18),
      v("deuteronomy", 31, 6),
      v("psalms", 56, 3, 4),
      v("isaiah", 43, 1, 2),
      v("matthew", 10, 28, 31),
      v("romans", 8, 15),
      v("psalms", 34, 4),
    ],
    reflection: {
      read: "Read Isaiah 41:10 and Psalm 23. Underline every reason not to fear.",
      talk: "What fear has been loud lately? How does “God is with you” speak to it?",
      pray: "Ask God to replace fear with trust and to be near in the dark valley.",
    },
    faqs: [
      {
        question: "Is fear a sin?",
        answer:
          "Feeling afraid is human. Faith means bringing fear to God rather than letting it rule you. Perfect love casts out fear that torments (1 John 4:18).",
      },
      {
        question: "What does “fear of the Lord” mean?",
        answer: "It means reverent awe and obedience toward God—not panic. It is the beginning of wisdom (Proverbs 9:10).",
      },
    ],
  },
  {
    slug: "grief",
    name: "Grief",
    title: "Bible Verses About Grief",
    answerSummary:
      "The Bible makes room for tears. God is near to the brokenhearted, Jesus wept, and believers grieve with hope because of the resurrection. Scripture does not rush pain away; it points mourners to the God who comforts and will one day wipe every tear.",
    relatedChristianitySlugs: ["why-does-god-allow-suffering", "what-happens-after-we-die", "how-can-i-find-hope"],
    relatedTopicHubs: ["christian-living", "end-times-eternity"],
    verses: [
      v("psalms", 34, 18),
      v("matthew", 5, 4),
      v("revelation", 21, 4),
      v("1-thessalonians", 4, 13, 14),
      v("psalms", 147, 3),
      v("john", 11, 33, 35),
      v("2-corinthians", 1, 3, 4),
      v("psalms", 23, 4),
      v("isaiah", 53, 3, 4),
      v("romans", 8, 18),
      v("psalms", 30, 5),
      v("ecclesiastes", 3, 1, 4),
    ],
    reflection: {
      read: "Read Psalm 34:17–18 and Revelation 21:1–5. Hold present sorrow and future hope together.",
      talk: "What loss are you carrying? How can the group simply be present with you?",
      pray: "Ask God to comfort the grieving and to use your group as gentle companions.",
    },
    faqs: [
      {
        question: "Is it okay for Christians to grieve?",
        answer: "Yes. Jesus wept, and Paul says we grieve—but not without hope, because Jesus rose (1 Thessalonians 4:13–14).",
      },
      {
        question: "How can I comfort a grieving friend?",
        answer: "Show up, listen, avoid quick explanations, and pray. Point gently to God’s nearness and the hope of resurrection.",
      },
    ],
  },
  {
    slug: "wisdom",
    name: "Wisdom",
    title: "Bible Verses About Wisdom",
    answerSummary:
      "Biblical wisdom begins with reverence for God and shows up in humble, skilled living. God gives wisdom to those who ask, and Scripture trains people to discern what is good. Wisdom is more than information—it is walking in God’s ways.",
    relatedChristianitySlugs: ["how-do-i-read-the-bible", "how-do-i-grow-as-a-christian", "where-should-i-start-reading-the-bible"],
    relatedTopicHubs: ["the-bible", "christian-living"],
    verses: [
      v("proverbs", 9, 10),
      v("james", 1, 5),
      v("proverbs", 3, 5, 7),
      v("proverbs", 4, 7),
      v("colossians", 2, 2, 3),
      v("psalms", 111, 10),
      v("ecclesiastes", 7, 12),
      v("james", 3, 17),
      v("proverbs", 2, 6),
      v("ephesians", 5, 15, 17),
      v("proverbs", 16, 16),
      v("job", 28, 28),
    ],
    reflection: {
      read: "Read James 1:5 and Proverbs 3:5–7. Contrast trusting your own insight with asking God.",
      talk: "What decision needs wisdom right now? What does Scripture already say about it?",
      pray: "Ask God for wisdom without doubting his generosity.",
    },
    faqs: [
      {
        question: "How do I get wisdom from God?",
        answer: "James 1:5 says if anyone lacks wisdom, they should ask God, who gives generously. Also keep reading Proverbs and the teachings of Jesus.",
      },
      {
        question: "What is the beginning of wisdom?",
        answer: "The fear of the Lord—reverent awe of God—is the beginning of wisdom (Proverbs 9:10).",
      },
    ],
  },
  {
    slug: "guidance",
    name: "Guidance",
    title: "Bible Verses About Guidance",
    answerSummary:
      "God guides his people through his Word, wise counsel, and the quiet leading of his Spirit. Scripture promises that he directs the paths of those who trust him. Guidance usually looks like faithful next steps more than a detailed map of the whole future.",
    relatedChristianitySlugs: ["how-do-i-pray", "how-do-i-read-the-bible", "what-is-my-purpose-in-life"],
    relatedTopicHubs: ["prayer", "the-bible"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("psalms", 32, 8),
      v("psalms", 119, 105),
      v("isaiah", 30, 21),
      v("james", 1, 5),
      v("psalms", 25, 4, 5),
      v("john", 16, 13),
      v("proverbs", 16, 9),
      v("isaiah", 58, 11),
      v("romans", 12, 2),
      v("psalms", 37, 23),
      v("jeremiah", 10, 23),
    ],
    reflection: {
      read: "Read Psalm 25:4–5 and Proverbs 3:5–6. Notice the connection between trust and direction.",
      talk: "Where do you need guidance? What has God already made clear in Scripture?",
      pray: "Ask God to teach you his ways and to confirm wise next steps.",
    },
    faqs: [
      {
        question: "How does God guide people today?",
        answer:
          "Primarily through Scripture, prayer, godly counsel, and a renewed mind. He rarely bypasses his Word for secret shortcuts.",
      },
      {
        question: "What if I choose wrong?",
        answer: "God’s children can confess, learn, and take the next faithful step. He is a Shepherd, not only a map.",
      },
    ],
  },
  {
    slug: "depression",
    name: "Depression",
    title: "Bible Verses About Depression",
    answerSummary:
      "The Bible records deep sorrow, darkness, and waiting—honest laments from people who still belonged to God. He is near to the crushed in spirit, and hope in Christ outlasts the night. Scripture encourages care, community, and help; it never shames those who struggle.",
    relatedChristianitySlugs: ["how-can-i-find-hope", "why-does-god-allow-suffering", "how-can-i-find-community"],
    relatedTopicHubs: ["christian-living", "prayer"],
    verses: [
      v("psalms", 42, 5),
      v("psalms", 34, 17, 18),
      v("psalms", 40, 1, 2),
      v("matthew", 11, 28, 30),
      v("isaiah", 41, 10),
      v("psalms", 143, 7, 8),
      v("2-corinthians", 1, 3, 4),
      v("psalms", 23, 1, 4),
      v("lamentations", 3, 21, 24),
      v("romans", 8, 38, 39),
      v("psalms", 30, 5),
      v("1-kings", 19, 5, 8),
    ],
    reflection: {
      read: "Read Psalm 42. Notice how the writer talks to his own soul and to God.",
      talk: "What helps you keep going on dark days? Who can you invite into the struggle?",
      pray: "Ask God for light in the darkness and for courage to seek wise help if needed.",
    },
    faqs: [
      {
        question: "Does depression mean I lack faith?",
        answer:
          "No. Many faithful people in Scripture felt despair. Faith means bringing the darkness to God and letting others help carry it.",
      },
      {
        question: "Should I get counseling or medical help?",
        answer:
          "Yes when needed. Prayer and professional care can work together. If you are in crisis, contact local emergency services right away.",
      },
    ],
  },
  {
    slug: "anger",
    name: "Anger",
    title: "Bible Verses About Anger",
    answerSummary:
      "The Bible treats anger seriously. God is slow to anger, and he warns people not to sin in their anger or let bitterness take root. Righteous anger hates injustice; sinful anger wounds people. Scripture calls for quick listening, slow speaking, and ready forgiveness.",
    relatedChristianitySlugs: ["can-god-forgive-me", "how-do-i-follow-jesus", "how-should-christians-treat-family"],
    relatedTopicHubs: ["christian-living", "relationships-family"],
    verses: [
      v("ephesians", 4, 26, 27),
      v("james", 1, 19, 20),
      v("proverbs", 15, 1),
      v("proverbs", 29, 11),
      v("ecclesiastes", 7, 9),
      v("colossians", 3, 8),
      v("psalms", 37, 8),
      v("matthew", 5, 21, 22),
      v("proverbs", 14, 29),
      v("romans", 12, 19),
      v("proverbs", 16, 32),
      v("ephesians", 4, 31, 32),
    ],
    reflection: {
      read: "Read James 1:19–20 and Ephesians 4:26–32. List what to put off and what to put on.",
      talk: "What usually triggers your anger, and what would a wiser response look like?",
      pray: "Confess harsh words, ask for a soft heart, and pray blessing over someone who upset you.",
    },
    faqs: [
      {
        question: "Is all anger sinful?",
        answer:
          "No. God expresses righteous anger against evil. The danger is nursing anger, exploding, or refusing to forgive.",
      },
      {
        question: "How do I deal with anger as a Christian?",
        answer: "Be quick to hear, slow to speak, and slow to anger. Take the grievance to God, seek peace, and put away bitterness.",
      },
    ],
  },
  {
    slug: "patience",
    name: "Patience",
    title: "Bible Verses About Patience",
    answerSummary:
      "Patience is Spirit-grown endurance that waits on God and bears with people. Scripture links patience to love, hope, and trust in God’s timing. It is not passivity; it is steady faithfulness when answers and results feel slow to arrive for us.",
    relatedChristianitySlugs: ["how-do-i-grow-as-a-christian", "how-can-i-find-hope", "why-does-god-allow-suffering"],
    relatedTopicHubs: ["christian-living", "new-christians"],
    verses: [
      v("galatians", 5, 22),
      v("romans", 12, 12),
      v("james", 5, 7, 8),
      v("colossians", 3, 12),
      v("psalms", 37, 7),
      v("ecclesiastes", 7, 8),
      v("romans", 8, 25),
      v("ephesians", 4, 2),
      v("proverbs", 14, 29),
      v("2-peter", 3, 9),
      v("hebrews", 10, 36),
      v("1-corinthians", 13, 4),
    ],
    reflection: {
      read: "Read James 5:7–11. How does the farmer image help you wait?",
      talk: "Where is God asking you to practice patience—with a person, a process, or a prayer?",
      pray: "Ask the Spirit to grow patience in you this week.",
    },
    faqs: [
      {
        question: "Why does God make us wait?",
        answer:
          "Waiting trains trust. God is patient toward people, and he forms character in those who wait for him.",
      },
      {
        question: "Is patience a fruit of the Spirit?",
        answer: "Yes. Galatians 5:22 lists patience (longsuffering) among the Spirit’s fruit in a believer’s life.",
      },
    ],
  },
  {
    slug: "gratitude",
    name: "Gratitude",
    title: "Bible Verses About Gratitude",
    answerSummary:
      "Gratitude is the glad recognition that every good gift comes from God. Scripture calls believers to give thanks in all circumstances, not because every event feels good, but because God is good and present. Thanksgiving guards the heart and fuels joy.",
    relatedChristianitySlugs: ["how-do-i-pray", "how-do-i-grow-as-a-christian", "what-is-my-purpose-in-life"],
    relatedTopicHubs: ["prayer", "christian-living"],
    verses: [
      v("1-thessalonians", 5, 16, 18),
      v("psalms", 100, 4, 5),
      v("colossians", 3, 15, 17),
      v("psalms", 107, 1),
      v("ephesians", 5, 20),
      v("psalms", 118, 24),
      v("philippians", 4, 6),
      v("james", 1, 17),
      v("psalms", 9, 1),
      v("colossians", 2, 6, 7),
      v("psalms", 136, 1),
      v("luke", 17, 15, 16),
    ],
    reflection: {
      read: "Read Psalm 100 and 1 Thessalonians 5:16–18. List reasons to give thanks.",
      talk: "Share three specific gifts from this week that you could thank God for.",
      pray: "Spend several minutes only in thanksgiving—no requests yet.",
    },
    faqs: [
      {
        question: "How can I give thanks in hard times?",
        answer:
          "Thanksgiving does not deny pain. It remembers God’s character, past faithfulness, and future hope while you still ask for help.",
      },
      {
        question: "Why does gratitude matter?",
        answer: "It turns the heart toward God, resists entitlement, and often softens anxiety as we pray with thanksgiving (Philippians 4:6).",
      },
    ],
  },
  {
    slug: "trust",
    name: "Trust",
    title: "Bible Verses About Trust",
    answerSummary:
      "Trust means leaning your whole weight on God instead of your own understanding. The Bible calls people to trust the Lord with their paths, timing, and safety. Trust grows as we remember who God is and what he has already done in Christ.",
    relatedChristianitySlugs: ["who-is-god", "how-do-i-follow-jesus", "is-the-bible-trustworthy"],
    relatedTopicHubs: ["god-holy-spirit", "christian-living"],
    verses: [
      v("proverbs", 3, 5, 6),
      v("psalms", 56, 3, 4),
      v("isaiah", 26, 3, 4),
      v("psalms", 9, 10),
      v("jeremiah", 17, 7, 8),
      v("psalms", 37, 3, 5),
      v("nahum", 1, 7),
      v("psalms", 28, 7),
      v("john", 14, 1),
      v("psalms", 62, 8),
      v("isaiah", 12, 2),
      v("romans", 15, 13),
    ],
    reflection: {
      read: "Read Proverbs 3:5–6 and Psalm 37:3–7. What does trust do with the heart and with the path?",
      talk: "Where are you relying on your own understanding more than on God?",
      pray: "Commit that area to the Lord out loud as a group.",
    },
    faqs: [
      {
        question: "How do I learn to trust God more?",
        answer: "Remember his past faithfulness, stay in Scripture, pray honestly, and take small obedient steps when you do not see the whole plan.",
      },
      {
        question: "What if trust feels impossible?",
        answer: "Tell God that. Many Psalms begin in fear and end in trust. Ask others to believe with you for a while.",
      },
    ],
  },
  {
    slug: "family",
    name: "Family",
    title: "Bible Verses About Family",
    answerSummary:
      "The Bible honors family as a gift and a responsibility. Parents are to teach children God’s ways, and households are called to love, honor, and forgiveness. The church also becomes family for those who follow Jesus together in everyday life.",
    relatedChristianitySlugs: ["how-should-christians-treat-family", "what-does-the-bible-say-about-marriage", "how-can-i-find-community"],
    relatedTopicHubs: ["relationships-family", "bible-study-groups"],
    verses: [
      v("joshua", 24, 15),
      v("ephesians", 6, 1, 4),
      v("proverbs", 22, 6),
      v("colossians", 3, 18, 21),
      v("psalms", 127, 3, 5),
      v("1-timothy", 5, 8),
      v("deuteronomy", 6, 6, 7),
      v("proverbs", 1, 8, 9),
      v("genesis", 2, 24),
      v("psalms", 133, 1),
      v("mark", 3, 35),
      v("1-john", 4, 20, 21),
    ],
    reflection: {
      read: "Read Deuteronomy 6:4–9 and Ephesians 6:1–4. How does faith shape home life?",
      talk: "What is one way your household can read, talk, and pray together this week?",
      pray: "Pray for each family represented—and for those who feel alone.",
    },
    faqs: [
      {
        question: "What does the Bible say parents should do?",
        answer: "Teach children God’s words diligently, bring them up in the Lord’s training, and avoid provoking them to anger.",
      },
      {
        question: "What if my family is not Christian?",
        answer: "Love them patiently, live with integrity, and find spiritual family in a Bible group or church while you pray for them.",
      },
    ],
  },
  {
    slug: "courage",
    name: "Courage",
    title: "Bible Verses About Courage",
    answerSummary:
      "Biblical courage is boldness that comes from God’s presence, not from personality. Again and again Scripture says “be strong and courageous” because the Lord goes with his people. Courage faces hard obedience, honest witness, and costly love for other people.",
    relatedChristianitySlugs: ["how-do-i-follow-jesus", "how-can-i-find-hope", "can-i-start-a-bible-group"],
    relatedTopicHubs: ["christian-living", "new-christians"],
    verses: [
      v("joshua", 1, 9),
      v("deuteronomy", 31, 6),
      v("psalms", 27, 1, 3),
      v("1-corinthians", 16, 13),
      v("2-timothy", 1, 7),
      v("psalms", 31, 24),
      v("isaiah", 41, 13),
      v("acts", 4, 29, 31),
      v("john", 16, 33),
      v("psalms", 56, 3, 4),
      v("philippians", 1, 28),
      v("hebrews", 13, 6),
    ],
    reflection: {
      read: "Read Joshua 1:1–9. Circle every promise God makes before he commands courage.",
      talk: "What obedient step have you been delaying out of fear?",
      pray: "Ask for Spirit-given boldness to take that step this week.",
    },
    faqs: [
      {
        question: "Where does courage come from in the Bible?",
        answer: "From God’s nearness and promises. “Be strong and courageous” is paired with “the Lord your God is with you.”",
      },
      {
        question: "Can shy people be courageous?",
        answer: "Yes. Courage is faithful action despite fear—not the absence of nervousness.",
      },
    ],
  },
  {
    slug: "loneliness",
    name: "Loneliness",
    title: "Bible Verses About Loneliness",
    answerSummary:
      "Scripture knows lonely people. God draws near to the abandoned, Jesus faced isolation, and the church is meant to be family. You are not unseen: the Lord is present, and he often meets loneliness through the care of his people.",
    relatedChristianitySlugs: ["how-can-i-find-community", "why-join-a-bible-group", "how-do-i-pray"],
    relatedTopicHubs: ["bible-study-groups", "finding-a-church"],
    verses: [
      v("psalms", 25, 16),
      v("deuteronomy", 31, 6),
      v("psalms", 68, 6),
      v("isaiah", 41, 10),
      v("matthew", 28, 20),
      v("psalms", 139, 7, 10),
      v("hebrews", 13, 5),
      v("john", 14, 18),
      v("psalms", 27, 10),
      v("romans", 8, 38, 39),
      v("ecclesiastes", 4, 9, 10),
      v("1-corinthians", 12, 25, 26),
    ],
    reflection: {
      read: "Read Psalm 139:1–12 and Hebrews 13:5–6. What does God’s presence mean when you feel alone?",
      talk: "When do you feel most lonely, and what kind of companionship would help?",
      pray: "Ask God to make his presence known and to lead you toward healthy community.",
    },
    faqs: [
      {
        question: "Does God care when I feel lonely?",
        answer: "Yes. He promises never to leave his people, and he places the lonely in families—including the family of faith.",
      },
      {
        question: "What practical step can I take?",
        answer: "Join or start a small Bible group. Reading, talking, and praying with a few people is one of God’s ordinary cures for isolation.",
      },
    ],
  },
  {
    slug: "stress",
    name: "Stress",
    title: "Bible Verses About Stress",
    answerSummary:
      "The Bible speaks to overloaded hearts. Jesus invites the weary to come to him for rest, and Paul teaches prayer with thanksgiving instead of anxious striving. God cares about your load and offers strength, wisdom, and peace for today’s troubles.",
    relatedChristianitySlugs: ["how-do-i-pray", "how-can-i-find-hope", "does-god-hear-my-prayers"],
    relatedTopicHubs: ["prayer", "christian-living"],
    verses: [
      v("matthew", 11, 28, 30),
      v("philippians", 4, 6, 7),
      v("psalms", 55, 22),
      v("1-peter", 5, 7),
      v("matthew", 6, 33, 34),
      v("exodus", 33, 14),
      v("psalms", 46, 10),
      v("isaiah", 40, 29, 31),
      v("john", 14, 27),
      v("psalms", 94, 19),
      v("proverbs", 3, 5, 6),
      v("psalms", 23, 1, 3),
    ],
    reflection: {
      read: "Read Matthew 11:28–30. What kind of rest does Jesus offer?",
      talk: "What is one burden you can set down or share this week?",
      pray: "Hand that burden to God, and ask for a lighter, wiser pace.",
    },
    faqs: [
      {
        question: "How does the Bible address stress?",
        answer:
          "By inviting you to bring the load to Jesus, pray instead of spiraling, seek wise priorities, and rest in God’s care for today.",
      },
      {
        question: "Is rest spiritual?",
        answer: "Yes. God built rest into creation, and Jesus offers rest for souls as well as relief from crushing religion.",
      },
    ],
  },
  {
    slug: "purpose",
    name: "Purpose",
    title: "Bible Verses About Purpose",
    answerSummary:
      "Your deepest purpose is to know God, love him, and make him known. Scripture says people are created in God’s image, saved for good works he prepared, and called to do everything for his glory. Purpose is found in Christ more than in a single career path.",
    relatedChristianitySlugs: ["what-is-my-purpose-in-life", "how-do-i-follow-jesus", "how-do-i-grow-as-a-christian"],
    relatedTopicHubs: ["christian-living", "new-christians"],
    verses: [
      v("romans", 8, 28),
      v("ephesians", 2, 10),
      v("jeremiah", 29, 11),
      v("proverbs", 19, 21),
      v("matthew", 28, 19, 20),
      v("1-corinthians", 10, 31),
      v("micah", 6, 8),
      v("psalms", 138, 8),
      v("philippians", 1, 6),
      v("colossians", 1, 16),
      v("romans", 12, 1, 2),
      v("ecclesiastes", 12, 13),
    ],
    reflection: {
      read: "Read Ephesians 2:8–10. How does grace lead into purpose?",
      talk: "What good work might God have prepared for you in this season?",
      pray: "Ask God to clarify next steps that honor him where you already are.",
    },
    faqs: [
      {
        question: "What is my purpose according to the Bible?",
        answer:
          "To glorify God and enjoy him—loving him, loving people, and walking in the good works prepared for those who trust Jesus.",
      },
      {
        question: "Does Jeremiah 29:11 promise my dream job?",
        answer:
          "It was a promise to exiles about God’s future for his people. The wider Bible still affirms that God has good purposes, centered on knowing him.",
      },
    ],
  },
  {
    slug: "grace",
    name: "Grace",
    title: "Bible Verses About Grace",
    answerSummary:
      "Grace is God’s undeserved favor toward sinners. Salvation is a gift, Christian growth continues by grace, and believers are called to extend grace to others. The law shows our need; Jesus brings both grace and truth in their full measure.",
    relatedChristianitySlugs: ["what-is-the-gospel", "how-can-i-be-saved", "can-god-forgive-me"],
    relatedTopicHubs: ["salvation", "jesus-christ"],
    verses: [
      v("ephesians", 2, 8, 9),
      v("titus", 2, 11, 12),
      v("2-corinthians", 12, 9),
      v("john", 1, 14, 17),
      v("romans", 3, 23, 24),
      v("romans", 6, 14),
      v("hebrews", 4, 16),
      v("2-peter", 3, 18),
      v("acts", 20, 24),
      v("romans", 5, 20, 21),
      v("1-peter", 5, 10),
      v("2-corinthians", 9, 8),
    ],
    reflection: {
      read: "Read Ephesians 2:1–10. Trace the movement from death to life by grace.",
      talk: "Where are you still trying to earn what God gives freely?",
      pray: "Thank God for grace, and ask to become a more gracious person.",
    },
    faqs: [
      {
        question: "What is grace in simple words?",
        answer: "Getting kindness from God that you did not earn—especially forgiveness and new life through Jesus.",
      },
      {
        question: "Does grace mean I can keep sinning?",
        answer: "No. Grace saves and also trains us to say no to ungodliness (Titus 2:11–12).",
      },
    ],
  },
  {
    slug: "money",
    name: "Money",
    title: "Bible Verses About Money",
    answerSummary:
      "The Bible treats money as a tool and a test of the heart. God owns everything; people are stewards. Scripture warns against greed and the love of money, and it calls for generosity, honesty, hard work, and contentment with God’s provision.",
    relatedChristianitySlugs: ["how-do-i-follow-jesus", "how-do-i-grow-as-a-christian", "what-is-my-purpose-in-life"],
    relatedTopicHubs: ["christian-living", "new-christians"],
    verses: [
      v("1-timothy", 6, 6, 10),
      v("matthew", 6, 19, 21),
      v("matthew", 6, 24),
      v("hebrews", 13, 5),
      v("proverbs", 3, 9, 10),
      v("luke", 12, 15),
      v("2-corinthians", 9, 6, 7),
      v("proverbs", 22, 7),
      v("malachi", 3, 10),
      v("ecclesiastes", 5, 10),
      v("proverbs", 11, 24, 25),
      v("philippians", 4, 11, 13),
    ],
    reflection: {
      read: "Read Matthew 6:19–24 and 1 Timothy 6:6–10. What competes with God for your trust?",
      talk: "How could generosity look practical for you this month?",
      pray: "Ask for contentment and wisdom to steward money for God’s glory.",
    },
    faqs: [
      {
        question: "Is money evil?",
        answer: "No. The love of money is a root of all kinds of evil. Money itself is a resource to steward.",
      },
      {
        question: "What does the Bible say about giving?",
        answer: "Give cheerfully, generously, and as a response to God’s grace—not under pressure or for show.",
      },
    ],
  },
  {
    slug: "temptation",
    name: "Temptation",
    title: "Bible Verses About Temptation",
    answerSummary:
      "Temptation is common to everyone, but God is faithful. He provides a way of escape, and Jesus himself was tempted yet without sin. Scripture calls believers to watch and pray, flee what ensnares them, and run toward accountability and grace.",
    relatedChristianitySlugs: ["how-do-i-follow-jesus", "can-god-forgive-me", "how-do-i-grow-as-a-christian"],
    relatedTopicHubs: ["christian-living", "new-christians"],
    verses: [
      v("1-corinthians", 10, 13),
      v("james", 1, 12, 15),
      v("matthew", 26, 41),
      v("hebrews", 4, 15, 16),
      v("matthew", 4, 1, 4),
      v("galatians", 5, 16),
      v("2-timothy", 2, 22),
      v("psalms", 119, 11),
      v("1-peter", 5, 8, 9),
      v("romans", 6, 12, 14),
      v("james", 4, 7),
      v("1-john", 1, 9),
    ],
    reflection: {
      read: "Read 1 Corinthians 10:12–13 and Hebrews 4:14–16. What help does God offer in temptation?",
      talk: "What temptation pattern do you need to name and flee?",
      pray: "Ask for a way of escape today, and for a trusted friend to walk with you.",
    },
    faqs: [
      {
        question: "Is being tempted the same as sinning?",
        answer: "No. Jesus was tempted without sin. Sin happens when desire conceives and we consent (James 1:14–15).",
      },
      {
        question: "How do I resist temptation?",
        answer: "Watch and pray, store God’s word in your heart, flee compromising places, and draw near to the throne of grace.",
      },
    ],
  },
  {
    slug: "heaven",
    name: "Heaven",
    title: "Bible Verses About Heaven",
    answerSummary:
      "Heaven is God’s dwelling, and the Christian hope is resurrection life with him forever. Scripture promises a renewed creation without death or tears, secured by Jesus’ victory. Believers set their minds on things above while living faithfully here on earth.",
    relatedChristianitySlugs: ["what-happens-after-we-die", "did-jesus-rise-from-the-dead", "how-can-i-be-saved"],
    relatedTopicHubs: ["end-times-eternity", "salvation"],
    verses: [
      v("john", 14, 1, 3),
      v("revelation", 21, 1, 4),
      v("philippians", 3, 20, 21),
      v("2-corinthians", 5, 1),
      v("matthew", 6, 19, 20),
      v("colossians", 3, 1, 2),
      v("1-peter", 1, 3, 4),
      v("hebrews", 11, 16),
      v("revelation", 22, 1, 5),
      v("1-thessalonians", 4, 16, 17),
      v("romans", 8, 18),
      v("psalms", 16, 11),
    ],
    reflection: {
      read: "Read John 14:1–6 and Revelation 21:1–5. What hope do these passages give?",
      talk: "How should the promise of heaven change how you face grief or greed today?",
      pray: "Thank Jesus for preparing a place, and ask for steadfast hope.",
    },
    faqs: [
      {
        question: "Who goes to heaven?",
        answer:
          "Those who trust Jesus—the way, the truth, and the life. Eternal life is a gift received by faith, not a wage for good people.",
      },
      {
        question: "What will heaven be like?",
        answer:
          "Scripture pictures God dwelling with his people, wiping tears, ending death, and making all things new. Details are partial; the center is God himself.",
      },
    ],
  },
  {
    slug: "jesus",
    name: "Jesus",
    title: "Bible Verses About Jesus",
    answerSummary:
      "The Bible presents Jesus as the Christ, the eternal Son of God who became human, died for sins, and rose again. He is the way to the Father, the good shepherd, and the Lord of all. These verses introduce who he is and what he has done.",
    relatedChristianitySlugs: ["who-is-jesus", "is-jesus-god", "why-did-jesus-die", "did-jesus-rise-from-the-dead"],
    relatedTopicHubs: ["jesus-christ", "salvation"],
    verses: [
      v("john", 1, 1, 4),
      v("john", 1, 14),
      v("john", 3, 16),
      v("john", 14, 6),
      v("philippians", 2, 5, 11),
      v("colossians", 1, 15, 17),
      v("hebrews", 1, 1, 3),
      v("matthew", 1, 21),
      v("isaiah", 9, 6),
      v("acts", 4, 12),
      v("1-timothy", 2, 5),
      v("revelation", 1, 17, 18),
      v("romans", 5, 8),
      v("1-corinthians", 15, 3, 4),
    ],
    reflection: {
      read: "Read John 1:1–18. List titles and claims about Jesus.",
      talk: "Who do you say Jesus is—and what would following him mean this week?",
      pray: "Worship Jesus as Lord, and ask for a heart that trusts and obeys him.",
    },
    faqs: [
      {
        question: "Who is Jesus according to the Bible?",
        answer:
          "He is the Christ, the Son of God—fully God and fully human—who died for sins and rose from the dead.",
      },
      {
        question: "Where should I start reading about Jesus?",
        answer: "The Gospel of John is a clear starting place. Begin at John 1 and keep going one chapter at a time.",
      },
    ],
  },
];
