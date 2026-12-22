import { publicBibleHref } from "./chapter";

export const FLAGSHIP_BOOKS = ["john", "genesis", "acts", "romans", "psalms"] as const;

export type FlagshipSlug = (typeof FLAGSHIP_BOOKS)[number];

export type KeyVerse = {
  reference: string;
  chapter: number;
  verse: number;
  /** Set when the quote runs across more than one verse. */
  verseEnd?: number;
  /** Exact World English Bible wording. */
  text: string;
};

export type OutlinePart = { title: string; chapters: string; summary: string };

export type DiscussionSet = {
  passage: string;
  chapter: number;
  read: string;
  talk: string;
  pray: string;
};

export type BookGuide = {
  slug: FlagshipSlug;
  summary: string;
  overview: string[];
  keyThemes: string[];
  keyVerses: KeyVerse[];
  outline: OutlinePart[];
  discussionQuestions: DiscussionSet[];
};

export function keyVerseHref(slug: string, verse: KeyVerse) {
  return `${publicBibleHref(slug, verse.chapter)}#v${verse.verse}`;
}

const GUIDES: Record<FlagshipSlug, BookGuide> = {
  john: {
    slug: "john",
    summary: "Meet Jesus, the Word made flesh, and learn what it means to believe and have life in his name.",
    overview: [
      "John is the fourth Gospel, and it is a good first book to read. It opens before creation, names Jesus as the Word who was with God and was God, and then says the Word became flesh and lived among us.",
      "The author tells you why he wrote: so that you may believe that Jesus is the Christ, the Son of God, and that believing you may have life in his name (John 20:31). To that end he records signs, from water turned into wine to Lazarus raised from the dead, and long conversations with people such as Nicodemus, a Samaritan woman, and a man born blind.",
      "John also records Jesus saying “I am” about himself: the bread of life, the light of the world, the good shepherd, the resurrection and the life, the way, the truth, and the life, and the vine. The second half of the book slows down to Jesus' last night with his disciples, his death, and his resurrection.",
    ],
    keyThemes: [
      "Jesus is God the Son, who became human",
      "Believing in Jesus and receiving eternal life",
      "Signs that point to who Jesus is",
      "Light and darkness",
      "Love one another as Jesus has loved you",
      "The Holy Spirit, our Counselor",
    ],
    keyVerses: [
      { reference: "John 1:1", chapter: 1, verse: 1, text: "In the beginning was the Word, and the Word was with God, and the Word was God." },
      { reference: "John 1:14", chapter: 1, verse: 14, text: "The Word became flesh and lived among us. We saw his glory, such glory as of the only born Son of the Father, full of grace and truth." },
      { reference: "John 3:16", chapter: 3, verse: 16, text: "For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life." },
      { reference: "John 6:35", chapter: 6, verse: 35, text: "I am the bread of life. Whoever comes to me will not be hungry, and whoever believes in me will never be thirsty." },
      { reference: "John 8:12", chapter: 8, verse: 12, text: "I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life." },
      { reference: "John 11:25", chapter: 11, verse: 25, text: "I am the resurrection and the life. He who believes in me will still live, even if he dies." },
      { reference: "John 13:34", chapter: 13, verse: 34, text: "A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another." },
      { reference: "John 14:6", chapter: 14, verse: 6, text: "I am the way, the truth, and the life. No one comes to the Father, except through me." },
    ],
    outline: [
      { title: "The Word and the first witnesses", chapters: "1", summary: "The Word becomes flesh, John the Baptizer points to the Lamb of God, and the first disciples follow." },
      { title: "Signs and conversations", chapters: "2–12", summary: "Jesus reveals who he is through signs and teaching. Some believe, and opposition grows until the raising of Lazarus." },
      { title: "The last night", chapters: "13–17", summary: "Jesus washes his disciples' feet, gives a new commandment, promises the Spirit, and prays for his people." },
      { title: "Arrest and crucifixion", chapters: "18–19", summary: "Jesus is betrayed, tried, and crucified. From the cross he says, “It is finished.”" },
      { title: "Resurrection and sending", chapters: "20–21", summary: "Jesus rises, meets Mary, the disciples, and Thomas, and restores Peter beside the sea." },
    ],
    discussionQuestions: [
      { passage: "John 1:1–18", chapter: 1, read: "What does this passage say the Word is, and what does the Word do?", talk: "What changes if God did not stay far off, but became flesh and lived among people?", pray: "Thank God for coming near. Ask him to help you know Jesus as he really is." },
      { passage: "John 3:1–21", chapter: 3, read: "What does Jesus tell Nicodemus a person needs in order to see God's Kingdom?", talk: "Why might a religious, respected man still need to be born anew? Where do you relate to him?", pray: "Pray for new life for yourselves and for someone you know by name." },
      { passage: "John 4:1–42", chapter: 4, read: "Follow the conversation. How does the woman's view of Jesus change from start to finish?", talk: "Who in your life might feel like an outsider to faith, and how could you begin a simple conversation?", pray: "Ask Jesus to satisfy your deepest thirst and to give you courage to invite others." },
      { passage: "John 15:1–17", chapter: 15, read: "Count how often Jesus says “remain.” What does he say happens to branches that remain?", talk: "What helps you stay close to Jesus during a normal week, and what pulls you away?", pray: "Pray for each other to remain in his love and to bear fruit." },
      { passage: "John 20:19–31", chapter: 20, read: "What does Thomas ask for, and how does Jesus answer him?", talk: "What doubts or questions would you bring to Jesus right now?", pray: "Bring your questions to God honestly. Ask him for faith to say, “My Lord and my God.”" },
    ],
  },
  genesis: {
    slug: "genesis",
    summary: "The beginning of the story: creation, the fall, the flood, and God's promise to Abraham's family.",
    overview: [
      "Genesis means beginning. It is the first book of the Bible and the foundation for everything after it: God creates the heavens and the earth, makes people in his own image, and calls his creation very good.",
      "Then the story turns. Humanity distrusts God, and sin and death spread through murder, violence, the flood, and the tower of Babel. Yet God keeps speaking and keeps rescuing. Even in the garden there is a promise that the woman's offspring will crush the serpent's head.",
      "From chapter 12 the focus narrows to one family. God promises Abraham a land, a great nation, and blessing for all the families of the earth. That promise passes to Isaac and Jacob, and the book ends with Joseph in Egypt, where God turns what others meant for evil into a way to save many lives. Christians read these promises as pointing forward to Jesus.",
    ],
    keyThemes: [
      "God is the Creator of everything",
      "People are made in God's image",
      "Sin, judgment, and mercy",
      "God's covenant promises",
      "Faith counted as righteousness",
      "God's providence through suffering",
    ],
    keyVerses: [
      { reference: "Genesis 1:1", chapter: 1, verse: 1, text: "In the beginning, God created the heavens and the earth." },
      { reference: "Genesis 1:27", chapter: 1, verse: 27, text: "God created man in his own image. In God’s image he created him; male and female he created them." },
      { reference: "Genesis 3:15", chapter: 3, verse: 15, text: "I will put hostility between you and the woman, and between your offspring and her offspring. He will bruise your head, and you will bruise his heel." },
      { reference: "Genesis 12:3", chapter: 12, verse: 3, text: "All the families of the earth will be blessed through you." },
      { reference: "Genesis 15:6", chapter: 15, verse: 6, text: "He believed in the LORD, who credited it to him for righteousness." },
      { reference: "Genesis 28:15", chapter: 28, verse: 15, text: "Behold, I am with you, and will keep you, wherever you go, and will bring you again into this land." },
      { reference: "Genesis 50:20", chapter: 50, verse: 20, text: "As for you, you meant evil against me, but God meant it for good, to save many people alive, as is happening today." },
    ],
    outline: [
      { title: "Creation", chapters: "1–2", summary: "God makes the world, rests on the seventh day, and places the man and the woman in the garden." },
      { title: "Fall, flood, and Babel", chapters: "3–11", summary: "Sin enters and spreads. God judges, preserves Noah, and scatters the nations." },
      { title: "Abraham", chapters: "12–24", summary: "God calls Abram, makes a covenant with him, gives him Isaac, and tests his faith." },
      { title: "Isaac and Jacob", chapters: "25–36", summary: "Jacob deceives, flees, wrestles with God, and receives the name Israel." },
      { title: "Joseph", chapters: "37–50", summary: "Sold by his brothers, Joseph rises in Egypt, forgives them, and saves his family from famine." },
    ],
    discussionQuestions: [
      { passage: "Genesis 1", chapter: 1, read: "What words or patterns repeat through the days of creation?", talk: "How should being made in God's image shape the way you treat yourself and other people?", pray: "Praise God as Creator. Thank him for specific things he has made." },
      { passage: "Genesis 3", chapter: 3, read: "How does the serpent question what God said, and what happens next?", talk: "Where are you tempted to hide from God instead of coming to him?", pray: "Confess what you have been hiding and thank God that he comes looking for people." },
      { passage: "Genesis 12:1–9", chapter: 12, read: "List what God promises Abram and what Abram does in response.", talk: "What might God be asking you to trust him with before you can see the outcome?", pray: "Ask for faith to obey, and pray that your group would be a blessing to others." },
      { passage: "Genesis 32:22–32", chapter: 32, read: "What happens to Jacob during the night, and what changes about him?", talk: "Have you had a season of wrestling with God? What did it leave behind?", pray: "Pray for anyone in the group who is in a hard night right now." },
      { passage: "Genesis 50:15–21", chapter: 50, read: "What are Joseph's brothers afraid of, and how does Joseph answer them?", talk: "Is there someone you need to forgive, or to ask for forgiveness?", pray: "Ask God to work good through painful things and to soften your hearts." },
    ],
  },
  acts: {
    slug: "acts",
    summary: "The risen Jesus sends the Holy Spirit, and ordinary people carry the good news from Jerusalem to Rome.",
    overview: [
      "Acts is the sequel to the Gospel of Luke. It begins with the risen Jesus promising power from the Holy Spirit and telling his followers to be his witnesses in Jerusalem, in all Judea and Samaria, and to the ends of the earth.",
      "At Pentecost the Spirit comes, Peter preaches, and about three thousand people are added in a day. The new believers devote themselves to the apostles' teaching, fellowship, breaking bread, and prayer, often in homes. It is a clear picture of what it looks like to follow Jesus together.",
      "Opposition scatters the church, and the message spreads because of it. Philip goes to Samaria, Peter visits a Roman centurion, and Saul the persecutor meets Jesus and becomes Paul. The book follows Paul's journeys and trials and ends with him in Rome, still teaching about the Lord Jesus.",
    ],
    keyThemes: [
      "The Holy Spirit's power",
      "Witness to the risen Jesus",
      "Repentance, faith, and baptism",
      "Life together and prayer",
      "Good news for every nation",
      "Courage under opposition",
    ],
    keyVerses: [
      { reference: "Acts 1:8", chapter: 1, verse: 8, text: "But you will receive power when the Holy Spirit has come upon you. You will be witnesses to me in Jerusalem, in all Judea and Samaria, and to the uttermost parts of the earth." },
      { reference: "Acts 2:38", chapter: 2, verse: 38, text: "Repent and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of sins, and you will receive the gift of the Holy Spirit." },
      { reference: "Acts 2:42", chapter: 2, verse: 42, text: "They continued steadfastly in the apostles’ teaching and fellowship, in the breaking of bread, and prayer." },
      { reference: "Acts 4:12", chapter: 4, verse: 12, text: "There is salvation in no one else, for there is no other name under heaven that is given among men, by which we must be saved!" },
      { reference: "Acts 4:31", chapter: 4, verse: 31, text: "When they had prayed, the place was shaken where they were gathered together. They were all filled with the Holy Spirit, and they spoke the word of God with boldness." },
      { reference: "Acts 16:31", chapter: 16, verse: 31, text: "Believe in the Lord Jesus Christ, and you will be saved, you and your household." },
      { reference: "Acts 17:11", chapter: 17, verse: 11, text: "Now these were more noble than those in Thessalonica, in that they received the word with all readiness of mind, examining the Scriptures daily to see whether these things were so." },
    ],
    outline: [
      { title: "Promise and Pentecost", chapters: "1–2", summary: "Jesus ascends, the Spirit is poured out, and the first church begins." },
      { title: "Witness in Jerusalem", chapters: "3–7", summary: "Healing, preaching, generosity, and persecution, ending with the death of Stephen." },
      { title: "Judea, Samaria, and beyond", chapters: "8–12", summary: "Philip preaches, Saul is converted, and Peter learns that the good news is for Gentiles too." },
      { title: "First journey and the Jerusalem council", chapters: "13–15", summary: "Paul and Barnabas are sent out, and the church affirms salvation by the grace of the Lord Jesus." },
      { title: "Across Asia and Greece", chapters: "16–20", summary: "Churches start in Philippi, Thessalonica, Corinth, and Ephesus, often in ordinary homes." },
      { title: "Trials and the road to Rome", chapters: "21–28", summary: "Paul is arrested, testifies before rulers, survives a shipwreck, and arrives in Rome." },
    ],
    discussionQuestions: [
      { passage: "Acts 1:1–11", chapter: 1, read: "What does Jesus tell his followers to wait for, and what will they do when it comes?", talk: "What are your own “Jerusalem, Judea, and Samaria,” the places and people near and far?", pray: "Ask the Holy Spirit for power to be a faithful witness this week." },
      { passage: "Acts 2:36–47", chapter: 2, read: "How do people respond to Peter, and what do the new believers devote themselves to?", talk: "Which of those practices is strongest in your group, and which needs attention?", pray: "Pray for your group to be generous, glad, and welcoming to new people." },
      { passage: "Acts 4:13–31", chapter: 4, read: "What do Peter and John refuse to stop doing, and what do the believers pray for?", talk: "When is it hardest for you to speak about Jesus?", pray: "Pray for boldness, using the believers' prayer as a pattern." },
      { passage: "Acts 9:1–19", chapter: 9, read: "What happens to Saul, and what is Ananias asked to do?", talk: "Is there someone you have assumed would never follow Jesus?", pray: "Pray for that person by name, and ask to be as willing as Ananias." },
      { passage: "Acts 16:11–34", chapter: 16, read: "Compare how Lydia and the jailer come to believe.", talk: "How could your home or table become a place where others hear good news?", pray: "Pray for your households, neighbors, and coworkers." },
    ],
  },
  romans: {
    slug: "romans",
    summary: "Paul explains the good news: all have sinned, God justifies by grace through faith, and nothing can separate us from his love.",
    overview: [
      "Romans is a letter from the apostle Paul to believers in Rome, a church he had not yet visited. It is his fullest explanation of the Good News, which he calls the power of God for salvation for everyone who believes.",
      "Paul begins with the problem: Jews and Gentiles alike have sinned and fall short of God's glory. He then announces God's answer. We are justified freely by his grace through the redemption that is in Christ Jesus, received by faith, as Abraham believed God long ago.",
      "Chapters 6 to 8 describe new life in the Spirit and end with the promise that nothing can separate us from God's love. Chapters 9 to 11 take up God's faithfulness to Israel, and chapters 12 to 16 turn to everyday life: renewed minds, humble service, love for enemies, and welcome for one another.",
    ],
    keyThemes: [
      "The Good News is God's power to save",
      "All have sinned",
      "Justification by grace through faith",
      "New life in the Holy Spirit",
      "God's faithfulness to his promises",
      "Transformed lives and genuine love",
    ],
    keyVerses: [
      { reference: "Romans 1:16", chapter: 1, verse: 16, text: "For I am not ashamed of the Good News of Christ, because it is the power of God for salvation for everyone who believes, for the Jew first, and also for the Greek." },
      { reference: "Romans 3:23", chapter: 3, verse: 23, text: "for all have sinned, and fall short of the glory of God;" },
      { reference: "Romans 5:8", chapter: 5, verse: 8, text: "But God commends his own love toward us, in that while we were yet sinners, Christ died for us." },
      { reference: "Romans 6:23", chapter: 6, verse: 23, text: "For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord." },
      { reference: "Romans 8:38–39", chapter: 8, verse: 38, verseEnd: 39, text: "For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God’s love which is in Christ Jesus our Lord." },
      { reference: "Romans 10:9", chapter: 10, verse: 9, text: "that if you will confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved." },
      { reference: "Romans 12:2", chapter: 12, verse: 2, text: "Don’t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God." },
      { reference: "Romans 15:13", chapter: 15, verse: 13, text: "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit." },
    ],
    outline: [
      { title: "Why everyone needs the Good News", chapters: "1–3", summary: "All are under sin, and God's righteousness is given through faith in Jesus Christ." },
      { title: "Faith and peace with God", chapters: "4–5", summary: "Abraham shows that righteousness comes by faith. Through Christ we have peace and hope." },
      { title: "New life in the Spirit", chapters: "6–8", summary: "Freed from sin's rule, believers live by the Spirit as God's children." },
      { title: "God's faithfulness and Israel", chapters: "9–11", summary: "Paul grieves, trusts God's mercy, and marvels at the depth of his wisdom." },
      { title: "Living it out", chapters: "12–15", summary: "Present yourselves to God, love sincerely, honor authorities, and welcome one another." },
      { title: "Greetings and partners", chapters: "16", summary: "Paul names the many men and women who serve with him, and warns against division." },
    ],
    discussionQuestions: [
      { passage: "Romans 3:9–26", chapter: 3, read: "What does Paul say about everyone, and what does God give freely?", talk: "Why is it hard to receive something we cannot earn?", pray: "Admit your need to God and thank him for his grace in Jesus." },
      { passage: "Romans 5:1–11", chapter: 5, read: "What do believers now have because they are justified by faith?", talk: "How does Paul connect suffering and hope? Where have you seen that?", pray: "Pray for those who are suffering to know God's love poured into their hearts." },
      { passage: "Romans 8:18–39", chapter: 8, read: "List the things Paul says cannot separate us from God's love.", talk: "Which fear makes you doubt God's love the most?", pray: "Read verses 38 and 39 aloud over each other, then give thanks." },
      { passage: "Romans 10:1–17", chapter: 10, read: "How does Paul say faith comes?", talk: "Who first brought the message to you, and who might need to hear it from you?", pray: "Pray for people you want to see believe." },
      { passage: "Romans 12", chapter: 12, read: "Pick out each command about how to treat other people.", talk: "Which one would most change your week if you practiced it?", pray: "Ask God to renew your minds and help you love without hypocrisy." },
    ],
  },
  psalms: {
    slug: "psalms",
    summary: "150 songs and prayers that give words to praise, grief, fear, repentance, and hope.",
    overview: [
      "Psalms is the Bible's book of songs and prayers. Its 150 chapters were sung and prayed by God's people for centuries, and Jesus himself quoted them, including from the cross.",
      "Many psalms carry David's name. Others are linked to Asaph, the sons of Korah, Solomon, and Moses, and some name no author at all. Together they cover the whole range of human experience: joy, anger, loneliness, guilt, trust, and thanksgiving. Nothing has to be hidden from God.",
      "The collection is arranged in five books. It opens with the blessing on the person who delights in the LORD's law and ends in a rush of praise. Christians also find the King promised in the Psalms fulfilled in Jesus. Try reading one slowly, then praying it back to God in your own words.",
    ],
    keyThemes: [
      "Praise and thanksgiving",
      "Honest lament",
      "Trust in God's protection",
      "Repentance and mercy",
      "Delight in God's word",
      "The LORD is King",
    ],
    keyVerses: [
      { reference: "Psalm 1:2", chapter: 1, verse: 2, text: "but his delight is in the LORD’s law. On his law he meditates day and night." },
      { reference: "Psalm 19:1", chapter: 19, verse: 1, text: "The heavens declare the glory of God. The expanse shows his handiwork." },
      { reference: "Psalm 23:1", chapter: 23, verse: 1, text: "The LORD is my shepherd; I shall lack nothing." },
      { reference: "Psalm 46:10", chapter: 46, verse: 10, text: "Be still, and know that I am God." },
      { reference: "Psalm 51:10", chapter: 51, verse: 10, text: "Create in me a clean heart, O God. Renew a right spirit within me." },
      { reference: "Psalm 103:12", chapter: 103, verse: 12, text: "As far as the east is from the west, so far has he removed our transgressions from us." },
      { reference: "Psalm 119:105", chapter: 119, verse: 105, text: "Your word is a lamp to my feet, and a light for my path." },
      { reference: "Psalm 150:6", chapter: 150, verse: 6, text: "Let everything that has breath praise the LORD!" },
    ],
    outline: [
      { title: "Book One", chapters: "1–41", summary: "Mostly psalms of David: trust, distress, and confidence in the LORD, including Psalm 23." },
      { title: "Book Two", chapters: "42–72", summary: "Longing for God, repentance in Psalm 51, and prayers for the king." },
      { title: "Book Three", chapters: "73–89", summary: "Hard questions about suffering, judgment, and whether God's promises still stand." },
      { title: "Book Four", chapters: "90–106", summary: "The LORD reigns. God is our dwelling place in every generation." },
      { title: "Book Five", chapters: "107–150", summary: "Thanksgiving, songs for pilgrims, the long meditation of Psalm 119, and closing praise." },
    ],
    discussionQuestions: [
      { passage: "Psalm 1", chapter: 1, read: "Compare the two ways described. What pictures does the psalm use?", talk: "What are you meditating on day and night, and what fruit is it producing?", pray: "Ask God to give you delight in his word." },
      { passage: "Psalm 23", chapter: 23, read: "What does the shepherd do? Notice where “he” changes to “you.”", talk: "Which line do you most need to believe this week?", pray: "Pray the psalm aloud slowly, pausing to add your own requests." },
      { passage: "Psalm 13", chapter: 13, read: "How does the psalm move from “How long?” to singing?", talk: "Do you feel free to be this honest with God? Why or why not?", pray: "Share a “how long” prayer, and let the group pray it with you." },
      { passage: "Psalm 51", chapter: 51, read: "What does David ask God to do for him?", talk: "What is the difference between feeling ashamed and truly repenting?", pray: "Pray silently in confession, then thank God together for his mercy." },
      { passage: "Psalm 100", chapter: 100, read: "Find each invitation and each reason to give thanks.", talk: "What helps you move from complaint to gratitude?", pray: "Go around and each thank God for one thing." },
    ],
  },
};

export function getBookGuide(slug: string): BookGuide | undefined {
  return Object.hasOwn(GUIDES, slug) ? GUIDES[slug as FlagshipSlug] : undefined;
}
