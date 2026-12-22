import type { ChristianityArticle } from "./types";

const IMAGE = "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/readtalkpray";

export const QUESTION_CARDS = [
  { slug: "why-does-god-allow-suffering", title: "Why Does God Allow Suffering?", image: `${IMAGE}/suffering.png` },
  { slug: "what-is-my-purpose-in-life", title: "What Is My Purpose in Life?", image: `${IMAGE}/purpose.png` },
  { slug: "does-god-hear-my-prayers", title: "Does God Hear My Prayers?", image: `${IMAGE}/prayers.png` },
  { slug: "can-god-forgive-me", title: "Can God Forgive Me?", image: `${IMAGE}/forgive.png` },
  { slug: "what-happens-after-we-die", title: "What Happens After We Die?", image: `${IMAGE}/what%20happens.png` },
  { slug: "how-do-i-read-the-bible", title: "How Do I Read the Bible?", image: `${IMAGE}/read%20bible.png` },
  { slug: "how-do-i-pray", title: "How Do I Pray?", image: `${IMAGE}/how%20to%20pray.png` },
  { slug: "how-can-i-find-hope", title: "How Can I Find Hope?", image: `${IMAGE}/find%20hope.png` },
  { slug: "how-can-i-find-community", title: "How Can I Find Community?", image: `${IMAGE}/find%20community.png` },
  { slug: "how-do-i-follow-jesus", title: "How Do I Follow Jesus?", image: `${IMAGE}/follow%20jesus.png` },
] as const;

export const QUESTION_ARTICLES: ChristianityArticle[] = [
  {
    slug: "why-does-god-allow-suffering",
    title: "Why Does God Allow Suffering?",
    topic: "Apologetics",
    topicSlug: "apologetics",
    keywords: ["suffering", "pain", "tragedy", "hurt", "grief", "evil", "why"],
    image: `${IMAGE}/suffering.png`,
    intro: "Suffering is real, and the Bible does not pretend otherwise. Christians are not promised a pain-free life. God is near to the brokenhearted, and Jesus offers hope even in the middle of it.",
    answerSummary:
      "The Bible does not give a reason for every pain. It says suffering entered a world broken by sin, that God is near to the brokenhearted, and that Jesus suffered too. God can bring good from hard things, and he promises a future without death or tears.",
    faq: [
      {
        question: "Is my suffering a punishment from God?",
        answer:
          "Do not assume so. Jesus rejected that easy explanation for a man born blind (John 9:1–3). Some choices have consequences, but much suffering is not tied to a particular sin.",
      },
      {
        question: "If God is good and powerful, why doesn’t he stop evil now?",
        answer:
          "Scripture says he will end it, and that his patience gives people time to turn to him (2 Peter 3:9). We are not told everything, and it is honest to say so.",
      },
      {
        question: "Is it wrong to be angry or confused with God?",
        answer:
          "Many Psalms voice complaint and confusion directly to God. Bring it to him instead of hiding it or walking away.",
      },
      {
        question: "How can I help a friend who is suffering?",
        answer:
          "Show up, listen, and do something practical. Avoid quick explanations. Pray with them if they welcome it, and help them find further care when needed.",
      },
    ],
    references: ["John 16:33", "Romans 8:18", "Romans 8:28", "Revelation 21:4", "Psalm 34:18", "John 9:1–3"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "We live in a fallen world",
        paragraphs: [
          "The Bible says the world is not the way God first made it. Sin entered human life, and with it came death, grief, sickness, and injustice. Much of what hurts people is the result of that broken world, not a private score God is settling.",
          "A tragedy is not proof that the person who suffers committed some hidden sin. Jesus refused that explanation when people asked about a man born blind. Suffering is not a simple formula.",
        ],
      },
      {
        heading: "Jesus did not promise an easy life",
        paragraphs: [
          "Jesus said, “In the world you have trouble; but cheer up! I have overcome the world” (John 16:33, WEB). Following him does not cancel pain. It gives you a Lord who has suffered himself.",
          "He was betrayed, beaten, and crucified. He knows what it is to weep. Christian faith does not look away from the cross and then promise that nothing hard will happen to you.",
        ],
      },
      {
        heading: "God is near to the brokenhearted",
        paragraphs: [
          "Psalm 34:18 says, “The LORD is nigh unto them that are of a broken heart” (KJV). Prayer in suffering is not a performance. It can be a cry. God invites that cry.",
          "Romans 8 says that God works all things together for the good of those who love him. That is not a claim that every event feels good, or that we can always see the reason. It is a promise that God is not absent and that his purpose is not defeated by what hurts us.",
        ],
      },
      {
        heading: "What the cross shows",
        paragraphs: [
          "The worst injustice in history, the death of God’s own Son, became the way of forgiveness. That does not make evil good. It shows God can act in the middle of evil and overcome it.",
          "So when you cannot see why, you can still see who. The God you are asking has scars.",
        ],
      },
      {
        heading: "Honest lament is allowed",
        paragraphs: [
          "Job lost nearly everything, and his friends insisted he must have done something wrong. God later rebuked those friends. Job never received a full explanation, yet he met God.",
          "Jesus himself wept at the tomb of Lazarus, even though he was about to raise him. Tears are not a lack of faith.",
        ],
      },
      {
        heading: "Hope that outlasts the pain",
        paragraphs: [
          "Paul writes that the sufferings of this present time are not worth comparing with the glory that will be revealed. Revelation looks ahead to a day when “He will wipe away every tear from their eyes. Death will be no more” (Revelation 21:4, WEB).",
          "Until that day, you do not have to carry pain alone. Read the Bible with other people, talk honestly, and pray. A Bible group is one place to be known while you wait on God.",
          "If your pain feels unbearable or you are thinking of harming yourself, contact local emergency services or a crisis line right away, and tell someone near you.",
        ],
      },
    ],
  },
  {
    slug: "what-is-my-purpose-in-life",
    title: "What Is My Purpose in Life?",
    topic: "Christian Living",
    topicSlug: "christian-living",
    keywords: ["purpose", "meaning", "why am i here", "created", "calling", "good works"],
    image: `${IMAGE}/purpose.png`,
    intro: "You were made by God, for God. Your life is not an accident. The Bible gives a purpose that is bigger than a job title: know God, love him, love people, and do the good he prepared for you.",
    answerSummary:
      "Your purpose is to know and love God, to love other people, and to do the good work he prepared for you. You are made in his image, not by accident. Jesus restores us to God, so purpose starts with trusting him and continues through ordinary daily faithfulness.",
    faq: [
      {
        question: "How do I discover God’s will for my life?",
        answer:
          "Begin with what Scripture already makes clear: trust Jesus, love people, be honest, give thanks. For specific choices, pray, seek wise counsel, and take a faithful next step.",
      },
      {
        question: "Does my job matter to God?",
        answer:
          "Yes. Colossians 3:23 tells believers to work heartily, as for the Lord. Paid work, caregiving, study, and volunteering can all honor him.",
      },
      {
        question: "What if I have wasted years of my life?",
        answer:
          "God gives new beginnings. Paul had opposed the church before Jesus changed him. Start today with what is in front of you.",
      },
    ],
    references: ["Genesis 1:27", "Matthew 22:37–39", "Ephesians 2:10", "Colossians 1:16"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Made by God",
        paragraphs: [
          "Genesis says people are made in God’s image. That gives every person dignity. You are not a product of chance with no name. God knows you.",
          "Colossians says all things were created through Christ and for him. Purpose starts with the one who made you, not with inventing a meaning on your own.",
        ],
      },
      {
        heading: "Made for relationship with him",
        paragraphs: [
          "Jesus said the greatest command is to love the Lord your God with all your heart, soul, and mind, and the second is to love your neighbor as yourself (Matthew 22:37–39). That is the shape of a human life that fits what we were made for.",
          "Sin bends that love inward. Jesus restores people to God so they can love him again and love the people around them.",
        ],
      },
      {
        heading: "Made for good work",
        paragraphs: [
          "Paul writes, “For we are his workmanship, created in Christ Jesus for good works, which God prepared before that we would walk in them” (Ephesians 2:10, WEB). Good work is not how you earn his love. It is what a loved person gets to do.",
          "That work can look ordinary: telling the truth, caring for a family, serving a neighbor, opening the Bible with a few people. Faithfulness in small places is not a lesser purpose.",
        ],
      },
      {
        heading: "When life feels empty",
        paragraphs: [
          "Success, pleasure, and approval are not bad gifts, but they cannot carry the whole weight of your life. They change too easily.",
          "Your worth does not rise and fall with your productivity. If emptiness or hopelessness lingers, tell someone you trust and consider seeing a doctor or counselor too.",
        ],
      },
      {
        heading: "Purpose in every season",
        paragraphs: [
          "Your circumstances will change. You may study, work, raise children, care for a parent, become ill, or retire. The calling to love God and people goes with you.",
          "Someone who can only pray from a bed still has a purpose. Jesus praised a widow who gave two small coins. God sees what others overlook.",
        ],
      },
      {
        heading: "Make disciples",
        paragraphs: [
          "Jesus gave his followers a shared mission: make disciples, baptize them, and teach them to obey what he commanded.",
          "You can take part by inviting one person to read the Bible with you. Few things give life more meaning than seeing someone discover hope in Christ.",
        ],
      },
      {
        heading: "Questions to pray through",
        paragraphs: [
          "What has God given me? Who is near me that needs help? What burdens my heart? What do trusted people see in me?",
          "Write down your answers and choose one small action for this week. Direction often becomes clearer as you move.",
        ],
      },
      {
        heading: "A life you learn with others",
        paragraphs: [
          "Purpose gets clearer as you listen to Scripture and walk with people who are doing the same. Others often see gifts in you that you miss.",
          "If you are asking what your life is for, start with Jesus. Trust him, and then take the next faithful step in front of you.",
        ],
      },
    ],
  },
  {
    slug: "does-god-hear-my-prayers",
    title: "Does God Hear My Prayers?",
    topic: "Prayer",
    topicSlug: "prayer",
    keywords: ["prayer", "prayers", "hear", "pray", "ask", "answered prayer", "listen", "father", "unanswered"],
    image: `${IMAGE}/prayers.png`,
    intro: "Yes. God invites people to pray, and he hears them. He answers with wisdom, not as a machine that grants every request in the way and at the time we prefer.",
    answerSummary:
      "Yes. God hears his children and welcomes their prayers through Jesus. He answers as a wise Father, sometimes with yes, sometimes with not yet, and sometimes with something different. Silence or delay does not mean you were ignored. Keep asking honestly and trust his will.",
    faq: [
      {
        question: "Why hasn’t God answered my prayer?",
        answer:
          "He may be saying wait, giving a different good, or doing something you cannot see yet. Some things we simply do not learn in this life. Keep bringing it to him.",
      },
      {
        question: "Does sin stop God from hearing me?",
        answer:
          "Holding on to sin harms fellowship with God (Psalm 66:18). Confess it honestly. He is faithful to forgive, so guilt does not need to keep you away.",
      },
      {
        question: "Does God hear the prayers of someone who is not yet a believer?",
        answer:
          "God knows every heart. A sincere cry for mercy is exactly what Jesus welcomes. Come to the Father through him.",
      },
      {
        question: "Do I need more faith for God to answer?",
        answer:
          "Jesus encouraged faith, even small faith. But an unanswered request is not proof that your faith failed. Paul asked three times for a thorn to be removed, and God gave him grace instead.",
      },
    ],
    references: ["1 John 5:14–15", "Philippians 4:6–7", "Psalm 34:17", "Matthew 7:7–11", "Matthew 6:9–13", "James 1:5"],
    paragraphs: [],
    cta: { label: "Read Matthew 6", href: "/bible/matthew/6" },
    sections: [
      {
        heading: "God invites you to speak",
        paragraphs: [
          "Prayer is not a ritual reserved for people who have the right words. Jesus taught his followers to pray simply, calling God Father. Philippians says to bring your requests to God with thanksgiving instead of being consumed by anxiety.",
          "Jesus also told them to ask, seek, and knock. He compared God to a father who gives good gifts to his children, not a stranger who ignores the door (Matthew 7:7–11).",
          "You can pray about small things and heavy things. Nothing true is too ordinary for him, and nothing honest is too messy.",
        ],
      },
      {
        heading: "He hears",
        paragraphs: [
          "John writes, “if we ask anything according to his will, he listens to us” (1 John 5:14, WEB). The Psalms say the Lord hears the cry of the righteous and delivers them from their troubles.",
          "Hearing is not the same as instant agreement with every plan we bring. God is a Father, not a vending machine. He knows what we need before we ask, and he still wants us to ask. The asking is part of the relationship.",
        ],
      },
      {
        heading: "He answers according to his will",
        paragraphs: [
          "Sometimes the answer is yes. Sometimes it is not yet. Sometimes God gives a different good than the one we named. Some requests are refused because they would not be good for us. That is still an answer.",
          "Jesus himself prayed in the garden before the cross, “not my will, but yours, be done” (Luke 22:42, WEB). The Father heard him, and the path still led through suffering to resurrection.",
          "A delayed answer is not proof that you were ignored. Peace that guards your heart can come even while the circumstance has not changed.",
        ],
      },
      {
        heading: "What you can ask for with confidence",
        paragraphs: [
          "James says that anyone who lacks wisdom should ask God, who gives generously. You can also ask for forgiveness, strength against temptation, help to love people, and a clearer view of Jesus.",
          "Praying Scripture back to God is a good way to learn what he wants.",
        ],
      },
      {
        heading: "When it feels like no one is listening",
        paragraphs: [
          "Some of the Psalms ask, “How long?” Their writers felt forgotten and kept praying anyway. You are in good company.",
          "Hebrews says Jesus sympathizes with our weakness and invites us to draw near to the throne of grace with boldness, to find help in time of need.",
          "When you cannot find words, ask a friend to pray with you. Let someone else carry the sentence for a while.",
        ],
      },
      {
        heading: "Keep praying",
        paragraphs: [
          "The Lord’s Prayer is a pattern: worship God, ask for his will, ask for daily bread, ask for forgiveness, and ask for help against temptation. You can pray that way in your own words.",
          "Try keeping a short list of requests and dates. Over time you may notice answers you would have forgotten.",
          "Pray alone, and pray with other people. A Bible group is a simple place to practice both.",
        ],
      },
    ],
  },
  {
    slug: "can-god-forgive-me",
    title: "Can God Forgive Me?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: ["forgive", "forgiveness", "guilt", "shame", "sin", "grace", "repent", "prodigal"],
    image: `${IMAGE}/forgive.png`,
    intro: "Yes. God forgives through Jesus Christ. His grace is for real guilt, not only for small mistakes, and it opens a new beginning.",
    answerSummary:
      "Yes. God forgives anyone who turns to him and trusts Jesus, who died for our sins and rose again. No sin you confess is too great for his grace. You do not clean yourself up first. Come honestly, receive mercy, and begin again with his help.",
    faq: [
      {
        question: "Is there a sin God will not forgive?",
        answer:
          "Jesus warned about blasphemy against the Holy Spirit, a settled rejection of God’s witness to him. A person who is worried and wants to come to Jesus should come. He turns no one away.",
      },
      {
        question: "Why do I still feel guilty after confessing?",
        answer:
          "Feelings can lag behind facts. Return to God’s promise in 1 John 1:9 and Romans 8:1. If shame stays heavy, talk with a trusted believer or counselor.",
      },
      {
        question: "Do I still need to make things right with people I hurt?",
        answer:
          "Often, yes. God’s forgiveness does not erase every earthly consequence. Apologize, repay what you can, and tell the truth, while respecting others’ safety and boundaries.",
      },
      {
        question: "How can I forgive myself?",
        answer:
          "The Bible’s focus is receiving God’s forgiveness. When the Judge has pardoned you through Christ, you can stop trying to punish yourself and start living as a forgiven person.",
      },
    ],
    references: ["1 John 1:9", "Ephesians 1:7", "Romans 5:8", "Luke 15:11–32"],
    paragraphs: [],
    cta: { label: "Learn About Jesus", href: "/christianity/who-is-jesus" },
    sections: [
      {
        heading: "Forgiveness is for real sin",
        paragraphs: [
          "If you are asking this question, you already know something is wrong. The Bible agrees. Everyone has sinned. Hiding it, minimizing it, or trying to outweigh it with good behavior does not remove it.",
          "God does not forgive by pretending sin does not matter. He forgives because Jesus bore the penalty of sin on the cross. Ephesians says we have redemption through his blood, the forgiveness of our trespasses.",
        ],
      },
      {
        heading: "Grace comes first",
        paragraphs: [
          "Romans says God shows his love for us in that while we were still sinners, Christ died for us. You do not clean yourself up and then qualify for mercy. Mercy is how God meets guilty people.",
          "Jesus told a story about a son who wasted his inheritance and came home ashamed. While he was still far off, the father saw him and ran to him. That is the heart of God toward a person who turns back.",
        ],
      },
      {
        heading: "People God has forgiven",
        paragraphs: [
          "David committed adultery and arranged a man’s death, then confessed. Peter denied he knew Jesus. Paul persecuted Christians. God forgave them and still used them.",
          "Their sins were not small. God’s mercy was greater.",
        ],
      },
      {
        heading: "Repentance and a new start",
        paragraphs: [
          "John writes, “If we confess our sins, he is faithful and righteous to forgive us the sins and to cleanse us from all unrighteousness” (1 John 1:9, WEB). Confession means agreeing with God and turning toward him, not writing a speech that earns the pardon.",
          "Forgiveness is a beginning. A forgiven person still has habits to leave and people to love. The gospel gives both the pardon and the power to start again.",
        ],
      },
      {
        heading: "How completely does God forgive?",
        paragraphs: [
          "The Psalms say that as far as the east is from the west, so far has he removed our transgressions from us. Micah pictures God casting sins into the depths of the sea.",
          "When God forgives, he does not keep the sin ready to use against you later. Through Christ he counts you as his own.",
        ],
      },
      {
        heading: "Forgiven people forgive",
        paragraphs: [
          "Jesus taught us to pray for forgiveness as we forgive others. Receiving mercy softens the way we treat people who have wronged us.",
          "Forgiving does not mean pretending harm did not happen, or returning to someone who is unsafe. It means handing judgment to God. This can take time and help.",
        ],
      },
      {
        heading: "You can come today",
        paragraphs: [
          "You do not need a perfect past. Tell God the truth. Trust Jesus as the one who died and rose for you. Ask him to forgive you and to lead you.",
          "Then tell someone who follows Jesus. Read the Bible, pray, and walk with a group. Forgiveness is personal, and it is meant to be lived in community.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-after-we-die",
    title: "What Happens After We Die?",
    topic: "End Times & Eternity",
    topicSlug: "end-times-eternity",
    keywords: ["die", "death", "afterlife", "heaven", "hell", "resurrection", "judgment", "eternal life"],
    image: `${IMAGE}/what%20happens.png`,
    intro: "Death is not the end of the person. The Bible teaches that people die once, face judgment, and that eternal life is God's gift to everyone who trusts Jesus, who died and rose again.",
    answerSummary:
      "The Bible teaches that death is not the end. People die once and will face God’s judgment. Those who trust Jesus go to be with him and will be raised to eternal life in a renewed creation. Those who reject him face judgment apart from that life.",
    faq: [
      {
        question: "Do believers go to be with Jesus right away?",
        answer:
          "Paul spoke of departing to be with Christ (Philippians 1:23), and Jesus told the thief on the cross he would be with him in paradise that day. The final hope is bodily resurrection.",
      },
      {
        question: "What does the Bible say about hell?",
        answer:
          "Jesus spoke seriously about judgment and separation from God. He did so to warn and to call people to life. God offers rescue through his Son.",
      },
      {
        question: "Is there reincarnation?",
        answer:
          "The Bible says people are appointed to die once, and after that comes judgment (Hebrews 9:27). It does not teach repeated lives.",
      },
      {
        question: "When will Jesus return?",
        answer:
          "No one knows the day or hour (Matthew 24:36). Christians are called to be ready, stay faithful, and share the good news, not to set dates.",
      },
    ],
    references: ["John 11:25–26", "John 3:16", "Hebrews 9:27", "Revelation 21:1–4", "1 Corinthians 15:20–22", "1 Thessalonians 4:13–18"],
    paragraphs: [],
    cta: { label: "Learn About Jesus", href: "/christianity/who-is-jesus" },
    sections: [
      {
        heading: "Death is real, and it is not the end",
        paragraphs: [
          "Hebrews says people are appointed to die once, and after that comes judgment. Scripture does not treat death as an illusion or as the person simply disappearing.",
          "The Bible does not invite us to invent details about the moment after death. It tells us what God has revealed: death, judgment, and the hope of resurrection.",
        ],
      },
      {
        heading: "Jesus rose, and that changes death",
        paragraphs: [
          "Jesus told Martha, “I am the resurrection and the life. He who believes in me will still live, even if he dies” (John 11:25, WEB). His own resurrection is the proof. Paul calls him the first fruits of those who have died.",
          "Because Jesus lives, death does not have the final word over those who belong to him. Eternal life is a gift, not a wage. John 3:16 ties that gift to faith in the Son.",
        ],
      },
      {
        heading: "Judgment and mercy",
        paragraphs: [
          "Judgment is part of the Christian hope, because God will not ignore evil forever. It is also why we need a Savior. No one stands before God on the strength of a good reputation.",
          "Those who trust Christ are not received because they were impressive. They are received because Jesus died for their sins and rose. Those who refuse him remain under judgment. That is the sober line Scripture draws.",
        ],
      },
      {
        heading: "A restored world",
        paragraphs: [
          "Revelation looks forward to a new heaven and a new earth, where God dwells with his people, and where death, mourning, and pain are gone. That future is concrete. It is not a vague glow.",
          "Christians differ on the order of some end-time events. They agree that Jesus will return, the dead will be raised, and his people will be with him.",
        ],
      },
      {
        heading: "A new body, not only a spirit",
        paragraphs: [
          "Christians look forward to resurrection. Paul compares our present body to a seed and the raised body to what grows from it: connected, yet far more glorious.",
          "That means God cares about his creation and about your body. Heaven is not merely floating in clouds. It is life with God, made whole.",
        ],
      },
      {
        heading: "If you have lost someone",
        paragraphs: [
          "It is right to grieve. Jesus wept at a friend’s tomb. You may not have every answer about the person you miss, and you can entrust them to a God who is just and merciful.",
          "Let others sit with you. A church, a group, or a grief counselor can help carry the weight.",
        ],
      },
      {
        heading: "Are you ready?",
        paragraphs: [
          "No one is promised tomorrow. The good news is that you do not have to live in fear. Jesus came to free people who were held captive by the fear of death.",
          "Turn to him today, trust what he has done, and begin to follow him.",
        ],
      },
      {
        heading: "Living with hope now",
        paragraphs: [
          "Christians still grieve, and they grieve with hope. Paul told believers to encourage one another with the promise of Jesus’ return.",
          "If you want to understand this more clearly, read the Gospel of John and talk about it with people who trust Jesus. You do not need to wait to make your peace with God.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-read-the-bible",
    title: "How Do I Read the Bible?",
    topic: "The Bible",
    topicSlug: "the-bible",
    keywords: ["bible", "read", "scripture", "john", "beginner", "chapter", "study", "how to read the bible"],
    image: `${IMAGE}/read%20bible.png`,
    intro: "Start small, start with Jesus, and keep going. The Bible is God's word, and a beginner can read it without already knowing everything.",
    answerSummary:
      "Read the Bible a little at a time, beginning with the Gospel of John. Pray for understanding, read in context, and ask what the passage shows about God, what it means, and what you should do. Then live it out and talk about it with other people.",
    faq: [
      {
        question: "What do the numbers in a reference like John 3:16 mean?",
        answer:
          "John is the book, 3 is the chapter, and 16 is the verse. The numbers were added later to help readers find places.",
      },
      {
        question: "What is the difference between the Old and New Testaments?",
        answer:
          "The Old Testament tells of creation, Israel, and God’s promises before Jesus. The New Testament tells of Jesus, his followers, and what his coming means.",
      },
      {
        question: "What is the best time of day to read?",
        answer:
          "The one you will keep. Morning, lunch, or before bed all work. Tie it to something you already do every day.",
      },
      {
        question: "Is it okay to listen to the Bible instead?",
        answer:
          "Yes. Much of Scripture was first heard read aloud. Listen attentively, pause to think, and replay what you missed.",
      },
      {
        question: "How do I know I am understanding it correctly?",
        answer:
          "Read the surrounding chapters, compare clear passages with harder ones, and discuss it with mature believers. Be willing to be corrected by the text.",
      },
    ],
    references: ["2 Timothy 3:16–17", "Psalm 119:105", "Acts 17:11", "Luke 24:27", "James 1:22"],
    paragraphs: [],
    cta: { label: "Read John 1", href: "/bible/john/1" },
    sections: [
      {
        heading: "Start with the Gospel of John",
        paragraphs: [
          "John was written so that readers would believe that Jesus is the Christ and have life in his name. It is a clear place to begin. Read one chapter, or even one scene, at a time.",
          "You do not need to start at Genesis and force your way through. Come back to the rest of the Bible. The whole book points to Jesus, which is what he himself showed his friends on the road to Emmaus.",
        ],
      },
      {
        heading: "Know what kind of book it is",
        paragraphs: [
          "The Bible is one library of sixty-six books. It includes history, law, poetry, wisdom, prophecy, Gospels, and letters.",
          "Each kind is read a little differently. A psalm uses pictures and feeling. A letter makes an argument to real people. A story shows what happened, which is not always what God approves.",
        ],
      },
      {
        heading: "Read with a few questions",
        paragraphs: [
          "Ask what the passage says about God. Ask what it says about people. Notice the context: who is speaking, who is listening, and what happened just before this chapter.",
          "Ask what it meant to the first readers, then how it applies today. Do not lift one line out and make it say what the chapter does not.",
          "Then ask what you should do with it. Scripture is useful for teaching, correction, and training in righteousness. It is meant to be obeyed, not only admired.",
        ],
      },
      {
        heading: "Pray about what you read",
        paragraphs: [
          "The psalmist calls God’s word a lamp for the path. Ask God to help you understand what you are reading and to give you a willing heart.",
          "A short prayer is enough: “Lord, show me what is true here, and help me live it.”",
        ],
      },
      {
        heading: "Build a habit you can keep",
        paragraphs: [
          "Choose a regular time and a quiet spot. Ten or fifteen minutes is a good start. Keep a bookmark so you never wonder what to read next.",
          "Write down one verse or question each day. If you miss a day, simply continue. Guilt is a poor motivator.",
        ],
      },
      {
        heading: "When a passage is hard",
        paragraphs: [
          "Some parts are difficult. Even Peter said some things in Paul’s letters are hard to understand. Note your question and keep reading.",
          "Start with what is clear and act on it. Understanding grows with time, rereading, and help from others.",
        ],
      },
      {
        heading: "Try it with one short passage",
        paragraphs: [
          "Read Mark 2:1–12, where friends lower a paralyzed man through a roof. First notice the people and what happens.",
          "Then ask what it shows about Jesus: he forgives sins and heals. Ask what it shows about people: some trust him and some object. Then ask who you could help bring to Jesus this week.",
        ],
      },
      {
        heading: "Mistakes beginners can avoid",
        paragraphs: [
          "Do not open to a random page and treat the first line as a private message. Do not race to finish a plan while missing what it says.",
          "Do not read only your favorite verses. The harder parts help you know God more truly.",
        ],
      },
      {
        heading: "What to do after you read",
        paragraphs: [
          "Pick one sentence to carry into your day. Write it on a card or in your phone, and come back to it at lunch.",
          "Then act on it. If the passage speaks of forgiveness, think of who you need to forgive. If it speaks of God’s care, hand him the worry you have been holding.",
          "Tell someone what you noticed. Putting it into your own words helps you understand it and may encourage them too.",
        ],
      },
      {
        heading: "Read with other people",
        paragraphs: [
          "The people in Berea were praised for “examining the Scriptures daily to see whether these things were so” (Acts 17:11, WEB). Listen, open the Bible, and check what it says.",
          "Read Talk Pray is built for this. Read a passage together, talk about what it means, and pray. Find a group near you, or start one with a friend.",
        ],
      },
    ],
  },
  {
    slug: "how-can-i-find-hope",
    title: "How Can I Find Hope?",
    topic: "Christian Living",
    topicSlug: "christian-living",
    keywords: ["hope", "encouragement", "despair", "discouraged", "resurrection", "promises"],
    image: `${IMAGE}/find%20hope.png`,
    intro: "Christian hope is not a mood and it is not a promise of an easy life. It rests on Jesus Christ, his resurrection, and God's promises to stay with his people.",
    answerSummary:
      "Find hope by looking to Jesus, who died and rose again. Christian hope rests on God’s promises, not on your mood or circumstances. Tell God honestly how you feel, read his promises, stay close to caring people, and take one small faithful step at a time.",
    faq: [
      {
        question: "What Bible verses can I read when I feel hopeless?",
        answer:
          "Try Psalm 42, Lamentations 3:19–26, Matthew 11:28–30, Romans 8, and 1 Peter 1:3–9. Read one slowly and pray it back to God.",
      },
      {
        question: "Can a Christian struggle with depression?",
        answer:
          "Yes. It is not proof of weak faith. Prayer and friendship matter, and so can a doctor or counselor. Seek help without shame.",
      },
      {
        question: "What should I do if I am thinking about ending my life?",
        answer:
          "Get help now. Call your local emergency number or a crisis line (988 in the United States), and tell someone who can stay with you. Your life matters.",
      },
    ],
    references: ["Romans 15:13", "1 Peter 1:3", "Psalm 42:11", "John 16:33", "Matthew 11:28–30"],
    paragraphs: [],
    cta: { label: "Learn About Jesus", href: "/christianity/who-is-jesus" },
    sections: [
      {
        heading: "Hope has a name",
        paragraphs: [
          "Peter says God has given new birth into a living hope through the resurrection of Jesus Christ from the dead. If Jesus is alive, the future is not closed. Hope is tied to a person, not to your current streak of good news.",
          "Paul prays, “Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit” (Romans 15:13, WEB). Hope grows where trust grows.",
        ],
      },
      {
        heading: "Hope in a hard season",
        paragraphs: [
          "The writer of Psalm 42 talks to his own discouraged soul: hope in God. He does not deny the sadness. He aims it. You can tell God the truth about how low you feel and still put your weight on his character.",
          "Jesus said his followers would have trouble, and he told them to take heart because he has overcome the world. Hope does not deny the trouble. It refuses to let the trouble be the last chapter.",
        ],
      },
      {
        heading: "What hope does not promise",
        paragraphs: [
          "The Bible does not promise wealth, constant health, or a life without loss. Anyone who offers those guarantees is offering something Scripture does not. God’s people have suffered, and some of the strongest words of hope were written from hard places.",
          "What God does promise is his presence, forgiveness in Christ, and a future resurrection. That is enough to live on when circumstances are thin.",
        ],
      },
      {
        heading: "Small steps when you are tired",
        paragraphs: [
          "Jesus said, “Come to me, all you who labor and are heavily burdened, and I will give you rest” (Matthew 11:28, WEB). You can come worn out.",
          "Sleep, eat, step outside, and read a few verses. Name one thing you can thank God for. Small steps are still steps.",
        ],
      },
      {
        heading: "Look back to look forward",
        paragraphs: [
          "Writing in the middle of ruin, the author of Lamentations remembered that God’s mercies are new every morning and that his faithfulness is great.",
          "Make your own list. When has help arrived? Who has stood by you? What has God done in Christ that cannot be undone? Memory feeds hope.",
        ],
      },
      {
        heading: "Hope that serves",
        paragraphs: [
          "When you are able, do one kind thing for someone else. Send a message, share a meal, or pray for a neighbor.",
          "Serving does not erase pain, but it can remind you that your life still matters and that God is still at work.",
        ],
      },
      {
        heading: "The hope ahead",
        paragraphs: [
          "Christians look forward to the return of Jesus, the resurrection of the dead, and a world where God wipes away every tear.",
          "That future does not make today painless. It does mean today is not the end of the story.",
        ],
      },
      {
        heading: "Hope is strengthened with people",
        paragraphs: [
          "Isolation makes discouragement louder. Reading Scripture with others, saying your fears out loud, and praying together gives hope something to hold besides your own thoughts.",
          "Start with Jesus. Trust him. Then stay near people who will open the Bible with you when your hope feels small.",
        ],
      },
    ],
  },
  {
    slug: "how-can-i-find-community",
    title: "How Can I Find Community?",
    topic: "Finding a Church",
    topicSlug: "finding-a-church",
    keywords: ["community", "church", "friends", "fellowship", "belong", "gather", "group", "lonely", "loneliness"],
    image: `${IMAGE}/find%20community.png`,
    intro: "God did not design faith to be lived alone. Christian community is people gathering around Jesus, encouraging one another, and carrying each other's burdens.",
    answerSummary:
      "Find community by gathering regularly with a small number of people around Jesus. Visit a local church that teaches the Bible, join a Bible group, and keep showing up. Ask questions, serve, pray for others, and let yourself be known. Friendship grows through consistency over time.",
    faq: [
      {
        question: "How do I make Christian friends as an adult?",
        answer:
          "Go to the same places repeatedly, arrive a little early, and ask good questions. Invite someone for coffee or a meal instead of waiting to be invited.",
      },
      {
        question: "What if I am shy or socially anxious?",
        answer:
          "Start with a small group, tell the leader you prefer to listen at first, and set a modest goal such as learning one name each visit.",
      },
      {
        question: "What if I visit a group and do not feel connected?",
        answer:
          "Give it a few weeks, since trust takes time. If it is still not healthy or workable, try another group or church without giving up.",
      },
      {
        question: "Can online community replace meeting in person?",
        answer:
          "It can help, especially when illness or distance keeps you home. Where you can, add in-person friendship, where people can share a meal and notice when you are missing.",
      },
    ],
    references: ["Acts 2:42–47", "Hebrews 10:24–25", "Galatians 6:2", "Matthew 18:20", "Romans 12:10–13"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "You were not made to be alone",
        paragraphs: [
          "Before sin entered the story, God said it was not good for the man to be alone. We need God, and we also need people.",
          "Many people are surrounded by others and still feel unknown. If that is you, the longing is not foolish. It is part of being human.",
        ],
      },
      {
        heading: "The first Christians gathered",
        paragraphs: [
          "Acts describes a church that devoted itself to the apostles’ teaching, to fellowship, to breaking bread, and to prayer. They shared life, not only a weekly meeting. Community was ordinary and serious at the same time.",
          "Jesus said that where two or three gather in his name, he is there among them. A small group is not a lesser church. It is one of the ways his people meet.",
        ],
      },
      {
        heading: "Why we need each other",
        paragraphs: [
          "Hebrews tells believers to stir one another up to love and good works, and not to neglect meeting together. Encouragement is a reason to gather, especially when the days are hard.",
          "Paul writes, “Bear one another’s burdens, and so fulfill the law of Christ” (Galatians 6:2, WEB). Friendship in Christ is practical. People notice when you are missing, pray when you are weak, and tell you the truth when you drift.",
        ],
      },
      {
        heading: "Where to look",
        paragraphs: [
          "Start with a local church that teaches the Bible. Ask about small groups, shared meals, and places to serve.",
          "Look for a Bible group near your home, work, or campus. A short drive you can repeat every week is better than a great group you rarely reach.",
          "Read Talk Pray is a welcoming, locally led network of Bible-reading churches. Groups meet in ordinary places, with ordinary leaders, around Scripture.",
        ],
      },
      {
        heading: "A simple way to begin",
        paragraphs: [
          "You do not have to have a large network already. Look for a few people who will read the Bible, talk about it, and pray. That is the whole method of Read Talk Pray.",
          "If nothing is close, invite a neighbor or coworker to read a chapter with you. You may be the answer to someone else’s prayer for friendship.",
        ],
      },
      {
        heading: "Be the kind of friend you need",
        paragraphs: [
          "Romans says to love one another warmly, share with those in need, and practice hospitality. Community is built by giving as well as receiving.",
          "Remember names and prayer requests. Follow up during the week. Forgive small disappointments, because every group is made of imperfect people.",
          "Healthy community never requires you to keep abuse secret or cut off your family. If something feels unsafe, step back and get help.",
        ],
      },
      {
        heading: "Give it time",
        paragraphs: [
          "Closeness rarely happens in one evening. It grows as people share many ordinary moments and learn that they can trust each other.",
          "Choose one gathering and attend regularly for a couple of months. Then ask one or two people to meet outside of it.",
          "Pray for friends by name, and pray to become a safe friend. God cares about your loneliness.",
        ],
      },
      {
        heading: "After a move or a loss",
        paragraphs: [
          "A new city, a breakup, graduation, or a death can empty your week all at once. Be patient with yourself.",
          "Pick one steady commitment before your calendar fills, and tell someone there that you are new or going through a hard time. Many people are glad to help when they know.",
        ],
      },
      {
        heading: "Come as you are",
        paragraphs: [
          "You do not need to know the answers before you walk in. Come with your questions. A healthy group will open the Bible with you instead of asking you to pretend.",
          "If you are ready to be known by other believers, find a group near you and ask to join.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-follow-jesus",
    title: "How Do I Follow Jesus?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: ["jesus", "follow", "disciple", "saved", "salvation", "faith", "grace", "baptism", "repent"],
    image: `${IMAGE}/follow%20jesus.png`,
    intro: "Following Jesus begins with trusting him, not with earning a religious score. He calls people to turn from sin, believe the gospel, and learn his way with others.",
    answerSummary:
      "Start following Jesus by turning from sin and trusting that he died for you and rose again. Tell him you want him as Lord. Then be baptized, read the Gospels, pray daily, obey what you learn, and walk with other believers in a group and church.",
    faq: [
      {
        question: "Do I have to change my life before I can follow Jesus?",
        answer:
          "No. Come as you are and be willing to be changed. Jesus called people while they were still in the middle of ordinary and messy lives.",
      },
      {
        question: "What is a good first week of following Jesus?",
        answer:
          "Read John 1 to 7, one chapter a day. Pray each day, tell one Christian about your decision, and look for a group to join.",
      },
      {
        question: "What if my family or friends do not understand?",
        answer:
          "Be patient, kind, and honest. Let them see love and humility over time. If you face danger, seek wise help and protection.",
      },
    ],
    references: ["Mark 1:15", "Luke 9:23", "Romans 10:9–10", "John 14:15", "Matthew 28:19–20"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "The gospel",
        paragraphs: [
          "Jesus, the Son of God, lived without sin, died on the cross for our sins, and rose from the dead. That is the good news. He is Savior and Lord.",
          "Salvation is God’s gift. It is received by grace through faith in Jesus. You cannot earn it by church attendance, kindness, or trying harder. Those things matter, but they do not purchase forgiveness.",
        ],
      },
      {
        heading: "Repent and trust him",
        paragraphs: [
          "Jesus’ first public call was simple: repent and believe the gospel. Repentance is a turn. You stop trusting yourself as the one who can make you right with God, and you trust Christ.",
          "Paul says that if you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved. Tell him that, in your own words, and mean it.",
        ],
      },
      {
        heading: "Take your first steps",
        paragraphs: [
          "Tell a believer what you have decided. Ask about baptism, the public sign that you belong to Jesus.",
          "Get a Bible you can understand and begin with John. Talk to God every day, even briefly.",
        ],
      },
      {
        heading: "A disciple’s life",
        paragraphs: [
          "Jesus said that anyone who would follow him must deny self, take up the cross daily, and follow. Following costs comfort. It is also where real life is.",
          "He said that if you love him, you will keep his commands. Obedience is the fruit of love, not the fee for it. When you stumble, confess it and get up again.",
        ],
      },
      {
        heading: "Count the cost and the gift",
        paragraphs: [
          "Jesus never hid that following him would be costly. He also said that whoever loses their life for his sake will find it.",
          "You will not follow perfectly. The Holy Spirit lives in believers to help them, and Jesus promised to be with his people always.",
        ],
      },
      {
        heading: "Learn by doing",
        paragraphs: [
          "Choose one teaching from Matthew 5 to 7 and practice it this week. Make peace with someone, pray for a person you find hard to love, or give without announcing it.",
          "Then talk honestly with a friend about how it went. Disciples grow by hearing, doing, and trying again.",
        ],
      },
      {
        heading: "Walk with others",
        paragraphs: [
          "Jesus sends his people to make disciples, baptizing them and teaching them to obey everything he commanded. No one is meant to figure this out in isolation.",
          "Find a Bible group. Read with them, talk about what Jesus said, and pray. That is how faith becomes a shared life instead of a private idea.",
        ],
      },
    ],
  },
];
