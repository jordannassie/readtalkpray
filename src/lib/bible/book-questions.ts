export type BookQuestionHub = {
  slug: string; // must match BOOKS[].slug
  author: string;
  setting: string;
  coreMessage: string;
  keyVerses: { reference: string; chapter: number; verse: number; endVerse?: number }[];
  jesusConnection: string; // how the book points to Jesus
  relatedVerseTopicSlugs: string[]; // 2–4 slugs from existing VERSE_TOPICS / new ones that will exist
  keyChapters: number[]; // 3–6 important chapter numbers within chapterCount
  faqs: { question: string; answer: string }[]; // 4–6 high-search FAQs
};

export function bookQuestionsPath(slug: string): string {
  return `/bible/${slug.toLowerCase()}/questions`;
}

export function getBookQuestionHub(slug: string): BookQuestionHub | undefined {
  const normalized = slug.toLowerCase();
  return BOOK_QUESTION_HUBS.find((hub) => hub.slug === normalized);
}

export const BOOK_QUESTION_HUBS: BookQuestionHub[] = [
  {
    slug: "genesis",
    author: "Moses (traditional)",
    setting: "From creation through the patriarchs, ending with Joseph’s family in Egypt.",
    coreMessage:
      "Genesis means beginning. God creates a good world, people rebel, and God begins a rescue that will bless all nations through Abraham’s family.",
    keyVerses: [
      { reference: "Genesis 1:1", chapter: 1, verse: 1 },
      { reference: "Genesis 1:27", chapter: 1, verse: 27 },
      { reference: "Genesis 3:15", chapter: 3, verse: 15 },
      { reference: "Genesis 12:3", chapter: 12, verse: 3 },
      { reference: "Genesis 50:20", chapter: 50, verse: 20 },
    ],
    jesusConnection:
      "Genesis 3:15 promises that the woman’s offspring will crush the serpent. Christians see that promise fulfilled in Jesus, the offspring of Abraham who brings blessing to the nations.",
    relatedVerseTopicSlugs: ["faith", "family", "purpose", "forgiveness"],
    keyChapters: [1, 3, 12, 15, 22, 50],
    faqs: [
      {
        question: "Who wrote Genesis?",
        answer:
          "Jewish and Christian tradition names Moses as the author of Genesis and the rest of the Pentateuch. The book itself does not sign a name, but it fits the story of God forming Israel through Moses.",
      },
      {
        question: "What is Genesis about?",
        answer:
          "Genesis tells how God created the heavens and the earth, how sin entered the world, and how God called Abraham’s family. It moves from the garden to the flood, Babel, and then to Isaac, Jacob, and Joseph in Egypt.",
      },
      {
        question: "Why is Genesis important?",
        answer:
          "Genesis is the foundation for the rest of the Bible. It shows that God is Creator, that people are made in his image, and that he keeps his promises even after human failure.",
      },
      {
        question: "What are the key themes of Genesis?",
        answer:
          "Creation, the image of God, sin and mercy, covenant promises, faith counted as righteousness, and God’s providence through suffering. Joseph’s story shows God turning evil intentions toward saving many lives.",
      },
      {
        question: "What does Genesis 1 teach about creation?",
        answer:
          "Genesis 1 presents God speaking the world into being and calling it good. People are made male and female in God’s image, with dignity and a calling to care for his world.",
      },
      {
        question: "How does Genesis point to Jesus?",
        answer:
          "God promises that all families of the earth will be blessed through Abraham. The New Testament traces that blessing to Jesus, who defeats sin and death as the promised offspring.",
      },
    ],
  },
  {
    slug: "exodus",
    author: "Moses (traditional)",
    setting: "Egypt, the wilderness, and Mount Sinai, as Israel leaves slavery and receives God’s covenant.",
    coreMessage:
      "God hears his people’s cry, rescues them by his power, and makes them his own. He dwells among them and teaches them how to live as a holy nation.",
    keyVerses: [
      { reference: "Exodus 3:14", chapter: 3, verse: 14 },
      { reference: "Exodus 12:13", chapter: 12, verse: 13 },
      { reference: "Exodus 14:14", chapter: 14, verse: 14 },
      { reference: "Exodus 20:2–3", chapter: 20, verse: 2, endVerse: 3 },
      { reference: "Exodus 34:6", chapter: 34, verse: 6 },
    ],
    jesusConnection:
      "The Passover lamb’s blood marked Israel for rescue. The New Testament calls Jesus our Passover, the Lamb whose death delivers people from sin.",
    relatedVerseTopicSlugs: ["salvation", "faith", "prayer", "courage"],
    keyChapters: [3, 12, 14, 20, 32, 40],
    faqs: [
      {
        question: "Who wrote Exodus?",
        answer:
          "Tradition attributes Exodus to Moses, who led Israel out of Egypt. The book records the rescue, the law, and the building of the tabernacle.",
      },
      {
        question: "What is Exodus about?",
        answer:
          "Exodus tells how God freed Israel from slavery, brought them through the Red Sea, and met them at Sinai. It also describes the golden calf and God’s presence filling the tabernacle.",
      },
      {
        question: "Why is Exodus important?",
        answer:
          "Exodus is the great Old Testament story of redemption. Later Scripture looks back to it whenever it speaks of God saving, guiding, and dwelling with his people.",
      },
      {
        question: "What are the key themes of Exodus?",
        answer:
          "God’s name and power, rescue from bondage, covenant, worship, and God’s holy presence. The Ten Commandments show how a rescued people are to love God and neighbor.",
      },
      {
        question: "What is the Passover in Exodus?",
        answer:
          "On the night of the last plague, Israel put lamb’s blood on the doorposts, and the LORD passed over those homes. The meal became a lasting memorial of God’s rescue.",
      },
    ],
  },
  {
    slug: "leviticus",
    author: "Moses (traditional)",
    setting: "Israel camped at Sinai, learning how a holy God can dwell among a sinful people.",
    coreMessage:
      "The LORD is holy, and he makes a way for his people to draw near through sacrifice, priesthood, and a life set apart for him.",
    keyVerses: [
      { reference: "Leviticus 11:44", chapter: 11, verse: 44 },
      { reference: "Leviticus 17:11", chapter: 17, verse: 11 },
      { reference: "Leviticus 19:2", chapter: 19, verse: 2 },
      { reference: "Leviticus 19:18", chapter: 19, verse: 18 },
    ],
    jesusConnection:
      "Leviticus shows that sin requires atonement and that blood is given for life. Jesus fulfills this as the once-for-all sacrifice and our great high priest.",
    relatedVerseTopicSlugs: ["forgiveness", "grace", "love", "purpose"],
    keyChapters: [1, 16, 17, 19, 23],
    faqs: [
      {
        question: "Who wrote Leviticus?",
        answer:
          "Tradition names Moses as the author. The book records laws the LORD gave Moses for Israel and the priests.",
      },
      {
        question: "What is Leviticus about?",
        answer:
          "Leviticus explains sacrifices, the priesthood, purity, the Day of Atonement, and holy living. It teaches Israel how to worship a holy God in daily life.",
      },
      {
        question: "Why is Leviticus important?",
        answer:
          "Without Leviticus, later talk of atonement, holiness, and priesthood is harder to understand. Jesus quoted “love your neighbor as yourself” from this book.",
      },
      {
        question: "What are the key themes of Leviticus?",
        answer:
          "Holiness, sacrifice, atonement, clean and unclean, and love of neighbor. God is not distant; he wants a people who reflect his character.",
      },
      {
        question: "Do Christians still follow Leviticus laws?",
        answer:
          "Christians read Leviticus as God’s Word, but the sacrificial system is fulfilled in Jesus. Moral commands such as loving God and neighbor still guide believers.",
      },
    ],
  },
  {
    slug: "numbers",
    author: "Moses (traditional)",
    setting: "The wilderness years from Sinai toward the edge of the promised land.",
    coreMessage:
      "God remains faithful to a complaining people. Unbelief delays blessing, yet the LORD still leads, provides, and keeps his promise to bring Israel into the land.",
    keyVerses: [
      { reference: "Numbers 6:24–26", chapter: 6, verse: 24, endVerse: 26 },
      { reference: "Numbers 14:18", chapter: 14, verse: 18 },
      { reference: "Numbers 21:8–9", chapter: 21, verse: 8, endVerse: 9 },
      { reference: "Numbers 23:19", chapter: 23, verse: 19 },
    ],
    jesusConnection:
      "Jesus said the bronze serpent lifted up in the wilderness pointed to the Son of Man being lifted up, so that whoever believes in him may have eternal life.",
    relatedVerseTopicSlugs: ["faith", "trust", "patience", "peace"],
    keyChapters: [6, 13, 14, 21, 22],
    faqs: [
      {
        question: "Who wrote Numbers?",
        answer:
          "Tradition attributes Numbers to Moses. It records the census, the wilderness journeys, and events leading up to the plains of Moab.",
      },
      {
        question: "What is Numbers about?",
        answer:
          "Numbers follows Israel from Sinai through forty years of wandering. Spies, rebellion, God’s discipline, and a new generation preparing to enter Canaan fill the story.",
      },
      {
        question: "Why is Numbers important?",
        answer:
          "Numbers warns that unbelief has consequences and still shows God’s patience. It also preserves the priestly blessing that many Christians still pray.",
      },
      {
        question: "What are the key themes of Numbers?",
        answer:
          "God’s presence in the camp, testing and failure, intercession, and God’s unbreakable word. Balaam’s oracles show that no curse can overturn God’s blessing.",
      },
      {
        question: "Why is the book called Numbers?",
        answer:
          "The book opens with a census of Israel’s fighting men, and a second census comes near the end. The English name follows that numbering, while the Hebrew title is “In the wilderness.”",
      },
    ],
  },
  {
    slug: "deuteronomy",
    author: "Moses (traditional), with a closing account of his death",
    setting: "The plains of Moab, as Moses addresses a new generation about to enter Canaan.",
    coreMessage:
      "Remember what God has done, love him with all your heart, and choose life by keeping his covenant in the land he is giving you.",
    keyVerses: [
      { reference: "Deuteronomy 6:4–5", chapter: 6, verse: 4, endVerse: 5 },
      { reference: "Deuteronomy 7:9", chapter: 7, verse: 9 },
      { reference: "Deuteronomy 10:12", chapter: 10, verse: 12 },
      { reference: "Deuteronomy 30:19", chapter: 30, verse: 19 },
      { reference: "Deuteronomy 31:6", chapter: 31, verse: 6 },
    ],
    jesusConnection:
      "Jesus quoted Deuteronomy when tempted, and he named loving God with all the heart as the greatest commandment. Moses also promised a prophet like himself, whom the church sees fulfilled in Christ.",
    relatedVerseTopicSlugs: ["love", "faith", "courage", "family"],
    keyChapters: [6, 8, 10, 30, 31, 34],
    faqs: [
      {
        question: "Who wrote Deuteronomy?",
        answer:
          "Tradition names Moses as the speaker and author of these farewell sermons. The last chapter records Moses’ death, which a later inspired writer included.",
      },
      {
        question: "What is Deuteronomy about?",
        answer:
          "Deuteronomy is Moses’ call for Israel to remember the LORD, obey his commands, and love him in the promised land. It restates the law for a new generation.",
      },
      {
        question: "Why is Deuteronomy important?",
        answer:
          "Jesus quoted Deuteronomy more than almost any other book. The Shema in chapter 6 became Israel’s central confession of one God.",
      },
      {
        question: "What are the key themes of Deuteronomy?",
        answer:
          "Covenant love, remembering God’s works, wholehearted obedience, blessing and warning, and courage because God goes with his people. Moses keeps calling Israel to love the LORD with all the heart in the land he is giving them.",
      },
      {
        question: "What is the Shema?",
        answer:
          "The Shema is Deuteronomy 6:4–5: hear that the LORD is one, and love him with all your heart, soul, and might. Jesus called this the greatest commandment.",
      },
    ],
  },
  {
    slug: "joshua",
    author: "Joshua (traditional), with later editorial notes",
    setting: "Canaan, as Israel crosses the Jordan, takes the land, and settles the tribes.",
    coreMessage:
      "God keeps his promise to give Israel the land. Strength and courage come from his presence and from meditating on his Word.",
    keyVerses: [
      { reference: "Joshua 1:8", chapter: 1, verse: 8 },
      { reference: "Joshua 1:9", chapter: 1, verse: 9 },
      { reference: "Joshua 21:45", chapter: 21, verse: 45 },
      { reference: "Joshua 24:15", chapter: 24, verse: 15 },
    ],
    jesusConnection:
      "Joshua’s name is a form of Yeshua, “the LORD saves.” Jesus is the greater Joshua who leads God’s people into true rest and inheritance.",
    relatedVerseTopicSlugs: ["courage", "faith", "strength", "family"],
    keyChapters: [1, 2, 6, 23, 24],
    faqs: [
      {
        question: "Who wrote Joshua?",
        answer:
          "Tradition links the book to Joshua, Moses’ successor. Some notes, such as the account of Joshua’s death, were added later under prophetic oversight.",
      },
      {
        question: "What is Joshua about?",
        answer:
          "Joshua tells how Israel entered Canaan, defeated opposing kings, and received tribal inheritances. It ends with a covenant renewal at Shechem.",
      },
      {
        question: "Why is Joshua important?",
        answer:
          "Joshua shows God finishing what he promised Abraham. It also gives a clear call to be strong and courageous because the LORD is with his people.",
      },
      {
        question: "What are the key themes of Joshua?",
        answer:
          "God’s faithfulness, holy war as judgment in that unique moment, inheritance, remembering God’s acts, and choosing whom you will serve. The book ends with Joshua’s call for the people to serve the LORD.",
      },
      {
        question: "What does “as for me and my house” mean?",
        answer:
          "In Joshua 24:15, Joshua calls Israel to choose the LORD and pledges that his own household will serve him. It is a public commitment to worship God alone.",
      },
    ],
  },
  {
    slug: "judges",
    author: "Unknown; Jewish tradition often names Samuel",
    setting: "The tribal period in Canaan after Joshua, before Israel had a king.",
    coreMessage:
      "When people do what is right in their own eyes, the nation spirals. God still raises deliverers, yet lasting rescue requires a faithful king and a changed heart.",
    keyVerses: [
      { reference: "Judges 2:16", chapter: 2, verse: 16 },
      { reference: "Judges 6:12", chapter: 6, verse: 12 },
      { reference: "Judges 21:25", chapter: 21, verse: 25 },
    ],
    jesusConnection:
      "The judges were temporary rescuers who could not cure Israel’s heart. The book’s longing for a true king points forward to Jesus, the righteous Judge and Deliverer.",
    relatedVerseTopicSlugs: ["courage", "grace", "faith", "purpose"],
    keyChapters: [2, 4, 6, 7, 16],
    faqs: [
      {
        question: "Who wrote Judges?",
        answer:
          "The author is not named. Jewish tradition often associates Judges with Samuel, and the book looks back on a time “when there was no king in Israel.”",
      },
      {
        question: "What is Judges about?",
        answer:
          "Judges records a cycle of sin, oppression, crying out, and God raising a judge to deliver Israel. Stories of Deborah, Gideon, and Samson sit inside that pattern.",
      },
      {
        question: "Why is Judges important?",
        answer:
          "Judges shows what happens when each person does what is right in his own eyes. It also shows God’s mercy in raising help even for a stubborn people.",
      },
      {
        question: "What are the key themes of Judges?",
        answer:
          "Compromise, the cycle of rebellion and rescue, flawed leaders, and the need for godly rule. God’s Spirit empowers deliverers, yet the nation still drifts.",
      },
      {
        question: "Who were the judges in the Bible?",
        answer:
          "They were leaders God raised to deliver Israel from enemies and to settle disputes, not modern courtroom judges. Deborah, Gideon, Jephthah, and Samson are among the best known.",
      },
    ],
  },
  {
    slug: "ruth",
    author: "Unknown; often linked with Samuel in Jewish tradition",
    setting: "Bethlehem and Moab in the days of the judges, during a famine and a family return home.",
    coreMessage:
      "Loyal love and quiet faithfulness matter to God. A foreign widow is welcomed into Israel and placed in the family line of David.",
    keyVerses: [
      { reference: "Ruth 1:16", chapter: 1, verse: 16 },
      { reference: "Ruth 2:12", chapter: 2, verse: 12 },
      { reference: "Ruth 4:14", chapter: 4, verse: 14 },
    ],
    jesusConnection:
      "Ruth becomes the great-grandmother of David. Matthew’s genealogy includes her in the line that leads to Jesus, showing God’s welcome to outsiders.",
    relatedVerseTopicSlugs: ["family", "love", "hope", "faith"],
    keyChapters: [1, 2, 3, 4],
    faqs: [
      {
        question: "Who wrote Ruth?",
        answer:
          "The book does not name its author. Jewish tradition has often connected Ruth with Samuel, though that cannot be proven from the text.",
      },
      {
        question: "What is Ruth about?",
        answer:
          "Ruth, a Moabite widow, stays with Naomi, gleans in Boaz’s field, and is redeemed through marriage. The story ends with the birth of Obed, grandfather of David.",
      },
      {
        question: "Why is Ruth important?",
        answer:
          "Ruth shows God’s kindness in ordinary family life and his care for outsiders. It also prepares the way for David’s kingship.",
      },
      {
        question: "What are the key themes of Ruth?",
        answer:
          "Loyal love, providence, redemption, inclusion of the foreigner, and hope after loss. God works through small acts of faithfulness.",
      },
      {
        question: "What is a kinsman-redeemer?",
        answer:
          "A kinsman-redeemer was a close relative who could buy back family land and protect a widow’s future. Boaz fills that role for Ruth and Naomi.",
      },
    ],
  },
  {
    slug: "1-samuel",
    author: "Unknown; tradition associates Samuel, Nathan, and Gad",
    setting: "Israel’s transition from judges to monarchy, from Samuel’s birth to Saul’s death.",
    coreMessage:
      "God hears prayer, raises a prophet, and gives Israel a king. The LORD looks on the heart, and he can reject a proud ruler while preparing a shepherd after his own heart.",
    keyVerses: [
      { reference: "1 Samuel 2:2", chapter: 2, verse: 2 },
      { reference: "1 Samuel 15:22", chapter: 15, verse: 22 },
      { reference: "1 Samuel 16:7", chapter: 16, verse: 7 },
      { reference: "1 Samuel 17:47", chapter: 17, verse: 47 },
    ],
    jesusConnection:
      "David is anointed as the shepherd-king. Jesus, the Son of David, is the true anointed King who rules with a heart fully given to the Father.",
    relatedVerseTopicSlugs: ["prayer", "courage", "faith", "trust"],
    keyChapters: [1, 3, 8, 16, 17],
    faqs: [
      {
        question: "Who wrote 1 Samuel?",
        answer:
          "The book is anonymous. Jewish tradition links Samuel with the early material, and later prophets such as Nathan and Gad are associated with the court records.",
      },
      {
        question: "What is 1 Samuel about?",
        answer:
          "1 Samuel tells of Samuel’s birth and call, Israel’s demand for a king, Saul’s rise and failure, and David’s anointing, including the battle with Goliath. It is the turning point from the judges to Israel’s monarchy.",
      },
      {
        question: "Why is 1 Samuel important?",
        answer:
          "It explains how Israel moved from the judges to the monarchy. It also introduces David, whose line becomes central to the hope of the Messiah.",
      },
      {
        question: "What are the key themes of 1 Samuel?",
        answer:
          "Prayer, prophetic leadership, obedience over sacrifice, God looking on the heart, and the contrast between Saul’s fear and David’s trust. Hannah’s prayer and Samuel’s call set the tone for the whole book.",
      },
      {
        question: "What is the story of David and Goliath?",
        answer:
          "The young shepherd David faced the Philistine champion in the name of the LORD of hosts. The victory showed that the battle belongs to God, not to armor or size.",
      },
    ],
  },
  {
    slug: "2-samuel",
    author: "Unknown; tradition associates Nathan and Gad with the court history",
    setting: "David’s reign over Judah and then all Israel, centered in Jerusalem.",
    coreMessage:
      "God establishes David’s throne and promises a lasting house. Even a chosen king sins grievously, yet God remains faithful to his covenant.",
    keyVerses: [
      { reference: "2 Samuel 7:16", chapter: 7, verse: 16 },
      { reference: "2 Samuel 12:13", chapter: 12, verse: 13 },
      { reference: "2 Samuel 22:2–3", chapter: 22, verse: 2, endVerse: 3 },
    ],
    jesusConnection:
      "God promises David a descendant whose throne will be established forever. The New Testament presents Jesus as that Son of David, the eternal King.",
    relatedVerseTopicSlugs: ["forgiveness", "hope", "courage", "trust"],
    keyChapters: [5, 7, 11, 12, 22],
    faqs: [
      {
        question: "Who wrote 2 Samuel?",
        answer:
          "The author is not named. Tradition connects the history with prophetic writers such as Nathan and Gad, who served in David’s time.",
      },
      {
        question: "What is 2 Samuel about?",
        answer:
          "2 Samuel follows David from Hebron to Jerusalem, records God’s covenant with his house, and tells of David’s sin with Bathsheba and the troubles that followed. Even so, the book ends with David confessing that the LORD is his rock.",
      },
      {
        question: "Why is 2 Samuel important?",
        answer:
          "Chapter 7 is a turning point in the Bible: God promises David a lasting dynasty. The book also shows that even great leaders need repentance.",
      },
      {
        question: "What are the key themes of 2 Samuel?",
        answer:
          "Kingship, covenant, worship in Jerusalem, sin and consequence, and God’s steadfast mercy. David is both a man after God’s heart and a sinner who must confess.",
      },
      {
        question: "What is the Davidic covenant?",
        answer:
          "In 2 Samuel 7, God promises to make David a house, to raise up his offspring, and to establish his kingdom forever. Christians see this fulfilled in Jesus.",
      },
    ],
  },
  {
    slug: "1-kings",
    author: "Unknown; Jewish tradition often names Jeremiah",
    setting: "From Solomon’s reign through the divided kingdom, with Elijah confronting Baal worship.",
    coreMessage:
      "Wisdom and a glorious temple cannot replace wholehearted loyalty to the LORD. Idolatry splits the nation, yet God still speaks through his prophets.",
    keyVerses: [
      { reference: "1 Kings 3:9", chapter: 3, verse: 9 },
      { reference: "1 Kings 8:27", chapter: 8, verse: 27 },
      { reference: "1 Kings 18:21", chapter: 18, verse: 21 },
      { reference: "1 Kings 19:12", chapter: 19, verse: 12 },
    ],
    jesusConnection:
      "Solomon’s wisdom and temple point beyond themselves. Jesus is greater than Solomon, and he is the true temple where God meets his people.",
    relatedVerseTopicSlugs: ["wisdom", "prayer", "courage", "faith"],
    keyChapters: [3, 8, 11, 18, 19],
    faqs: [
      {
        question: "Who wrote 1 Kings?",
        answer:
          "The book is anonymous. Jewish tradition often attributes Kings to the prophet Jeremiah, though the text itself does not say so.",
      },
      {
        question: "What is 1 Kings about?",
        answer:
          "1 Kings covers Solomon’s wisdom and temple, the kingdom’s split after his death, and the ministries of prophets such as Elijah. It shows both the glory of the monarchy and the danger of divided hearts.",
      },
      {
        question: "Why is 1 Kings important?",
        answer:
          "It shows the high point of Israel’s monarchy and the beginning of its decline. Elijah’s contest on Carmel is a landmark call to choose the living God.",
      },
      {
        question: "What are the key themes of 1 Kings?",
        answer:
          "Wisdom, worship, the temple, covenant unfaithfulness, prophetic confrontation, and God’s care for the humble, as with Elijah at Horeb. The LORD is not only in the wind, earthquake, and fire, but also in a still small voice.",
      },
      {
        question: "Why did Israel split into two kingdoms?",
        answer:
          "Solomon’s later idolatry brought God’s judgment. After his death, harsh policies under Rehoboam led the northern tribes to form Israel, while Judah stayed with David’s house.",
      },
    ],
  },
  {
    slug: "2-kings",
    author: "Unknown; Jewish tradition often names Jeremiah",
    setting: "The last centuries of Israel and Judah, ending with exile in Assyria and Babylon.",
    coreMessage:
      "Persistent idolatry leads to exile. God is patient and sends prophets, but covenant unfaithfulness has real consequences, and a remnant still needs hope.",
    keyVerses: [
      { reference: "2 Kings 2:11", chapter: 2, verse: 11 },
      { reference: "2 Kings 6:16", chapter: 6, verse: 16 },
      { reference: "2 Kings 17:13", chapter: 17, verse: 13 },
      { reference: "2 Kings 22:13", chapter: 22, verse: 13 },
    ],
    jesusConnection:
      "The failed kings of Israel and Judah show the need for a righteous ruler. Jesus is the faithful King who gathers a people even after judgment and exile.",
    relatedVerseTopicSlugs: ["hope", "courage", "faith", "healing"],
    keyChapters: [2, 5, 17, 22, 25],
    faqs: [
      {
        question: "Who wrote 2 Kings?",
        answer:
          "Like 1 Kings, the book is anonymous. Jewish tradition often names Jeremiah, and the history continues through the fall of Jerusalem.",
      },
      {
        question: "What is 2 Kings about?",
        answer:
          "2 Kings follows Elisha’s ministry, the fall of northern Israel to Assyria, reforms in Judah, and finally Babylon’s destruction of Jerusalem and the temple. The history explains exile as the fruit of long covenant unfaithfulness.",
      },
      {
        question: "Why is 2 Kings important?",
        answer:
          "It explains why God’s people went into exile. It also shows that God kept his warnings and still preserved a royal line.",
      },
      {
        question: "What are the key themes of 2 Kings?",
        answer:
          "Prophetic power, idolatry, reform that does not last, exile as covenant judgment, and a flicker of hope for David’s house. God keeps his warnings and still preserves a royal line.",
      },
      {
        question: "What happened to Elijah in 2 Kings?",
        answer:
          "At the start of 2 Kings, Elijah is taken up in a whirlwind, and Elisha receives a double portion of his spirit. Elisha then continues the prophetic work.",
      },
    ],
  },
  {
    slug: "1-chronicles",
    author: "Unknown; Jewish tradition often names Ezra",
    setting: "A post-exilic retelling of Israel’s story, focused on genealogies, David, and temple worship.",
    coreMessage:
      "God’s people are defined by worship, David’s line, and the temple. After exile, Chronicles reminds the remnant who they are and whom they serve.",
    keyVerses: [
      { reference: "1 Chronicles 16:11", chapter: 16, verse: 11 },
      { reference: "1 Chronicles 16:34", chapter: 16, verse: 34 },
      { reference: "1 Chronicles 29:11", chapter: 29, verse: 11 },
    ],
    jesusConnection:
      "Chronicles keeps David’s line and the hope of a coming king in view. Jesus is the Son of David who builds God’s true house, the people of God.",
    relatedVerseTopicSlugs: ["prayer", "hope", "purpose", "faith"],
    keyChapters: [16, 17, 22, 28, 29],
    faqs: [
      {
        question: "Who wrote 1 Chronicles?",
        answer:
          "The author is not named. Jewish tradition often associates Chronicles with Ezra the scribe, writing for the community that returned from exile.",
      },
      {
        question: "What is 1 Chronicles about?",
        answer:
          "1 Chronicles opens with genealogies from Adam, then focuses on David’s reign, preparations for the temple, and the ordering of priests and Levites. It retells Israel’s story with worship at the center.",
      },
      {
        question: "Why is 1 Chronicles important?",
        answer:
          "It retells Israel’s history with worship at the center. For readers after exile, it reconnects identity, kingship, and the praise of God.",
      },
      {
        question: "What are the key themes of 1 Chronicles?",
        answer:
          "Genealogy and belonging, Davidic kingship, temple worship, seeking the LORD, and God’s steadfast love that endures forever. After exile, these themes helped the remnant remember who they were.",
      },
      {
        question: "How is Chronicles different from Samuel and Kings?",
        answer:
          "Samuel and Kings tell a broader political history, including many failures. Chronicles concentrates on Judah, David, and the temple, encouraging a restored community to seek God.",
      },
    ],
  },
  {
    slug: "2-chronicles",
    author: "Unknown; Jewish tradition often names Ezra",
    setting: "From Solomon’s temple through Judah’s kings to Cyrus’s decree allowing a return.",
    coreMessage:
      "When kings and people humble themselves, pray, and seek God’s face, he hears. Temple worship and covenant faithfulness are the nation’s true strength.",
    keyVerses: [
      { reference: "2 Chronicles 7:14", chapter: 7, verse: 14 },
      { reference: "2 Chronicles 16:9", chapter: 16, verse: 9 },
      { reference: "2 Chronicles 20:15", chapter: 20, verse: 15 },
      { reference: "2 Chronicles 36:23", chapter: 36, verse: 23 },
    ],
    jesusConnection:
      "The temple and the Davidic kings point to Jesus, in whom God dwells with his people. Even after exile, God’s promise to restore keeps the door open for the Messiah’s coming.",
    relatedVerseTopicSlugs: ["prayer", "hope", "faith", "courage"],
    keyChapters: [6, 7, 20, 34, 36],
    faqs: [
      {
        question: "Who wrote 2 Chronicles?",
        answer:
          "Like 1 Chronicles, the book is anonymous and often linked by tradition to Ezra. It continues the same post-exilic retelling of Judah’s story.",
      },
      {
        question: "What is 2 Chronicles about?",
        answer:
          "2 Chronicles tells of Solomon’s temple, the kings of Judah, seasons of reform, the fall of Jerusalem, and Cyrus’s call for God’s people to go up and rebuild. The book keeps asking whether kings and people will seek the LORD.",
      },
      {
        question: "Why is 2 Chronicles important?",
        answer:
          "It teaches that seeking God changes a nation’s path. The closing decree of Cyrus also opens the way for Ezra and Nehemiah.",
      },
      {
        question: "What are the key themes of 2 Chronicles?",
        answer:
          "Temple worship, prayer, humility, reform, God’s help in battle, and hope after judgment. When people humble themselves and seek God’s face, he hears.",
      },
      {
        question: "What does 2 Chronicles 7:14 mean?",
        answer:
          "God calls his people to humble themselves, pray, seek his face, and turn from wicked ways. He promises to hear, forgive, and heal their land. The verse first addressed Israel, and it still invites God’s people to repent.",
      },
    ],
  },
  {
    slug: "ezra",
    author: "Ezra (traditional)",
    setting: "The return from Babylonian exile and the rebuilding of the temple in Jerusalem.",
    coreMessage:
      "God stirs hearts to restore worship. The returned community rebuilds the altar and temple, and Ezra teaches them to seek the LORD’s law.",
    keyVerses: [
      { reference: "Ezra 3:11", chapter: 3, verse: 11 },
      { reference: "Ezra 7:10", chapter: 7, verse: 10 },
      { reference: "Ezra 8:23", chapter: 8, verse: 23 },
    ],
    jesusConnection:
      "The rebuilt temple was a partial restoration. Jesus later speaks of his own body as the temple, and he gathers a people whose worship is centered on him.",
    relatedVerseTopicSlugs: ["prayer", "hope", "faith", "purpose"],
    keyChapters: [1, 3, 6, 7, 9],
    faqs: [
      {
        question: "Who wrote Ezra?",
        answer:
          "Tradition names Ezra, the priest and scribe who led a later return and taught the law. Some first-person sections fit that identification.",
      },
      {
        question: "What is Ezra about?",
        answer:
          "Ezra records the first returns from exile, the rebuilding of the temple, opposition, and Ezra’s later mission to teach God’s law and confront unfaithfulness. Restoration is both a building project and a return to Scripture.",
      },
      {
        question: "Why is Ezra important?",
        answer:
          "Ezra shows that exile was not the end of God’s promises. Worship, Scripture, and a distinct people matter as much as buildings.",
      },
      {
        question: "What are the key themes of Ezra?",
        answer:
          "God’s providence through pagan kings, restoration of worship, the authority of Scripture, prayer, and covenant purity. Ezra set his heart to study, do, and teach the law of the LORD.",
      },
      {
        question: "Who was Ezra in the Bible?",
        answer:
          "Ezra was a priest skilled in the Law of Moses. He set his heart to study the LORD’s law, to do it, and to teach it in Israel.",
      },
    ],
  },
  {
    slug: "nehemiah",
    author: "Nehemiah (traditional), with possible editorial shaping by Ezra",
    setting: "Jerusalem in the Persian period, as the walls are rebuilt and the community renews the covenant.",
    coreMessage:
      "God’s people can rebuild what is broken through prayer, courage, and shared work. Lasting restoration also requires hearing Scripture and turning back to the LORD.",
    keyVerses: [
      { reference: "Nehemiah 1:4", chapter: 1, verse: 4 },
      { reference: "Nehemiah 4:14", chapter: 4, verse: 14 },
      { reference: "Nehemiah 8:10", chapter: 8, verse: 10 },
      { reference: "Nehemiah 9:17", chapter: 9, verse: 17 },
    ],
    jesusConnection:
      "Nehemiah rebuilds a city and a people waiting for God’s fuller salvation. Jesus comes to a Jerusalem still longing for redemption and brings the new covenant those reforms anticipated.",
    relatedVerseTopicSlugs: ["prayer", "courage", "purpose", "hope"],
    keyChapters: [1, 2, 4, 6, 8],
    faqs: [
      {
        question: "Who wrote Nehemiah?",
        answer:
          "Much of the book is Nehemiah’s first-person memoir. Tradition treats him as the author, with the book later joined to Ezra in some Jewish collections.",
      },
      {
        question: "What is Nehemiah about?",
        answer:
          "Nehemiah leaves Susa, inspects Jerusalem’s ruins, and leads the people to rebuild the walls despite opposition. Ezra then reads the law, and the community confesses and renews covenant.",
      },
      {
        question: "Why is Nehemiah important?",
        answer:
          "Nehemiah is a model of prayerful leadership and perseverance. It also shows that rebuilt walls are not enough without renewed hearts.",
      },
      {
        question: "What are the key themes of Nehemiah?",
        answer:
          "Prayer, courage, opposition, community work, the joy of the LORD, confession, and covenant renewal. Rebuilt walls are not enough without people who hear God’s Word and turn back to him.",
      },
      {
        question: "What does “the joy of the LORD is your strength” mean?",
        answer:
          "In Nehemiah 8:10, the people weep as they hear God’s law. Nehemiah tells them not to grieve, because holy joy in God strengthens them to obey.",
      },
    ],
  },
  {
    slug: "esther",
    author: "Unknown",
    setting: "The Persian Empire, mainly the citadel of Susa, during the reign of Ahasuerus.",
    coreMessage:
      "Even when God’s name is not spoken, he protects his people. Courage at the right moment can reverse a plot meant for destruction.",
    keyVerses: [
      { reference: "Esther 4:14", chapter: 4, verse: 14 },
      { reference: "Esther 4:16", chapter: 4, verse: 16 },
      { reference: "Esther 9:22", chapter: 9, verse: 22 },
    ],
    jesusConnection:
      "Esther risks her life to intercede for her people. Jesus is the greater advocate who lays down his life so that his people are delivered from death.",
    relatedVerseTopicSlugs: ["courage", "purpose", "hope", "faith"],
    keyChapters: [2, 3, 4, 7, 9],
    faqs: [
      {
        question: "Who wrote Esther?",
        answer:
          "The author is unknown. The book shows close knowledge of Persian court life and was received as Scripture in the Jewish community.",
      },
      {
        question: "What is Esther about?",
        answer:
          "Esther becomes queen, Haman plots to destroy the Jews, and Mordecai urges Esther to speak. The plot is overturned, and the feast of Purim is established.",
      },
      {
        question: "Why is Esther important?",
        answer:
          "Esther shows God’s hidden providence and the courage of ordinary faithfulness. It also explains Purim, a lasting Jewish celebration of deliverance.",
      },
      {
        question: "What are the key themes of Esther?",
        answer:
          "Providence, courage, reversal, identity as God’s people, and acting for such a time as this. God is not named, yet the timing of the story points to his unseen care.",
      },
      {
        question: "Why is God not mentioned in Esther?",
        answer:
          "God’s name does not appear, yet fasting, timing, and reversal point to his unseen care. The book invites readers to trust God even when he seems silent.",
      },
    ],
  },
  {
    slug: "job",
    author: "Unknown",
    setting: "The land of Uz, in a wisdom dialogue about a righteous sufferer and the God who answers from the whirlwind.",
    coreMessage:
      "Suffering is not always punishment for personal sin. Job laments honestly, friends speak wrongly, and God is worthy of trust even when his ways are hidden.",
    keyVerses: [
      { reference: "Job 1:21", chapter: 1, verse: 21 },
      { reference: "Job 13:15", chapter: 13, verse: 15 },
      { reference: "Job 19:25", chapter: 19, verse: 25 },
      { reference: "Job 42:5", chapter: 42, verse: 5 },
    ],
    jesusConnection:
      "Job longs for a Redeemer who lives. Jesus is that Redeemer, the innocent sufferer who enters human pain, dies, and rises, giving hope beyond the grave.",
    relatedVerseTopicSlugs: ["grief", "hope", "faith", "trust"],
    keyChapters: [1, 2, 19, 38, 42],
    faqs: [
      {
        question: "Who wrote Job?",
        answer:
          "The author is unknown. The book is ancient wisdom literature, and Jewish and Christian tradition received it as inspired Scripture.",
      },
      {
        question: "What is Job about?",
        answer:
          "Job loses wealth, children, and health, then debates with friends who insist he must have sinned. God finally speaks, Job repents of speaking beyond his knowledge, and the LORD restores him.",
      },
      {
        question: "Why is Job important?",
        answer:
          "Job gives language for honest suffering and warns against easy answers. It teaches that God is wise and present even when life is unexplained.",
      },
      {
        question: "What are the key themes of Job?",
        answer:
          "Innocent suffering, lament, false comfort, God’s sovereignty, and hope in a living Redeemer. Job teaches believers to trust God even when his ways are hidden.",
      },
      {
        question: "Why did God allow Job to suffer?",
        answer:
          "The book does not give Job a full explanation. It shows a heavenly challenge, rejects the idea that all suffering is payback, and calls Job to trust the Creator who sees what humans cannot.",
      },
    ],
  },
  {
    slug: "psalms",
    author: "David and other inspired writers, including Asaph, the sons of Korah, Solomon, and Moses",
    setting: "Israel’s worship across centuries, gathered into five books of songs and prayers.",
    coreMessage:
      "Psalms gives God’s people words for praise, grief, fear, repentance, and hope. Nothing has to be hidden from God, and the LORD is King over every season.",
    keyVerses: [
      { reference: "Psalm 1:2", chapter: 1, verse: 2 },
      { reference: "Psalm 23:1", chapter: 23, verse: 1 },
      { reference: "Psalm 46:10", chapter: 46, verse: 10 },
      { reference: "Psalm 51:10", chapter: 51, verse: 10 },
      { reference: "Psalm 119:105", chapter: 119, verse: 105 },
    ],
    jesusConnection:
      "Jesus quoted the Psalms, including from the cross. Christians read the promised King of the Psalms as fulfilled in Jesus, the Shepherd and the LORD’s Anointed.",
    relatedVerseTopicSlugs: ["prayer", "hope", "trust", "grief"],
    keyChapters: [1, 22, 23, 51, 119, 150],
    faqs: [
      {
        question: "Who wrote Psalms?",
        answer:
          "Many psalms carry David’s name. Others are linked to Asaph, the sons of Korah, Solomon, and Moses, and some name no author. Together they form Israel’s inspired songbook.",
      },
      {
        question: "What is Psalms about?",
        answer:
          "Psalms is 150 songs and prayers covering joy, anger, loneliness, guilt, trust, and thanksgiving. The collection opens with delight in God’s law and ends in a rush of praise.",
      },
      {
        question: "Why is Psalms important?",
        answer:
          "Psalms teaches believers how to pray with honesty. Jesus himself used these songs, and the church still sings and prays them.",
      },
      {
        question: "What are the key themes of Psalms?",
        answer:
          "Praise, lament, trust, repentance, delight in God’s word, and the LORD’s kingship. The psalms hold sorrow and hope together.",
      },
      {
        question: "What is Psalm 23 about?",
        answer:
          "Psalm 23 pictures the LORD as a shepherd who provides, guides, and stays near in the darkest valley. It ends with goodness, mercy, and dwelling with God.",
      },
      {
        question: "How many psalms are there?",
        answer:
          "There are 150 psalms, arranged in five books. Psalm 119 is the longest chapter, and Psalm 117 is the shortest.",
      },
    ],
  },
  {
    slug: "proverbs",
    author: "Solomon (primarily), with sayings also linked to Agur and Lemuel",
    setting: "Wisdom teaching for daily life in Israel, often framed as a parent instructing a child.",
    coreMessage:
      "The fear of the LORD is the beginning of wisdom. Skillful living shows up in speech, work, friendship, money, and the way we treat other people.",
    keyVerses: [
      { reference: "Proverbs 1:7", chapter: 1, verse: 7 },
      { reference: "Proverbs 3:5–6", chapter: 3, verse: 5, endVerse: 6 },
      { reference: "Proverbs 9:10", chapter: 9, verse: 10 },
      { reference: "Proverbs 18:10", chapter: 18, verse: 10 },
    ],
    jesusConnection:
      "Proverbs personifies Wisdom calling people to life. The New Testament presents Jesus as the wisdom of God, in whom are hidden all treasures of wisdom and knowledge.",
    relatedVerseTopicSlugs: ["wisdom", "trust", "family", "purpose"],
    keyChapters: [1, 3, 4, 9, 31],
    faqs: [
      {
        question: "Who wrote Proverbs?",
        answer:
          "Most of Proverbs is associated with Solomon. The book also includes sayings of the wise, the words of Agur, and the oracle of King Lemuel.",
      },
      {
        question: "What is Proverbs about?",
        answer:
          "Proverbs is a collection of wise sayings about how to live well before God. It covers speech, work, money, marriage, friendship, and self-control.",
      },
      {
        question: "Why is Proverbs important?",
        answer:
          "Proverbs trains everyday discipleship. It shows that faith is not only belief; it is walking in God’s ways at home, at work, and in conversation.",
      },
      {
        question: "What are the key themes of Proverbs?",
        answer:
          "The fear of the LORD, wisdom versus folly, guarded speech, diligence, justice, and the blessing of a life ordered by God’s instruction. Wisdom in Proverbs is practical faith for home, work, and speech.",
      },
      {
        question: "What does Proverbs 3:5–6 mean?",
        answer:
          "It calls people to trust the LORD with all their heart instead of leaning only on their own understanding. Acknowledging him in all our ways is how he makes paths straight.",
      },
    ],
  },
  {
    slug: "ecclesiastes",
    author: "Traditionally Solomon, speaking as “the Preacher”",
    setting: "A wisdom reflection on life “under the sun,” looking at pleasure, work, wealth, and death.",
    coreMessage:
      "Life without God is vapor. Lasting meaning is not found in achievement; it is found in fearing God, keeping his commandments, and receiving daily gifts from his hand.",
    keyVerses: [
      { reference: "Ecclesiastes 3:1", chapter: 3, verse: 1 },
      { reference: "Ecclesiastes 3:11", chapter: 3, verse: 11 },
      { reference: "Ecclesiastes 12:13", chapter: 12, verse: 13 },
    ],
    jesusConnection:
      "Ecclesiastes exposes the emptiness of life apart from God. Jesus offers abundant life and a kingdom that death cannot cancel, answering the Preacher’s search for meaning.",
    relatedVerseTopicSlugs: ["purpose", "wisdom", "hope", "gratitude"],
    keyChapters: [1, 3, 5, 12],
    faqs: [
      {
        question: "Who wrote Ecclesiastes?",
        answer:
          "The book presents itself as the words of the Preacher, son of David, king in Jerusalem. Tradition identifies him with Solomon, though the text uses a title rather than the name.",
      },
      {
        question: "What is Ecclesiastes about?",
        answer:
          "Ecclesiastes examines work, pleasure, wisdom, and wealth and finds them fleeting when pursued as ultimate goods. It ends by calling people to fear God and keep his commandments.",
      },
      {
        question: "Why is Ecclesiastes important?",
        answer:
          "It speaks honestly about frustration, aging, and death. It keeps believers from idolizing success and teaches gratitude for ordinary gifts.",
      },
      {
        question: "What are the key themes of Ecclesiastes?",
        answer:
          "The vapor of life under the sun, a time for everything, the limits of human wisdom, enjoyment as God’s gift, and the duty to fear God. The Preacher refuses to let success or pleasure become ultimate.",
      },
      {
        question: "What does “vanity of vanities” mean?",
        answer:
          "The phrase means vapor or breath: life is brief and hard to grasp. The Preacher is not saying life is worthless; he is saying it cannot bear the weight of being our god.",
      },
    ],
  },
  {
    slug: "song-of-solomon",
    author: "Solomon (traditional)",
    setting: "Poetic love songs in Israel, celebrating desire, commitment, and the joy of covenant love.",
    coreMessage:
      "Marital love is a good gift from God. The song honors attraction, faithfulness, and delight between husband and wife.",
    keyVerses: [
      { reference: "Song of Solomon 2:16", chapter: 2, verse: 16 },
      { reference: "Song of Solomon 8:6", chapter: 8, verse: 6 },
      { reference: "Song of Solomon 8:7", chapter: 8, verse: 7 },
    ],
    jesusConnection:
      "The Bible also pictures God’s love for his people in marriage language. Many Christians read the Song as celebrating human love while also echoing Christ’s devoted love for the church.",
    relatedVerseTopicSlugs: ["marriage", "love", "family", "purpose"],
    keyChapters: [1, 2, 4, 8],
    faqs: [
      {
        question: "Who wrote Song of Solomon?",
        answer:
          "The title links the song to Solomon, and tradition follows that ascription. The poems themselves speak in the voices of the lovers and their friends.",
      },
      {
        question: "What is Song of Solomon about?",
        answer:
          "It is a poetic celebration of love between a man and a woman. The songs move through longing, wedding joy, conflict, and renewed delight.",
      },
      {
        question: "Why is Song of Solomon important?",
        answer:
          "It shows that God is not embarrassed by married love. The book honors purity before marriage and joy within the covenant.",
      },
      {
        question: "What are the key themes of Song of Solomon?",
        answer:
          "Desire, beauty, exclusive commitment, the strength of love, and the goodness of God’s design for marriage. The song honors covenant love as a gift from God.",
      },
      {
        question: "Is Song of Solomon only about human marriage?",
        answer:
          "The first meaning is the love of husband and wife. Because Scripture also uses marriage to picture God’s covenant love, many believers hear a further echo of Christ and the church.",
      },
    ],
  },
  {
    slug: "isaiah",
    author: "Isaiah son of Amoz (traditional)",
    setting: "Judah in the eighth century BC, with visions that reach to exile, return, and a future new creation.",
    coreMessage:
      "The Holy One of Israel judges sin and also promises comfort, a coming King, and a Servant who bears the sins of many. Salvation is for the nations, not Israel alone.",
    keyVerses: [
      { reference: "Isaiah 6:8", chapter: 6, verse: 8 },
      { reference: "Isaiah 9:6", chapter: 9, verse: 6 },
      { reference: "Isaiah 40:31", chapter: 40, verse: 31 },
      { reference: "Isaiah 53:5", chapter: 53, verse: 5 },
      { reference: "Isaiah 55:6", chapter: 55, verse: 6 },
    ],
    jesusConnection:
      "Isaiah 53 describes a suffering Servant pierced for transgressions. The Gospels and the church read this as pointing to Jesus, who bore our sins and rose to justify many.",
    relatedVerseTopicSlugs: ["hope", "salvation", "jesus", "strength"],
    keyChapters: [6, 9, 40, 53, 55, 61],
    faqs: [
      {
        question: "Who wrote Isaiah?",
        answer:
          "The book names Isaiah son of Amoz as the prophet. Traditional Jewish and Christian reading receives the whole book as his inspired prophecy.",
      },
      {
        question: "What is Isaiah about?",
        answer:
          "Isaiah warns Judah, comforts the afflicted, and announces a coming King and Servant. The second half looks toward return from exile and a new heavens and new earth.",
      },
      {
        question: "Why is Isaiah important?",
        answer:
          "Isaiah is quoted often in the New Testament. Its Servant songs and Immanuel promise are central to how Christians understand Jesus.",
      },
      {
        question: "What are the key themes of Isaiah?",
        answer:
          "God’s holiness, judgment, hope, the Messiah, the Servant’s suffering, and salvation reaching the nations. Isaiah holds warning and comfort together in one prophetic book.",
      },
      {
        question: "What is Isaiah 53 about?",
        answer:
          "Isaiah 53 describes a servant who is despised, pierced for our transgressions, and crushed for our iniquities. Christians believe this chapter finds its fulfillment in Jesus’ death and resurrection.",
      },
    ],
  },
  {
    slug: "jeremiah",
    author: "Jeremiah, with Baruch serving as scribe",
    setting: "Judah’s last decades before and during the Babylonian exile.",
    coreMessage:
      "God calls a reluctant prophet to confront idolatry and false peace. Judgment is real, yet God also promises a new covenant written on the heart.",
    keyVerses: [
      { reference: "Jeremiah 1:5", chapter: 1, verse: 5 },
      { reference: "Jeremiah 17:7", chapter: 17, verse: 7 },
      { reference: "Jeremiah 29:11", chapter: 29, verse: 11 },
      { reference: "Jeremiah 31:33", chapter: 31, verse: 33 },
      { reference: "Jeremiah 33:3", chapter: 33, verse: 3 },
    ],
    jesusConnection:
      "Jeremiah promises a new covenant in which God forgives sin and writes his law on the heart. Jesus inaugurates that covenant through his blood.",
    relatedVerseTopicSlugs: ["hope", "prayer", "trust", "purpose"],
    keyChapters: [1, 18, 29, 31, 33],
    faqs: [
      {
        question: "Who wrote Jeremiah?",
        answer:
          "The book identifies Jeremiah as the prophet and Baruch as the scribe who wrote his words on a scroll. The final chapter is a historical appendix.",
      },
      {
        question: "What is Jeremiah about?",
        answer:
          "Jeremiah preaches repentance as Jerusalem falls to Babylon. He weeps over the city, buys a field as a sign of future hope, and announces a new covenant.",
      },
      {
        question: "Why is Jeremiah important?",
        answer:
          "Jeremiah shows the cost of ignoring God’s word and the depth of God’s promise to restore. The new covenant in chapter 31 is foundational for Christian faith.",
      },
      {
        question: "What are the key themes of Jeremiah?",
        answer:
          "Prophetic calling, false religion, judgment, lament, hope for return, and inward renewal by God’s Spirit. The new covenant promise is one of the book’s brightest hopes.",
      },
      {
        question: "What does Jeremiah 29:11 mean?",
        answer:
          "God told exiles that he knew his plans for them, plans for welfare and not evil, to give them a future and a hope. It was first a word to Judah in Babylon, and it still reveals God’s faithful character.",
      },
    ],
  },
  {
    slug: "lamentations",
    author: "Traditionally Jeremiah",
    setting: "Jerusalem after Babylon’s destruction of the city and temple.",
    coreMessage:
      "God’s people may grieve devastation without pretending it is small. Even in the ruins, his mercies are new every morning, and hope can rise from honest lament.",
    keyVerses: [
      { reference: "Lamentations 3:22–23", chapter: 3, verse: 22, endVerse: 23 },
      { reference: "Lamentations 3:24", chapter: 3, verse: 24 },
      { reference: "Lamentations 3:25", chapter: 3, verse: 25 },
    ],
    jesusConnection:
      "Lamentations sits in the ashes of judgment and still looks for mercy. Jesus enters a broken world, weeps over Jerusalem, and bears judgment so that mourners can have living hope.",
    relatedVerseTopicSlugs: ["grief", "hope", "prayer", "trust"],
    keyChapters: [1, 2, 3, 5],
    faqs: [
      {
        question: "Who wrote Lamentations?",
        answer:
          "The book is anonymous, but Jewish and Christian tradition has long attributed it to Jeremiah, the prophet who witnessed Jerusalem’s fall. The poems themselves do not sign a name.",
      },
      {
        question: "What is Lamentations about?",
        answer:
          "Lamentations is a set of funeral poems over ruined Jerusalem. It names hunger, loss, and God’s judgment, then turns to steadfast love and mercy.",
      },
      {
        question: "Why is Lamentations important?",
        answer:
          "It gives the church permission to lament. Faith does not skip grief; it brings grief to God and waits for his compassion.",
      },
      {
        question: "What are the key themes of Lamentations?",
        answer:
          "Grief, the seriousness of sin, God’s justice, steadfast love, and hope that waits quietly for the LORD. Lamentations shows that faith can weep and still remember mercy.",
      },
      {
        question: "What does Lamentations 3:22–23 mean?",
        answer:
          "It says God’s mercies never end and are new every morning, because his faithfulness is great. Even after disaster, his compassion is not exhausted.",
      },
    ],
  },
  {
    slug: "ezekiel",
    author: "Ezekiel the priest",
    setting: "Exile in Babylon, among the captives by the Chebar canal, with visions concerning Jerusalem and restoration.",
    coreMessage:
      "God’s glory is holy, judgment is deserved, and yet the LORD will give a new heart, put his Spirit within his people, and dwell with them again.",
    keyVerses: [
      { reference: "Ezekiel 11:19", chapter: 11, verse: 19 },
      { reference: "Ezekiel 36:26", chapter: 36, verse: 26 },
      { reference: "Ezekiel 37:5", chapter: 37, verse: 5 },
    ],
    jesusConnection:
      "Ezekiel promises a new heart and God’s Spirit. Jesus gives new birth by the Spirit, and he is the good shepherd God promised to set over his flock.",
    relatedVerseTopicSlugs: ["hope", "healing", "purpose", "faith"],
    keyChapters: [1, 18, 34, 36, 37],
    faqs: [
      {
        question: "Who wrote Ezekiel?",
        answer:
          "The book names Ezekiel, a priest taken into Babylonian exile. He received visions and acted out prophetic signs among the captives.",
      },
      {
        question: "What is Ezekiel about?",
        answer:
          "Ezekiel sees God’s glory, warns of Jerusalem’s fall, speaks of personal responsibility, and then promises restoration, including the valley of dry bones. The prophet ministers among the exiles in Babylon.",
      },
      {
        question: "Why is Ezekiel important?",
        answer:
          "Ezekiel explains exile as God’s holy response to sin and still promises inner renewal. The dry-bones vision is a lasting picture of God bringing life to the dead.",
      },
      {
        question: "What are the key themes of Ezekiel?",
        answer:
          "God’s glory, prophetic responsibility, judgment, a new heart and Spirit, the true shepherd, and God dwelling with his people. Ezekiel looks beyond exile to inward renewal.",
      },
      {
        question: "What is the valley of dry bones?",
        answer:
          "In Ezekiel 37, God shows Ezekiel bones that come together and receive breath. The vision promised Israel restoration and remains a picture of God’s power to give life.",
      },
    ],
  },
  {
    slug: "daniel",
    author: "Daniel (traditional)",
    setting: "Babylonian and Persian courts, as a Jewish exile serves foreign kings and receives visions of coming kingdoms.",
    coreMessage:
      "Earthly empires rise and fall, but the God of heaven rules. He protects faithful servants and will establish a kingdom that never ends.",
    keyVerses: [
      { reference: "Daniel 2:20–21", chapter: 2, verse: 20, endVerse: 21 },
      { reference: "Daniel 3:17–18", chapter: 3, verse: 17, endVerse: 18 },
      { reference: "Daniel 6:26", chapter: 6, verse: 26 },
      { reference: "Daniel 7:13–14", chapter: 7, verse: 13, endVerse: 14 },
    ],
    jesusConnection:
      "Daniel sees one like a son of man coming with the clouds and receiving everlasting dominion. Jesus took the title Son of Man and claimed that kingdom authority.",
    relatedVerseTopicSlugs: ["courage", "faith", "hope", "prayer"],
    keyChapters: [1, 2, 3, 6, 7],
    faqs: [
      {
        question: "Who wrote Daniel?",
        answer:
          "The book presents Daniel as the exile who served in Babylon and received the visions. Traditional Jewish and Christian reading accepts Daniel as the author.",
      },
      {
        question: "What is Daniel about?",
        answer:
          "Daniel and his friends remain faithful in a foreign court. God delivers them from the furnace and the lions’ den, and later chapters unveil visions of kingdoms and the end.",
      },
      {
        question: "Why is Daniel important?",
        answer:
          "Daniel encourages believers under pressure to stay faithful. It also gives key pictures of God’s everlasting kingdom and the Son of Man.",
      },
      {
        question: "What are the key themes of Daniel?",
        answer:
          "God’s sovereignty, courage in exile, prayer, humility of kings, and the triumph of God’s kingdom over human empires. Earthly thrones rise and fall, but God’s kingdom lasts.",
      },
      {
        question: "What happened in the lions’ den?",
        answer:
          "Daniel kept praying despite a royal ban, was thrown to the lions, and God shut the lions’ mouths. The king then honored the living God who rescues and saves.",
      },
    ],
  },
  {
    slug: "hosea",
    author: "Hosea",
    setting: "The northern kingdom of Israel in the eighth century BC, during spiritual adultery and political collapse.",
    coreMessage:
      "God’s love pursues an unfaithful people. Judgment is real, yet the LORD still woos, heals, and promises to restore those who return.",
    keyVerses: [
      { reference: "Hosea 6:6", chapter: 6, verse: 6 },
      { reference: "Hosea 11:8", chapter: 11, verse: 8 },
      { reference: "Hosea 14:4", chapter: 14, verse: 4 },
    ],
    jesusConnection:
      "Hosea’s marriage pictures God’s faithful love for an unfaithful people. Jesus embodies that pursuing love and makes a new covenant with those who turn to him.",
    relatedVerseTopicSlugs: ["love", "forgiveness", "marriage", "hope"],
    keyChapters: [1, 3, 6, 11, 14],
    faqs: [
      {
        question: "Who wrote Hosea?",
        answer:
          "The book names Hosea son of Beeri. His marriage to Gomer became a living parable of God’s relationship with Israel.",
      },
      {
        question: "What is Hosea about?",
        answer:
          "Hosea is told to love a wife who is unfaithful, as God loves Israel despite idolatry. The book mixes warning, heartbreak, and a promise of healing.",
      },
      {
        question: "Why is Hosea important?",
        answer:
          "Hosea reveals God’s heart: he is holy and wounded by betrayal, yet ready to love freely those who return. Jesus quoted Hosea’s call for mercy, not sacrifice.",
      },
      {
        question: "What are the key themes of Hosea?",
        answer:
          "Covenant love, spiritual adultery, judgment, steadfast mercy, and restoration. Hosea shows a holy God whose love still pursues those who have wandered.",
      },
      {
        question: "Why did God tell Hosea to marry Gomer?",
        answer:
          "The marriage was a sign. Israel had gone after other gods, and Hosea’s costly love pictured the LORD’s commitment to bring his people back.",
      },
    ],
  },
  {
    slug: "joel",
    author: "Joel son of Pethuel",
    setting: "Judah after a devastating locust plague, with a call to repent before the day of the LORD.",
    coreMessage:
      "Disaster can become a summons to return to God with all the heart. The LORD is gracious, and he promises to pour out his Spirit on all flesh.",
    keyVerses: [
      { reference: "Joel 2:13", chapter: 2, verse: 13 },
      { reference: "Joel 2:28", chapter: 2, verse: 28 },
      { reference: "Joel 2:32", chapter: 2, verse: 32 },
    ],
    jesusConnection:
      "Peter said Joel’s promise of the Spirit was fulfilled at Pentecost after Jesus rose and ascended. Everyone who calls on the name of the Lord will be saved.",
    relatedVerseTopicSlugs: ["prayer", "hope", "salvation", "faith"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote Joel?",
        answer:
          "The book names Joel son of Pethuel. Little else is known about him, but his prophecy was received as God’s word.",
      },
      {
        question: "What is Joel about?",
        answer:
          "Joel interprets a locust plague as a wake-up call. He urges fasting and repentance, promises restoration, and looks ahead to the day of the LORD and the outpouring of the Spirit.",
      },
      {
        question: "Why is Joel important?",
        answer:
          "Joel 2 is quoted at Pentecost. The book links national crisis, personal repentance, and the gift of God’s Spirit.",
      },
      {
        question: "What are the key themes of Joel?",
        answer:
          "The day of the LORD, wholehearted return to God, restoration, the Spirit poured out, and salvation for all who call on the Lord. Crisis becomes a summons to come back to God with the whole heart.",
      },
      {
        question: "What does Joel say about the Holy Spirit?",
        answer:
          "Joel promises that God will pour out his Spirit on all flesh, sons and daughters, old and young. The early church saw this begin in Acts 2.",
      },
    ],
  },
  {
    slug: "amos",
    author: "Amos, a herdsman from Tekoa",
    setting: "The northern kingdom of Israel in a time of prosperity, injustice, and empty religion.",
    coreMessage:
      "God sees how the poor are treated. Worship without justice is noise to him; he calls his people to let justice roll down like waters.",
    keyVerses: [
      { reference: "Amos 3:3", chapter: 3, verse: 3 },
      { reference: "Amos 5:24", chapter: 5, verse: 24 },
      { reference: "Amos 9:11", chapter: 9, verse: 11 },
    ],
    jesusConnection:
      "Amos promises that God will raise up David’s fallen tent. James later connects that hope with Gentiles coming to the Lord through Jesus.",
    relatedVerseTopicSlugs: ["purpose", "courage", "faith", "wisdom"],
    keyChapters: [1, 5, 7, 9],
    faqs: [
      {
        question: "Who wrote Amos?",
        answer:
          "Amos was a herdsman and dresser of sycamore trees from Tekoa in Judah. God sent him north to prophesy against Israel.",
      },
      {
        question: "What is Amos about?",
        answer:
          "Amos announces judgment on surrounding nations and then on Israel for oppression, luxury without compassion, and hollow festivals. The book ends with a promise to restore David’s booth.",
      },
      {
        question: "Why is Amos important?",
        answer:
          "Amos insists that true faith shows up in justice. God is not impressed by songs if the poor are crushed.",
      },
      {
        question: "What are the key themes of Amos?",
        answer:
          "God’s justice, accountability of the privileged, true worship, prophetic courage, and future restoration. Amos insists that songs cannot replace righteousness toward the poor.",
      },
      {
        question: "What does “let justice roll down like waters” mean?",
        answer:
          "In Amos 5:24, God rejects religious noise and asks for justice and righteousness that keep flowing. He wants a society that reflects his character, not only ceremonies.",
      },
    ],
  },
  {
    slug: "obadiah",
    author: "Obadiah",
    setting: "A short oracle against Edom after violence and pride toward Judah in a day of disaster.",
    coreMessage:
      "Pride that gloats over a brother’s fall will be brought down. The LORD’s kingdom will prevail, and deliverance belongs to him.",
    keyVerses: [
      { reference: "Obadiah 1:4", chapter: 1, verse: 4 },
      { reference: "Obadiah 1:15", chapter: 1, verse: 15 },
      { reference: "Obadiah 1:21", chapter: 1, verse: 21 },
    ],
    jesusConnection:
      "Obadiah ends with the kingdom belonging to the LORD. Jesus announces and embodies that kingdom, judging pride and bringing salvation to Mount Zion’s true people.",
    relatedVerseTopicSlugs: ["hope", "courage", "faith", "purpose"],
    keyChapters: [1],
    faqs: [
      {
        question: "Who wrote Obadiah?",
        answer:
          "The book opens with the vision of Obadiah. Nothing more is known of him, and the prophecy is the shortest book in the Old Testament.",
      },
      {
        question: "What is Obadiah about?",
        answer:
          "Obadiah confronts Edom for pride and for standing aloof, even helping, when Judah was invaded. God promises that Edom’s height will not save it.",
      },
      {
        question: "Why is Obadiah important?",
        answer:
          "It warns against gloating over another people’s disaster. It also affirms that God’s justice reaches proud nations and that his kingdom will stand.",
      },
      {
        question: "What are the key themes of Obadiah?",
        answer:
          "Pride, brotherly betrayal, the day of the LORD, reversal, and the LORD’s final kingship. Edom’s high place cannot save it when God brings justice.",
      },
      {
        question: "Why was Edom judged?",
        answer:
          "Edom was related to Israel through Esau, yet it rejoiced over Judah’s calamity and acted violently. God holds nations accountable for cruelty toward the vulnerable.",
      },
    ],
  },
  {
    slug: "jonah",
    author: "Unknown; the book tells Jonah’s story in the third person",
    setting: "The eighth century BC, from Israel to Joppa, the sea, and the great city of Nineveh.",
    coreMessage:
      "God’s mercy is wider than Jonah’s anger. The LORD is concerned for a violent city, and he also patiently confronts his reluctant prophet.",
    keyVerses: [
      { reference: "Jonah 1:17", chapter: 1, verse: 17 },
      { reference: "Jonah 2:9", chapter: 2, verse: 9 },
      { reference: "Jonah 3:10", chapter: 3, verse: 10 },
      { reference: "Jonah 4:11", chapter: 4, verse: 11 },
    ],
    jesusConnection:
      "Jesus said the sign of Jonah pointed to his own burial and resurrection after three days and three nights. Jonah’s story also shows God’s heart for the nations.",
    relatedVerseTopicSlugs: ["forgiveness", "grace", "courage", "prayer"],
    keyChapters: [1, 2, 3, 4],
    faqs: [
      {
        question: "Who wrote Jonah?",
        answer:
          "The author is not named. The book narrates Jonah son of Amittai, a prophet mentioned in 2 Kings, and tradition received the story as Scripture.",
      },
      {
        question: "What is Jonah about?",
        answer:
          "Jonah flees God’s call to preach to Nineveh, is swallowed by a great fish, prays, and finally delivers the warning. When Nineveh repents, Jonah is angry, and God questions his pity.",
      },
      {
        question: "Why is Jonah important?",
        answer:
          "Jonah shows that God’s compassion reaches enemies, not only insiders. Jesus used Jonah as a sign of his death and resurrection.",
      },
      {
        question: "What are the key themes of Jonah?",
        answer:
          "God’s call, running from God, prayer from the depths, repentance, and the wideness of divine mercy. Jonah learns that God’s compassion reaches even a violent enemy city.",
      },
      {
        question: "Was Jonah really swallowed by a great fish?",
        answer:
          "The book presents the fish as God’s appointed rescue, and Jesus treated Jonah’s three days as a real sign. Christians receive the account as historical narrative, not mere fable.",
      },
    ],
  },
  {
    slug: "micah",
    author: "Micah of Moresheth",
    setting: "Judah and Samaria in the late eighth century BC, as Assyria threatened and leaders exploited the poor.",
    coreMessage:
      "God requires justice, kindness, and humble walking with him. He will judge corrupt leaders, yet he delights to pardon and will raise a ruler from Bethlehem.",
    keyVerses: [
      { reference: "Micah 5:2", chapter: 5, verse: 2 },
      { reference: "Micah 6:8", chapter: 6, verse: 8 },
      { reference: "Micah 7:18", chapter: 7, verse: 18 },
    ],
    jesusConnection:
      "Micah 5:2 names Bethlehem as the birthplace of a ruler whose origin is from ancient days. The Gospels present Jesus’ birth there as the fulfillment of that word.",
    relatedVerseTopicSlugs: ["purpose", "hope", "forgiveness", "jesus"],
    keyChapters: [1, 4, 5, 6, 7],
    faqs: [
      {
        question: "Who wrote Micah?",
        answer:
          "The book names Micah of Moresheth, a prophet from a small town in Judah, speaking in the days of Jotham, Ahaz, and Hezekiah. He confronted injustice in both Samaria and Jerusalem.",
      },
      {
        question: "What is Micah about?",
        answer:
          "Micah denounces injustice in Samaria and Jerusalem, promises a shepherd-king from Bethlehem, and ends with God pardoning iniquity and casting sins into the sea. Judgment and mercy sit side by side.",
      },
      {
        question: "Why is Micah important?",
        answer:
          "Micah 6:8 is one of the clearest summaries of godly living. Micah 5 is a key Messianic prophecy tied to Jesus’ birth.",
      },
      {
        question: "What are the key themes of Micah?",
        answer:
          "Justice, true worship, hope for peace, the Bethlehem ruler, and God’s delight in steadfast love. Micah 6:8 gathers much of the book’s ethical call into one verse.",
      },
      {
        question: "What does Micah 6:8 mean?",
        answer:
          "God has shown what is good: do justice, love kindness, and walk humbly with your God. Religion is not a substitute for a life that matches his character.",
      },
    ],
  },
  {
    slug: "nahum",
    author: "Nahum the Elkoshite",
    setting: "An oracle against Nineveh, capital of Assyria, after that empire had crushed nations including Israel.",
    coreMessage:
      "The LORD is slow to anger and great in power, and he will not leave the guilty unpunished. He is a stronghold for those who take refuge in him.",
    keyVerses: [
      { reference: "Nahum 1:3", chapter: 1, verse: 3 },
      { reference: "Nahum 1:7", chapter: 1, verse: 7 },
      { reference: "Nahum 1:15", chapter: 1, verse: 15 },
    ],
    jesusConnection:
      "Nahum announces good news of peace for God’s afflicted people. Jesus brings the fuller good news of peace with God and final justice over every oppressive power.",
    relatedVerseTopicSlugs: ["trust", "hope", "peace", "courage"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote Nahum?",
        answer:
          "The book names Nahum the Elkoshite. His hometown is otherwise unknown, but his prophecy against Nineveh was preserved as Scripture.",
      },
      {
        question: "What is Nahum about?",
        answer:
          "Nahum announces the fall of Nineveh, the city that had once repented in Jonah’s day and later returned to cruelty. God will comfort Judah and break Assyria’s yoke.",
      },
      {
        question: "Why is Nahum important?",
        answer:
          "Nahum holds together God’s patience and his justice. Victims of violence can know that evil empires do not have the last word.",
      },
      {
        question: "What are the key themes of Nahum?",
        answer:
          "God’s character, refuge for those who trust him, judgment on cruelty, and good news for the afflicted. Nahum comforts Judah by announcing that Nineveh’s violence will not last forever.",
      },
      {
        question: "How does Nahum relate to Jonah?",
        answer:
          "Jonah saw Nineveh repent. Nahum, later, announces judgment because the city returned to violence. God’s mercy is real, and so is his justice when repentance is abandoned.",
      },
    ],
  },
  {
    slug: "habakkuk",
    author: "Habakkuk",
    setting: "Judah as Babylon rises, while the prophet questions God about violence and delayed justice.",
    coreMessage:
      "It is right to bring hard questions to God. The righteous shall live by faith, and joy can remain even when fields fail, because God himself is salvation.",
    keyVerses: [
      { reference: "Habakkuk 2:4", chapter: 2, verse: 4 },
      { reference: "Habakkuk 2:14", chapter: 2, verse: 14 },
      { reference: "Habakkuk 3:17–18", chapter: 3, verse: 17, endVerse: 18 },
    ],
    jesusConnection:
      "Paul quotes Habakkuk’s word that the righteous live by faith. That faith rests in Jesus, through whom God justifies the ungodly and gives life.",
    relatedVerseTopicSlugs: ["faith", "trust", "hope", "prayer"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote Habakkuk?",
        answer:
          "The book names Habakkuk the prophet. He speaks in dialogue with God rather than mainly addressing the nation first.",
      },
      {
        question: "What is Habakkuk about?",
        answer:
          "Habakkuk asks why God tolerates violence and why he would use Babylon to judge Judah. God answers, the prophet waits, and the book ends in a song of trust.",
      },
      {
        question: "Why is Habakkuk important?",
        answer:
          "Habakkuk models honest prayer when God seems silent. Its line about living by faith became central for Paul and the Reformation.",
      },
      {
        question: "What are the key themes of Habakkuk?",
        answer:
          "Questioning God, divine justice, faith, waiting, and joy in the Lord even when circumstances collapse. Habakkuk ends in trust, not in easy answers.",
      },
      {
        question: "What does “the righteous shall live by faith” mean?",
        answer:
          "In Habakkuk 2:4, the proud person’s soul is not upright, but the righteous live by faithfulness or faith. The New Testament uses this to teach that people are right with God by trusting him, not by self-reliance.",
      },
    ],
  },
  {
    slug: "zephaniah",
    author: "Zephaniah",
    setting: "Judah in the days of King Josiah, before Jerusalem’s fall, warning of the day of the LORD.",
    coreMessage:
      "The day of the LORD will judge complacency and idolatry. Yet God promises to purify a humble remnant and to rejoice over his people with singing.",
    keyVerses: [
      { reference: "Zephaniah 2:3", chapter: 2, verse: 3 },
      { reference: "Zephaniah 3:9", chapter: 3, verse: 9 },
      { reference: "Zephaniah 3:17", chapter: 3, verse: 17 },
    ],
    jesusConnection:
      "Zephaniah promises that the King of Israel, the LORD, will be in the midst of his people. Jesus is God with us, the King who gathers the humble and rejoices over those he saves.",
    relatedVerseTopicSlugs: ["hope", "faith", "love", "courage"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote Zephaniah?",
        answer:
          "The book names Zephaniah and traces his ancestry, placing his ministry in Josiah’s reign. He called Judah to seek the LORD before judgment came.",
      },
      {
        question: "What is Zephaniah about?",
        answer:
          "Zephaniah warns that the day of the LORD is near for Judah and the nations. He then promises restoration, a humble people, and God rejoicing over them.",
      },
      {
        question: "Why is Zephaniah important?",
        answer:
          "It keeps judgment and tenderness together. Zephaniah 3:17 is a treasured picture of God mighty to save and glad over his people.",
      },
      {
        question: "What are the key themes of Zephaniah?",
        answer:
          "The day of the LORD, seeking God, humility, a purified remnant, and divine joy. Zephaniah holds judgment and God’s singing love together.",
      },
      {
        question: "What does Zephaniah 3:17 mean?",
        answer:
          "It says the LORD your God is in your midst, a mighty one who will save. He will rejoice over you with gladness and quiet you by his love, and exult over you with loud singing.",
      },
    ],
  },
  {
    slug: "haggai",
    author: "Haggai",
    setting: "Jerusalem after the exile, in 520 BC, as the returned community delayed rebuilding the temple.",
    coreMessage:
      "God’s house matters more than paneled personal comfort. When the people consider their ways and rebuild, the LORD promises to be with them and to fill the house with glory.",
    keyVerses: [
      { reference: "Haggai 1:5", chapter: 1, verse: 5 },
      { reference: "Haggai 2:4", chapter: 2, verse: 4 },
      { reference: "Haggai 2:9", chapter: 2, verse: 9 },
    ],
    jesusConnection:
      "Haggai promises that the latter glory of the house will be greater. Jesus later taught in that temple courts, and he himself is the true meeting place of God and people.",
    relatedVerseTopicSlugs: ["purpose", "courage", "hope", "faith"],
    keyChapters: [1, 2],
    faqs: [
      {
        question: "Who wrote Haggai?",
        answer:
          "The book records the words of Haggai the prophet, dated precisely in the second year of Darius. He preached alongside Zechariah.",
      },
      {
        question: "What is Haggai about?",
        answer:
          "Haggai confronts the returned exiles for living in finished homes while the temple lies in ruins. After they resume the work, he encourages them with promises of God’s presence and future glory.",
      },
      {
        question: "Why is Haggai important?",
        answer:
          "Haggai shows how misplaced priorities drain a community. It also ties ordinary obedience to God’s presence: “I am with you.”",
      },
      {
        question: "What are the key themes of Haggai?",
        answer:
          "Considering your ways, putting God first, courage to rebuild, holiness, and hope for greater glory. Haggai ties ordinary obedience to the promise that God is with his people.",
      },
      {
        question: "Why did the people stop rebuilding the temple?",
        answer:
          "They faced opposition and discouragement, then settled into their own houses. Haggai said they sowed much and harvested little because God’s house was neglected.",
      },
    ],
  },
  {
    slug: "zechariah",
    author: "Zechariah son of Berechiah",
    setting: "Post-exilic Jerusalem, with night visions, calls to rebuild, and oracles about a coming king and shepherd.",
    coreMessage:
      "Not by might, nor by power, but by God’s Spirit. The LORD will return to Zion, cleanse his people, and send a humble king.",
    keyVerses: [
      { reference: "Zechariah 4:6", chapter: 4, verse: 6 },
      { reference: "Zechariah 9:9", chapter: 9, verse: 9 },
      { reference: "Zechariah 13:1", chapter: 13, verse: 1 },
    ],
    jesusConnection:
      "Zechariah 9:9 pictures a king coming humble and riding on a donkey, which the Gospels apply to Jesus’ entry into Jerusalem. The pierced one and the cleansing fountain also point to Christ.",
    relatedVerseTopicSlugs: ["hope", "jesus", "faith", "courage"],
    keyChapters: [1, 4, 8, 9, 12, 14],
    faqs: [
      {
        question: "Who wrote Zechariah?",
        answer:
          "The book names Zechariah son of Berechiah, son of Iddo. He prophesied in the same rebuilding period as Haggai.",
      },
      {
        question: "What is Zechariah about?",
        answer:
          "Zechariah encourages temple rebuilding through visions of God’s care for Jerusalem. Later chapters look ahead to a coming king, a pierced shepherd, and the LORD’s final reign.",
      },
      {
        question: "Why is Zechariah important?",
        answer:
          "It is one of the most quoted prophetic books in the Passion narratives. It joins present obedience with future Messianic hope.",
      },
      {
        question: "What are the key themes of Zechariah?",
        answer:
          "Return to God, the Spirit’s power, cleansing, the humble king, and the LORD becoming king over all the earth. The rebuilding of the temple is joined to hope for a coming ruler.",
      },
      {
        question: "What does Zechariah 4:6 mean?",
        answer:
          "Zerubbabel would finish the temple not by human might or power, but by God’s Spirit. The word still teaches believers to depend on God rather than on force or status.",
      },
    ],
  },
  {
    slug: "malachi",
    author: "Malachi",
    setting: "Judah after the temple was rebuilt, when worship had grown weary and covenant life had cooled.",
    coreMessage:
      "God still loves his people and deserves honor. Halfhearted offerings, faithless marriages, and cynical words wound the covenant, yet a messenger will prepare the way and the sun of righteousness will rise.",
    keyVerses: [
      { reference: "Malachi 3:1", chapter: 3, verse: 1 },
      { reference: "Malachi 3:6", chapter: 3, verse: 6 },
      { reference: "Malachi 4:2", chapter: 4, verse: 2 },
    ],
    jesusConnection:
      "Malachi promises a messenger who prepares the Lord’s way, which the Gospels connect with John the Baptist. Jesus is the Lord who comes to his temple and the sun of righteousness with healing in his wings.",
    relatedVerseTopicSlugs: ["faith", "marriage", "hope", "purpose"],
    keyChapters: [1, 2, 3, 4],
    faqs: [
      {
        question: "Who wrote Malachi?",
        answer:
          "The book is titled as the word of the LORD by Malachi, whose name means “my messenger.” Little else is known of him. His prophecy closes the Old Testament with a call to honor God and wait for the coming day.",
      },
      {
        question: "What is Malachi about?",
        answer:
          "Malachi confronts priests and people about corrupt worship, divorce, and withheld tithes. He promises a coming messenger, a book of remembrance, and a day that will burn like a furnace yet heal those who fear God.",
      },
      {
        question: "Why is Malachi important?",
        answer:
          "Malachi closes the Old Testament with unfinished hope. The next voice in the Christian Bible is John the Baptist preparing the way for Jesus.",
      },
      {
        question: "What are the key themes of Malachi?",
        answer:
          "God’s love, honor in worship, covenant faithfulness, tithing as trust, and the coming day of the Lord. Malachi confronts weary religion and still promises a rising sun of righteousness.",
      },
      {
        question: "What does Malachi say about tithing?",
        answer:
          "Malachi says the people robbed God by withholding tithes and offerings, and he invites them to bring the whole tithe and test his provision. The deeper issue is whether they still trust and honor God.",
      },
    ],
  },
  {
    slug: "matthew",
    author: "Matthew (Levi), the tax collector and apostle (traditional)",
    setting: "Jesus’ life and ministry, written especially to show Jewish readers that he is the promised Messiah.",
    coreMessage:
      "Jesus is the Christ, Son of David and Son of Abraham, who fulfills the Scriptures, teaches the way of the kingdom, dies, and rises. He sends his followers to make disciples of all nations.",
    keyVerses: [
      { reference: "Matthew 1:21", chapter: 1, verse: 21 },
      { reference: "Matthew 5:16", chapter: 5, verse: 16 },
      { reference: "Matthew 6:33", chapter: 6, verse: 33 },
      { reference: "Matthew 11:28", chapter: 11, verse: 28 },
      { reference: "Matthew 28:19–20", chapter: 28, verse: 19, endVerse: 20 },
    ],
    jesusConnection:
      "Matthew presents Jesus as Immanuel, God with us, the King who saves his people from their sins. His death, resurrection, and Great Commission stand at the center of the church’s mission.",
    relatedVerseTopicSlugs: ["jesus", "salvation", "purpose", "prayer"],
    keyChapters: [1, 5, 6, 13, 16, 28],
    faqs: [
      {
        question: "Who wrote Matthew?",
        answer:
          "Church tradition names Matthew, also called Levi, a tax collector whom Jesus called to follow him. The Gospel itself is anonymous, and early Christians received it as Matthew’s witness.",
      },
      {
        question: "What is Matthew about?",
        answer:
          "Matthew tells Jesus’ birth, baptism, teaching, miracles, death, and resurrection. Five major blocks of teaching, including the Sermon on the Mount, show Jesus as the Messiah who fulfills the Law and the Prophets.",
      },
      {
        question: "Why is Matthew important?",
        answer:
          "Matthew bridges the Old Testament promises and the church’s mission. The Great Commission in chapter 28 still shapes Christian disciple-making.",
      },
      {
        question: "What are the key themes of Matthew?",
        answer:
          "Fulfillment of Scripture, the kingdom of heaven, Jesus as teacher and King, righteousness of the heart, and making disciples of all nations. Matthew presents Jesus as the Messiah who fulfills the Law and the Prophets.",
      },
      {
        question: "What is the Sermon on the Mount?",
        answer:
          "In Matthew 5–7, Jesus teaches the Beatitudes, love of enemies, the Lord’s Prayer, and building on his words. It describes the character of people who belong to God’s kingdom.",
      },
    ],
  },
  {
    slug: "mark",
    author: "John Mark (traditional), recording Peter’s preaching",
    setting: "A fast-moving account of Jesus’ ministry, likely written for believers facing pressure, with a strong focus on the cross.",
    coreMessage:
      "Jesus is the Son of God who came to serve and to give his life as a ransom for many. Discipleship means following him on the way of the cross.",
    keyVerses: [
      { reference: "Mark 1:15", chapter: 1, verse: 15 },
      { reference: "Mark 8:34", chapter: 8, verse: 34 },
      { reference: "Mark 10:45", chapter: 10, verse: 45 },
      { reference: "Mark 16:6", chapter: 16, verse: 6 },
    ],
    jesusConnection:
      "Mark’s Gospel is about Jesus from the first verse. The centurion at the cross confesses that this man truly was the Son of God, and the empty tomb announces that he is risen.",
    relatedVerseTopicSlugs: ["jesus", "faith", "courage", "salvation"],
    keyChapters: [1, 4, 8, 10, 15, 16],
    faqs: [
      {
        question: "Who wrote Mark?",
        answer:
          "Tradition names John Mark, a companion of Peter and Paul. Early church writers said Mark recorded Peter’s preaching.",
      },
      {
        question: "What is Mark about?",
        answer:
          "Mark moves quickly through Jesus’ authority, parables, and miracles, then slows down for the journey to Jerusalem, the cross, and the resurrection. The Gospel is written to show who Jesus is and what it costs to follow him.",
      },
      {
        question: "Why is Mark important?",
        answer:
          "Mark is the shortest Gospel and a clear first read for many people. It shows Jesus’ power and the cost of following him.",
      },
      {
        question: "What are the key themes of Mark?",
        answer:
          "Jesus’ authority, the Messianic secret, servant leadership, suffering discipleship, and the cross as the center of the story. Mark’s fast pace still lingers on the Passion.",
      },
      {
        question: "What does Mark 10:45 mean?",
        answer:
          "Jesus said the Son of Man came not to be served but to serve, and to give his life as a ransom for many. His mission was rescue through self-giving death.",
      },
    ],
  },
  {
    slug: "luke",
    author: "Luke, the beloved physician and companion of Paul (traditional)",
    setting: "A carefully ordered account for Theophilus, tracing Jesus from birth announcements through resurrection and ascension.",
    coreMessage:
      "Jesus brings good news to the poor, the outsider, and the lost. Salvation is for Jew and Gentile, and the Son of Man came to seek and save the lost.",
    keyVerses: [
      { reference: "Luke 1:37", chapter: 1, verse: 37 },
      { reference: "Luke 2:11", chapter: 2, verse: 11 },
      { reference: "Luke 15:7", chapter: 15, verse: 7 },
      { reference: "Luke 19:10", chapter: 19, verse: 10 },
      { reference: "Luke 24:46–47", chapter: 24, verse: 46, endVerse: 47 },
    ],
    jesusConnection:
      "Luke presents Jesus as Savior, Lord, and friend of sinners. The risen Christ opens the Scriptures, showing that the Messiah had to suffer and rise, and that repentance and forgiveness should be proclaimed to all nations.",
    relatedVerseTopicSlugs: ["jesus", "salvation", "love", "prayer"],
    keyChapters: [1, 2, 10, 15, 23, 24],
    faqs: [
      {
        question: "Who wrote Luke?",
        answer:
          "Tradition names Luke, a physician and coworker of Paul. He also wrote Acts as the sequel, addressing both books to Theophilus.",
      },
      {
        question: "What is Luke about?",
        answer:
          "Luke tells of Jesus’ birth, ministry, parables such as the Good Samaritan and the Prodigal Son, the cross, and the resurrection appearances. It is a carefully ordered account of salvation reaching outsiders.",
      },
      {
        question: "Why is Luke important?",
        answer:
          "Luke highlights prayer, the Holy Spirit, women, and people on the margins. It is a Gospel of joy and of God’s heart for the lost.",
      },
      {
        question: "What are the key themes of Luke?",
        answer:
          "Salvation for all peoples, compassion, reversal of status, prayer, the Spirit, and witness that begins in Jerusalem. Luke highlights God’s heart for the poor, the lost, and the outsider.",
      },
      {
        question: "What is the parable of the prodigal son?",
        answer:
          "In Luke 15, a younger son wastes his inheritance and returns home, and the father runs to welcome him. Jesus tells it to show God’s joy when a lost person comes back.",
      },
    ],
  },
  {
    slug: "john",
    author: "John the apostle, the disciple Jesus loved (traditional)",
    setting: "A Gospel written so readers may believe that Jesus is the Christ, the Son of God, and have life in his name.",
    coreMessage:
      "Jesus is the eternal Word made flesh. Believing in him is the way to eternal life, and those who follow him are called to love one another as he has loved them.",
    keyVerses: [
      { reference: "John 1:1", chapter: 1, verse: 1 },
      { reference: "John 1:14", chapter: 1, verse: 14 },
      { reference: "John 3:16", chapter: 3, verse: 16 },
      { reference: "John 14:6", chapter: 14, verse: 6 },
      { reference: "John 20:31", chapter: 20, verse: 31 },
    ],
    jesusConnection:
      "John is written so that you may believe Jesus is the Christ, the Son of God, and have life in his name. He is the Lamb of God, the good shepherd, and the way, the truth, and the life.",
    relatedVerseTopicSlugs: ["jesus", "faith", "love", "salvation"],
    keyChapters: [1, 3, 11, 14, 20],
    faqs: [
      {
        question: "Who wrote John?",
        answer:
          "Tradition names John the apostle, the disciple Jesus loved. The Gospel itself says the beloved disciple bore witness and wrote these things.",
      },
      {
        question: "What is John about?",
        answer:
          "John opens before creation, names Jesus as the Word who was God, and records signs and conversations that reveal who he is. The second half focuses on his last night, death, and resurrection.",
      },
      {
        question: "Why is John important?",
        answer:
          "John is a good first Gospel to read. It states its purpose clearly: that you may believe and have life in Jesus’ name.",
      },
      {
        question: "What are the key themes of John?",
        answer:
          "Jesus as God the Son, believing and receiving eternal life, light and darkness, love for one another, and the Holy Spirit as Counselor. John writes so that readers may believe and have life in Jesus’ name.",
      },
      {
        question: "What does John 3:16 mean?",
        answer:
          "John 3:16 says God so loved the world that he gave his only born Son, that whoever believes in him should not perish but have eternal life. Salvation is God’s gift, received by faith in Jesus.",
      },
      {
        question: "What does it mean to be born again in John 3?",
        answer:
          "Jesus told Nicodemus that no one can see God’s kingdom without being born anew, of water and the Spirit. New birth is God’s work, not a religious achievement.",
      },
    ],
  },
  {
    slug: "acts",
    author: "Luke (traditional), the same author as the Gospel of Luke",
    setting: "The first decades of the church, from Jerusalem after Jesus’ ascension to Paul’s witness in Rome.",
    coreMessage:
      "The risen Jesus sends the Holy Spirit, and ordinary people carry the good news from Jerusalem to the ends of the earth. Nothing can finally stop the word of God.",
    keyVerses: [
      { reference: "Acts 1:8", chapter: 1, verse: 8 },
      { reference: "Acts 2:38", chapter: 2, verse: 38 },
      { reference: "Acts 2:42", chapter: 2, verse: 42 },
      { reference: "Acts 4:12", chapter: 4, verse: 12 },
      { reference: "Acts 16:31", chapter: 16, verse: 31 },
    ],
    jesusConnection:
      "Acts is the story of the risen Jesus continuing his work through the Spirit and the church. Salvation is found in no other name than Jesus, and the apostles preach him as Lord and Christ.",
    relatedVerseTopicSlugs: ["courage", "salvation", "prayer", "jesus"],
    keyChapters: [1, 2, 4, 9, 16],
    faqs: [
      {
        question: "Who wrote Acts?",
        answer:
          "Tradition names Luke, the author of the third Gospel. Acts continues the story he began, again addressing Theophilus.",
      },
      {
        question: "What is Acts about?",
        answer:
          "Acts tells of Pentecost, the first church, Stephen, Philip, Saul’s conversion, Peter’s vision, and Paul’s missionary journeys and trials, ending with Paul teaching in Rome. The risen Jesus continues his work through the Spirit and the church.",
      },
      {
        question: "Why is Acts important?",
        answer:
          "Acts shows how the gospel crossed ethnic and geographic boundaries. It also pictures believers devoted to teaching, fellowship, breaking bread, and prayer.",
      },
      {
        question: "What are the key themes of Acts?",
        answer:
          "The Holy Spirit’s power, witness to the risen Jesus, repentance and baptism, life together, good news for every nation, and courage under opposition. Acts shows ordinary believers carrying the gospel outward.",
      },
      {
        question: "What happened at Pentecost?",
        answer:
          "In Acts 2 the Holy Spirit filled the believers, they spoke in other languages, and Peter preached Jesus crucified and risen. About three thousand people received the word and were baptized.",
      },
    ],
  },
  {
    slug: "romans",
    author: "Paul the apostle",
    setting: "A letter to believers in Rome, a church Paul had not yet visited, explaining the gospel he preached.",
    coreMessage:
      "All have sinned, and God justifies freely by his grace through faith in Jesus Christ. Nothing can separate believers from God’s love, and grace leads to transformed lives.",
    keyVerses: [
      { reference: "Romans 1:16", chapter: 1, verse: 16 },
      { reference: "Romans 3:23", chapter: 3, verse: 23 },
      { reference: "Romans 5:8", chapter: 5, verse: 8 },
      { reference: "Romans 8:28", chapter: 8, verse: 28 },
      { reference: "Romans 10:9", chapter: 10, verse: 9 },
    ],
    jesusConnection:
      "Romans centers on Jesus Christ, through whom we have peace with God. He died for sinners, rose for our justification, and is Lord of both Jew and Gentile.",
    relatedVerseTopicSlugs: ["salvation", "grace", "faith", "hope"],
    keyChapters: [1, 3, 5, 8, 12],
    faqs: [
      {
        question: "Who wrote Romans?",
        answer:
          "The letter names Paul as the author. He wrote to prepare the Roman believers for his visit and to explain the gospel.",
      },
      {
        question: "What is Romans about?",
        answer:
          "Romans explains that Jews and Gentiles alike are under sin, that God justifies by grace through faith, and that the Spirit gives new life. Later chapters apply the gospel to everyday love and unity.",
      },
      {
        question: "Why is Romans important?",
        answer:
          "Romans is Paul’s fullest statement of the good news. It has shaped Christian teaching on sin, grace, faith, and assurance for centuries.",
      },
      {
        question: "What are the key themes of Romans?",
        answer:
          "The gospel as God’s power to save, universal sin, justification by faith, life in the Spirit, God’s faithfulness to Israel, and renewed minds. Romans moves from doctrine to everyday love and unity.",
      },
      {
        question: "How can I be saved according to Romans?",
        answer:
          "Romans 10:9 says that if you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved. Salvation is God’s gift, not a wage for good works.",
      },
    ],
  },
  {
    slug: "1-corinthians",
    author: "Paul the apostle",
    setting: "A letter to the church in Corinth, a divided and gifted congregation in a wealthy, immoral port city.",
    coreMessage:
      "The cross, not human wisdom or spiritual pride, is the church’s center. Love builds up, the body needs every member, and the resurrection of Jesus is nonnegotiable.",
    keyVerses: [
      { reference: "1 Corinthians 1:18", chapter: 1, verse: 18 },
      { reference: "1 Corinthians 10:13", chapter: 10, verse: 13 },
      { reference: "1 Corinthians 13:4–7", chapter: 13, verse: 4, endVerse: 7 },
      { reference: "1 Corinthians 15:3–4", chapter: 15, verse: 3, endVerse: 4 },
    ],
    jesusConnection:
      "Paul determined to know nothing among them except Jesus Christ and him crucified. The gospel he delivered is that Christ died for our sins, was buried, and was raised on the third day.",
    relatedVerseTopicSlugs: ["love", "wisdom", "temptation", "heaven"],
    keyChapters: [1, 12, 13, 15],
    faqs: [
      {
        question: "Who wrote 1 Corinthians?",
        answer:
          "Paul wrote 1 Corinthians, with Sosthenes named as a brother with him. He had planted the church and now answers reports and questions.",
      },
      {
        question: "What is 1 Corinthians about?",
        answer:
          "Paul addresses divisions, sexual sin, lawsuits, marriage, food offered to idols, worship, spiritual gifts, love, and the resurrection. The letter is practical because the church in Corinth was gifted and troubled.",
      },
      {
        question: "Why is 1 Corinthians important?",
        answer:
          "It gives practical teaching for church life and one of the Bible’s clearest statements of the gospel in chapter 15. The love chapter is widely read at weddings and in discipleship.",
      },
      {
        question: "What are the key themes of 1 Corinthians?",
        answer:
          "The wisdom of the cross, holiness, unity, love, orderly worship, and the bodily resurrection. Paul keeps bringing a divided church back to Christ crucified and risen.",
      },
      {
        question: "What is 1 Corinthians 13 about?",
        answer:
          "Paul says that gifts without love are empty. Love is patient and kind, does not envy or boast, and never fails. It is the more excellent way for the church.",
      },
    ],
  },
  {
    slug: "2-corinthians",
    author: "Paul the apostle",
    setting: "A follow-up letter to Corinth after painful visits, conflict, and a collection for believers in Jerusalem.",
    coreMessage:
      "God comforts the afflicted and works through weak servants. Ministry is not self-promotion; it is the light of the gospel of the glory of Christ shining in clay jars.",
    keyVerses: [
      { reference: "2 Corinthians 4:7", chapter: 4, verse: 7 },
      { reference: "2 Corinthians 5:17", chapter: 5, verse: 17 },
      { reference: "2 Corinthians 5:21", chapter: 5, verse: 21 },
      { reference: "2 Corinthians 12:9", chapter: 12, verse: 9 },
    ],
    jesusConnection:
      "Paul says God made him who knew no sin to be sin for us, so that in him we might become the righteousness of God. New creation comes through Jesus, not through impressive credentials.",
    relatedVerseTopicSlugs: ["grace", "strength", "hope", "forgiveness"],
    keyChapters: [1, 4, 5, 8, 12],
    faqs: [
      {
        question: "Who wrote 2 Corinthians?",
        answer:
          "Paul wrote 2 Corinthians, with Timothy named at the opening. The letter defends his ministry and urges the church toward reconciliation and generosity.",
      },
      {
        question: "What is 2 Corinthians about?",
        answer:
          "Paul explains his change of plans, calls the church to forgive an offender, describes new-covenant ministry, encourages the collection, and answers rival apostles by boasting in weakness. The letter is personal and pastoral.",
      },
      {
        question: "Why is 2 Corinthians important?",
        answer:
          "It shows that Christian leadership can be tearful and still faithful. God’s power is made perfect in weakness.",
      },
      {
        question: "What are the key themes of 2 Corinthians?",
        answer:
          "Comfort, reconciliation, new creation, generosity, authentic ministry, and strength in weakness. God works through servants who look like ordinary clay jars.",
      },
      {
        question: "What does “if anyone is in Christ, he is a new creation” mean?",
        answer:
          "In 2 Corinthians 5:17, union with Christ means the old life is passing and a new life has come. God reconciles people to himself and gives them a new identity and mission.",
      },
    ],
  },
  {
    slug: "galatians",
    author: "Paul the apostle",
    setting: "An urgent letter to churches in Galatia who were being pressured to add circumcision and law-keeping to faith in Christ.",
    coreMessage:
      "A person is justified by faith in Jesus, not by works of the law. Freedom in Christ leads to life by the Spirit, not to a return to slavery or to selfish license.",
    keyVerses: [
      { reference: "Galatians 2:20", chapter: 2, verse: 20 },
      { reference: "Galatians 3:28", chapter: 3, verse: 28 },
      { reference: "Galatians 5:1", chapter: 5, verse: 1 },
      { reference: "Galatians 5:22–23", chapter: 5, verse: 22, endVerse: 23 },
    ],
    jesusConnection:
      "Paul says he has been crucified with Christ, and the life he now lives he lives by faith in the Son of God, who loved him and gave himself for him. Christ redeemed us from the curse of the law.",
    relatedVerseTopicSlugs: ["grace", "faith", "salvation", "love"],
    keyChapters: [1, 2, 3, 5],
    faqs: [
      {
        question: "Who wrote Galatians?",
        answer:
          "Paul wrote Galatians to churches he had evangelized. The letter is personal, sharp, and centered on the true gospel.",
      },
      {
        question: "What is Galatians about?",
        answer:
          "Paul defends the gospel of grace against teachers who required Gentile believers to be circumcised. He then explains freedom and the fruit of the Spirit.",
      },
      {
        question: "Why is Galatians important?",
        answer:
          "Galatians protects the heart of the gospel: we are right with God by faith in Christ. Adding human works as the basis of acceptance distorts the good news.",
      },
      {
        question: "What are the key themes of Galatians?",
        answer:
          "Justification by faith, freedom in Christ, life in the Spirit, and love that serves others. Galatians protects the gospel from being turned back into law-keeping as the basis of acceptance.",
      },
      {
        question: "What is the fruit of the Spirit?",
        answer:
          "Galatians 5 lists love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. These grow as believers walk by the Spirit rather than gratifying the flesh.",
      },
    ],
  },
  {
    slug: "ephesians",
    author: "Paul the apostle (traditional)",
    setting: "A letter from prison to believers in Ephesus and the surrounding churches, unfolding God’s plan in Christ.",
    coreMessage:
      "God has blessed believers with every spiritual blessing in Christ, saved them by grace through faith, and united Jew and Gentile in one new humanity. The church is called to walk worthy of that calling.",
    keyVerses: [
      { reference: "Ephesians 2:8–9", chapter: 2, verse: 8, endVerse: 9 },
      { reference: "Ephesians 2:10", chapter: 2, verse: 10 },
      { reference: "Ephesians 4:32", chapter: 4, verse: 32 },
      { reference: "Ephesians 6:10–11", chapter: 6, verse: 10, endVerse: 11 },
    ],
    jesusConnection:
      "Ephesians says God chose, redeemed, and sealed believers in Christ. Jesus is the cornerstone, and the church is his body, called to grow up into him.",
    relatedVerseTopicSlugs: ["grace", "salvation", "family", "purpose"],
    keyChapters: [1, 2, 4, 5, 6],
    faqs: [
      {
        question: "Who wrote Ephesians?",
        answer:
          "The letter names Paul as the author and was received as his prison epistle. A few modern scholars debate authorship, but the church has traditionally confessed Paul.",
      },
      {
        question: "What is Ephesians about?",
        answer:
          "The first half celebrates God’s plan to unite all things in Christ and to save sinners by grace. The second half calls the church to unity, holiness, marriage faithfulness, and spiritual armor.",
      },
      {
        question: "Why is Ephesians important?",
        answer:
          "Ephesians 2:8–9 is a classic statement of salvation by grace through faith. The letter also gives a rich vision of the church as Christ’s body.",
      },
      {
        question: "What are the key themes of Ephesians?",
        answer:
          "Spiritual blessings in Christ, grace, unity of Jew and Gentile, new life, household relationships, and standing firm against evil. Ephesians moves from God’s eternal plan to daily Christian walk.",
      },
      {
        question: "What is the armor of God?",
        answer:
          "In Ephesians 6, Paul tells believers to put on truth, righteousness, the gospel of peace, faith, salvation, and the word of God, and to pray at all times. The battle is spiritual, and the strength is the Lord’s.",
      },
    ],
  },
  {
    slug: "philippians",
    author: "Paul the apostle",
    setting: "A warm prison letter to the church in Philippi, Paul’s partners in the gospel from the first day.",
    coreMessage:
      "To live is Christ, and to die is gain. Joy is possible in hardship when believers share Christ’s mind, press on toward the prize, and rejoice in the Lord always.",
    keyVerses: [
      { reference: "Philippians 1:21", chapter: 1, verse: 21 },
      { reference: "Philippians 2:5–8", chapter: 2, verse: 5, endVerse: 8 },
      { reference: "Philippians 4:6–7", chapter: 4, verse: 6, endVerse: 7 },
      { reference: "Philippians 4:13", chapter: 4, verse: 13 },
    ],
    jesusConnection:
      "Philippians 2 is a hymn to Jesus, who emptied himself, took the form of a servant, and became obedient to death on a cross. God highly exalted him, and every tongue will confess that Jesus Christ is Lord.",
    relatedVerseTopicSlugs: ["hope", "anxiety", "jesus", "peace"],
    keyChapters: [1, 2, 3, 4],
    faqs: [
      {
        question: "Who wrote Philippians?",
        answer:
          "Paul wrote Philippians from prison, with Timothy named alongside him. The church in Philippi had supported his mission with gifts.",
      },
      {
        question: "What is Philippians about?",
        answer:
          "Paul thanks the church, reports that his imprisonment has advanced the gospel, calls for humility like Christ’s, warns against false teachers, and urges joy, prayer, and contentment. It is a warm letter from prison.",
      },
      {
        question: "Why is Philippians important?",
        answer:
          "Philippians is a letter of joy that does not ignore suffering. It also contains one of the New Testament’s highest pictures of Christ’s humility and lordship.",
      },
      {
        question: "What are the key themes of Philippians?",
        answer:
          "Joy in Christ, partnership in the gospel, humility, pressing on, peace through prayer, and contentment. Philippians shows that joy can live alongside hardship.",
      },
      {
        question: "What does Philippians 4:13 mean?",
        answer:
          "Paul says he can do all things through Christ who strengthens him. In context he is talking about contentment in plenty and in need, not about unlimited personal ambition.",
      },
    ],
  },
  {
    slug: "colossians",
    author: "Paul the apostle (traditional)",
    setting: "A prison letter to the church in Colossae, warning against teaching that added human philosophy to Christ.",
    coreMessage:
      "Jesus is supreme over creation and the church. Believers are complete in him, so they should not be taken captive by empty deceit, but set their minds on things above.",
    keyVerses: [
      { reference: "Colossians 1:15–16", chapter: 1, verse: 15, endVerse: 16 },
      { reference: "Colossians 2:6–7", chapter: 2, verse: 6, endVerse: 7 },
      { reference: "Colossians 3:2", chapter: 3, verse: 2 },
      { reference: "Colossians 3:23", chapter: 3, verse: 23 },
    ],
    jesusConnection:
      "Colossians presents Jesus as the image of the invisible God, the firstborn over all creation, and the head of the body. In him all the fullness of Deity dwells bodily.",
    relatedVerseTopicSlugs: ["jesus", "faith", "purpose", "wisdom"],
    keyChapters: [1, 2, 3, 4],
    faqs: [
      {
        question: "Who wrote Colossians?",
        answer:
          "The letter names Paul, with Timothy, and was traditionally received as Pauline. Paul had not personally founded the church, which Epaphras had served.",
      },
      {
        question: "What is Colossians about?",
        answer:
          "Paul thanks God for the Colossians’ faith, exalts Christ, warns against false teaching, and describes the new life of those who have been raised with Christ. The answer to spiritual hunger is fullness in Jesus.",
      },
      {
        question: "Why is Colossians important?",
        answer:
          "Colossians is a strong defense of the supremacy of Jesus. It answers the hunger for “something more” by saying believers are already complete in him.",
      },
      {
        question: "What are the key themes of Colossians?",
        answer:
          "Christ’s supremacy, fullness in him, putting off the old self, household relationships, and thankful prayer. Believers are complete in Christ and do not need a rival philosophy.",
      },
      {
        question: "What does it mean that Christ is the image of the invisible God?",
        answer:
          "Colossians 1:15 means Jesus perfectly reveals the Father. He is not a lesser copy; he is the eternal Son through whom and for whom all things were created.",
      },
    ],
  },
  {
    slug: "1-thessalonians",
    author: "Paul the apostle",
    setting: "An early letter to a young church in Thessalonica, written after Timothy brought news of their faith under pressure.",
    coreMessage:
      "New believers can stand firm in faith, love, and hope. They should live quietly, work faithfully, encourage one another, and wait for the Lord Jesus, who will come again.",
    keyVerses: [
      { reference: "1 Thessalonians 4:16–17", chapter: 4, verse: 16, endVerse: 17 },
      { reference: "1 Thessalonians 5:16–18", chapter: 5, verse: 16, endVerse: 18 },
      { reference: "1 Thessalonians 5:24", chapter: 5, verse: 24 },
    ],
    jesusConnection:
      "Paul says Jesus died and rose, and God will bring with him those who have fallen asleep in Jesus. The church’s hope is the returning Lord, not speculation for its own sake.",
    relatedVerseTopicSlugs: ["hope", "heaven", "prayer", "faith"],
    keyChapters: [1, 2, 4, 5],
    faqs: [
      {
        question: "Who wrote 1 Thessalonians?",
        answer:
          "Paul wrote 1 Thessalonians, with Silvanus and Timothy named with him. It is one of his earliest letters.",
      },
      {
        question: "What is 1 Thessalonians about?",
        answer:
          "Paul rejoices in the church’s faith, recalls his gentle ministry among them, urges holiness, comforts those grieving believers who have died, and calls the church to encourage one another as they wait for Christ. It is a letter for a young church under pressure.",
      },
      {
        question: "Why is 1 Thessalonians important?",
        answer:
          "It shows how to disciple a young church. It also gives pastoral hope about death and Christ’s return.",
      },
      {
        question: "What are the key themes of 1 Thessalonians?",
        answer:
          "Faith, love, hope, holy living, brotherly love, and the coming of the Lord. Paul wants the Thessalonians to stand firm while they wait.",
      },
      {
        question: "What does 1 Thessalonians say about Jesus’ return?",
        answer:
          "Paul teaches that the Lord himself will descend, the dead in Christ will rise first, and believers will be caught up together to meet the Lord. The point is comfort and readiness, not date-setting.",
      },
    ],
  },
  {
    slug: "2-thessalonians",
    author: "Paul the apostle (traditional)",
    setting: "A follow-up letter to Thessalonica, correcting confusion that the day of the Lord had already come.",
    coreMessage:
      "Do not be shaken as though Christ has already returned. God will judge evil, believers should stand firm, and those who refuse to work should not live off others.",
    keyVerses: [
      { reference: "2 Thessalonians 2:16–17", chapter: 2, verse: 16, endVerse: 17 },
      { reference: "2 Thessalonians 3:3", chapter: 3, verse: 3 },
      { reference: "2 Thessalonians 3:16", chapter: 3, verse: 16 },
    ],
    jesusConnection:
      "Paul prays that the Lord Jesus Christ himself and God our Father will comfort and establish the church. Jesus will be revealed from heaven, and the gospel remains the way people share in his glory.",
    relatedVerseTopicSlugs: ["hope", "heaven", "faith", "peace"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote 2 Thessalonians?",
        answer:
          "The letter names Paul, Silvanus, and Timothy, as 1 Thessalonians does. The church has traditionally received it as Paul’s follow-up.",
      },
      {
        question: "What is 2 Thessalonians about?",
        answer:
          "Paul encourages persecuted believers, clarifies that the day of the Lord has not already arrived, and commands the idle to work quietly and earn their own living. Future hope is tied to present faithfulness.",
      },
      {
        question: "Why is 2 Thessalonians important?",
        answer:
          "It protects the church from panic and false claims about the end. It also ties future hope to present faithfulness.",
      },
      {
        question: "What are the key themes of 2 Thessalonians?",
        answer:
          "Perseverance, God’s justice, clarity about the last day, standing firm in apostolic teaching, and responsible daily work. Paul refuses both panic and laziness.",
      },
      {
        question: "What is the man of lawlessness?",
        answer:
          "Paul says a rebellion and a man of lawlessness must come before the day of the Lord. Christians have understood this figure in different ways, but the pastoral point is clear: do not be deceived, and hold to the truth.",
      },
    ],
  },
  {
    slug: "1-timothy",
    author: "Paul the apostle (traditional)",
    setting: "A letter to Timothy, Paul’s younger coworker left in Ephesus to guard the church’s teaching and order.",
    coreMessage:
      "The church must hold the gospel, pray for all people, appoint qualified leaders, care for the vulnerable, and pursue godliness rather than the love of money.",
    keyVerses: [
      { reference: "1 Timothy 1:15", chapter: 1, verse: 15 },
      { reference: "1 Timothy 2:5", chapter: 2, verse: 5 },
      { reference: "1 Timothy 4:12", chapter: 4, verse: 12 },
      { reference: "1 Timothy 6:6", chapter: 6, verse: 6 },
    ],
    jesusConnection:
      "Paul says there is one God and one mediator between God and men, the man Christ Jesus, who gave himself as a ransom for all. Christ Jesus came into the world to save sinners.",
    relatedVerseTopicSlugs: ["faith", "prayer", "purpose", "money"],
    keyChapters: [1, 2, 3, 4, 6],
    faqs: [
      {
        question: "Who wrote 1 Timothy?",
        answer:
          "The letter names Paul as the author writing to Timothy. It belongs to the Pastoral Epistles, which the church has traditionally received as Pauline.",
      },
      {
        question: "What is 1 Timothy about?",
        answer:
          "Paul charges Timothy to stop false teaching, to order prayer and worship, to recognize overseers and deacons, and to pursue righteousness, godliness, faith, love, endurance, and gentleness. The letter is guidance for a young coworker serving in Ephesus.",
      },
      {
        question: "Why is 1 Timothy important?",
        answer:
          "It gives lasting guidance for church leadership and sound doctrine. It also reminds young believers that example matters more than age.",
      },
      {
        question: "What are the key themes of 1 Timothy?",
        answer:
          "Sound teaching, prayer, qualified leadership, care for widows, contentment, and fighting the good fight of faith. Paul wants the church’s public life to match the gospel.",
      },
      {
        question: "What does 1 Timothy 2:5 mean?",
        answer:
          "It teaches that there is one God and one mediator between God and people, the man Christ Jesus. Access to the Father is through Jesus, not through many rival mediators.",
      },
    ],
  },
  {
    slug: "2-timothy",
    author: "Paul the apostle (traditional)",
    setting: "Paul’s last known letter, written from prison as he asks Timothy to come and to guard the gospel.",
    coreMessage:
      "Do not be ashamed of the testimony of the Lord. Preach the word, endure hardship, and keep the faith, because all Scripture is God-breathed and useful.",
    keyVerses: [
      { reference: "2 Timothy 1:7", chapter: 1, verse: 7 },
      { reference: "2 Timothy 2:15", chapter: 2, verse: 15 },
      { reference: "2 Timothy 3:16–17", chapter: 3, verse: 16, endVerse: 17 },
      { reference: "2 Timothy 4:7", chapter: 4, verse: 7 },
    ],
    jesusConnection:
      "Paul charges Timothy in the presence of God and of Christ Jesus, who will judge the living and the dead. The gospel Timothy must guard is the good news of Jesus, risen from the dead.",
    relatedVerseTopicSlugs: ["courage", "faith", "purpose", "strength"],
    keyChapters: [1, 2, 3, 4],
    faqs: [
      {
        question: "Who wrote 2 Timothy?",
        answer:
          "The letter names Paul, writing to Timothy near the end of his life. Tradition receives it as Paul’s farewell charge.",
      },
      {
        question: "What is 2 Timothy about?",
        answer:
          "Paul urges Timothy to fan into flame God’s gift, to entrust the gospel to faithful people, to handle Scripture rightly, and to preach the word in season and out of season. It reads like a mentor’s last charge.",
      },
      {
        question: "Why is 2 Timothy important?",
        answer:
          "It is a mentor’s last letter about courage and Scripture. 2 Timothy 3:16–17 is a key text for the Bible’s inspiration and usefulness.",
      },
      {
        question: "What are the key themes of 2 Timothy?",
        answer:
          "Courage, faithful transmission of the gospel, endurance, Scripture, and finishing the race. Paul looks back on a finished fight and forward to the crown of righteousness.",
      },
      {
        question: "What does 2 Timothy 3:16 mean?",
        answer:
          "It says every Scripture is God-breathed and profitable for teaching, reproof, correction, and instruction in righteousness, so that the person of God may be complete. The Bible is God’s word for forming his people.",
      },
    ],
  },
  {
    slug: "titus",
    author: "Paul the apostle (traditional)",
    setting: "A letter to Titus, left in Crete to set the churches in order and appoint elders.",
    coreMessage:
      "Sound doctrine should produce sound lives. God’s grace trains believers to renounce ungodliness and to live self-controlled, upright, and godly lives as they wait for Jesus.",
    keyVerses: [
      { reference: "Titus 2:11–12", chapter: 2, verse: 11, endVerse: 12 },
      { reference: "Titus 2:13", chapter: 2, verse: 13 },
      { reference: "Titus 3:5", chapter: 3, verse: 5 },
    ],
    jesusConnection:
      "Titus looks for the blessed hope and appearing of our great God and Savior Jesus Christ, who gave himself to redeem us. Salvation is not by works of righteousness we have done, but by his mercy.",
    relatedVerseTopicSlugs: ["grace", "salvation", "purpose", "faith"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote Titus?",
        answer:
          "The letter names Paul writing to Titus, his coworker. It is one of the Pastoral Epistles, traditionally received as Pauline.",
      },
      {
        question: "What is Titus about?",
        answer:
          "Paul tells Titus to appoint elders, silence false teachers, teach older and younger believers how to live, and remind the church to be ready for every good work. Doctrine and daily conduct belong together.",
      },
      {
        question: "Why is Titus important?",
        answer:
          "Titus shows that grace is not opposed to good works; grace produces them. It also gives a compact summary of salvation by mercy through the Spirit.",
      },
      {
        question: "What are the key themes of Titus?",
        answer:
          "Church order, sound teaching, grace that trains, good works, and the blessed hope of Christ’s appearing. Titus shows that grace produces godly lives.",
      },
      {
        question: "What does Titus 3:5 mean?",
        answer:
          "Paul says God saved us not because of righteous things we had done, but because of his mercy, through the washing of rebirth and renewal by the Holy Spirit. Salvation is God’s kindness, not our record.",
      },
    ],
  },
  {
    slug: "philemon",
    author: "Paul the apostle",
    setting: "A personal prison letter to Philemon about Onesimus, a slave who had become Paul’s son in the faith.",
    coreMessage:
      "The gospel reshapes relationships. Paul appeals for Onesimus to be received no longer as a mere slave but as a beloved brother.",
    keyVerses: [
      { reference: "Philemon 1:6", chapter: 1, verse: 6 },
      { reference: "Philemon 1:16", chapter: 1, verse: 16 },
      { reference: "Philemon 1:17", chapter: 1, verse: 17 },
    ],
    jesusConnection:
      "Paul asks Philemon to receive Onesimus as he would receive Paul, and to charge any debt to Paul’s account. That costly welcome echoes how Jesus receives sinners and pays what they owe.",
    relatedVerseTopicSlugs: ["forgiveness", "love", "grace", "family"],
    keyChapters: [1],
    faqs: [
      {
        question: "Who wrote Philemon?",
        answer:
          "Paul wrote Philemon from prison, with Timothy named as brother. It is a short, personal appeal rather than a public sermon.",
      },
      {
        question: "What is Philemon about?",
        answer:
          "Onesimus, Philemon’s slave, had left and later met Paul, coming to faith. Paul sends him back with a plea that Philemon receive him as a brother in the Lord.",
      },
      {
        question: "Why is Philemon important?",
        answer:
          "Philemon shows the gospel at work in a household. Christian fellowship creates a new family that cuts across social status.",
      },
      {
        question: "What are the key themes of Philemon?",
        answer:
          "Reconciliation, brotherhood in Christ, voluntary love rather than compulsion, and partnership in the gospel. Paul appeals to Philemon as a brother, not with a harsh command.",
      },
      {
        question: "Who was Onesimus?",
        answer:
          "Onesimus was Philemon’s slave whose name means “useful.” Paul says he had been useless to Philemon but now is useful to both, and he is Paul’s child in the faith. The gospel turns a broken household relationship into Christian brotherhood.",
      },
    ],
  },
  {
    slug: "hebrews",
    author: "Unknown; the author is not named, and suggestions have included Paul, Barnabas, Apollos, and others",
    setting: "A sermon-letter to believers, many of Jewish background, who were tempted to drift from Christ under pressure.",
    coreMessage:
      "Jesus is better: better than angels, Moses, and the old priesthood. He is the great high priest and the once-for-all sacrifice, so believers should hold fast and draw near with confidence.",
    keyVerses: [
      { reference: "Hebrews 1:3", chapter: 1, verse: 3 },
      { reference: "Hebrews 4:16", chapter: 4, verse: 16 },
      { reference: "Hebrews 11:1", chapter: 11, verse: 1 },
      { reference: "Hebrews 12:2", chapter: 12, verse: 2 },
      { reference: "Hebrews 13:8", chapter: 13, verse: 8 },
    ],
    jesusConnection:
      "Hebrews is centered on Jesus, the radiance of God’s glory and the exact representation of his nature. He sat down at God’s right hand after making purification for sins, and he lives to intercede.",
    relatedVerseTopicSlugs: ["faith", "jesus", "hope", "courage"],
    keyChapters: [1, 4, 7, 11, 12],
    faqs: [
      {
        question: "Who wrote Hebrews?",
        answer:
          "The author is not named. Early Christians suggested several people, including Paul, Barnabas, and Apollos, but the letter itself does not settle the question. The church received it as inspired Scripture.",
      },
      {
        question: "What is Hebrews about?",
        answer:
          "Hebrews shows that Jesus fulfills and surpasses the old covenant. It warns against drifting, explains Christ’s priesthood, and calls believers to faith like the saints of chapter 11.",
      },
      {
        question: "Why is Hebrews important?",
        answer:
          "Hebrews helps readers see how the Old Testament priesthood and sacrifices point to Jesus. It also gives a classic definition of faith and a call to run with endurance.",
      },
      {
        question: "What are the key themes of Hebrews?",
        answer:
          "The supremacy of Christ, a better covenant, Jesus as high priest, perseverance, faith, and drawing near to God. Hebrews urges tired believers not to drift from Jesus.",
      },
      {
        question: "What is Hebrews 11 about?",
        answer:
          "Hebrews 11 is often called the faith chapter. It defines faith as assurance of things hoped for and conviction of things not seen, then walks through Abel, Abraham, Moses, and others who trusted God.",
      },
    ],
  },
  {
    slug: "james",
    author: "James, a servant of God and of the Lord Jesus Christ, traditionally Jesus’ brother",
    setting: "A letter to the twelve tribes in the Dispersion, offering practical wisdom for scattered believers.",
    coreMessage:
      "Faith that is alive shows itself in works. Believers should be quick to hear, care for the poor, tame the tongue, pray, and wait patiently for the Lord’s coming.",
    keyVerses: [
      { reference: "James 1:5", chapter: 1, verse: 5 },
      { reference: "James 1:22", chapter: 1, verse: 22 },
      { reference: "James 2:17", chapter: 2, verse: 17 },
      { reference: "James 5:16", chapter: 5, verse: 16 },
    ],
    jesusConnection:
      "James calls Jesus the Lord of glory and expects his coming. Living faith is trust in Christ that becomes visible in mercy, speech, and obedience.",
    relatedVerseTopicSlugs: ["wisdom", "faith", "prayer", "patience"],
    keyChapters: [1, 2, 3, 5],
    faqs: [
      {
        question: "Who wrote James?",
        answer:
          "The letter names James, a servant of God and of the Lord Jesus Christ. Tradition identifies him as James the brother of Jesus, a leader in the Jerusalem church.",
      },
      {
        question: "What is James about?",
        answer:
          "James teaches believers how to live wisely under trial. He addresses favoritism, the tongue, quarrels, pride, wealth, patience, and prayer for the sick.",
      },
      {
        question: "Why is James important?",
        answer:
          "James keeps faith from becoming mere talk. It is sometimes called the Proverbs of the New Testament because of its practical wisdom.",
      },
      {
        question: "What are the key themes of James?",
        answer:
          "Trials and wisdom, hearing and doing, faith and works, the tongue, humility, and prayer. James writes practical wisdom for scattered believers.",
      },
      {
        question: "Does James contradict Paul on faith and works?",
        answer:
          "No. Paul says we are justified by faith, not by works as a way to earn salvation. James says a faith that never acts is dead. True faith receives Christ and then bears fruit.",
      },
    ],
  },
  {
    slug: "1-peter",
    author: "Peter the apostle (traditional)",
    setting: "A letter to elect exiles scattered across Asia Minor, believers facing slander and suffering.",
    coreMessage:
      "Christians are a chosen people with a living hope through Jesus’ resurrection. They should live honorably among outsiders, follow Christ’s example in suffering, and cast their anxieties on God.",
    keyVerses: [
      { reference: "1 Peter 1:3", chapter: 1, verse: 3 },
      { reference: "1 Peter 2:9", chapter: 2, verse: 9 },
      { reference: "1 Peter 2:24", chapter: 2, verse: 24 },
      { reference: "1 Peter 5:7", chapter: 5, verse: 7 },
    ],
    jesusConnection:
      "Peter says Christ also suffered for sins once, the righteous for the unrighteous, that he might bring us to God. Believers follow the Shepherd who bore their sins in his body on the tree.",
    relatedVerseTopicSlugs: ["hope", "anxiety", "courage", "jesus"],
    keyChapters: [1, 2, 3, 5],
    faqs: [
      {
        question: "Who wrote 1 Peter?",
        answer:
          "The letter names Peter, an apostle of Jesus Christ, and mentions Silvanus as the one who carried or helped write it. Tradition receives it as Peter’s letter.",
      },
      {
        question: "What is 1 Peter about?",
        answer:
          "Peter encourages scattered believers to hope in Christ’s resurrection, to live as holy exiles, to honor authorities, and to endure unjust suffering without returning evil for evil. The letter is pastoral care for Christians who feel like outsiders.",
      },
      {
        question: "Why is 1 Peter important?",
        answer:
          "It is a pastoral letter for Christians who feel like outsiders. 1 Peter 5:7 is a widely loved invitation to cast every anxiety on God, because he cares.",
      },
      {
        question: "What are the key themes of 1 Peter?",
        answer:
          "Living hope, holiness, identity as God’s people, suffering with Christ, and humble shepherding in the church. Peter wants believers to hold hope and holiness together.",
      },
      {
        question: "What does 1 Peter 2:9 mean?",
        answer:
          "Peter calls believers a chosen race, a royal priesthood, a holy nation, and a people for God’s own possession, so they may proclaim the excellencies of him who called them out of darkness into his marvelous light. The church’s identity is a gift of God’s mercy, meant to become public witness.",
      },
    ],
  },
  {
    slug: "2-peter",
    author: "Peter the apostle (traditional); some modern scholars debate authorship",
    setting: "A farewell letter warning churches about false teachers and scoffers who deny the Lord’s coming.",
    coreMessage:
      "Grow in the grace and knowledge of Jesus. God has given everything needed for life and godliness, Scripture is trustworthy, and the day of the Lord will surely come.",
    keyVerses: [
      { reference: "2 Peter 1:3", chapter: 1, verse: 3 },
      { reference: "2 Peter 1:21", chapter: 1, verse: 21 },
      { reference: "2 Peter 3:9", chapter: 3, verse: 9 },
      { reference: "2 Peter 3:18", chapter: 3, verse: 18 },
    ],
    jesusConnection:
      "Peter writes as an eyewitness of Jesus’ majesty and points to the prophetic word. The delay of Christ’s return is God’s patience, not slackness, because he does not wish that any should perish.",
    relatedVerseTopicSlugs: ["faith", "hope", "wisdom", "heaven"],
    keyChapters: [1, 2, 3],
    faqs: [
      {
        question: "Who wrote 2 Peter?",
        answer:
          "The letter names Simeon Peter, a servant and apostle of Jesus Christ. The early church received it as Peter’s, though some modern scholars question that identification.",
      },
      {
        question: "What is 2 Peter about?",
        answer:
          "Peter urges growth in Christian virtue, recalls his witness of the Transfiguration, warns against destructive heresies, and answers scoffers who mock the promise of Christ’s coming. It is a farewell letter about truth and patience.",
      },
      {
        question: "Why is 2 Peter important?",
        answer:
          "It defends the reliability of apostolic witness and Scripture. It also gives a pastoral answer to people who ask why Jesus has not yet returned.",
      },
      {
        question: "What are the key themes of 2 Peter?",
        answer:
          "Spiritual growth, eyewitness testimony, false teachers, the day of the Lord, and growing in grace. Peter wants the church to stay anchored in apostolic truth.",
      },
      {
        question: "What does 2 Peter 3:9 mean?",
        answer:
          "The Lord is not slow concerning his promise, as some count slowness. He is patient, not wishing that any should perish, but that all should come to repentance.",
      },
    ],
  },
  {
    slug: "1-john",
    author: "John the apostle (traditional)",
    setting: "A pastoral letter to churches troubled by people who left and denied that Jesus had come in the flesh.",
    coreMessage:
      "God is light and God is love. Those who know him walk in the light, confess sin, love one another, and can have assurance of eternal life through the Son.",
    keyVerses: [
      { reference: "1 John 1:9", chapter: 1, verse: 9 },
      { reference: "1 John 3:1", chapter: 3, verse: 1 },
      { reference: "1 John 4:8", chapter: 4, verse: 8 },
      { reference: "1 John 4:19", chapter: 4, verse: 19 },
      { reference: "1 John 5:13", chapter: 5, verse: 13 },
    ],
    jesusConnection:
      "John writes so that believers may know they have eternal life in the Son of God. Jesus Christ came in the flesh, is the atoning sacrifice for our sins, and is the true God and eternal life.",
    relatedVerseTopicSlugs: ["love", "forgiveness", "faith", "jesus"],
    keyChapters: [1, 2, 3, 4, 5],
    faqs: [
      {
        question: "Who wrote 1 John?",
        answer:
          "The letter does not name its author, but style and tradition connect it with John the apostle, the same witness behind the Gospel of John. The church received it as John’s pastoral letter.",
      },
      {
        question: "What is 1 John about?",
        answer:
          "John writes about fellowship with the Father and the Son, tests of true faith, love for brothers and sisters, and assurance for those who believe in Jesus. He wants readers to know they have eternal life.",
      },
      {
        question: "Why is 1 John important?",
        answer:
          "1 John helps believers examine whether their faith is real without falling into despair. It also states simply that God is love.",
      },
      {
        question: "What are the key themes of 1 John?",
        answer:
          "Light, confession, love, testing the spirits, assurance, and eternal life in the Son. John keeps returning to the simple marks of knowing God.",
      },
      {
        question: "What does 1 John 1:9 mean?",
        answer:
          "If we confess our sins, God is faithful and righteous to forgive us and to cleanse us from all unrighteousness. Forgiveness rests on God’s character and on Jesus, not on hiding sin.",
      },
    ],
  },
  {
    slug: "2-john",
    author: "John, writing as “the elder” (traditional)",
    setting: "A brief letter to “the elect lady and her children,” likely a local church and its members.",
    coreMessage:
      "Walk in truth and love. Do not welcome teachers who deny that Jesus Christ came in the flesh, because love does not mean endorsing a false gospel.",
    keyVerses: [
      { reference: "2 John 1:4", chapter: 1, verse: 4 },
      { reference: "2 John 1:6", chapter: 1, verse: 6 },
      { reference: "2 John 1:9", chapter: 1, verse: 9 },
    ],
    jesusConnection:
      "John insists that Jesus Christ came in the flesh. Anyone who does not remain in the teaching of Christ does not have God; the one who remains has both the Father and the Son.",
    relatedVerseTopicSlugs: ["love", "faith", "jesus", "wisdom"],
    keyChapters: [1],
    faqs: [
      {
        question: "Who wrote 2 John?",
        answer:
          "The writer calls himself the elder. Tradition identifies him with John the apostle, author of the other Johannine letters.",
      },
      {
        question: "What is 2 John about?",
        answer:
          "John rejoices that some are walking in truth, repeats the command to love one another, and warns against deceivers who deny Christ’s coming in the flesh. Truth and love are held together.",
      },
      {
        question: "Why is 2 John important?",
        answer:
          "It shows that truth and love belong together. Hospitality is good, but the church must not support teaching that rejects Jesus.",
      },
      {
        question: "What are the key themes of 2 John?",
        answer:
          "Truth, love, obedience, discernment, and remaining in Christ’s teaching. Hospitality must not become support for a false gospel.",
      },
      {
        question: "Who is the elect lady in 2 John?",
        answer:
          "Many interpreters understand the elect lady as a local church, with her children as its members. Others take it as a specific Christian woman and her household. Either way, the letter addresses a real community of believers.",
      },
    ],
  },
  {
    slug: "3-john",
    author: "John, writing as “the elder” (traditional)",
    setting: "A personal letter to Gaius, commending hospitality to traveling gospel workers and warning about Diotrephes.",
    coreMessage:
      "Support those who go out for the sake of the Name. Faithful hospitality is partnership in the truth, while pride that refuses welcome harms the church.",
    keyVerses: [
      { reference: "3 John 1:4", chapter: 1, verse: 4 },
      { reference: "3 John 1:8", chapter: 1, verse: 8 },
      { reference: "3 John 1:11", chapter: 1, verse: 11 },
    ],
    jesusConnection:
      "The missionaries John commends went out for the sake of the Name, meaning Jesus. Supporting gospel workers is a way of sharing in the truth of Christ.",
    relatedVerseTopicSlugs: ["love", "purpose", "faith", "family"],
    keyChapters: [1],
    faqs: [
      {
        question: "Who wrote 3 John?",
        answer:
          "Like 2 John, the letter comes from the elder, traditionally John the apostle. It is the shortest book in the New Testament by verse count.",
      },
      {
        question: "What is 3 John about?",
        answer:
          "John praises Gaius for walking in truth and hosting traveling believers. He rebukes Diotrephes, who loved to be first and refused to welcome the brothers, and he commends Demetrius.",
      },
      {
        question: "Why is 3 John important?",
        answer:
          "It gives a window into early church networks and the duty to support missionaries. Pride in leadership is treated as a serious spiritual problem.",
      },
      {
        question: "What are the key themes of 3 John?",
        answer:
          "Walking in truth, hospitality, partnership in mission, and the danger of selfish ambition. John praises Gaius and warns against Diotrephes’ pride.",
      },
      {
        question: "Who was Gaius in 3 John?",
        answer:
          "Gaius was a beloved believer whose faith and hospitality John celebrated. He welcomed traveling teachers even when they were strangers, and John calls that work faithful.",
      },
    ],
  },
  {
    slug: "jude",
    author: "Jude, a servant of Jesus Christ and brother of James (traditional)",
    setting: "A short letter urging believers to contend for the faith once delivered to the saints.",
    coreMessage:
      "False teachers can slip into the church unnoticed. Believers should keep themselves in God’s love, build themselves up in faith, pray in the Spirit, and wait for Jesus’ mercy.",
    keyVerses: [
      { reference: "Jude 1:3", chapter: 1, verse: 3 },
      { reference: "Jude 1:20–21", chapter: 1, verse: 20, endVerse: 21 },
      { reference: "Jude 1:24–25", chapter: 1, verse: 24, endVerse: 25 },
    ],
    jesusConnection:
      "Jude ends by praising the only God our Savior through Jesus Christ our Lord. Jesus is able to keep believers from stumbling and to present them faultless before his glory with joy.",
    relatedVerseTopicSlugs: ["faith", "courage", "hope", "jesus"],
    keyChapters: [1],
    faqs: [
      {
        question: "Who wrote Jude?",
        answer:
          "The letter names Jude, a servant of Jesus Christ and brother of James. Tradition identifies him as a brother of Jesus, distinct from Judas Iscariot.",
      },
      {
        question: "What is Jude about?",
        answer:
          "Jude intended to write about shared salvation but instead urges believers to contend for the faith. He warns against ungodly people who pervert grace and deny Jesus, then calls the church to mercy and perseverance.",
      },
      {
        question: "Why is Jude important?",
        answer:
          "Jude is a brief, urgent defense of apostolic faith. Its closing doxology is one of the Bible’s strongest assurances that God can keep his people.",
      },
      {
        question: "What are the key themes of Jude?",
        answer:
          "Contending for the faith, the danger of false teachers, remembering apostolic warnings, mercy toward doubters, and God’s keeping power. Jude is brief, urgent, and ends in worship.",
      },
      {
        question: "What does Jude 24–25 mean?",
        answer:
          "Jude praises God who is able to keep believers from stumbling and to present them faultless before his glory with great joy. Salvation ends in worship of the only God, our Savior, through Jesus Christ.",
      },
    ],
  },
  {
    slug: "revelation",
    author: "John (traditional), writing from Patmos; the church has long identified him with the apostle",
    setting: "A prophetic apocalypse given to seven churches in Asia Minor, using visions of heaven, conflict, judgment, and new creation.",
    coreMessage:
      "Jesus Christ is the risen Lord of the churches and of history. Evil is real and fierce, yet the Lamb who was slain has conquered, and God will dwell with his people in a world without death or tears.",
    keyVerses: [
      { reference: "Revelation 1:8", chapter: 1, verse: 8 },
      { reference: "Revelation 5:12", chapter: 5, verse: 12 },
      { reference: "Revelation 21:4", chapter: 21, verse: 4 },
      { reference: "Revelation 22:20", chapter: 22, verse: 20 },
    ],
    jesusConnection:
      "Revelation unveils Jesus as the first and the last, the living one who holds the keys of Death and Hades. He is the Lion of Judah and the Lamb who was slain, worthy to receive power and glory, and he will come again.",
    relatedVerseTopicSlugs: ["hope", "heaven", "jesus", "courage"],
    keyChapters: [1, 4, 5, 12, 19, 21],
    faqs: [
      {
        question: "Who wrote Revelation?",
        answer:
          "The book names John, a servant on the island of Patmos. Church tradition has long identified him with John the apostle, though a few early writers distinguished another John. The letter is received as John’s visionary witness.",
      },
      {
        question: "What is Revelation about?",
        answer:
          "Revelation begins with letters to seven churches, then opens visions of God’s throne, the Lamb, judgments, spiritual conflict, and the fall of Babylon. It ends with a new heaven and new earth where God dwells with his people.",
      },
      {
        question: "Why is Revelation important?",
        answer:
          "Revelation strengthens believers to remain faithful when following Jesus is costly. It is not mainly a puzzle book; it is a pastoral unveiling of Christ’s victory and the church’s hope.",
      },
      {
        question: "What are the key themes of Revelation?",
        answer:
          "Christ’s lordship, worship, perseverance, the defeat of evil, final judgment, and new creation. Revelation is pastoral hope for churches under pressure, not only a map of the future.",
      },
      {
        question: "What are the beasts in Revelation?",
        answer:
          "The beasts are symbolic pictures of oppressive powers and false worship that oppose God and pressure the church to compromise. Christians have interpreted the images in more than one faithful way, but the pastoral call is the same: do not give the beast your allegiance; follow the Lamb. Jesus, not the beast, has the last word.",
      },
      {
        question: "Should Revelation make Christians afraid?",
        answer:
          "The book is serious about evil and judgment, and it is also full of worship and comfort. For those who belong to Jesus, the center is the Lamb who loves them, and the ending is God wiping away every tear.",
      },
    ],
  },
];
