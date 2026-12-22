import type { NarratableContent } from "../content/audio";
import type { HelpCategory, HelpCategoryId, HelpTopic } from "./types";

export const HELP_PATH = "/help";

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    "id": "emotional-mental",
    "name": "Emotional & Mental Peace",
    "description": "Anxiety, grief, loneliness, fear, anger, and rest for restless minds."
  },
  {
    "id": "relationships-family",
    "name": "Relationships & Family",
    "description": "Marriage, parenting, forgiveness, and friendship shaped by Jesus’ love."
  },
  {
    "id": "faith-purpose",
    "name": "Faith & Purpose",
    "description": "Work, money, calling, doubt, and first steps as a new believer."
  },
  {
    "id": "hard-seasons",
    "name": "Hard Seasons & Recovery",
    "description": "Addiction, temptation, trauma, and healing with hope in Christ."
  }
] as HelpCategory[];

export const HELP_TOPICS: HelpTopic[] = [
  {
    "slug": "anxiety",
    "name": "Anxiety",
    "title": "Bible Help for Anxiety",
    "category": "emotional-mental",
    "answerSummary": "God invites you to cast your anxieties on Him because He cares for you. Prayer, Scripture, wise community, and practical care can quiet a racing mind—not by pretending worry is gone, but by bringing it into God’s peace.",
    "verses": [
      {
        "reference": "Philippians 4:6-7",
        "takeaway": "Pray about everything with thanksgiving; God’s peace can guard your heart and mind in Christ."
      },
      {
        "reference": "1 Peter 5:7",
        "takeaway": "You can hand your worries to God because His care is personal, not distant."
      },
      {
        "reference": "Matthew 6:31-34",
        "takeaway": "Jesus frees you from tomorrow’s spiral so you can seek God’s kingdom today."
      },
      {
        "reference": "Psalm 56:3",
        "takeaway": "When fear rises, trust can rise with it—fear and faith can be honest together."
      },
      {
        "reference": "Isaiah 26:3",
        "takeaway": "God keeps in perfect peace those whose minds stay with Him."
      },
      {
        "reference": "John 14:27",
        "takeaway": "Jesus gives a peace the world cannot manufacture or take away."
      }
    ],
    "read": "Read Philippians 4:4-9 slowly. Notice the movement from rejoicing to prayer to peace to what you think about.",
    "talk": "Name your top worry out loud to God or a trusted friend. What is one faithful next step within your control today?",
    "pray": "Ask God for peace that guards your heart, wisdom for practical decisions, and help releasing what you cannot control.",
    "writtenPrayer": "Father, my mind is loud. I cast my cares on You because You care for me. Guard my heart with Your peace in Jesus, and guide my next step today. Amen.",
    "faqs": [
      {
        "question": "Is feeling anxious a failure of faith?",
        "answer": "No. Scripture invites anxious people to pray. Faith is bringing fear to God, not never feeling it."
      },
      {
        "question": "Can prayer and counseling work together?",
        "answer": "Yes. God often uses both spiritual practices and skilled care."
      },
      {
        "question": "What if peace does not come immediately?",
        "answer": "Keep practicing prayer and truth. Peace can grow gradually while you take today’s step."
      }
    ],
    "relatedSlugs": [
      "fear",
      "peace-at-night",
      "depression",
      "doubt"
    ]
  },
  {
    "slug": "depression",
    "name": "Depression",
    "title": "Biblical Hope for Depression",
    "category": "emotional-mental",
    "crisisNote": true,
    "answerSummary": "Depression is a heavy darkness many faithful people have walked through. God is near to the brokenhearted, and hope in Christ is real—even when feelings are flat. Spiritual care belongs alongside practical and professional help, not instead of it.",
    "verses": [
      {
        "reference": "Psalm 42:5",
        "takeaway": "You can speak to your soul with honest hope while still acknowledging downcast feelings."
      },
      {
        "reference": "Psalm 34:18",
        "takeaway": "The Lord is close to the brokenhearted and saves those crushed in spirit."
      },
      {
        "reference": "Matthew 11:28-30",
        "takeaway": "Jesus invites the weary to come and find rest, not to pretend they are strong."
      },
      {
        "reference": "Lamentations 3:21-23",
        "takeaway": "Mercy is new every morning—even after a night of despair."
      },
      {
        "reference": "Romans 8:38-39",
        "takeaway": "Nothing—including depression—can separate you from God’s love in Christ."
      },
      {
        "reference": "2 Corinthians 1:3-4",
        "takeaway": "God comforts us so we can eventually comfort others with the same comfort."
      }
    ],
    "read": "Read Psalm 42 or Psalm 13. Let lament be holy. Circle any line that names both pain and hope.",
    "talk": "Who is one safe person you can tell the truth about how heavy life feels right now?",
    "pray": "Ask God for presence more than instant emotion, and for courage to receive help.",
    "writtenPrayer": "Lord, I feel low and tired of pretending. Sit with me in this darkness. Hold me by Your love in Jesus, renew mercy for today, and lead me to the help I need. Amen.",
    "faqs": [
      {
        "question": "Does depression mean God has abandoned me?",
        "answer": "No. Many psalmists felt abandoned yet were heard. God’s love in Christ is not measured by your mood."
      },
      {
        "question": "Should I only pray and skip other help?",
        "answer": "No. Pray and also seek appropriate medical or counseling care when needed."
      },
      {
        "question": "How do I pray when I feel nothing?",
        "answer": "Use short borrowed prayers from the Psalms. God hears honest silence and simple words."
      }
    ],
    "relatedSlugs": [
      "anxiety",
      "loneliness",
      "grief",
      "healing"
    ]
  },
  {
    "slug": "grief",
    "name": "Grief",
    "title": "Bible Comfort for Grief",
    "category": "emotional-mental",
    "answerSummary": "Grief is love with nowhere to go—and God does not rush it. Jesus wept, Scripture makes room for lament, and Christian hope promises reunion and renewal without denying today’s tears.",
    "verses": [
      {
        "reference": "John 11:35",
        "takeaway": "Jesus’ tears show that grief is not faithlessness; God enters sorrow."
      },
      {
        "reference": "Psalm 34:18",
        "takeaway": "God draws near when your heart is broken."
      },
      {
        "reference": "1 Thessalonians 4:13-14",
        "takeaway": "Believers grieve with hope because Jesus died and rose."
      },
      {
        "reference": "Revelation 21:4",
        "takeaway": "A day is coming when God will wipe away every tear."
      },
      {
        "reference": "Matthew 5:4",
        "takeaway": "Those who mourn are blessed with God’s comfort."
      },
      {
        "reference": "Psalm 147:3",
        "takeaway": "He heals the brokenhearted and binds up their wounds—often over time."
      }
    ],
    "read": "Read John 11:17-44. Watch how Jesus both weeps and acts with power.",
    "talk": "What do you miss most, and what kind of comfort actually helps (presence, stories, quiet)?",
    "pray": "Ask God for comfort, courage for hard days, and hope that does not erase love.",
    "writtenPrayer": "God of all comfort, You see my tears. Hold what I have lost and hold me. Give hope through Jesus’ resurrection without rushing my grief. Amen.",
    "faqs": [
      {
        "question": "How long should grief last?",
        "answer": "There is no fixed timeline. Waves may return. Keep receiving care and hope."
      },
      {
        "question": "Is anger in grief wrong?",
        "answer": "Anger can be part of lament. Bring it honestly to God rather than letting it harden you."
      },
      {
        "question": "How can friends help?",
        "answer": "Show up, listen, remember anniversaries, and avoid forcing quick silver linings."
      }
    ],
    "relatedSlugs": [
      "loneliness",
      "depression",
      "peace-at-night",
      "healing"
    ]
  },
  {
    "slug": "loneliness",
    "name": "Loneliness",
    "title": "Bible Help for Loneliness",
    "category": "emotional-mental",
    "answerSummary": "Loneliness is a real ache, and God meets it with His presence and His people. You were made for communion with God and meaningful relationships—Jesus comes near to the isolated and calls His church to become family.",
    "verses": [
      {
        "reference": "Psalm 25:16",
        "takeaway": "You can tell God you feel lonely and afflicted without pretending otherwise."
      },
      {
        "reference": "Deuteronomy 31:6",
        "takeaway": "God’s promise to be with His people steadies fearful isolation."
      },
      {
        "reference": "John 14:18",
        "takeaway": "Jesus will not leave His people as orphans; He comes to them."
      },
      {
        "reference": "Hebrews 13:5",
        "takeaway": "God will never leave or forsake you—presence is a promise, not a mood."
      },
      {
        "reference": "Romans 12:10-13",
        "takeaway": "Mutual affection and hospitality are God’s design for lonely hearts."
      },
      {
        "reference": "Ecclesiastes 4:9-10",
        "takeaway": "Two are better than one; shared help is wisdom, not weakness."
      }
    ],
    "read": "Read Psalm 139:1-18. Let God’s nearness sink in before you try to fix the loneliness.",
    "talk": "Where do you feel most alone, and what small step toward community feels possible?",
    "pray": "Ask God to make His presence known and to open one door to healthy friendship.",
    "writtenPrayer": "Father, You see me when I feel invisible. Be near. Heal isolating fear, and lead me toward people who love You and can walk with me. Amen.",
    "faqs": [
      {
        "question": "Can I feel lonely even in a crowd or church?",
        "answer": "Yes. Loneliness is about connection, not headcount. Keep seeking depth and honesty."
      },
      {
        "question": "What if past rejection makes me afraid to try again?",
        "answer": "Go slowly, pray for courage, and start with low-risk invitations. Healing often happens in safe relationships."
      },
      {
        "question": "Is wanting friends selfish?",
        "answer": "No. God designed us for community. Desire for belonging can be holy."
      }
    ],
    "relatedSlugs": [
      "friendship",
      "grief",
      "depression",
      "new-believer"
    ]
  },
  {
    "slug": "fear",
    "name": "Fear",
    "title": "Bible Help for Fear",
    "category": "emotional-mental",
    "answerSummary": "Fear signals danger or uncertainty; faith responds by trusting God’s presence and character. Scripture never pretends threats are imaginary—it announces a God who is with you and stronger than what you face.",
    "verses": [
      {
        "reference": "Isaiah 41:10",
        "takeaway": "Do not fear, because God is with you, strengthens you, and upholds you."
      },
      {
        "reference": "Psalm 23:4",
        "takeaway": "Even in the darkest valley, the Shepherd’s presence is the answer."
      },
      {
        "reference": "2 Timothy 1:7",
        "takeaway": "God gives power, love, and self-control—not a spirit of fear."
      },
      {
        "reference": "Joshua 1:9",
        "takeaway": "Courage grows from knowing God is with you wherever you go."
      },
      {
        "reference": "Psalm 27:1",
        "takeaway": "The Lord as light and salvation reframes what you dread."
      },
      {
        "reference": "John 14:27",
        "takeaway": "Jesus tells troubled hearts not to let fear rule them."
      }
    ],
    "read": "Read Psalm 27. Mark every reason David gives for courage.",
    "talk": "What fear feels biggest right now, and what would trusting God’s presence look like in one action?",
    "pray": "Ask for courage, clarity, and freedom from imagined catastrophes.",
    "writtenPrayer": "Lord, You are my light and salvation. Meet me in this fear. Strengthen my heart and lead me in Your path today. Amen.",
    "faqs": [
      {
        "question": "Is all fear bad?",
        "answer": "No. Healthy caution can be wise. Paralyzing dread that denies God’s care needs to be brought to Him."
      },
      {
        "question": "How do I grow courage?",
        "answer": "Meditate on God’s promises, take small obedient steps, and walk with courageous friends."
      },
      {
        "question": "What about fear of people?",
        "answer": "Seek God’s approval first. Wisdom still listens to others, but identity rests in Christ."
      }
    ],
    "relatedSlugs": [
      "anxiety",
      "peace-at-night",
      "doubt",
      "trauma-and-recovery"
    ]
  },
  {
    "slug": "anger",
    "name": "Anger",
    "title": "Bible Help for Anger",
    "category": "emotional-mental",
    "answerSummary": "Anger can signal that something valuable feels threatened—but unmanaged anger destroys. God calls us to be slow to anger, to deal with conflict before sundown when possible, and to put on compassion as we have been forgiven in Christ.",
    "verses": [
      {
        "reference": "Ephesians 4:26-27",
        "takeaway": "Be angry and do not sin; unresolved rage gives the devil a foothold."
      },
      {
        "reference": "James 1:19-20",
        "takeaway": "Quick listening and slow speech restrain human anger that does not produce God’s righteousness."
      },
      {
        "reference": "Proverbs 15:1",
        "takeaway": "A soft answer can turn away wrath and open space for truth."
      },
      {
        "reference": "Psalm 37:8",
        "takeaway": "Refrain from anger that only leads to evil."
      },
      {
        "reference": "Colossians 3:8",
        "takeaway": "Put away wrath and malice as part of your new life in Christ."
      },
      {
        "reference": "Ephesians 4:31-32",
        "takeaway": "Replace bitterness with kindness and forgiveness as God forgave you."
      }
    ],
    "read": "Read Ephesians 4:25-32. Notice the link between anger, speech, and forgiveness.",
    "talk": "What usually fuels your anger (injustice, disrespect, exhaustion), and what healthier response could replace explosion or silence?",
    "pray": "Confess harmful anger, ask for self-control, and pray blessing over people who frustrate you.",
    "writtenPrayer": "Father, search my anger. Cleanse what is selfish, strengthen what is just, and teach me to speak truth with kindness through Jesus. Amen.",
    "faqs": [
      {
        "question": "Is anger always sinful?",
        "answer": "No. Jesus showed righteous anger. Sin enters when anger becomes hatred, abuse, or unforgiveness."
      },
      {
        "question": "What if I grew up around explosive anger?",
        "answer": "Patterns can change in Christ with practice, accountability, and sometimes counseling."
      },
      {
        "question": "How do I apologize after an angry outburst?",
        "answer": "Own the harm without excuses, ask forgiveness, and change the next response."
      }
    ],
    "relatedSlugs": [
      "forgiveness",
      "marriage",
      "friendship",
      "peace-at-night"
    ]
  },
  {
    "slug": "peace-at-night",
    "name": "Peace at Night",
    "title": "Finding Peace at Night",
    "category": "emotional-mental",
    "answerSummary": "Nighttime often amplifies worry and regret. God gives sleep as a gift and invites you to lie down in safety, trading racing thoughts for trust, thanksgiving, and His Word.",
    "verses": [
      {
        "reference": "Psalm 4:8",
        "takeaway": "You can lie down and sleep in peace because the Lord makes you dwell in safety."
      },
      {
        "reference": "Psalm 127:2",
        "takeaway": "God gives sleep to His beloved—rest is not laziness."
      },
      {
        "reference": "Philippians 4:6-7",
        "takeaway": "Evening prayer with thanksgiving invites guarding peace."
      },
      {
        "reference": "Psalm 63:6",
        "takeaway": "Remembering God on your bed can become worship instead of worry."
      },
      {
        "reference": "Matthew 11:28",
        "takeaway": "Bring your weariness to Jesus and receive His rest."
      },
      {
        "reference": "Proverbs 3:24",
        "takeaway": "Wisdom leads to lying down without fear and sweet sleep."
      }
    ],
    "read": "Read Psalm 4 aloud before bed. Breathe slowly between verses.",
    "talk": "What thoughts keep you awake, and which promise could you rehearse instead?",
    "pray": "Hand God tomorrow’s list, confess the day, and ask for restorative sleep.",
    "writtenPrayer": "Lord, I lie down trusting You. Quiet my mind, forgive my day, and give me peaceful sleep under Your care. Amen.",
    "faqs": [
      {
        "question": "What if insomnia is medical?",
        "answer": "Seek medical advice. Spiritual practices help, and so can professional care."
      },
      {
        "question": "Should I scroll my phone when I cannot sleep?",
        "answer": "Often that worsens rest. Try prayer, a psalm, or gentle stillness first."
      },
      {
        "question": "How do I stop replaying conversations at night?",
        "answer": "Write a short “God, I release this until morning” note, then pray Philippians 4."
      }
    ],
    "relatedSlugs": [
      "anxiety",
      "fear",
      "depression",
      "doubt"
    ]
  },
  {
    "slug": "marriage",
    "name": "Marriage",
    "title": "Biblical Help for Marriage",
    "category": "relationships-family",
    "answerSummary": "Marriage is a covenant meant to display Christ’s love for the church—marked by faithfulness, sacrifice, honesty, and forgiveness. God can renew weary marriages when both spouses seek Him and love each other with humility.",
    "verses": [
      {
        "reference": "Genesis 2:24",
        "takeaway": "Marriage joins two into a one-flesh covenant, not a temporary contract."
      },
      {
        "reference": "Ephesians 5:25",
        "takeaway": "Husbands are called to love like Christ—self-giving, not self-serving."
      },
      {
        "reference": "Ephesians 5:21",
        "takeaway": "Mutual submission out of reverence for Christ shapes the whole home."
      },
      {
        "reference": "Colossians 3:12-14",
        "takeaway": "Compassion, patience, and love are daily clothing for spouses."
      },
      {
        "reference": "1 Corinthians 13:4-7",
        "takeaway": "Love is patient and kind—practical behaviors, not only feelings."
      },
      {
        "reference": "Ecclesiastes 4:9-12",
        "takeaway": "Two are stronger together; a cord of three strands includes God."
      }
    ],
    "read": "Read Ephesians 5:21-33. Ask how Christ’s love sets the pattern for your role.",
    "talk": "What is one specific way you can honor your spouse this week?",
    "pray": "Confess pride, ask for unity, and pray blessing over your spouse by name.",
    "writtenPrayer": "Jesus, You love the church with costly faithfulness. Heal our marriage, grow humility in me, and teach us to love each other as You love us. Amen.",
    "faqs": [
      {
        "question": "What if only one spouse wants to change?",
        "answer": "You are still responsible for your obedience. Pray, love, and seek wise counsel; you cannot force a heart."
      },
      {
        "question": "Is conflict a sign we married the wrong person?",
        "answer": "Not necessarily. Conflict handled with grace can deepen unity."
      },
      {
        "question": "When is professional counseling wise?",
        "answer": "Early is better than late—especially with stuck patterns, betrayal, or unsafe dynamics."
      }
    ],
    "relatedSlugs": [
      "forgiveness",
      "parenting",
      "anger",
      "friendship"
    ]
  },
  {
    "slug": "parenting",
    "name": "Parenting",
    "title": "Biblical Help for Parenting",
    "category": "relationships-family",
    "answerSummary": "Parenting is discipleship in daily clothes—teaching children God’s ways with patience, truth, and love. You will not parent perfectly, but you can point your kids to a perfect Father and a grace-filled home.",
    "verses": [
      {
        "reference": "Deuteronomy 6:6-7",
        "takeaway": "God’s words belong in ordinary moments—home, road, bedtime, morning."
      },
      {
        "reference": "Ephesians 6:4",
        "takeaway": "Do not provoke children to anger; bring them up in the Lord’s instruction."
      },
      {
        "reference": "Psalm 127:3",
        "takeaway": "Children are a heritage from the Lord—gift, not project only."
      },
      {
        "reference": "Proverbs 22:6",
        "takeaway": "Train a child in the way they should go with long obedience."
      },
      {
        "reference": "Colossians 3:21",
        "takeaway": "Avoid discouraging your children through harshness or impossibility."
      },
      {
        "reference": "Luke 15:20",
        "takeaway": "A father’s compassion models the heart of God for wandering kids."
      }
    ],
    "read": "Read Deuteronomy 6:4-9. List everyday moments you could weave prayer or Scripture into.",
    "talk": "Where do you need more patience, clearer boundaries, or more delight in your child?",
    "pray": "Ask for wisdom, repair after failures, and a home that tastes like grace.",
    "writtenPrayer": "Father, You parent us with patience. Help me love my children with truth and tenderness. Repair what I break, and lead our home toward Jesus. Amen.",
    "faqs": [
      {
        "question": "What if I already feel I have failed as a parent?",
        "answer": "Confess, apologize to your kids when needed, and start again today. Grace writes new chapters."
      },
      {
        "question": "How do I balance discipline and affection?",
        "answer": "Both belong together. Boundaries without love crush; love without boundaries confuses."
      },
      {
        "question": "What if my child is not interested in faith?",
        "answer": "Keep living authenticity, praying faithfully, and inviting without force. Trust God with their heart."
      }
    ],
    "relatedSlugs": [
      "marriage",
      "forgiveness",
      "anger",
      "purpose"
    ]
  },
  {
    "slug": "forgiveness",
    "name": "Forgiveness",
    "title": "Biblical Help for Forgiveness",
    "category": "relationships-family",
    "answerSummary": "Forgiveness releases revenge to God because you have been forgiven in Christ. It is often a process, not a moment, and it can coexist with wise boundaries while your heart moves toward freedom.",
    "verses": [
      {
        "reference": "Ephesians 4:32",
        "takeaway": "Forgive as God in Christ forgave you—grace received becomes grace given."
      },
      {
        "reference": "Matthew 6:14-15",
        "takeaway": "Forgiving others is tied to living in the flow of the Father’s forgiveness."
      },
      {
        "reference": "Colossians 3:13",
        "takeaway": "Bear with one another and forgive complaints as the Lord forgave you."
      },
      {
        "reference": "Romans 12:19",
        "takeaway": "Leave vengeance to God; you are freed from playing judge."
      },
      {
        "reference": "Luke 23:34",
        "takeaway": "Jesus prayed forgiveness even in suffering—our model and power."
      },
      {
        "reference": "Psalm 103:10-12",
        "takeaway": "God removes transgressions far from us; that mercy reshapes how we treat others."
      }
    ],
    "read": "Read Matthew 18:21-35. Ask what debt God canceled for you.",
    "talk": "Who are you struggling to forgive, and what boundary might still be wise?",
    "pray": "Ask God to soften bitterness and to heal memories with truth.",
    "writtenPrayer": "Lord, You forgave me at great cost. Help me release this person to You. Heal my heart, guide my boundaries, and free me from bitterness. Amen.",
    "faqs": [
      {
        "question": "Does forgiveness mean trusting again immediately?",
        "answer": "No. Forgiveness is a heart posture; trust is rebuilt over time when safe."
      },
      {
        "question": "What if the person never apologizes?",
        "answer": "You can still release revenge to God. Their repentance is not required for your freedom to begin."
      },
      {
        "question": "How do I forgive myself?",
        "answer": "Receive Christ’s finished work. Stop rehearsing a verdict God has canceled."
      }
    ],
    "relatedSlugs": [
      "anger",
      "marriage",
      "friendship",
      "trauma-and-recovery"
    ]
  },
  {
    "slug": "friendship",
    "name": "Friendship",
    "title": "Biblical Help for Friendship",
    "category": "relationships-family",
    "answerSummary": "True friendship is loyal love that sharpens, comforts, and tells the truth. Jesus calls His people friends and teaches a love that lays down self—so Christian friendship can become a powerful witness and shelter.",
    "verses": [
      {
        "reference": "Proverbs 17:17",
        "takeaway": "A friend loves at all times; adversity reveals companionship."
      },
      {
        "reference": "Proverbs 27:17",
        "takeaway": "Iron sharpens iron—good friends help you grow, not only feel good."
      },
      {
        "reference": "John 15:12-15",
        "takeaway": "Jesus defines friendship by love and openness with His disciples."
      },
      {
        "reference": "Ecclesiastes 4:9-10",
        "takeaway": "Friends help each other up when one falls."
      },
      {
        "reference": "1 Samuel 18:1-3",
        "takeaway": "Covenant loyalty can knit souls together in godly affection."
      },
      {
        "reference": "Romans 12:10",
        "takeaway": "Outdo one another in showing honor—friendship thrives on humility."
      }
    ],
    "read": "Read John 15:9-17. Consider how Jesus’ friendship shapes yours.",
    "talk": "Who has been a faithful friend to you, and whom could you pursue with intentional care?",
    "pray": "Thank God for friends, heal friendship wounds, and ask for courage to initiate.",
    "writtenPrayer": "Jesus, thank You for calling Your people friends. Heal lonely places in me, and make me a loyal, truthful, encouraging friend. Amen.",
    "faqs": [
      {
        "question": "How many close friends do I need?",
        "answer": "Quality over quantity. Even one or two deep friendships can be a gift."
      },
      {
        "question": "What if friendship feels one-sided?",
        "answer": "Communicate kindly, adjust expectations, and invest where mutual care grows."
      },
      {
        "question": "Can I be friends with non-Christians?",
        "answer": "Yes—with wisdom. Love people well while keeping Jesus as your center."
      }
    ],
    "relatedSlugs": [
      "loneliness",
      "forgiveness",
      "new-believer",
      "purpose"
    ]
  },
  {
    "slug": "addiction",
    "name": "Addiction",
    "title": "Biblical Help for Addiction",
    "category": "hard-seasons",
    "crisisNote": true,
    "answerSummary": "Addiction promises relief and delivers captivity. In Christ there is real freedom, confession, and a new walk—often through honest community and wise recovery support. God does not despise the trapped; He rescues and restores.",
    "verses": [
      {
        "reference": "John 8:36",
        "takeaway": "If the Son sets you free, you will be free indeed—freedom has a Person at the center."
      },
      {
        "reference": "1 Corinthians 10:13",
        "takeaway": "Temptation is common; God provides a way of escape as you depend on Him."
      },
      {
        "reference": "Romans 6:12-14",
        "takeaway": "Sin need not reign; grace trains a new obedience."
      },
      {
        "reference": "James 5:16",
        "takeaway": "Confession and prayer in community bring healing."
      },
      {
        "reference": "Psalm 40:1-2",
        "takeaway": "God lifts people from the pit and sets feet on solid rock."
      },
      {
        "reference": "Galatians 5:1",
        "takeaway": "Christ freed you for freedom—do not return to a yoke of slavery."
      }
    ],
    "read": "Read Romans 6:1-14. Notice identity language—“alive to God in Christ Jesus.”",
    "talk": "Where do you need confession and practical accountability this week?",
    "pray": "Ask for freedom, honest community, and strength in the moment of craving.",
    "writtenPrayer": "Jesus, I am tired of chains. Set me free. Give me courage to tell the truth, strength to take the escape You provide, and hope for a new day. Amen.",
    "faqs": [
      {
        "question": "Is addiction only a spiritual problem?",
        "answer": "It is spiritual and often physical and relational. Seek comprehensive help."
      },
      {
        "question": "What if I relapse?",
        "answer": "Return quickly to Christ and community. Relapse is serious, not final."
      },
      {
        "question": "Can God forgive what I did while addicted?",
        "answer": "Yes. The cross is deeper than your worst chapter."
      }
    ],
    "relatedSlugs": [
      "temptation",
      "healing",
      "trauma-and-recovery",
      "forgiveness"
    ]
  },
  {
    "slug": "temptation",
    "name": "Temptation",
    "title": "Biblical Help for Temptation",
    "category": "hard-seasons",
    "answerSummary": "Temptation is common to everyone, but it does not have to master you. God is faithful to provide escape, Scripture equips you to resist, and fleeing with Jesus is wisdom—not weakness.",
    "verses": [
      {
        "reference": "1 Corinthians 10:12-13",
        "takeaway": "Stay humble; God is faithful and provides a way out of temptation."
      },
      {
        "reference": "Hebrews 4:15-16",
        "takeaway": "Jesus sympathizes with weakness; draw near for mercy and help in time of need."
      },
      {
        "reference": "James 1:13-15",
        "takeaway": "Desire, when unchecked, gives birth to sin—interrupt the spiral early."
      },
      {
        "reference": "Matthew 4:1-11",
        "takeaway": "Jesus answered temptation with Scripture and loyalty to the Father."
      },
      {
        "reference": "2 Timothy 2:22",
        "takeaway": "Flee youthful passions and pursue righteousness with other believers."
      },
      {
        "reference": "Psalm 119:11",
        "takeaway": "Storing God’s Word in your heart strengthens resistance."
      }
    ],
    "read": "Read Matthew 4:1-11. Note how Jesus uses Scripture in each temptation.",
    "talk": "What are your usual triggers, and what escape route can you prepare in advance?",
    "pray": "Ask for alertness, desire for holiness, and help in the exact moment of testing.",
    "writtenPrayer": "Father, You know my weakness. Provide a way of escape today. Make Your Word ready on my lips and keep me near Jesus. Amen.",
    "faqs": [
      {
        "question": "Does being tempted mean I already sinned?",
        "answer": "No. Jesus was tempted without sin. Sin is when we consent and follow desire into disobedience."
      },
      {
        "question": "Why do I face the same temptation repeatedly?",
        "answer": "Patterns take time to rewire. Keep resisting, confessing, and changing environments with help."
      },
      {
        "question": "What is the “way of escape”?",
        "answer": "It can be prayer, leaving the room, calling a friend, opening Scripture, or interrupting a ritual—act quickly."
      }
    ],
    "relatedSlugs": [
      "addiction",
      "forgiveness",
      "anger",
      "new-believer"
    ]
  },
  {
    "slug": "trauma-and-recovery",
    "name": "Trauma & Recovery",
    "title": "Biblical Help for Trauma and Recovery",
    "category": "hard-seasons",
    "crisisNote": true,
    "answerSummary": "Trauma leaves deep wounds in body and soul. God is a refuge for the oppressed, Jesus binds up the brokenhearted, and recovery can include prayer, safe community, and professional care. Healing is often slow—and still real.",
    "verses": [
      {
        "reference": "Psalm 34:18",
        "takeaway": "The Lord is near to the brokenhearted."
      },
      {
        "reference": "Psalm 147:3",
        "takeaway": "He heals the brokenhearted and binds up their wounds."
      },
      {
        "reference": "Isaiah 61:1",
        "takeaway": "God’s Spirit anoints good news for the afflicted and binding up for the broken."
      },
      {
        "reference": "Psalm 9:9",
        "takeaway": "The Lord is a stronghold for the oppressed in times of trouble."
      },
      {
        "reference": "2 Corinthians 1:3-4",
        "takeaway": "Comfort received becomes comfort shared in community."
      },
      {
        "reference": "Revelation 21:4",
        "takeaway": "Final healing includes the end of death, mourning, crying, and pain."
      }
    ],
    "read": "Read Psalm 34. Let God’s nearness meet places that still feel unsafe.",
    "talk": "What does “safe” mean for you right now, and who helps you feel safer?",
    "pray": "Ask for healing, protection, and wisdom about next recovery steps.",
    "writtenPrayer": "God of refuge, You see what hurt me. Hold my trembling places. Heal with Your nearness, guide me to wise help, and restore hope through Jesus. Amen.",
    "faqs": [
      {
        "question": "Does faith mean I should “just get over” trauma?",
        "answer": "No. Scripture honors lament and careful healing. Rushing can deepen harm."
      },
      {
        "question": "Is counseling compatible with Christian faith?",
        "answer": "Yes. Many believers heal through prayer and trauma-informed counseling together."
      },
      {
        "question": "Where is God when abuse happens?",
        "answer": "God hates oppression. He is near to victims, and justice matters to Him. Seek safety and help."
      }
    ],
    "relatedSlugs": [
      "healing",
      "fear",
      "depression",
      "forgiveness"
    ]
  },
  {
    "slug": "healing",
    "name": "Healing",
    "title": "Biblical Help for Healing",
    "category": "hard-seasons",
    "answerSummary": "God is a healer of bodies, minds, and relationships—sometimes through sudden mercy, often through time, medicine, community, and faithful prayer. Whether healing comes now or in eternity, Jesus remains your hope.",
    "verses": [
      {
        "reference": "Psalm 103:2-3",
        "takeaway": "Bless the Lord who forgives iniquity and heals diseases—He is generous in mercy."
      },
      {
        "reference": "James 5:14-16",
        "takeaway": "Prayer, confession, and the church’s care are part of God’s healing ways."
      },
      {
        "reference": "Jeremiah 17:14",
        "takeaway": "You can ask God directly: heal me, and I will be healed."
      },
      {
        "reference": "Mark 5:34",
        "takeaway": "Jesus responds to faith with peace and restoration."
      },
      {
        "reference": "2 Corinthians 12:9",
        "takeaway": "Sometimes God’s grace sustains when a thorn remains."
      },
      {
        "reference": "Revelation 21:4",
        "takeaway": "Ultimate healing is promised in the world made new."
      }
    ],
    "read": "Read James 5:13-18. Notice the mix of prayer, community, and honesty.",
    "talk": "Where do you need healing most—body, mind, relationship, or shame—and what help will you seek?",
    "pray": "Ask boldly for healing and for grace to endure if waiting continues.",
    "writtenPrayer": "Healer of hearts, I bring my need to You. Restore what is broken, sustain me by grace, and teach me to hope in Jesus whether healing is today or still ahead. Amen.",
    "faqs": [
      {
        "question": "If I am not healed yet, is my faith weak?",
        "answer": "Not necessarily. Scripture includes both miraculous healings and enduring thorns. Keep trusting."
      },
      {
        "question": "Should I stop medical treatment and only pray?",
        "answer": "No. God can work through doctors and prayer together."
      },
      {
        "question": "How should the church care for the sick?",
        "answer": "With prayer, presence, practical help, and without shame."
      }
    ],
    "relatedSlugs": [
      "trauma-and-recovery",
      "grief",
      "depression",
      "addiction"
    ]
  },
  {
    "slug": "finances",
    "name": "Finances",
    "title": "Biblical Help for Finances",
    "category": "faith-purpose",
    "answerSummary": "God cares about how we earn, spend, give, and trust. Money is a tool for stewardship, generosity, and contentment—not a master. Seek first God’s kingdom and ask for wisdom in practical provision.",
    "verses": [
      {
        "reference": "Matthew 6:19-21",
        "takeaway": "Store treasure in heaven; your heart follows what you value."
      },
      {
        "reference": "Matthew 6:24",
        "takeaway": "You cannot serve God and money—allegiance must be clear."
      },
      {
        "reference": "Proverbs 3:9-10",
        "takeaway": "Honor the Lord with your wealth as worshipful trust."
      },
      {
        "reference": "1 Timothy 6:6-10",
        "takeaway": "Godliness with contentment is great gain; love of money ruins."
      },
      {
        "reference": "Philippians 4:11-13",
        "takeaway": "Contentment can be learned in plenty and in need through Christ."
      },
      {
        "reference": "2 Corinthians 9:6-8",
        "takeaway": "Cheerful generosity is powered by God’s sufficient grace."
      }
    ],
    "read": "Read Matthew 6:19-34. Ask what anxiety about money reveals about trust.",
    "talk": "Where do you need a practical plan—budget, debt, giving—and a heart change?",
    "pray": "Ask for provision, wisdom, contentment, and freedom from greed or shame.",
    "writtenPrayer": "Provider God, money feels loud. Teach me to trust You, steward wisely, give cheerfully, and seek Your kingdom first. Amen.",
    "faqs": [
      {
        "question": "Is wealth a sign of God’s favor?",
        "answer": "Not automatically. God blesses in many ways; faithfulness matters more than net worth."
      },
      {
        "question": "Should Christians avoid all debt?",
        "answer": "Scripture warns about debt’s dangers. Seek wisdom, avoid bondage, and get practical help if needed."
      },
      {
        "question": "How much should I give?",
        "answer": "Start with cheerful, intentional generosity. Many practice tithing as a helpful pattern while growing in grace."
      }
    ],
    "relatedSlugs": [
      "work-and-calling",
      "anxiety",
      "purpose",
      "peace-at-night"
    ]
  },
  {
    "slug": "work-and-calling",
    "name": "Work & Calling",
    "title": "Biblical Help for Work and Calling",
    "category": "faith-purpose",
    "answerSummary": "Work is part of God’s good design—service unto the Lord, not mere paycheck chasing. Calling includes your daily labor, character, and love for people. God can guide vocational decisions as you seek wisdom and faithfulness.",
    "verses": [
      {
        "reference": "Colossians 3:23-24",
        "takeaway": "Work heartily as for the Lord; He sees and rewards."
      },
      {
        "reference": "Genesis 2:15",
        "takeaway": "Work existed before the fall as stewardship in God’s garden."
      },
      {
        "reference": "Ephesians 2:10",
        "takeaway": "You are created in Christ for good works God prepared."
      },
      {
        "reference": "Proverbs 16:3",
        "takeaway": "Commit your work to the Lord and trust Him to establish plans."
      },
      {
        "reference": "1 Corinthians 10:31",
        "takeaway": "Do everything—including ordinary tasks—for God’s glory."
      },
      {
        "reference": "Matthew 5:16",
        "takeaway": "Good works can shine so others glorify the Father."
      }
    ],
    "read": "Read Colossians 3:12-24. Connect character with workplace faithfulness.",
    "talk": "What would it look like to do your current work “as for the Lord” this week?",
    "pray": "Ask for guidance in decisions, integrity under pressure, and joy in serving.",
    "writtenPrayer": "Lord, my work matters to You. Guide my steps, strengthen my integrity, and use my labor for Your glory and others’ good. Amen.",
    "faqs": [
      {
        "question": "What if my job feels meaningless?",
        "answer": "Offer it to God as worship, love the people there, and seek wise counsel about longer-term changes."
      },
      {
        "question": "How do I know my calling?",
        "answer": "Calling is often discovered through gifts, needs, counsel, and faithfulness—not only a lightning bolt."
      },
      {
        "question": "Is ministry the only sacred work?",
        "answer": "No. All honest work done for the Lord can be sacred service."
      }
    ],
    "relatedSlugs": [
      "purpose",
      "finances",
      "anxiety",
      "doubt"
    ]
  },
  {
    "slug": "purpose",
    "name": "Purpose",
    "title": "Biblical Help for Purpose",
    "category": "faith-purpose",
    "answerSummary": "Your deepest purpose is to know God, love Him, and make Jesus known—expressed through ordinary faithfulness. You do not have to invent a spectacular destiny; you are invited into God’s story with gifts that serve others.",
    "verses": [
      {
        "reference": "Matthew 22:37-39",
        "takeaway": "Love God and neighbor—this is the core of a purposeful life."
      },
      {
        "reference": "Ephesians 2:10",
        "takeaway": "You are God’s workmanship, created for prepared good works."
      },
      {
        "reference": "Micah 6:8",
        "takeaway": "Do justice, love kindness, walk humbly with God."
      },
      {
        "reference": "John 15:5",
        "takeaway": "Fruitfulness flows from abiding in Jesus, not striving alone."
      },
      {
        "reference": "Romans 12:1-2",
        "takeaway": "Present yourself to God and be transformed to discern His will."
      },
      {
        "reference": "1 Peter 4:10",
        "takeaway": "Use your gifts to serve others as a steward of God’s grace."
      }
    ],
    "read": "Read Ephesians 2:1-10. Notice the move from grace received to works prepared.",
    "talk": "Where do your gifts, the world’s needs, and God’s prompting overlap right now?",
    "pray": "Surrender the need to impress, and ask for clear next faithfulness.",
    "writtenPrayer": "Father, I want a life that matters in Your eyes. Align my desires with Yours, show me today’s good work, and keep me abiding in Jesus. Amen.",
    "faqs": [
      {
        "question": "What if I feel behind everyone else?",
        "answer": "God’s timeline is not a highlight reel. Faithfulness today is success."
      },
      {
        "question": "Can purpose change in different seasons?",
        "answer": "Yes. The center stays Christ; expressions shift with season and calling."
      },
      {
        "question": "How do I start if I feel stuck?",
        "answer": "Serve someone, open Scripture, ask wise friends, and take one small risk of obedience."
      }
    ],
    "relatedSlugs": [
      "work-and-calling",
      "new-believer",
      "doubt",
      "finances"
    ]
  },
  {
    "slug": "doubt",
    "name": "Doubt",
    "title": "Biblical Help for Doubt",
    "category": "faith-purpose",
    "answerSummary": "Doubt is not the opposite of faith—dishonesty is. Bring questions to Jesus, seek truth in Scripture and community, and take the next trusting step even while certainty is still growing.",
    "verses": [
      {
        "reference": "Mark 9:24",
        "takeaway": "You can pray, “I believe; help my unbelief,” and be heard."
      },
      {
        "reference": "Jude 1:22",
        "takeaway": "Have mercy on those who doubt—including yourself."
      },
      {
        "reference": "John 20:24-29",
        "takeaway": "Jesus meets Thomas with evidence and a call to believe."
      },
      {
        "reference": "Psalm 73:16-17",
        "takeaway": "Confusion can find clarity in God’s presence."
      },
      {
        "reference": "James 1:5",
        "takeaway": "Ask God for wisdom; He gives generously without reproach."
      },
      {
        "reference": "Proverbs 3:5-6",
        "takeaway": "Trust the Lord and acknowledge Him; He makes paths straight."
      }
    ],
    "read": "Read John 20:24-31. Notice Jesus’ patience and the purpose of the written testimony.",
    "talk": "What is your core doubt, and what would honest investigation look like this month?",
    "pray": "Ask for light, patience with the process, and a heart willing to obey what you already know.",
    "writtenPrayer": "Jesus, I bring You my questions without pretending. Help my unbelief. Lead me into truth and keep me close while I seek. Amen.",
    "faqs": [
      {
        "question": "Will God reject me for doubting?",
        "answer": "God invites honest seekers. Keep coming to Jesus with your questions."
      },
      {
        "question": "Should I stop praying until I feel sure?",
        "answer": "No. Keep the conversation open. Doubt often heals in relationship, not isolation."
      },
      {
        "question": "Where can I learn answers?",
        "answer": "Read the Gospels, talk with mature believers, and use trusted Christian resources—including this site’s Christianity answers."
      }
    ],
    "relatedSlugs": [
      "new-believer",
      "anxiety",
      "fear",
      "purpose"
    ]
  },
  {
    "slug": "new-believer",
    "name": "New Believer",
    "title": "Biblical Help for New Believers",
    "category": "faith-purpose",
    "answerSummary": "If you have trusted Jesus, welcome to a new life of grace. Start simple: read a Gospel, pray honestly, find believers to walk with, and keep returning to the good news that saved you. Growth is a journey, not a sprint.",
    "verses": [
      {
        "reference": "John 1:12",
        "takeaway": "Receiving Jesus makes you a child of God—identity first."
      },
      {
        "reference": "2 Corinthians 5:17",
        "takeaway": "In Christ you are a new creation; the old has passed away."
      },
      {
        "reference": "Acts 2:42",
        "takeaway": "Grow through teaching, fellowship, shared life, and prayer."
      },
      {
        "reference": "Matthew 28:19-20",
        "takeaway": "Baptism and learning to obey Jesus mark the disciple’s path."
      },
      {
        "reference": "1 Peter 2:2-3",
        "takeaway": "Long for pure spiritual milk so you grow up into salvation."
      },
      {
        "reference": "Philippians 1:6",
        "takeaway": "God will finish the good work He began in you."
      }
    ],
    "read": "Start the Gospel of John—one chapter a day if you can—and talk to God about what you see.",
    "talk": "Who can you tell about your new faith, and what group or church step will you take?",
    "pray": "Thank God for salvation and ask for steady growth and good friendships.",
    "writtenPrayer": "Jesus, thank You for saving me. Teach me to follow You. Give me hunger for Your Word, courage to belong with Your people, and joy in Your grace. Amen.",
    "faqs": [
      {
        "question": "What should I do first as a new Christian?",
        "answer": "Keep trusting Jesus, start reading a Gospel, pray daily, and connect with a Bible-believing community."
      },
      {
        "question": "Do I need to be baptized?",
        "answer": "Jesus commands baptism for disciples. Talk with a local church about taking that step."
      },
      {
        "question": "What if I still struggle with old sins?",
        "answer": "Normal. Confess quickly, receive grace, and grow with accountability. Sanctification takes time."
      }
    ],
    "relatedSlugs": [
      "doubt",
      "friendship",
      "purpose",
      "temptation"
    ]
  }
] as HelpTopic[];

export function helpTopicPath(slug: string) {
  return `${HELP_PATH}/${slug}`;
}

export function getHelpTopic(slug: string) {
  return HELP_TOPICS.find((topic) => topic.slug === slug);
}

export function getHelpCategory(id: HelpCategoryId) {
  return HELP_CATEGORIES.find((category) => category.id === id);
}

export function helpTopicsByCategory(id: HelpCategoryId) {
  return HELP_TOPICS.filter((topic) => topic.category === id);
}

export function helpTopicNarratable(topic: HelpTopic): NarratableContent {
  return {
    title: topic.title,
    answerSummary: topic.answerSummary,
    intro: topic.answerSummary,
    sections: [
      {
        heading: "Key Bible verses",
        paragraphs: topic.verses.map((verse) => `${verse.reference}. ${verse.takeaway}`),
      },
      {
        heading: "Read, Talk, Pray",
        paragraphs: [`Read: ${topic.read}`, `Talk: ${topic.talk}`, `Pray: ${topic.pray}`],
      },
      {
        heading: "A prayer you can pray now",
        paragraphs: [topic.writtenPrayer],
      },
    ],
    paragraphs: [],
    bodyMarkdown: null,
  };
}
