import type { NarratableContent } from "../content/audio";
import type { PrayerCategory, PrayerCategoryId, PrayerGuide } from "./types";

export const PRAYERS_PATH = "/prayers";

export const PRAYER_CATEGORIES: PrayerCategory[] = [
  {
    id: "daily-rhythms",
    name: "Daily Rhythms",
    description: "Morning, bedtime, meals, and short prayers for everyday faith",
  },
  {
    id: "peace-healing",
    name: "Peace & Healing",
    description: "Prayers for anxiety, grief, strength, protection, and healing",
  },
  {
    id: "relationships-family",
    name: "Relationships & Family",
    description: "Prayers for marriage, children, friends, and family",
  },
  {
    id: "guidance-faith",
    name: "Guidance & Faith",
    description: "Prayers for guidance, work, finances, forgiveness, and salvation",
  },
];

export const PRAYER_GUIDES: PrayerGuide[] = [
  {
    slug: "morning-prayer",
    name: "Morning Prayer",
    title: "Morning Prayer: A Simple Way to Start the Day with God",
    category: "daily-rhythms",
    shortPrayer:
      "Father, thank You for this new day. Your mercies are new this morning, and I receive them as a gift. I give You my thoughts, my work, my conversations, and my worries. Lead me by Your Spirit, keep me close to Jesus, and help me love the people I meet. I cannot live this day well without You. In Jesus’ name, Amen.",
    deepPrayer:
      "Lord God, I wake up in Your care. Before the noise of the day begins, I turn my heart toward You. Thank You for breath, for light, and for another chance to walk with Jesus. Forgive me for yesterday’s hurry and pride. Wash me clean and start me fresh. Holy Spirit, quiet my mind so I can hear You. Show me what matters today and what I can leave in Your hands. Guard my words. Soften my reactions. Give me wisdom for decisions, patience for interruptions, and courage for hard conversations. If I feel tired or anxious, remind me that You go before me. Bless my family, my work, and anyone who will cross my path. Let me notice people who need kindness. Keep me from living for myself. Jesus, be Lord of this ordinary day. I trust You with what I can see and what I cannot. In Your name I pray, Amen.",
    verses: [
      {
        reference: "Lamentations 3:22-23",
        takeaway: "God’s mercies are new every morning; His faithfulness is great.",
      },
      {
        reference: "Psalm 5:3",
        takeaway: "In the morning you can lay your requests before the Lord and wait in hope.",
      },
      {
        reference: "Psalm 143:8",
        takeaway: "Ask God to let you hear of His love in the morning and to show you the way you should go.",
      },
      {
        reference: "Mark 1:35",
        takeaway: "Jesus Himself rose early to pray, making space with the Father before the crowds came.",
      },
      {
        reference: "Psalm 90:14",
        takeaway: "Ask to be satisfied with God’s love in the morning so you can rejoice all day.",
      },
    ],
    read: "Read Psalm 5:1-3 or Lamentations 3:22-26 before you check your phone. Let one phrase stay with you as you get ready.",
    talk: "Tell God, or a trusted person, one hope and one worry for today. What would it look like to walk with Jesus in the next hour?",
    pray: "Pray the short morning prayer aloud. Then name three people or tasks and ask God to go with you into each one.",
    faqs: [
      {
        question: "What if I am not a morning person?",
        answer:
          "Morning prayer is about turning toward God at the start of your day, not about a perfect hour. A few honest sentences after you wake still count.",
      },
      {
        question: "Do I need a long quiet time to pray well?",
        answer:
          "No. A short, sincere prayer can set the tone. If you have more time, add Scripture and silence. Consistency matters more than length.",
      },
      {
        question: "What if my mind races as soon as I wake up?",
        answer:
          "That is common. Begin by thanking God for one thing, then hand Him the first worry you notice. You can return to prayer later if thoughts scatter.",
      },
    ],
    relatedSlugs: ["bedtime-prayer", "short-daily-prayer", "the-lords-prayer", "prayer-for-guidance"],
  },
  {
    slug: "bedtime-prayer",
    name: "Bedtime Prayer",
    title: "Bedtime Prayer: Resting Your Heart in God’s Care",
    category: "daily-rhythms",
    shortPrayer:
      "Lord, I lie down in Your care. Thank You for carrying me through this day. Forgive what I did wrong, heal what hurt, and quiet what still races in my mind. Watch over the people I love. Give me rest, and if I wake in the night, remind me that You are near. I trust You with tomorrow. In Jesus’ name, Amen.",
    deepPrayer:
      "Father, the day is ending, and I come to You as I am—tired, grateful, and sometimes unfinished. Thank You for every mercy I noticed and every mercy I missed. I confess the sharp word, the wasted hour, the worry I carried instead of giving to You. Wash me in Jesus’ forgiveness so I do not take shame to bed. I place tomorrow’s list in Your hands: the appointments, the bills, the conversations, the unknowns. You will still be God while I sleep. Holy Spirit, settle my body and my thoughts. If fear or regret knocks, help me answer with Your promises. Bless my home. Protect those I love. Comfort anyone who cannot sleep tonight. Jesus, You slept in a boat in a storm because the Father held You. Teach me that kind of trust. I rest because You do not. In Your name, Amen.",
    verses: [
      {
        reference: "Psalm 4:8",
        takeaway: "You can lie down and sleep in peace, because the Lord makes you dwell in safety.",
      },
      {
        reference: "Psalm 127:2",
        takeaway: "God gives sleep to those He loves; rest is a gift, not a failure to keep striving.",
      },
      {
        reference: "Proverbs 3:24",
        takeaway: "When you lie down you need not be afraid; your sleep can be sweet under God’s care.",
      },
      {
        reference: "Psalm 63:6",
        takeaway: "Remembering God on your bed can turn nighttime thoughts toward worship.",
      },
      {
        reference: "Matthew 11:28",
        takeaway: "Jesus invites the weary to come to Him and find rest.",
      },
    ],
    read: "Read Psalm 4 slowly before you turn out the light. Pause after verse 8 and breathe.",
    talk: "Name one thing from today you want to thank God for, and one thing you need to release before sleep.",
    pray: "Pray the bedtime prayer, then sit quietly for a minute. If a worry returns, repeat: “Lord, I trust You with this.”",
    faqs: [
      {
        question: "What if I cannot fall asleep after I pray?",
        answer:
          "Prayer is not a switch that always brings instant sleep. Keep resting in God’s presence. If sleeplessness continues, wise medical care can sit alongside prayer.",
      },
      {
        question: "Should I confess every detail before bed?",
        answer:
          "Bring what the Spirit brings to mind, receive Jesus’ forgiveness, and let the rest go. Bedtime is for trust, not for replaying every failure.",
      },
      {
        question: "Is it okay to pray in bed if I am exhausted?",
        answer:
          "Yes. God hears whispered prayers. A short honest prayer from a tired heart is still worship.",
      },
    ],
    relatedSlugs: ["morning-prayer", "prayer-for-peace", "short-daily-prayer", "prayer-for-protection"],
  },
  {
    slug: "short-daily-prayer",
    name: "Short Daily Prayer",
    title: "Short Daily Prayer: A Simple Prayer You Can Pray Anytime",
    category: "daily-rhythms",
    shortPrayer:
      "Jesus, I am here. Thank You for loving me. Forgive me, lead me, and fill me with Your Spirit. Help me trust You in this moment and love the next person I see. I give You this day. Amen.",
    deepPrayer:
      "Lord Jesus, I do not need many words to come to You, but I do need You. Thank You that I can pray in a kitchen, a car, a hallway, or a quiet room. You are near. I praise You for who You are—holy, kind, and faithful. I confess that I often rush past You. Forgive me and draw me back. I ask for today’s bread: enough grace, enough wisdom, enough strength. Keep me from temptation, and rescue me when I start to wander. Bless the people on my mind. Use my ordinary hours for love. If I only have thirty seconds, let those seconds be real. If I have more time, teach me to linger. Holy Spirit, pray in me when I do not know what to say. Father, I am Yours. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "1 Thessalonians 5:16-18",
        takeaway: "Rejoice, pray without ceasing, and give thanks—prayer can thread through an ordinary day.",
      },
      {
        reference: "Psalm 55:17",
        takeaway: "Evening, morning, and noon you can cry out, and God hears.",
      },
      {
        reference: "Matthew 6:6",
        takeaway: "The Father who sees in secret welcomes simple, private prayer.",
      },
      {
        reference: "Romans 8:26",
        takeaway: "When you are weak, the Spirit helps you and intercedes.",
      },
      {
        reference: "Philippians 4:6",
        takeaway: "In everything, by prayer, you can make your requests known to God.",
      },
    ],
    read: "Read 1 Thessalonians 5:16-18. Notice that prayer sits beside joy and thanksgiving, not only crisis.",
    talk: "Where in your day could a thirty-second prayer fit—before a meeting, at a stoplight, or after a hard text?",
    pray: "Set a simple cue, such as washing your hands or sitting down to eat, and pray the short daily prayer then.",
    faqs: [
      {
        question: "Is a short prayer too small to matter?",
        answer:
          "No. God looks at the heart. A brief, sincere prayer can be more faithful than a long prayer said on autopilot.",
      },
      {
        question: "Can I pray the same short prayer every day?",
        answer:
          "Yes. Repeated prayers can become a steady rhythm. You can also add one fresh sentence about today’s need.",
      },
      {
        question: "What if I forget to pray until evening?",
        answer:
          "Begin then. God is not keeping score against you. Turn toward Him as soon as you remember.",
      },
    ],
    relatedSlugs: ["morning-prayer", "bedtime-prayer", "the-lords-prayer", "prayer-before-eating"],
  },
  {
    slug: "the-lords-prayer",
    name: "The Lord's Prayer",
    title: "The Lord's Prayer: How Jesus Taught Us to Pray",
    category: "daily-rhythms",
    shortPrayer:
      "Our Father in heaven, hallowed be Your name. Your kingdom come, Your will be done, on earth as it is in heaven. Give us today our daily bread. Forgive us our debts, as we also have forgiven our debtors. Lead us not into temptation, but deliver us from evil. For Yours is the kingdom, the power, and the glory forever. Amen.",
    deepPrayer:
      "Our Father in heaven, I come as Your child through Jesus. Holy is Your name—above my plans, my fears, and my reputation. Let Your kingdom come in my heart, my home, and my work. Let Your will be done, even when I would choose an easier road. Give me today what I need: daily bread, daily grace, daily wisdom. I do not need to clutch tomorrow if You are my Father today. Forgive my sins as I forgive those who have sinned against me. Soften any bitterness I am still holding. Lead me away from temptation, and deliver me from evil—seen and unseen. I cannot rescue myself. You can. Yours is the kingdom, the power, and the glory forever. Teach me to pray this slowly, not as a formula, but as a way of living with You. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Matthew 6:9-13",
        takeaway: "Jesus gave His disciples a pattern: worship, surrender, daily need, forgiveness, and protection.",
      },
      {
        reference: "Luke 11:1-4",
        takeaway: "When the disciples asked Jesus to teach them to pray, He gave them this prayer.",
      },
      {
        reference: "Matthew 6:7-8",
        takeaway: "The Father knows what you need before you ask; prayer is relationship, not performance.",
      },
      {
        reference: "Romans 8:15",
        takeaway: "By the Spirit you can cry, “Abba, Father,” because you belong to God through Christ.",
      },
      {
        reference: "Matthew 6:14-15",
        takeaway: "Jesus ties receiving forgiveness to a willingness to forgive others.",
      },
    ],
    read: "Read Matthew 6:5-15. Notice what Jesus says about secret prayer just before He teaches these words.",
    talk: "Which line of the Lord’s Prayer do you most need today—daily bread, forgiveness, or deliverance?",
    pray: "Pray the Lord’s Prayer slowly, pausing after each line to add one personal sentence.",
    faqs: [
      {
        question: "Should I only pray the Lord’s Prayer word for word?",
        answer:
          "The exact words are a gift, and they are also a pattern. You can pray them as Jesus taught them and then pray freely in your own words.",
      },
      {
        question: "Why does it say “our Father” instead of “my Father”?",
        answer:
          "Jesus teaches us to pray as part of God’s family. Your needs matter, and so do the needs of others.",
      },
      {
        question: "What if I struggle to forgive someone while praying this?",
        answer:
          "Tell God the truth. Ask Him to begin the work of forgiveness in you. Willingness can come before feelings catch up.",
      },
    ],
    relatedSlugs: ["morning-prayer", "prayer-for-forgiveness", "prayer-for-guidance", "short-daily-prayer"],
  },
  {
    slug: "prayer-before-eating",
    name: "Prayer Before Eating",
    title: "Prayer Before Eating: Giving Thanks for Daily Bread",
    category: "daily-rhythms",
    shortPrayer:
      "Father, thank You for this food and for the hands that prepared it. Bless it to our bodies, and bless us to Your service. Teach us to receive daily bread with grateful hearts, and remember those who are hungry today. In Jesus’ name, Amen.",
    deepPrayer:
      "Lord God, every good gift comes from You, including this meal. Thank You for soil, rain, work, and provision that I often take for granted. Thank You for the people who grew, shipped, cooked, and shared this food. Bless it to nourish us. As we eat, keep us from hurry and complaint. Make this table a place of kindness, listening, and peace. If we eat alone, remind us that we are not abandoned—You are with us. Forgive us when we waste, hoard, or forget the poor. Open our eyes to someone who needs a meal, a grocery gift, or a welcome at the table. Jesus, You took bread, gave thanks, and broke it. Teach us that same gratitude. Feed our souls as well as our bodies. May this ordinary meal become an act of worship. In Your name, Amen.",
    verses: [
      {
        reference: "1 Timothy 4:4-5",
        takeaway: "Food is received with thanksgiving, for it is made holy by the Word of God and prayer.",
      },
      {
        reference: "Matthew 6:11",
        takeaway: "Jesus taught us to ask the Father for daily bread, trusting Him for today’s provision.",
      },
      {
        reference: "Psalm 145:15-16",
        takeaway: "The eyes of all look to God, and He gives food in due season.",
      },
      {
        reference: "Acts 2:46-47",
        takeaway: "The early church broke bread with glad and generous hearts, praising God.",
      },
      {
        reference: "Deuteronomy 8:10",
        takeaway: "When you have eaten and are full, bless the Lord your God for the good land He has given.",
      },
    ],
    read: "Read 1 Timothy 4:4-5 before a meal this week. Let thanksgiving be the first word at the table.",
    talk: "Who helped make this meal possible, and who nearby might need food or company?",
    pray: "Pray the mealtime prayer aloud, even if you are eating alone. Thank God by name for one provision.",
    faqs: [
      {
        question: "Do I have to pray out loud before eating?",
        answer:
          "No. Silent gratitude is real prayer. Praying aloud can bless a household, but God hears either way.",
      },
      {
        question: "What if I forget and start eating?",
        answer:
          "Thank God when you remember, even mid-meal. Gratitude is welcome at any point.",
      },
      {
        question: "How can mealtime prayer include people who are hungry?",
        answer:
          "Ask God to provide for them, and ask Him to show you one practical way to help—sharing food, giving, or inviting someone in.",
      },
    ],
    relatedSlugs: ["short-daily-prayer", "morning-prayer", "prayer-for-family", "prayer-for-finances"],
  },
  {
    slug: "prayer-for-healing",
    name: "Prayer for Healing",
    title: "Prayer for Healing: Asking God for Restoration and Hope",
    category: "peace-healing",
    shortPrayer:
      "Lord Jesus, You are the healer of body, mind, and soul. I bring You this sickness, pain, or weariness. Have mercy on me. If it is Your will, restore health. Give wisdom to doctors and caregivers. Hold me if healing comes slowly. Keep me from fear, fill me with Your presence, and let me trust You either way. In Your name, Amen.",
    deepPrayer:
      "Father, You see every diagnosis, every ache, and every night of poor sleep. Nothing about this body or mind is hidden from You. I ask for healing in Jesus’ name. Touch what medicine cannot reach, and bless the care I am receiving. Give skill to those who treat me, and patience to those who walk with me. If this illness belongs to someone I love, be near to them and to me as I wait. Heal memories as well as symptoms. Heal fear. Heal shame. I confess that I sometimes demand answers more than I seek You. Forgive me, and teach me to lament honestly and hope stubbornly. Jesus, You touched lepers, opened blind eyes, and also walked with people through long suffering. I trust Your compassion even when I do not understand Your timing. Holy Spirit, be my comfort. Church, family, and friends—use them as Your hands. Whether restoration comes quickly or slowly, keep me Yours. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "James 5:14-15",
        takeaway: "The church is invited to pray over the sick, and the prayer of faith matters to God.",
      },
      {
        reference: "Psalm 147:3",
        takeaway: "The Lord heals the brokenhearted and binds up their wounds.",
      },
      {
        reference: "Jeremiah 17:14",
        takeaway: "You can ask, “Heal me, Lord, and I will be healed,” because salvation belongs to Him.",
      },
      {
        reference: "Isaiah 53:5",
        takeaway: "By Jesus’ wounds we are healed—ultimately in Him, even as we wait for full restoration.",
      },
      {
        reference: "2 Corinthians 12:9",
        takeaway: "God’s grace is sufficient; His power is made perfect in weakness.",
      },
    ],
    read: "Read Psalm 103:1-5 or Mark 5:25-34. Notice both God’s power and His personal compassion.",
    talk: "What hurts most right now—the body, the fear, or the waiting? Who can pray with you this week?",
    pray: "Ask Jesus for healing, for wise care, and for peace while you wait. Invite one believer to pray with you.",
    faqs: [
      {
        question: "If I have faith, will God always heal immediately?",
        answer:
          "God can heal instantly, gradually, or through medical care. Faith trusts His goodness even when the timeline is hard. Scripture also honors lament while we wait.",
      },
      {
        question: "Should I pray and also see a doctor?",
        answer:
          "Yes. Prayer and medical care can work together. Seeking treatment is not a lack of faith.",
      },
      {
        question: "How do I pray for someone who is not healed?",
        answer:
          "Keep asking, keep loving, and keep pointing to Jesus. Presence, practical help, and honest prayer are gifts even in long illness.",
      },
    ],
    relatedSlugs: ["prayer-for-strength", "prayer-for-peace", "prayer-for-grief", "prayer-for-anxiety"],
    helpSlug: "healing",
  },
  {
    slug: "prayer-for-anxiety",
    name: "Prayer for Anxiety",
    title: "Prayer for Anxiety: Casting Your Cares on God",
    category: "peace-healing",
    shortPrayer:
      "Father, my mind is loud and my chest is tight. I bring You every worry I cannot shake. You tell me not to be anxious, and You also invite me to pray. I cast these cares on You because You care for me. Guard my heart and mind with Your peace in Christ Jesus. Help me take the next faithful step. In Jesus’ name, Amen.",
    deepPrayer:
      "Lord, anxiety has been sitting with me—sometimes as a hum, sometimes as a storm. I do not want to pretend I am fine. You already know the thoughts that loop: What if this fails? What if they leave? What if I cannot cope? I hand You each one. Jesus, You were never hurried by the world’s panic, and You are not overwhelmed by mine. Breathe Your peace into my body. Slow my thoughts. Help me tell the truth to a safe person if I have been hiding. Give me wisdom for practical decisions, and freedom from trying to control what is not mine. If I need counseling, rest, or medical help, lead me there without shame. Holy Spirit, interrupt the spiral with what is true: God is with me, today’s grace is enough, and nothing can separate me from Christ’s love. I receive Your peace as a gift, not a performance. Stay with me in this hour. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Philippians 4:6-7",
        takeaway: "Pray about everything with thanksgiving; God’s peace can guard your heart and mind in Christ.",
      },
      {
        reference: "1 Peter 5:7",
        takeaway: "Cast all your anxiety on Him, because He cares for you.",
      },
      {
        reference: "Matthew 6:34",
        takeaway: "Jesus frees you from tomorrow’s spiral so you can receive today’s grace.",
      },
      {
        reference: "Isaiah 41:10",
        takeaway: "Do not fear, for God is with you; He will strengthen and uphold you.",
      },
      {
        reference: "John 14:27",
        takeaway: "Jesus gives a peace the world cannot manufacture or take away.",
      },
    ],
    read: "Read Philippians 4:4-9 slowly. Notice the path from prayer to peace to what you choose to think about.",
    talk: "Name your top worry out loud to God or a trusted friend. What is one next step that is actually yours to take?",
    pray: "Pray the short prayer, then thank God for one specific mercy. Ask for peace that guards, not a life with no problems.",
    faqs: [
      {
        question: "Is feeling anxious a failure of faith?",
        answer:
          "No. Scripture invites anxious people to pray. Faith brings fear to God; it does not require you to never feel fear.",
      },
      {
        question: "Can prayer and counseling work together?",
        answer:
          "Yes. God often uses both spiritual practices and skilled care. Seeking help can be an act of wisdom.",
      },
      {
        question: "What if peace does not come immediately?",
        answer:
          "Keep practicing prayer and truth. Peace can grow gradually while you take today’s step and receive support.",
      },
    ],
    relatedSlugs: ["prayer-for-peace", "prayer-for-strength", "prayer-for-protection", "bedtime-prayer"],
    helpSlug: "anxiety",
  },
  {
    slug: "prayer-for-peace",
    name: "Prayer for Peace",
    title: "Prayer for Peace: Receiving the Calm Jesus Gives",
    category: "peace-healing",
    shortPrayer:
      "Jesus, You said, “Peace I leave with you; My peace I give you.” I receive that gift now. Quiet the storm in me. Settle my thoughts, my home, and my relationships where I can obey. Let Your peace rule in my heart. I trust You with what I cannot fix tonight. In Your name, Amen.",
    deepPrayer:
      "Prince of Peace, I come to You restless. Some of my unrest is worry, some is conflict, some is a tired soul that has not sat still with You. I ask for Your peace—not numbness, and not pretending, but the deep steadiness that comes from being held by God. Speak to the winds in my mind as You spoke to the sea. Where I have been striving to earn rest, teach me to receive it. Where I have avoided a hard conversation, give me courage wrapped in gentleness. Where my home feels tense, make me a person of peace. Father, keep my mind stayed on You. Holy Spirit, remind me of Jesus’ words when fear returns at night. I lay down the need to have every answer before I can rest. You are my peace. Guard me, guide me, and let me sleep or work from that place. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "John 14:27",
        takeaway: "Jesus leaves His peace with His people—a gift, not a mood they must manufacture.",
      },
      {
        reference: "Isaiah 26:3",
        takeaway: "God keeps in perfect peace the one whose mind is stayed on Him.",
      },
      {
        reference: "Philippians 4:7",
        takeaway: "The peace of God, which surpasses understanding, guards hearts and minds in Christ.",
      },
      {
        reference: "Colossians 3:15",
        takeaway: "Let the peace of Christ rule in your hearts, as members of one body.",
      },
      {
        reference: "Psalm 29:11",
        takeaway: "The Lord gives strength to His people and blesses them with peace.",
      },
    ],
    read: "Read John 14:25-27. Let Jesus’ promise of peace be spoken over your actual situation.",
    talk: "Where do you most need peace—your thoughts, a relationship, or your body at night?",
    pray: "Ask Jesus for His peace by name. Then sit in silence for one minute without trying to solve anything.",
    faqs: [
      {
        question: "Is Christian peace the same as feeling calm all the time?",
        answer:
          "No. God’s peace can be present even when emotions are mixed. It is rooted in Christ’s presence and promises.",
      },
      {
        question: "What if conflict is stealing my peace?",
        answer:
          "Pray for wisdom and a humble next step. Peace sometimes grows as you pursue reconciliation or set a healthy boundary.",
      },
      {
        question: "How can I pray for peace at night?",
        answer:
          "Hand God tomorrow’s list, read a short psalm, and ask Jesus to quiet your mind. Repeat a verse if thoughts return.",
      },
    ],
    relatedSlugs: ["prayer-for-anxiety", "bedtime-prayer", "prayer-for-strength", "prayer-for-protection"],
    helpSlug: "peace-at-night",
  },
  {
    slug: "prayer-for-strength",
    name: "Prayer for Strength",
    title: "Prayer for Strength: When You Feel Weak or Worn Down",
    category: "peace-healing",
    shortPrayer:
      "Lord, I am tired and I need strength that I do not have. You give power to the faint. Renew me. Help me do the next right thing without pretending I am invincible. When I am weak, let Your power rest on me. I lean on Jesus, not on my own grit. In His name, Amen.",
    deepPrayer:
      "God of all strength, I admit my limits. The work is heavy, the grief is long, the temptation is near, or the caregiving never seems to end. I cannot manufacture courage by talking louder to myself. I need You. Thank You that You do not despise weakness. Jesus, You were weary by a well and still offered living water. Meet me in my weariness. Strengthen my body if it is failing, my mind if it is foggy, and my will if it is slipping. Give me strength to repent where I have been harsh, to keep a promise, to show up for someone, or simply to get through this day without despair. Holy Spirit, be the helper Jesus promised. Surround me with people who will carry a corner of the load. Teach me to rest without guilt and to labor without pride. I can do all things through Christ who strengthens me—including asking for help. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Isaiah 40:29-31",
        takeaway: "God gives power to the faint; those who wait on the Lord renew their strength.",
      },
      {
        reference: "Philippians 4:13",
        takeaway: "You can face plenty and need through Christ who strengthens you.",
      },
      {
        reference: "2 Corinthians 12:9-10",
        takeaway: "Christ’s power is made perfect in weakness; His grace is enough.",
      },
      {
        reference: "Psalm 46:1",
        takeaway: "God is a very present help in trouble—strength that is near, not distant.",
      },
      {
        reference: "Ephesians 3:16",
        takeaway: "Ask to be strengthened with power through the Spirit in your inner being.",
      },
    ],
    read: "Read Isaiah 40:28-31. Notice that strength comes to those who wait on the Lord, not only to those who push harder.",
    talk: "Where are you most depleted—physically, emotionally, or spiritually? What help would be wise to receive?",
    pray: "Ask God for strength for the next faithful step, and for humility to rest and receive care.",
    faqs: [
      {
        question: "Does asking for strength mean I should never rest?",
        answer:
          "No. God gives sleep to His beloved. Strength includes wise rest, not endless striving.",
      },
      {
        question: "What if I feel weak in my faith, not just my body?",
        answer:
          "Tell Jesus. He is gentle with weak faith. Strength often returns as you stay near Him and His people.",
      },
      {
        question: "Can God strengthen me through other people?",
        answer:
          "Yes. Friends, church, counselors, and family can be part of how God upholds you.",
      },
    ],
    relatedSlugs: ["prayer-for-anxiety", "prayer-for-healing", "prayer-for-guidance", "prayer-for-protection"],
    helpSlug: "fear",
  },
  {
    slug: "prayer-for-protection",
    name: "Prayer for Protection",
    title: "Prayer for Protection: Asking God to Guard You and Those You Love",
    category: "peace-healing",
    shortPrayer:
      "Lord, You are my refuge and fortress. I ask You to protect me, my family, and those I love—body, mind, and soul. Guard our going out and coming in. Keep us from evil, from harm, and from the schemes of the enemy. I trust myself to Your care. In Jesus’ name, Amen.",
    deepPrayer:
      "Almighty God, the world can feel unsafe, and my heart knows it. I do not ask for a life with no hardship, but I do ask for Your covering. Watch over my home. Protect children as they sleep and as they go. Guard travelers, workers, and anyone walking through a dangerous place or a dangerous season. Jesus, You prayed that the Father would keep Your people from the evil one. I pray that prayer now. Put a hedge of mercy around us. Give wisdom for locks, boundaries, and wise choices, and give peace where I cannot control outcomes. Protect my mind from lies, my mouth from harm, and my steps from temptation. If I am afraid, remind me that You are a shield. If someone I love is in danger, be their defender. Holy Spirit, make me alert without becoming anxious. I hide myself in You. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Psalm 91:1-2",
        takeaway: "Whoever dwells in the shelter of the Most High can say, “He is my refuge and fortress.”",
      },
      {
        reference: "Psalm 121:7-8",
        takeaway: "The Lord watches over your life; He keeps your going out and coming in.",
      },
      {
        reference: "2 Thessalonians 3:3",
        takeaway: "The Lord is faithful; He will strengthen and protect you from the evil one.",
      },
      {
        reference: "Proverbs 18:10",
        takeaway: "The name of the Lord is a strong tower; the righteous run to it and are safe.",
      },
      {
        reference: "John 17:15",
        takeaway: "Jesus asked the Father to protect His followers from the evil one.",
      },
    ],
    read: "Read Psalm 121. Let each verse answer the fear that God is far away.",
    talk: "Who or what are you most concerned about protecting right now? What wise, practical step belongs with this prayer?",
    pray: "Pray protection over your household by name. Ask God for both covering and courage.",
    faqs: [
      {
        question: "If I pray for protection, why do bad things still happen?",
        answer:
          "Prayer is trust in God’s care, not a guarantee that we will never suffer. He remains a refuge even in grief, and He promises to be with His people.",
      },
      {
        question: "Should I pray and also take practical safety steps?",
        answer:
          "Yes. Wisdom and prayer belong together—locks, boundaries, medical care, and asking for help can all honor God.",
      },
      {
        question: "How do I pray when fear is loud?",
        answer:
          "Tell God the fear plainly, then read a promise such as Psalm 121. Repeat a short prayer until your breathing slows.",
      },
    ],
    relatedSlugs: ["prayer-for-peace", "prayer-for-strength", "bedtime-prayer", "prayer-for-family"],
    helpSlug: "fear",
  },
  {
    slug: "prayer-for-grief",
    name: "Prayer for Grief",
    title: "Prayer for Grief: Bringing Your Tears to the God Who Comforts",
    category: "peace-healing",
    shortPrayer:
      "God of all comfort, You see my tears. I miss what I have lost, and I do not have to hide that from You. Hold me. Sit with me in this sorrow. Give me strength for this day, and hope that does not rush my grief. Jesus, You wept, and You are near. In Your name, Amen.",
    deepPrayer:
      "Father, grief has made the world feel unfamiliar. I thank You for the love that makes this loss hurt so much. I bring You the empty chair, the unfinished conversation, the future that changed. I do not understand all Your ways, and I will not pretend I do. Jesus, You stood at a tomb and wept. Thank You that sorrow is not a lack of faith. Comfort me with Your presence more than with quick explanations. When waves of missing come, catch me. When I feel numb, stay. When I feel angry, hear me. Surround me with people who will remember, listen, and not hurry me. If guilt is mixed with grief, apply Jesus’ mercy. If I am caring for someone else who mourns, give me gentle words. Holy Spirit, carry prayers I cannot form. Promise-keeper, I hold on to resurrection hope: death does not have the last word. Until that day, be my shelter. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Psalm 34:18",
        takeaway: "The Lord is close to the brokenhearted and saves those crushed in spirit.",
      },
      {
        reference: "John 11:35",
        takeaway: "Jesus wept. Grief is not faithlessness; God enters sorrow.",
      },
      {
        reference: "Matthew 5:4",
        takeaway: "Blessed are those who mourn, for they will be comforted.",
      },
      {
        reference: "2 Corinthians 1:3-4",
        takeaway: "God is the Father of compassion, who comforts us in all our troubles.",
      },
      {
        reference: "Revelation 21:4",
        takeaway: "A day is coming when God will wipe away every tear.",
      },
    ],
    read: "Read John 11:17-44. Watch how Jesus both weeps and speaks resurrection hope.",
    talk: "What do you miss most, and what kind of comfort actually helps—presence, stories, or quiet?",
    pray: "Ask God for comfort, courage for hard days, and hope that does not erase love.",
    faqs: [
      {
        question: "How long should grief last?",
        answer:
          "There is no fixed timeline. Waves may return on ordinary days and anniversaries. Keep receiving care and hope.",
      },
      {
        question: "Is anger in grief wrong?",
        answer:
          "Anger can be part of lament. Bring it honestly to God rather than letting it harden you or isolate you.",
      },
      {
        question: "How can friends help someone who is grieving?",
        answer:
          "Show up, listen, remember important dates, and avoid forcing quick silver linings.",
      },
    ],
    relatedSlugs: ["prayer-for-healing", "prayer-for-peace", "prayer-for-a-friend", "prayer-for-family"],
    helpSlug: "grief",
  },
  {
    slug: "prayer-for-family",
    name: "Prayer for Family",
    title: "Prayer for Family: Asking God to Bless and Hold Your Household",
    category: "relationships-family",
    shortPrayer:
      "Father, I lift my family to You. Bless our home with love, patience, and peace. Heal what is strained, protect what is tender, and draw each of us closer to Jesus. Help us forgive quickly, speak kindly, and carry one another’s burdens. Make our household a place where Christ is welcome. In Jesus’ name, Amen.",
    deepPrayer:
      "Lord, You set the lonely in families, and You also see every family that is complicated. I pray for mine as it actually is—joyful, tired, blended, grieving, or far apart. Bless parents, children, grandparents, and those who feel like family even without the same last name. Where there is laughter, keep it. Where there is silence, give courage to speak. Where there is conflict, give humility and a willingness to listen. Protect our home from bitterness, addiction, and despair. Provide what we need. Teach us to share meals, chores, and prayers without keeping score. Jesus, be Lord of our ordinary evenings. Holy Spirit, convict us when we are harsh and comfort us when we are weary. If someone in the family does not yet know You, draw them with kindness and truth. If distance or death has changed us, hold the empty places. Make us a people who belong to You first, and then to one another. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Joshua 24:15",
        takeaway: "As for me and my house, we will serve the Lord—a household can choose worship together.",
      },
      {
        reference: "Psalm 127:1",
        takeaway: "Unless the Lord builds the house, the builders labor in vain.",
      },
      {
        reference: "Colossians 3:13-14",
        takeaway: "Bear with one another, forgive, and put on love, which binds everything together.",
      },
      {
        reference: "Deuteronomy 6:6-7",
        takeaway: "God’s words belong in daily family life—talk of them at home and along the way.",
      },
      {
        reference: "1 Peter 4:8",
        takeaway: "Above all, keep loving one another earnestly, for love covers a multitude of sins.",
      },
    ],
    read: "Read Colossians 3:12-17. Ask which household command your family most needs this week.",
    talk: "What is one way your family could practice kindness or prayer together in the next few days?",
    pray: "Pray for each family member by name. Ask God to bless, protect, and draw them to Jesus.",
    faqs: [
      {
        question: "How do I pray for a family that is divided?",
        answer:
          "Pray for peace, wisdom, and soft hearts. You can ask God to heal relationships without pretending the pain is small.",
      },
      {
        question: "What if I live alone?",
        answer:
          "You can still pray for relatives, church family, and friends. God is near, and His people can become household.",
      },
      {
        question: "Should family prayer be long and formal?",
        answer:
          "No. A short blessing at dinner or bedtime can be a faithful start. Warmth matters more than polish.",
      },
    ],
    relatedSlugs: ["prayer-for-marriage", "prayer-for-children", "prayer-for-a-friend", "prayer-before-eating"],
    helpSlug: "parenting",
  },
  {
    slug: "prayer-for-marriage",
    name: "Prayer for Marriage",
    title: "Prayer for Marriage: Asking God to Strengthen Love and Faithfulness",
    category: "relationships-family",
    shortPrayer:
      "Lord, thank You for the gift of marriage. Bless my spouse and me. Give us patience, honesty, and affection. Heal hurts we have caused each other. Help us forgive, serve, and stay faithful. Make our love a picture of Christ’s love for the church. In Jesus’ name, Amen.",
    deepPrayer:
      "Father, marriage is holy and also daily. I bring You our conversations, our calendars, our disappointments, and our joys. Thank You for the ways my spouse has loved me. Forgive me for selfishness, harsh words, neglect, or keeping score. Soften my heart. Help me see my spouse as You see them. Where we are weary, renew friendship. Where we are lonely in the same house, teach us to turn toward each other. Protect our covenant from temptation, contempt, and silence. Give us wisdom for money, parenting, in-laws, and work. If we are in a hard season, keep us from despair and lead us toward wise help. If I am praying as a single person for a future marriage, prepare me in holiness and kindness. Jesus, You loved the church and gave Yourself for her. Teach us that kind of love—sacrificial, truthful, and tender. Holy Spirit, make our home a place of peace. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Genesis 2:24",
        takeaway: "A man leaves father and mother and holds fast to his wife, and they become one flesh.",
      },
      {
        reference: "Ecclesiastes 4:12",
        takeaway: "A cord of three strands is not quickly broken—God belongs at the center of marriage.",
      },
      {
        reference: "Ephesians 5:25",
        takeaway: "Husbands are called to love their wives as Christ loved the church and gave Himself up for her.",
      },
      {
        reference: "1 Corinthians 13:4-7",
        takeaway: "Love is patient and kind; it keeps no record of wrongs and does not give up.",
      },
      {
        reference: "Colossians 3:19",
        takeaway: "Love your spouse, and do not be harsh.",
      },
    ],
    read: "Read 1 Corinthians 13:4-7 and ask which phrase your marriage most needs this week.",
    talk: "If it is safe, ask your spouse: “How can I love you better in this season?” Listen without defending.",
    pray: "Pray blessing over your spouse by name. Confess one way you can love more like Christ, then do it.",
    faqs: [
      {
        question: "Can I pray this if my marriage is struggling?",
        answer:
          "Yes. Bring the struggle honestly to God. Prayer can sit alongside counseling, repentance, and wise support.",
      },
      {
        question: "What if I am single?",
        answer:
          "You can pray for marriages around you, and you can ask God to form Christlike love in you now.",
      },
      {
        question: "How should I pray if I am in an unsafe marriage?",
        answer:
          "Pray for protection and wisdom, and seek safe, practical help. God cares about your safety as well as the covenant.",
      },
    ],
    relatedSlugs: ["prayer-for-family", "prayer-for-forgiveness", "prayer-for-children", "prayer-for-guidance"],
    helpSlug: "marriage",
  },
  {
    slug: "prayer-for-children",
    name: "Prayer for Children",
    title: "Prayer for Children: Covering Kids with Blessing and Prayer",
    category: "relationships-family",
    shortPrayer:
      "Father, I place these children in Your hands. Protect them, teach them, and draw their hearts to Jesus. Give them wisdom, kindness, and courage. Help me love them with patience and truth. Bless their bodies, minds, friendships, and futures. They belong to You first. In Jesus’ name, Amen.",
    deepPrayer:
      "Lord, children are a gift, and parenting can feel holy and overwhelming in the same hour. I pray for the children in my life—my own, my grandchildren, my students, or the kids I help raise. Guard them at school, online, and in friendships. Protect them from harm, bullying, and lies about who they are. Plant a love for Jesus that is real, not only inherited. Give them good sleep, good friends, and a hunger for what is true. Where a child is struggling—anxious, angry, grieving, or wandering—be near. Give parents and caregivers wisdom, unity, and rest. Forgive me when I have been impatient or distracted. Teach me to bless more than I correct, and to correct without crushing. Jesus, You welcomed children and laid hands on them. Welcome these little ones again. Holy Spirit, grow fruit in them over time. I release my fear and receive Your care. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Psalm 127:3",
        takeaway: "Children are a heritage from the Lord, a gift to be received with gratitude.",
      },
      {
        reference: "Mark 10:14",
        takeaway: "Jesus said, “Let the little children come to me,” and He welcomed them.",
      },
      {
        reference: "Proverbs 22:6",
        takeaway: "Train up a child in the way he should go; wise guidance shapes a life over time.",
      },
      {
        reference: "3 John 1:4",
        takeaway: "There is deep joy when children walk in the truth.",
      },
      {
        reference: "Isaiah 54:13",
        takeaway: "Ask that your children be taught by the Lord, and that great peace would be theirs.",
      },
    ],
    read: "Read Mark 10:13-16. Picture Jesus welcoming the children you are praying for.",
    talk: "What does this child most need from God right now—protection, friendship, healing, or a softer heart?",
    pray: "Pray a blessing over each child by name. Ask Jesus to draw them, and ask God to help you love them well today.",
    faqs: [
      {
        question: "Can I pray this for children who are not my own?",
        answer:
          "Yes. Grandparents, teachers, godparents, and church family can cover children in prayer.",
      },
      {
        question: "What if a child is far from God?",
        answer:
          "Keep praying, keep loving, and keep the door open. God pursues hearts, and your faithful presence matters.",
      },
      {
        question: "How do I pray when parenting feels exhausting?",
        answer:
          "Tell God the truth. Ask for patience for the next hour, and receive help from others. You are not meant to carry children alone.",
      },
    ],
    relatedSlugs: ["prayer-for-family", "prayer-for-marriage", "prayer-for-protection", "prayer-for-guidance"],
    helpSlug: "parenting",
  },
  {
    slug: "prayer-for-a-friend",
    name: "Prayer for a Friend",
    title: "Prayer for a Friend: Lifting Someone You Love to God",
    category: "relationships-family",
    shortPrayer:
      "Lord, I bring my friend to You. You know what they are carrying. Comfort them, guide them, and meet their need. If they are hurting, be near. If they are far from You, draw them with love. Help me be a faithful friend—present, honest, and kind. In Jesus’ name, Amen.",
    deepPrayer:
      "Father, thank You for friendship. You did not make us to walk alone. I lift up my friend by name. You know their private worries, their health, their work, their family, and their faith. Bless them with peace that holds. Provide what they need. Protect them from loneliness and from voices that tear them down. If they are celebrating, let me rejoice without envy. If they are grieving, help me stay when words are few. If our friendship has been strained, give us humility to repair it. If I have failed them, forgive me and show me how to make it right. Jesus, You called Your disciples friends. Teach me that kind of loyal love. Holy Spirit, prompt me to send the message, make the visit, or pray again when I would rather scroll past. Draw my friend closer to Christ. Use our friendship for good. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Proverbs 17:17",
        takeaway: "A friend loves at all times, including in adversity.",
      },
      {
        reference: "John 15:13-15",
        takeaway: "Jesus laid down His life and called His followers friends—friendship can be costly and holy.",
      },
      {
        reference: "Ecclesiastes 4:9-10",
        takeaway: "Two are better than one; if one falls, a friend can help them up.",
      },
      {
        reference: "Galatians 6:2",
        takeaway: "Bear one another’s burdens, and so fulfill the law of Christ.",
      },
      {
        reference: "Proverbs 27:17",
        takeaway: "As iron sharpens iron, so one person sharpens another.",
      },
    ],
    read: "Read John 15:12-17. Notice that Jesus ties friendship to love and self-giving.",
    talk: "What is your friend facing, and what would faithful presence look like this week—a call, a meal, or prayer together?",
    pray: "Pray for your friend by name. Then send a simple note: “I’m praying for you today.”",
    faqs: [
      {
        question: "Should I tell my friend I am praying for them?",
        answer:
          "Often yes, if it would encourage them. A short, sincere word can be a gift. Respect their comfort if they are private.",
      },
      {
        question: "How do I pray for a friend who does not share my faith?",
        answer:
          "Pray for their good, for God’s kindness to draw them, and for your friendship to be patient and true.",
      },
      {
        question: "What if the friendship is painful right now?",
        answer:
          "Pray for wisdom, healthy boundaries, and a heart that still wishes them well. Not every conflict is yours to fix alone.",
      },
    ],
    relatedSlugs: ["prayer-for-family", "prayer-for-grief", "prayer-for-forgiveness", "prayer-for-healing"],
    helpSlug: "friendship",
  },
  {
    slug: "prayer-for-forgiveness",
    name: "Prayer for Forgiveness",
    title: "Prayer for Forgiveness: Coming Clean and Receiving Mercy",
    category: "guidance-faith",
    shortPrayer:
      "Father, I have sinned against You in thought, word, and deed. I confess it without excuses. Thank You that Jesus died for me and rose again. Wash me clean. Create in me a clean heart. Help me forgive those who have hurt me, and make right what I can. I receive Your mercy. In Jesus’ name, Amen.",
    deepPrayer:
      "Holy God, I come into the light. You already know what I have done and what I have left undone. I stop hiding. I confess my pride, my anger, my lust, my neglect, my harsh tongue, and the ways I have loved myself more than You and my neighbor. I am sorry—not only because sin has consequences, but because it grieves You. Thank You that mercy is deeper than my failure. Jesus, Your blood speaks a better word than my shame. I receive forgiveness as a gift, not a wage. Now heal what my sin has touched. Give me courage to apologize where I should, to repay where I can, and to turn from the pattern that keeps pulling me back. Where I am the one who was wounded, begin the slow work of forgiving. I cannot do that in my own strength. Holy Spirit, keep me tender and truthful. Let gratitude, not guilt, have the last word. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "1 John 1:9",
        takeaway: "If we confess our sins, God is faithful and just to forgive and cleanse us.",
      },
      {
        reference: "Psalm 51:10",
        takeaway: "Ask God to create a clean heart and renew a right spirit within you.",
      },
      {
        reference: "Isaiah 1:18",
        takeaway: "Though sins are like scarlet, God can make them white as snow.",
      },
      {
        reference: "Ephesians 4:32",
        takeaway: "Be kind, tenderhearted, forgiving one another, as God in Christ forgave you.",
      },
      {
        reference: "Psalm 103:12",
        takeaway: "As far as the east is from the west, so far does God remove our transgressions.",
      },
    ],
    read: "Read Psalm 51:1-12. Let David’s honesty give you language for confession.",
    talk: "What do you need to confess to God, and is there a person you need to seek peace with?",
    pray: "Confess specifically, receive Jesus’ mercy, and ask for strength to take one reconciling step.",
    faqs: [
      {
        question: "What if I keep committing the same sin?",
        answer:
          "Keep coming to God. Confession is not a one-time event. Ask for help, accountability, and a new pattern—not only relief from guilt.",
      },
      {
        question: "Does forgiving someone mean trusting them again immediately?",
        answer:
          "No. Forgiveness releases revenge to God. Trust is rebuilt with truth, time, and safety.",
      },
      {
        question: "How do I know God has forgiven me?",
        answer:
          "Trust His promise in Christ, not your feelings. If you have confessed and turned, you may rest in His mercy even while emotions catch up.",
      },
    ],
    relatedSlugs: ["the-lords-prayer", "prayer-for-marriage", "prayer-for-salvation", "prayer-for-a-friend"],
    helpSlug: "forgiveness",
  },
  {
    slug: "prayer-for-guidance",
    name: "Prayer for Guidance",
    title: "Prayer for Guidance: Asking God to Direct Your Next Step",
    category: "guidance-faith",
    shortPrayer:
      "Lord, I need Your wisdom. I do not see the whole road, but You do. Guide my next step. Close doors that are not Yours, and give me courage to walk through the ones that are. Speak through Scripture, wise counsel, and Your Spirit. I will trust You even before I understand. In Jesus’ name, Amen.",
    deepPrayer:
      "Father, decisions are in front of me—some small, some life-shaping. I am tempted to rush, to stall, or to ask everyone except You. I bring this choice into Your light. If I lack wisdom, You promise to give it generously. So I ask. Order my desires. Show me where fear is disguising itself as caution, and where impulse is disguising itself as faith. Jesus, You are the way. Keep me near You while I wait. Holy Spirit, make Scripture clear, make my conscience tender, and make me willing to obey what I already know. Surround me with humble counselors. If I have already taken a wrong turn, lead me back without crushing me. I do not need a dramatic sign as much as I need a teachable heart. Guide my work, my relationships, my money, and my time. I commit this path to You. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Proverbs 3:5-6",
        takeaway: "Trust in the Lord with all your heart; He will make your paths straight.",
      },
      {
        reference: "James 1:5",
        takeaway: "If you lack wisdom, ask God, who gives generously without reproach.",
      },
      {
        reference: "Psalm 32:8",
        takeaway: "God promises to instruct you and teach you in the way you should go.",
      },
      {
        reference: "Psalm 119:105",
        takeaway: "God’s Word is a lamp to your feet and a light to your path.",
      },
      {
        reference: "Isaiah 30:21",
        takeaway: "You may hear a word behind you: “This is the way; walk in it.”",
      },
    ],
    read: "Read Proverbs 3:5-6 and James 1:5. Ask God for wisdom before you ask everyone else.",
    talk: "What decision is in front of you, and which trusted, godly person could help you discern?",
    pray: "Ask for guidance, then write down what you already know is obedient. Take the next small step.",
    faqs: [
      {
        question: "How does God usually guide people?",
        answer:
          "Often through Scripture, prayer, wise counsel, circumstances, and a willing heart—not only through dramatic signs.",
      },
      {
        question: "What if I make a wrong decision?",
        answer:
          "God is merciful. Confess what needs confessing, seek wisdom, and trust that He can redirect a sincere heart.",
      },
      {
        question: "Should I wait until I feel completely sure?",
        answer:
          "Not always. After prayer and counsel, faith sometimes means taking a faithful step without perfect certainty.",
      },
    ],
    relatedSlugs: ["morning-prayer", "prayer-for-work", "prayer-for-strength", "the-lords-prayer"],
  },
  {
    slug: "prayer-for-finances",
    name: "Prayer for Finances",
    title: "Prayer for Finances: Trusting God with Money, Debt, and Daily Needs",
    category: "guidance-faith",
    shortPrayer:
      "Father, You own everything, and I am a steward. I bring You my bills, my debts, my work, and my worries about money. Provide what I need. Give me wisdom to spend, save, and give. Free me from fear and greed. Teach me to seek first Your kingdom. In Jesus’ name, Amen.",
    deepPrayer:
      "Lord, money touches almost every part of life, and it can stir fear, shame, or pride in me. I confess where I have been anxious, impulsive, secretive, or stingy. You are my provider. Thank You for every meal, paycheck, gift, and unexpected help. I ask for provision for real needs—housing, food, medical care, and the people who depend on me. Give me a clear mind for budgets, conversations, and hard choices. If debt is heavy, show me the next honest step and protect me from despair. If I have more than enough, keep my heart open to generosity. Jesus, You became poor so that we might share in true riches. Let me not worship money or despise it, but use it for love. Holy Spirit, interrupt comparison. Teach contentment. Surround me with wise counsel if I am overwhelmed. I trust You with numbers I cannot yet make add up. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Matthew 6:31-33",
        takeaway: "Seek first God’s kingdom; your Father knows what you need.",
      },
      {
        reference: "Philippians 4:19",
        takeaway: "God will supply every need according to His riches in glory in Christ Jesus.",
      },
      {
        reference: "Proverbs 3:9-10",
        takeaway: "Honor the Lord with your wealth; stewardship is an act of worship.",
      },
      {
        reference: "Hebrews 13:5",
        takeaway: "Keep your life free from love of money, and be content, for God will never forsake you.",
      },
      {
        reference: "Psalm 37:25",
        takeaway: "The psalmist testifies that God does not abandon His people to be forsaken.",
      },
    ],
    read: "Read Matthew 6:25-34. Notice how Jesus speaks to worry about food and clothing.",
    talk: "What money worry is loudest, and what is one wise, honest step you can take this week?",
    pray: "Ask God for provision, wisdom, and a generous heart. Thank Him for one way He has already provided.",
    faqs: [
      {
        question: "Is it unspiritual to make a budget?",
        answer:
          "No. A budget can be a tool of stewardship. Prayer and planning belong together.",
      },
      {
        question: "What if I am ashamed of debt or job loss?",
        answer:
          "Bring the shame to God. Many faithful people have walked through financial hardship. Ask for help without hiding.",
      },
      {
        question: "Does God promise wealth if I pray?",
        answer:
          "God promises to care for His people, not a particular income. Pray for needs, wisdom, and contentment in Christ.",
      },
    ],
    relatedSlugs: ["prayer-for-work", "prayer-for-guidance", "prayer-before-eating", "prayer-for-family"],
    helpSlug: "finances",
  },
  {
    slug: "prayer-for-work",
    name: "Prayer for Work",
    title: "Prayer for Work: Offering Your Job and Calling to God",
    category: "guidance-faith",
    shortPrayer:
      "Lord, I offer You my work today. Whether I am employed, searching, caregiving, or studying, let me serve as unto You. Give me skill, integrity, and a good attitude. Bless my coworkers and those I serve. Provide for my needs, and keep my identity rooted in Jesus, not in success. In His name, Amen.",
    deepPrayer:
      "Father, You worked, and You called people to tend gardens, build, teach, heal, and lead. I bring You my labor. If I love my job, keep me grateful and humble. If I dread Monday, give me grace for the next task. If I am unemployed, be my provider and guide my search without crushing my dignity. If my workplace is unfair, give me wisdom, courage, and protection. Help me tell the truth, keep my word, and refuse shortcuts that harm others. Bless my hands and my mind. Let excellence be worship, and let rest be obedience when the day is done. Jesus, You were known as a carpenter before crowds followed You. Honor hidden work. Holy Spirit, make me a peacemaker among colleagues and a faithful witness without being pushy. If I am seeking calling, open the right door. If I am weary of striving, remind me that I am loved before I produce. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "Colossians 3:23-24",
        takeaway: "Work heartily, as for the Lord and not for people; Christ is the one you ultimately serve.",
      },
      {
        reference: "Proverbs 16:3",
        takeaway: "Commit your work to the Lord, and your plans will be established.",
      },
      {
        reference: "Ecclesiastes 9:10",
        takeaway: "Whatever your hand finds to do, do it with your might.",
      },
      {
        reference: "2 Thessalonians 3:10-12",
        takeaway: "Scripture honors honest work and a quiet, responsible life.",
      },
      {
        reference: "Genesis 2:15",
        takeaway: "God placed the man in the garden to work it and keep it—work is part of a good creation.",
      },
    ],
    read: "Read Colossians 3:23-24 before you start work. Offer the first hour to Christ.",
    talk: "What is hardest about your work right now, and where could integrity or kindness change the day?",
    pray: "Pray over your workplace, your boss or clients, and your own heart. Ask for diligence without idolatry.",
    faqs: [
      {
        question: "Can I pray this if I am looking for a job?",
        answer:
          "Yes. Ask God for provision, open doors, and endurance. Job searching is real work, and God sees it.",
      },
      {
        question: "What if my job feels meaningless?",
        answer:
          "Offer even small tasks to God. Meaning often grows as you serve people faithfully where you are.",
      },
      {
        question: "How do I pray about a toxic workplace?",
        answer:
          "Ask for wisdom, protection, and courage. Prayer can include seeking help, documenting concerns, or planning a wise exit.",
      },
    ],
    relatedSlugs: ["prayer-for-guidance", "prayer-for-finances", "prayer-for-strength", "morning-prayer"],
    helpSlug: "work-and-calling",
  },
  {
    slug: "prayer-for-salvation",
    name: "Prayer for Salvation",
    title: "Prayer for Salvation: Trusting Jesus as Savior and Lord",
    category: "guidance-faith",
    shortPrayer:
      "Lord Jesus, I need You. I confess that I am a sinner and that I cannot save myself. Thank You for dying on the cross for my sins and rising from the dead. I turn from my old life and trust You as my Savior and Lord. Forgive me, come into my life, and make me new. I belong to You. Amen.",
    deepPrayer:
      "Father in heaven, I come to You in Jesus’ name. I admit that I have gone my own way. I have sinned in what I have done and in what I have failed to do. I cannot clean myself up enough to earn Your love. Thank You that You loved the world and sent Your Son. Jesus, You lived the life I could not live, died the death I deserved, and rose again in victory. I believe that. I turn from sin, and I put my trust in You. Forgive me. Wash me. Adopt me as Your child. Holy Spirit, come and live in me. Teach me to pray, to read Scripture, and to follow Jesus one day at a time. Give me courage to tell someone, to find a church, and to be baptized as a public step of faith. If I have prayed this before and wandered, bring me home again. I am Yours. In Jesus’ name, Amen.",
    verses: [
      {
        reference: "John 3:16",
        takeaway: "God so loved the world that He gave His only Son, that whoever believes in Him should not perish.",
      },
      {
        reference: "Romans 10:9-10",
        takeaway: "If you confess Jesus as Lord and believe God raised Him, you will be saved.",
      },
      {
        reference: "Ephesians 2:8-9",
        takeaway: "Salvation is by grace through faith; it is God’s gift, not a wage for good works.",
      },
      {
        reference: "Romans 3:23-24",
        takeaway: "All have sinned, and all who trust Christ are justified freely by His grace.",
      },
      {
        reference: "John 1:12",
        takeaway: "To all who receive Jesus, He gives the right to become children of God.",
      },
    ],
    read: "Read John 3:16-18 and Romans 10:9-13. Let the invitation be personal: whoever believes.",
    talk: "What is keeping you from trusting Jesus fully? Who could walk with you as you take a next step of faith?",
    pray: "If you are ready, pray the short prayer sincerely. Then tell a Christian friend and begin reading the Gospel of John.",
    faqs: [
      {
        question: "Do I have to use these exact words to be saved?",
        answer:
          "No. Salvation is trusting Jesus, not reciting a formula. These words simply help you say yes to Him with honesty.",
      },
      {
        question: "What if I prayed this and still struggle with doubt?",
        answer:
          "Doubt can sit beside new faith. Keep coming to Jesus, read the Gospels, and walk with other believers. He holds those who come to Him.",
      },
      {
        question: "What should I do after I pray for salvation?",
        answer:
          "Tell God thank You, tell a trusted Christian, start reading Scripture, pray daily, find a Bible-teaching church, and consider baptism.",
      },
    ],
    relatedSlugs: ["prayer-for-forgiveness", "the-lords-prayer", "prayer-for-guidance", "morning-prayer"],
    helpSlug: "new-believer",
  },
];

export function prayerPath(slug: string) {
  return `${PRAYERS_PATH}/${slug}`;
}

export function getPrayerGuide(slug: string) {
  return PRAYER_GUIDES.find((g) => g.slug === slug);
}

export function getPrayerCategory(id: PrayerCategoryId) {
  return PRAYER_CATEGORIES.find((c) => c.id === id);
}

export function prayersByCategory(id: PrayerCategoryId) {
  return PRAYER_GUIDES.filter((g) => g.category === id);
}

export function prayerGuideNarratable(guide: PrayerGuide): NarratableContent {
  return {
    title: guide.title,
    answerSummary: guide.shortPrayer,
    intro: guide.shortPrayer,
    sections: [
      { heading: "A deeper prayer", paragraphs: [guide.deepPrayer] },
      { heading: "Bible verses to pray through", paragraphs: guide.verses.map((v) => `${v.reference}. ${v.takeaway}`) },
      { heading: "How to pray this today", paragraphs: [`Read: ${guide.read}`, `Talk: ${guide.talk}`, `Pray: ${guide.pray}`] },
    ],
    paragraphs: [],
    bodyMarkdown: null,
  };
}
