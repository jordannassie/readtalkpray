import { BOOKS } from "../bible/books";
import { QUESTION_ARTICLES } from "./questions";
import { DEFAULT_AUTHOR, TOPIC_PILLARS, type ChristianityArticle, type ChristianityTopic } from "./types";

export { DEFAULT_AUTHOR, TOPIC_PILLARS };
export type { ChristianityArticle, ChristianityFaq, ChristianitySection, ChristianityTopic, TopicSlug } from "./types";

/** Old slugs that now live at another article. */
export const ARTICLE_REDIRECTS: Record<string, string> = {
  "does-god-hear-prayer": "does-god-hear-my-prayers",
};

export const FEATURED = [
  {
    slug: "who-is-jesus",
    title: "Who Is Jesus?",
    description: "Discover His life, His love, and why He changes everything.",
    button: "Learn About Jesus",
    image: "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/readtalkpray/jesus.png",
  },
  {
    slug: "why-get-baptized",
    title: "Why Get Baptized?",
    description: "A public step of faith that shows you're following Jesus.",
    button: "Learn About Baptism",
    image: "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/readtalkpray/Baptisim.png",
  },
  {
    slug: "why-join-a-bible-group",
    title: "Why Join a Bible Group?",
    description: "Read the Bible, talk about it, pray together, and grow in your faith.",
    button: "Learn About Groups",
    image: "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/readtalkpray/groups.png",
  },
] as const;

const CORE_ARTICLES: ChristianityArticle[] = [
  {
    slug: "who-is-jesus",
    title: "Who Is Jesus?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: ["jesus", "christ", "son of god", "savior", "lord", "gospel", "who was jesus"],
    intro: "Jesus is the Christ, the Son of God. He is fully God and fully man, and he is the only way to the Father.",
    answerSummary:
      "Jesus is the Christ, the eternal Son of God who became a real human being. He lived without sin, died on a cross for our sins, and rose bodily from the dead. Christians worship him as Lord and Savior, and he invites everyone to trust and follow him.",
    faq: [
      {
        question: "Is Jesus the only way to God?",
        answer:
          "Jesus said, “I am the way, the truth, and the life. No one comes to the Father, except through me” (John 14:6, WEB). He invites every kind of person to come, and he is the one who brings them home to God.",
      },
      {
        question: "What did Jesus claim about himself?",
        answer:
          "He claimed to forgive sins, to be one with the Father, and to be the judge of all people. He said, “Before Abraham came into existence, I AM” (John 8:58, WEB), using language that pointed to God himself.",
      },
      {
        question: "Did Jesus really exist in history?",
        answer:
          "Yes. Besides the four Gospels and the New Testament letters, early writers outside the Bible such as Josephus and Tacitus mention him. Tacitus records that Christ was executed under Pontius Pilate.",
      },
      {
        question: "How can I start following Jesus today?",
        answer:
          "Talk to God honestly, turn from sin, and trust Jesus as the one who died and rose for you. Then read the Gospel of John, get baptized, and find people who will walk with you.",
      },
    ],
    references: ["John 1:1–14", "John 3:16", "John 14:6", "Mark 8:27–29", "1 Corinthians 15:3–4"],
    paragraphs: [],
    cta: { label: "Read the Gospel of John", href: "/bible/john/1" },
    sections: [
      {
        heading: "The question Jesus asked",
        paragraphs: [
          "Jesus once asked his closest friends what people were saying about him. Some thought he was a prophet. Others had their own theories. Then he asked, “But who do you say that I am?” Peter answered, “You are the Christ, the Son of the living God” (Matthew 16:15–16, WEB).",
          "That is still the most important question anyone can answer. Many people respect Jesus as a good teacher. The Bible invites you to look closer.",
        ],
      },
      {
        heading: "Jesus is truly God",
        paragraphs: [
          "John opens his Gospel by calling Jesus “the Word.” The Word was with God, and the Word was God. All things were made through him. Then John says something astonishing: “The Word became flesh and lived among us” (John 1:14, WEB).",
          "Jesus did things only God can do. He forgave a paralyzed man’s sins before he healed his legs. He calmed a storm with a word. He accepted worship after he rose from the dead.",
          "The religious leaders understood what he was claiming. That is one reason they wanted him put to death. His words do not leave much room for “just a nice teacher.”",
        ],
      },
      {
        heading: "Jesus is truly human",
        paragraphs: [
          "Jesus was born in Bethlehem and grew up in Nazareth. He worked, ate, slept, grew tired, and wept at a friend’s grave. He was tempted as we are, yet he did not sin.",
          "This matters for you. God is not far off and unable to understand. In Jesus, God has stood in our shoes and felt real sorrow and pain.",
        ],
      },
      {
        heading: "What Jesus did while he was here",
        paragraphs: [
          "Jesus announced that God’s Kingdom was near and called people to repent and believe the good news. He taught with authority. He healed the sick, fed the hungry, and welcomed people others avoided.",
          "He told the truth about sin, including the quiet kinds like pride and hypocrisy. He also showed mercy to people who knew they had failed. Both were love.",
          "He said he “came to seek and to save that which was lost” (Luke 19:10, WEB). That was his mission from the start.",
        ],
      },
      {
        heading: "Why the cross matters",
        paragraphs: [
          "Jesus was not simply a victim of bad politics. He said he came “to give his life as a ransom for many” (Mark 10:45, WEB). On the cross he bore the penalty for sin in the place of sinners.",
          "His love is not a vague feeling. It cost him his life. Romans says God shows his love for us in that while we were still sinners, Christ died for us.",
        ],
      },
      {
        heading: "Why the resurrection changes everything",
        paragraphs: [
          "Jesus was buried, and on the third day he rose bodily from the dead. His followers saw him, spoke with him, and ate with him. Paul wrote that more than five hundred people saw him at one time.",
          "That is why the first Christians called him Lord. A dead teacher can leave good advice. A risen Savior can forgive, lead, and give eternal life. He will also return, just as he promised.",
        ],
      },
      {
        heading: "Names that tell you who he is",
        paragraphs: [
          "The name Jesus means “the Lord saves.” Christ is not his last name. It means the Anointed One, the promised king that God’s people had been waiting for.",
          "The Bible also calls him the Lamb of God, because he gave himself for sin. He calls himself the Good Shepherd, the Bread of Life, and the Light of the World. Each name shows something he does for people.",
        ],
      },
      {
        heading: "Promised long before he came",
        paragraphs: [
          "Jesus did not appear out of nowhere. The Old Testament spoke of a king from David’s family, a ruler born in Bethlehem, and a servant who would suffer for others.",
          "The first Christians read those promises and saw them come together in Jesus. After he rose, he showed his followers how the Scriptures pointed to him.",
        ],
      },
      {
        heading: "Who is Jesus to you?",
        paragraphs: [
          "Knowing facts about Jesus is a good start. He invites you further: to trust him, turn from sin, and follow him. You do not have to clean up your life first.",
          "If you are still asking questions, read the Gospel of John one chapter at a time. John wrote it so that readers would believe Jesus is the Christ and have life in his name.",
          "You do not have to read alone. Find a Read Talk Pray group near you, or start one with a few friends. Read about Jesus, talk about what you see, and pray.",
        ],
      },
    ],
  },
  {
    slug: "is-jesus-god",
    title: "Is Jesus God?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: ["deity", "trinity", "son of god", "lord", "divine"],
    intro: "Yes. Scripture presents Jesus as God the Son, one with the Father and the Holy Spirit, and also truly human.",
    answerSummary:
      "Yes. The Bible presents Jesus as God the Son, who has always existed with the Father and the Holy Spirit. He is not a created being or a lesser god. He also became fully human, so he could live among us, die for our sins, and rise again.",
    faq: [
      {
        question: "Did Jesus ever say he was God?",
        answer:
          "He said, “I and the Father are one” (John 10:30, WEB), claimed authority to forgive sins, and received worship. His listeners understood the weight of those claims.",
      },
      {
        question: "If Jesus is God, why did he pray to the Father?",
        answer:
          "Christians believe there is one God who is Father, Son, and Holy Spirit. The Son is not the Father, so he could truly speak with him, especially while living a human life.",
      },
      {
        question: "Does the word “Trinity” appear in the Bible?",
        answer:
          "No. It is a short name for what Scripture teaches: there is one God, and the Father, the Son, and the Spirit are each God. See Matthew 28:19 and 2 Corinthians 13:14.",
      },
    ],
    references: ["John 1:1–3", "John 10:30", "John 20:28", "Colossians 1:15–20", "Hebrews 1:1–3"],
    paragraphs: [],
    cta: { label: "Learn About Jesus", href: "/christianity/who-is-jesus" },
    sections: [
      {
        heading: "What the Bible says directly",
        paragraphs: [
          "John begins by saying the Word was with God and the Word was God, and that the Word became flesh in Jesus. When Thomas saw the risen Jesus, he said, “My Lord and my God!” Jesus did not correct him.",
          "Paul writes that all things were created through Christ and for him, and that all the fullness of God lives in him. Hebrews calls the Son the exact image of God’s nature, who holds all things up by his powerful word.",
        ],
      },
      {
        heading: "What Jesus did that only God can do",
        paragraphs: [
          "Jesus forgave sins against God. He called himself Lord of the Sabbath. He said he would judge all people at the end of the age.",
          "He also raised the dead and commanded wind and waves. His works backed up his words, and his own resurrection confirmed who he is.",
        ],
      },
      {
        heading: "One God, not three gods",
        paragraphs: [
          "Christians believe there is one God, eternally Father, Son, and Holy Spirit. That is hard to picture, and no illustration captures it fully. We receive it because Scripture teaches it.",
          "Jesus is not a lesser god or a created being. The Son has always been God.",
        ],
      },
      {
        heading: "What the first Christians did",
        paragraphs: [
          "The earliest believers were Jewish people who held firmly that there is only one God. Yet they prayed to Jesus, sang about him, and baptized in his name.",
          "Paul wrote that one day every knee will bow and every tongue confess that Jesus Christ is Lord (see Philippians 2:10–11). Those words echo what Isaiah said about God himself.",
        ],
      },
      {
        heading: "If you are still unsure",
        paragraphs: [
          "It is fine to take time with this. Read the passages listed here in full, not just the single lines. Notice how Jesus acts and how people respond to him.",
          "Ask God to show you the truth. He is not put off by an honest question.",
        ],
      },
      {
        heading: "Why it matters that he is also human",
        paragraphs: [
          "Jesus ate, slept, suffered, and died. His humanity is real, and his deity is real. That is why he can represent people before God and reveal God to people.",
          "The right response is more than curiosity. It is worship and trust. Read John with a friend or a group, and ask what each chapter shows you about who he is.",
        ],
      },
    ],
  },
  {
    slug: "why-did-jesus-die",
    title: "Why Did Jesus Die?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: ["cross", "crucifixion", "atonement", "sacrifice", "forgiveness", "good friday"],
    intro: "Jesus died on the cross for our sins. His death is the way God forgives guilty people without ignoring justice.",
    answerSummary:
      "Jesus died to take the penalty for our sins, so that guilty people could be forgiven and brought back to God. His death shows both God’s justice and God’s love. Jesus gave his life willingly, and his resurrection three days later showed that his sacrifice was accepted.",
    faq: [
      {
        question: "Couldn’t God just forgive without the cross?",
        answer:
          "Real forgiveness does not pretend evil is nothing. At the cross God dealt with sin justly and showed mercy at the same time, which Romans 3:23–26 explains.",
      },
      {
        question: "Did Jesus choose to die?",
        answer:
          "Yes. He said no one takes his life from him, but he lays it down of his own accord (see John 10:17–18). His death was a gift, not an accident.",
      },
      {
        question: "Why is the day he died called Good Friday?",
        answer:
          "It was a dark day, but what it accomplished was good news. Through his death forgiveness is offered to everyone who trusts him.",
      },
      {
        question: "Did Jesus die for my sins too?",
        answer:
          "The invitation is wide. John 3:16 says whoever believes in him will not perish but have eternal life. Turn to him and trust what he has done.",
      },
    ],
    references: ["Isaiah 53:5–6", "Romans 3:23–26", "Romans 5:8", "1 Peter 2:24", "John 10:17–18"],
    paragraphs: [],
    cta: { label: "Learn About Jesus", href: "/christianity/who-is-jesus" },
    sections: [
      {
        heading: "The problem the cross answers",
        paragraphs: [
          "All people have sinned. Sin is not a small mistake. It separates people from the holy God, and it cannot be paid off by good intentions.",
          "We know this in daily life. Some wrongs cannot be undone by being nicer tomorrow. Before God, that is true of all our sin.",
        ],
      },
      {
        heading: "He died in our place",
        paragraphs: [
          "Centuries before Jesus, Isaiah described a servant who would be pierced for the wrongs of others, with our sin laid on him. The New Testament says Jesus is that servant.",
          "Peter wrote, “He himself bore our sins in his body on the tree” (1 Peter 2:24, WEB). Jesus had no sin of his own. He stood where sinners should have stood.",
        ],
      },
      {
        heading: "He died out of love",
        paragraphs: [
          "Paul writes, “But God commends his own love toward us, in that while we were yet sinners, Christ died for us” (Romans 5:8, WEB).",
          "God did not wait for people to improve. If you doubt whether he loves you, look at the cross.",
        ],
      },
      {
        heading: "What the sacrifices pointed to",
        paragraphs: [
          "In the Old Testament, God’s people offered sacrifices for sin. It showed that sin is serious and that mercy is costly.",
          "Those offerings had to be repeated again and again. When John the Baptist saw Jesus, he called him the Lamb of God who takes away the sin of the world. Jesus offered himself once for all.",
        ],
      },
      {
        heading: "What his death accomplishes",
        paragraphs: [
          "Through the cross, people who trust Jesus are forgiven and declared right with God. They are brought near to him as sons and daughters, no longer as enemies.",
          "The cross also shapes how Christians live. If Jesus forgave us at such a cost, we learn to forgive others and to serve without keeping score.",
        ],
      },
      {
        heading: "The cross is not the end",
        paragraphs: [
          "Jesus was buried and rose again. Forgiveness rests on a finished work, received by faith. You do not add to it. You trust it.",
          "Read Isaiah 53 and then the last chapters of any Gospel. Talk with someone about what you notice, and thank Jesus in prayer.",
        ],
      },
    ],
  },
  {
    slug: "did-jesus-rise-from-the-dead",
    title: "Did Jesus Rise from the Dead?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: ["resurrection", "easter", "empty tomb", "alive", "evidence"],
    intro: "Yes. Jesus rose bodily on the third day. The resurrection is how we know the cross worked and that he is Lord.",
    answerSummary:
      "Yes. The New Testament reports that Jesus was crucified, buried, and raised bodily on the third day. The tomb was found empty, and many witnesses saw him alive, spoke with him, and ate with him. Christians believe the resurrection shows he is Lord and guarantees hope beyond death.",
    faq: [
      {
        question: "Who saw Jesus after he rose?",
        answer:
          "Mary Magdalene and other women, Peter, the twelve, two disciples on the road to Emmaus, James, more than five hundred people at once, and later Paul.",
      },
      {
        question: "Could the disciples have made it up?",
        answer:
          "They gained no wealth or safety from the claim, and many suffered for it. People may die for a mistake, but it is hard to believe they would suffer for a story they knew they invented.",
      },
      {
        question: "Why does the resurrection matter for me?",
        answer:
          "If Jesus is alive, forgiveness is real, death is not the end, and you can know him today. Paul says that without it our faith would be empty (1 Corinthians 15:14).",
      },
    ],
    references: ["Matthew 28:1–10", "Luke 24:1–12", "1 Corinthians 15:3–8", "Romans 1:4"],
    paragraphs: [],
    cta: { label: "Read Luke 24", href: "/bible/luke/24" },
    sections: [
      {
        heading: "What happened on the third day",
        paragraphs: [
          "The Gospels say that women went to the tomb early on Sunday and found the stone rolled away. The body was gone. They were told that Jesus had risen.",
          "His followers did not expect this. Some doubted at first. Thomas said he would not believe unless he saw the wounds, and then he did see them.",
        ],
      },
      {
        heading: "What the witnesses said",
        paragraphs: [
          "Paul passed on what he had received: Christ died for our sins, was buried, was raised on the third day, and appeared to many. He noted that most of the five hundred were still alive, so people could ask them.",
          "Paul himself had opposed Christians before he met the risen Jesus. His life turned around completely.",
        ],
      },
      {
        heading: "More than a metaphor",
        paragraphs: [
          "A resurrection that is only a picture of new beginnings would not match what those witnesses claimed. They said they saw the Lord, touched him, and ate with him.",
          "Romans 1:4 says Jesus was declared to be the Son of God with power by the resurrection from the dead.",
        ],
      },
      {
        heading: "Questions people raise",
        paragraphs: [
          "Some suggest the body was stolen. The disciples were frightened and scattered, and their opponents could have ended the story by producing a body.",
          "Others suggest the witnesses imagined it. But the accounts describe different people, in different places, seeing him, talking with him, and eating with him.",
          "History cannot force anyone to believe. You are invited to weigh the testimony for yourself and to ask God for an open heart.",
        ],
      },
      {
        heading: "A changed group of people",
        paragraphs: [
          "The same friends who hid behind locked doors began to speak openly about Jesus. Something turned their fear into courage, and they said it was seeing him alive.",
          "James, who was part of Jesus’ own family, became a leader among the believers after the risen Jesus appeared to him.",
        ],
      },
      {
        heading: "What it means now",
        paragraphs: [
          "Because Jesus lives, death does not have the last word. He will return, and those who belong to him will receive eternal life.",
          "Read Luke 24 slowly, then talk about it with others. Ask what would change in your week if you lived as though Jesus is alive today.",
        ],
      },
    ],
  },
  {
    slug: "what-is-the-gospel",
    title: "What Is the Gospel?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: ["gospel", "good news", "message", "christ died", "share your faith"],
    intro: "The gospel is the good news that Jesus Christ died for our sins, was buried, and rose again, and that everyone who trusts him is forgiven.",
    answerSummary:
      "The gospel is the good news about Jesus Christ. He died for our sins, was buried, and rose again on the third day. God forgives and gives eternal life to everyone who turns from sin and trusts him. It is a gift of grace, not a reward for good behavior.",
    faq: [
      {
        question: "What is the difference between the gospel and the four Gospels?",
        answer:
          "The gospel is the message about what Jesus has done. Matthew, Mark, Luke, and John are four written accounts, called Gospels, that tell that story.",
      },
      {
        question: "How do I explain the gospel to a friend?",
        answer:
          "Keep it simple: God made us and loves us, we have sinned, Jesus died and rose for us, and we are invited to turn and trust him. Then open John 3 together.",
      },
      {
        question: "Do Christians still need the gospel after they believe?",
        answer:
          "Yes. It is where forgiveness, assurance, and strength to obey keep coming from. Believers never graduate from the good news.",
      },
    ],
    references: ["1 Corinthians 15:1–4", "Romans 1:16", "Romans 3:23", "Mark 1:15", "John 3:16"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Good news, not good advice",
        paragraphs: [
          "Gospel means good news. It is news about what Jesus has done, not a ladder of tasks that earn God’s favor.",
          "Paul gives a short summary: “Christ died for our sins according to the Scriptures, that he was buried, that he was raised on the third day according to the Scriptures” (1 Corinthians 15:3–4, WEB).",
        ],
      },
      {
        heading: "The story in four steps",
        paragraphs: [
          "God made people to know him and live with him. That is where our worth comes from.",
          "All of us have turned away. Romans 3:23 says all have sinned and fall short of God’s glory. Sin separates us from God, and we cannot repair that ourselves.",
          "Jesus, the Son of God, lived without sin, died in our place, and rose from the dead.",
          "Now we are invited to respond. Jesus said, “Repent, and believe in the Good News” (Mark 1:15, WEB).",
        ],
      },
      {
        heading: "What happens when you believe",
        paragraphs: [
          "You are forgiven and made right with God. You receive the Holy Spirit and become part of God’s family. Eternal life begins now and continues beyond death.",
          "This is not because your faith is impressive. It is because Jesus is able to save.",
        ],
      },
      {
        heading: "What the gospel is not",
        paragraphs: [
          "It is not a promise that life will be easy or that you will become rich. It is not a political program or a list of rules.",
          "It is also more than “be a good person.” Good advice tells you what to do. Good news tells you what has been done for you.",
        ],
      },
      {
        heading: "A picture of grace",
        paragraphs: [
          "Jesus told about two men who prayed. One listed his good deeds. The other would not even look up, and asked God to be merciful to him, a sinner. Jesus said the second man went home right with God.",
          "That is still how people come. Empty hands are enough.",
        ],
      },
      {
        heading: "A message to share",
        paragraphs: [
          "Paul said the gospel is the power of God for salvation for everyone who believes (Romans 1:16). Ordinary people can pass it on.",
          "Read Talk Pray groups are learning to share it in plain words: God’s love, our sin, Jesus’ death and resurrection, and the invitation to trust him.",
        ],
      },
    ],
  },
  {
    slug: "how-can-i-be-saved",
    title: "How Can I Be Saved?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: ["how to be saved", "saved", "salvation", "faith", "grace", "born again", "accept jesus", "eternal life"],
    intro: "Salvation is God's gift. It is received through repentance and faith in Jesus Christ, not earned by good works.",
    answerSummary:
      "You are saved by God’s grace through faith in Jesus Christ. Turn from your sin, believe that Jesus died for you and rose again, and confess him as Lord. Salvation is a free gift, not a wage for good works. Then follow him with other believers.",
    faq: [
      {
        question: "Do I have to say a special prayer to be saved?",
        answer:
          "No set words save anyone. God saves those who trust Jesus. A prayer is a natural way to express that trust, as long as it is honest.",
      },
      {
        question: "Is baptism required before God will forgive me?",
        answer:
          "Salvation is received by faith, not earned by any act. Baptism is the obedient, public step Jesus commands for those who believe, so do not put it off.",
      },
      {
        question: "Can good people be saved without Jesus?",
        answer:
          "The Bible says all have sinned, including kind and decent people. That is why everyone needs the same Savior, and why the same mercy is offered to everyone.",
      },
      {
        question: "What if I sin again after I am saved?",
        answer:
          "Christians still stumble. Confess it to God, who is faithful to forgive (1 John 1:9), and keep following. Your standing rests on Christ, not a perfect record.",
      },
      {
        question: "Is it too late for me?",
        answer:
          "If you want to come to Jesus, come. He said, “He who comes to me I will in no way throw out” (John 6:37, WEB).",
      },
    ],
    references: ["Ephesians 2:8–9", "Romans 3:23", "Romans 6:23", "Romans 10:9–13", "John 3:16", "Acts 16:31"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "How to be saved, in short",
        paragraphs: [
          "Admit that you have sinned and need God’s mercy. Believe that Jesus died for your sins and rose again. Turn from your old way and trust him as Lord. Call on him.",
          "A jailer once asked Paul and Silas what he must do to be saved. They answered, “Believe in the Lord Jesus Christ, and you will be saved, you and your household” (Acts 16:31, WEB).",
        ],
      },
      {
        heading: "Why we need saving",
        paragraphs: [
          "Romans 3:23 says all have sinned and fall short of the glory of God. Sin is more than breaking rules. It is living as though God is not God.",
          "Romans 6:23 says the wages of sin is death, but the gift of God is eternal life in Christ Jesus. We have earned one thing. God offers another.",
          "You do not become right with God by trying harder, joining a group, or coming from a Christian family. Those things cannot remove guilt.",
        ],
      },
      {
        heading: "What Jesus did for you",
        paragraphs: [
          "Jesus lived without sin. On the cross he bore the penalty sinners deserve. On the third day he rose from the dead.",
          "That work is finished. Salvation does not depend on you completing it. It depends on trusting the one who did.",
        ],
      },
      {
        heading: "Grace through faith",
        paragraphs: [
          "Paul writes, “for by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast” (Ephesians 2:8–9, WEB).",
          "Grace means undeserved kindness. Faith means relying on Jesus, not merely agreeing that he existed. It is like putting your full weight on a chair instead of only admiring it.",
        ],
      },
      {
        heading: "Turn and trust",
        paragraphs: [
          "Repentance is turning from sin to God. It is not earning forgiveness by feeling bad enough. It is a change of mind that leads to a new direction.",
          "Romans says, “if you will confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved” (Romans 10:9, WEB).",
        ],
      },
      {
        heading: "A prayer you can pray",
        paragraphs: [
          "Father, I have sinned against you, and I cannot fix it myself. I believe Jesus died for my sins and rose again. I turn from my sin and trust him as my Lord. Forgive me, make me new, and teach me to follow you. Amen.",
          "These words are a guide, not a formula. Tell God the truth in your own words if that is easier.",
        ],
      },
      {
        heading: "What salvation is",
        paragraphs: [
          "To be saved is to be rescued. God rescues us from the guilt of sin, from its power over us, and from judgment. He also brings us into his family.",
          "Jesus called it being born again. It is new life that God gives, not a self-improvement plan. “Therefore if anyone is in Christ, he is a new creation” (2 Corinthians 5:17, WEB).",
        ],
      },
      {
        heading: "A man who had nothing to offer",
        paragraphs: [
          "One of the criminals crucified beside Jesus admitted his guilt and asked Jesus to remember him. He had no time to repair his life or earn anything.",
          "Jesus promised that the man would be with him in paradise that very day. Grace reaches people who come with nothing but trust.",
        ],
      },
      {
        heading: "Things that can hold you back",
        paragraphs: [
          "Some people think they have done too much. Others think they are already good enough. Both are looking at themselves instead of at Jesus.",
          "Some want to understand everything first. You can trust Christ while you still have questions. Faith keeps learning.",
          "Some fear what it may cost. Jesus was honest that following him has a cost. He is also worth more than what you give up.",
        ],
      },
      {
        heading: "What to do next",
        paragraphs: [
          "Tell a Christian you trust. Read the Gospel of John. Talk to God every day. Be baptized, as Jesus commanded.",
          "Do not try to grow alone. Join a Bible group where you can read, ask questions, and pray with others, and find a local church that teaches the Bible. These steps do not purchase salvation. They are how a forgiven person lives.",
        ],
      },
    ],
  },
  {
    slug: "what-is-repentance",
    title: "What Is Repentance?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: ["repent", "turn", "confession", "sin"],
    intro: "Repentance is turning from sin to God. It is a change of mind that shows up in a new direction.",
    answerSummary:
      "Repentance means turning from sin and turning to God. It is a change of mind and heart that leads to a change of direction. It is more than feeling sorry. A repentant person agrees with God about sin, trusts Jesus for forgiveness, and begins walking a new way.",
    faq: [
      {
        question: "What is the difference between regret and repentance?",
        answer:
          "Regret is sorry about the results. Repentance is sorry toward God and turns around. Paul contrasts godly sorrow with worldly sorrow in 2 Corinthians 7:10.",
      },
      {
        question: "Do I have to stop sinning completely before God forgives me?",
        answer:
          "No. You come to Jesus as you are, willing to turn. He forgives, and the Holy Spirit helps you change over time.",
      },
      {
        question: "How do I repent of a habit that keeps coming back?",
        answer:
          "Confess it plainly, ask God for help, remove what feeds it, and tell a trusted believer. Keep returning. For some struggles, wise counseling is a good step too.",
      },
    ],
    references: ["Mark 1:15", "Acts 3:19", "Acts 2:38", "2 Corinthians 7:10"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "The first thing Jesus preached",
        paragraphs: [
          "Jesus began his preaching by saying, “The time is fulfilled, and God’s Kingdom is at hand! Repent, and believe in the Good News” (Mark 1:15, WEB).",
          "Peter later told a crowd to repent and turn again so that their sins could be blotted out (Acts 3:19). Repentance is an invitation to come home, not only a warning.",
        ],
      },
      {
        heading: "Turning from and turning to",
        paragraphs: [
          "Sorry feelings are not the whole of it. Repentance agrees with God about sin and turns toward Christ.",
          "Faith and repentance belong together. You turn from trusting yourself and turn to trusting Jesus.",
        ],
      },
      {
        heading: "What it looks like",
        paragraphs: [
          "Zacchaeus met Jesus and began to repay people he had cheated. Change showed up in his wallet.",
          "For you it may mean telling the truth, ending a harmful relationship, asking someone’s forgiveness, or returning what is not yours.",
        ],
      },
      {
        heading: "Why God’s kindness leads us back",
        paragraphs: [
          "Paul says that God’s kindness leads people to repentance (see Romans 2:4). We do not turn because we are sure he will crush us. We turn because he is good.",
          "Think of the son in Jesus’ story who came to his senses, got up, and went home. He expected to be a hired servant. His father welcomed him as a son.",
        ],
      },
      {
        heading: "A simple way to practice it",
        paragraphs: [
          "Name the sin without excuses. Agree with God that it is wrong. Ask for forgiveness through Jesus. Then take one concrete step in the other direction.",
          "If you hurt someone, go to them when it is safe and wise. Say what you did, without blaming them, and ask what would help make it right.",
        ],
      },
      {
        heading: "Repentance and joy",
        paragraphs: [
          "Turning back to God can involve tears, but it does not end there. Peter spoke of times of refreshing from the presence of the Lord.",
          "Jesus said there is joy in heaven over one sinner who repents. You are not coming back to a cold reception.",
          "Secrets lose much of their grip when they are brought into the light with God and with someone trustworthy.",
        ],
      },
      {
        heading: "A life that keeps turning",
        paragraphs: [
          "Christians still sin, and they keep coming back to God for forgiveness and a new start. That is not failure to believe. It is what believers do.",
          "If you are not sure where to begin, pray honestly today. Then read Psalm 51 with someone you trust.",
        ],
      },
    ],
  },
  {
    slug: "can-i-be-sure-i-belong-to-jesus",
    title: "Can I Be Sure I Belong to Jesus?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: ["assurance", "eternal life", "confidence", "security", "doubt"],
    intro: "Yes. Assurance rests on Jesus' promise, not on having a perfect week.",
    answerSummary:
      "Yes. You can be sure because your hope rests on Jesus and his promise, not on your performance. John wrote so believers may know they have eternal life. Trust Christ, listen to his voice, and watch for growing love for God and people. Doubts can be brought to him.",
    faq: [
      {
        question: "What if I don’t feel saved?",
        answer:
          "Feelings rise and fall with sleep, stress, and circumstances. Go back to what God has said. Trust the promise even on flat days.",
      },
      {
        question: "Is doubt a sin?",
        answer:
          "Honest doubt brought to God is not the same as turning away. One man told Jesus, “I believe. Help my unbelief!” (Mark 9:24, WEB), and Jesus helped him.",
      },
      {
        question: "What signs show that my faith is real?",
        answer:
          "A growing love for Jesus and for people, a desire to obey, and grief over sin. These are signs of life, not the price of it.",
      },
    ],
    references: ["John 10:27–29", "1 John 5:11–13", "Romans 8:1", "Romans 8:38–39"],
    paragraphs: [],
    cta: { label: "Read 1 John", href: "/bible/1-john/1" },
    sections: [
      {
        heading: "Jesus holds his people",
        paragraphs: [
          "Jesus said, “My sheep hear my voice, and I know them, and they follow me. I give eternal life to them. They will never perish, and no one will snatch them out of my hand” (John 10:27–28, WEB).",
          "Notice who is doing the holding. Your grip may feel weak. His does not.",
        ],
      },
      {
        heading: "God wants you to know",
        paragraphs: [
          "John explains why he wrote his first letter: “that you may know that you have eternal life” (1 John 5:13, WEB). Assurance is not arrogance when it rests on God’s word.",
          "Romans 8 says there is no condemnation for those who are in Christ Jesus, and that nothing in life or death can separate them from God’s love.",
        ],
      },
      {
        heading: "Assurance is not earned",
        paragraphs: [
          "If your confidence depends on how well you behaved today, it will rise and fall all week. God’s promise does not move like that.",
          "A child in a loving home still makes mistakes and is still a child. When you sin, go to your Father, confess it, and receive his forgiveness.",
        ],
      },
      {
        heading: "The Spirit’s help",
        paragraphs: [
          "Romans says the Holy Spirit helps believers know they are God’s children. He does this as he points us to Christ and teaches us to call God Father.",
          "He works through Scripture, prayer, and other believers who can remind you of what is true when you forget.",
        ],
      },
      {
        heading: "A gentle warning and a kind invitation",
        paragraphs: [
          "The Bible does not encourage anyone to claim Jesus while refusing him. If you are living far from him, hear that as an invitation to come back.",
          "A heart that wants to return should not be afraid. He welcomes those who come.",
        ],
      },
      {
        heading: "A practice for anxious days",
        paragraphs: [
          "Read John 10 or Romans 8 aloud. Put your own name into your prayer and thank Jesus for one thing he has promised.",
          "If worry becomes constant or overwhelming, talk with a church leader and consider a counselor as well. Getting help is not a lack of faith.",
        ],
      },
      {
        heading: "When doubts come",
        paragraphs: [
          "Ask what the doubt is about. Is it a hard question, a hidden sin, grief, or simple tiredness? Each one needs a different kind of care.",
          "A changed love for God and for people is a sign of new life. The foundation is still Christ, not your latest success or failure.",
          "Talk with a mature believer and keep reading 1 John. You do not have to work this out alone.",
        ],
      },
    ],
  },
  {
    slug: "why-get-baptized",
    title: "Why Get Baptized?",
    topic: "New Christians",
    topicSlug: "new-christians",
    keywords: ["baptism", "baptized", "water", "public", "new christian"],
    intro: "Baptism is a public step of faith that shows you are following Jesus. It does not earn salvation.",
    answerSummary:
      "Get baptized because Jesus commands it and because it publicly shows you belong to him. Baptism pictures dying to your old life and rising to a new one with Christ. It does not earn salvation, which is received by faith. It is an obedient and joyful first step.",
    faq: [
      {
        question: "Do I need to understand the whole Bible before I am baptized?",
        answer:
          "No. In Acts, people were baptized soon after they believed. You need to trust Jesus and know what baptism means.",
      },
      {
        question: "What if I am nervous about being baptized in front of people?",
        answer:
          "That is common. The focus is on Jesus, not your performance. Ask a friend or leader to stand with you, and a small gathering is fine.",
      },
      {
        question: "Who can baptize me?",
        answer:
          "Talk with a Bible-believing local church or a group leader you trust. They can explain the step, hear your faith, and help you arrange it.",
      },
    ],
    references: ["Matthew 28:19", "Acts 2:38–41", "Romans 6:3–4", "Colossians 2:12"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Jesus asks us to",
        paragraphs: [
          "Jesus commanded his followers to make disciples and baptize them in the name of the Father and of the Son and of the Holy Spirit.",
          "In the book of Acts, people who believed were baptized. On the day of Pentecost about three thousand received the word and were baptized. It is the ordinary next step after trusting Christ.",
        ],
      },
      {
        heading: "A picture of new life",
        paragraphs: [
          "Going into the water pictures dying with Jesus. Coming up pictures rising to a new life.",
          "It tells the church, and anyone watching, that you belong to him.",
        ],
      },
      {
        heading: "What baptism does not do",
        paragraphs: [
          "Baptism is not the payment for sin. Salvation is God’s gift, received by faith. Baptism is the obedient, public sign of that faith.",
          "So if you have been baptized but never trusted Jesus, start with him. The water alone does not change a heart.",
        ],
      },
      {
        heading: "Jesus was baptized too",
        paragraphs: [
          "Before he began his public work, Jesus was baptized by John in the Jordan River. He had no sin to confess, yet he said it was fitting to do what was right.",
          "When you follow him into the water, you are not copying a religious custom. You are saying that your life is now tied to his.",
        ],
      },
      {
        heading: "What to expect",
        paragraphs: [
          "Practices vary a little. Usually someone asks whether you trust Jesus, you answer, and you are lowered into the water and raised again in the name of the Father, Son, and Holy Spirit.",
          "It can happen in a church baptistry, a lake, a river, or a pool. Bring a change of clothes and a towel.",
          "You may want to share a few sentences about what life was like, how you came to trust Jesus, and what is changing.",
        ],
      },
      {
        heading: "A step of obedience and joy",
        paragraphs: [
          "Jesus said that those who love him keep his commandments. Baptism is one of the first chances to show that love openly.",
          "The people in Acts often received the word with gladness. It is fine to feel nervous and happy at once.",
        ],
      },
      {
        heading: "Taking the step",
        paragraphs: [
          "If you have trusted Jesus and have not been baptized, talk with a believer or a local church about taking this step.",
          "Invite people you love to watch. It can be a simple way to tell them what Jesus has done for you.",
        ],
      },
    ],
  },
  {
    slug: "what-does-baptism-mean",
    title: "What Does Baptism Mean?",
    topic: "New Christians",
    topicSlug: "new-christians",
    keywords: ["meaning", "baptism", "symbol", "identify", "union with christ"],
    intro: "Baptism means you are joined to Jesus in his death and resurrection, and you are saying so in public.",
    answerSummary:
      "Baptism means a believer is united with Jesus in his death and resurrection. Going under the water pictures the old life being buried, and coming up pictures new life. It is also a public confession that you belong to Christ and to his people, the church.",
    faq: [
      {
        question: "Does the water wash away sins?",
        answer:
          "The water is a sign. Forgiveness comes through Jesus and is received by faith. Baptism points to the cleansing that he provides.",
      },
      {
        question: "What does “baptize” mean?",
        answer:
          "The word comes from a Greek term meaning to dip or immerse. That helps explain the picture of burial and rising.",
      },
      {
        question: "What happens after I am baptized?",
        answer:
          "You keep learning to follow Jesus. Read the Bible, pray, gather with a church, share the Lord’s Supper, and help others do the same.",
      },
    ],
    references: ["Romans 6:3–4", "Galatians 3:27", "Acts 8:36–38"],
    paragraphs: [],
    cta: { label: "Read Romans 6", href: "/bible/romans/6" },
    sections: [
      {
        heading: "United with Christ",
        paragraphs: [
          "Paul says that those who are baptized into Christ are baptized into his death, so that they might walk in newness of life. The water is a picture of that union.",
          "Galatians 3:27 says those who were baptized into Christ have put on Christ, like putting on new clothes.",
        ],
      },
      {
        heading: "A public confession",
        paragraphs: [
          "The person being baptized is identifying with Jesus in front of other people. It is a way of saying, “I am his.”",
          "In some places that is costly. Believers around the world still take this step with courage.",
        ],
      },
      {
        heading: "A burial and a rising",
        paragraphs: [
          "Romans 6 explains that just as Christ was raised from the dead, believers are to walk in a new way of life. Your old master, sin, no longer has the right to rule you.",
          "That does not mean you will never struggle. It means you have a new identity to live from. When temptation comes, you can remember whose you are.",
        ],
      },
      {
        heading: "Cleansing and belonging",
        paragraphs: [
          "Water naturally speaks of washing. In Acts, Ananias told Saul to be baptized and wash away his sins, calling on the name of the Lord. The cleansing comes from the Lord he calls on.",
          "Paul also says that by one Spirit believers are baptized into one body. People from different backgrounds become one family in Christ.",
        ],
      },
      {
        heading: "Remembering your baptism",
        paragraphs: [
          "You are baptized once, but its meaning stays with you. Think back to it when you feel guilty, forgotten, or pulled toward old habits.",
          "If you have watched someone else be baptized, use the moment to encourage them and to renew your own gratitude.",
        ],
      },
      {
        heading: "Explaining it to a friend",
        paragraphs: [
          "You might say it like this: Jesus died and rose for me. I am going under the water and coming up to show that my old life is over and my new life belongs to him.",
          "Keep it that plain. Your friend may have questions, and those can be a good reason to open the Gospel of John together.",
        ],
      },
      {
        heading: "Joined to a family",
        paragraphs: [
          "The meaning is personal, but it is not private. Baptism puts a believer into the visible story of the church.",
          "A man from Ethiopia heard the good news about Jesus while reading Isaiah, saw water, and asked to be baptized (Acts 8:36). Read that story with a friend and talk about what moved him.",
        ],
      },
    ],
  },
  {
    slug: "who-should-be-baptized",
    title: "Who Should Be Baptized?",
    topic: "New Christians",
    topicSlug: "new-christians",
    keywords: ["believer", "baptism", "new christian", "when", "candidate"],
    intro: "Baptism is for a person who has personally trusted Jesus. In the New Testament, belief comes first.",
    answerSummary:
      "Anyone who has personally turned from sin and trusted Jesus should be baptized. In the New Testament, people heard the good news, believed, and then were baptized. You do not need a perfect record or deep Bible knowledge. You need real faith and a willingness to follow him.",
    faq: [
      {
        question: "I was baptized as a baby. Should I be baptized now?",
        answer:
          "Christians differ on this. In the New Testament, baptism follows personal faith. Read the passages in Acts, pray, and talk with a trusted pastor or church leader.",
      },
      {
        question: "Can children be baptized?",
        answer:
          "A child who understands the gospel and truly trusts Jesus can follow him. Parents and church leaders can listen carefully and help the child without pressure.",
      },
      {
        question: "Should I be baptized again if I drifted from God?",
        answer:
          "If you believed when you were baptized, coming back usually means repenting and resuming the walk, not repeating baptism. Talk it through with a church leader.",
      },
    ],
    references: ["Acts 2:41", "Acts 8:12", "Acts 16:31–33", "Matthew 28:19"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "The pattern in Acts",
        paragraphs: [
          "On the day of Pentecost, those who received the word were baptized. In Samaria, people believed and were baptized.",
          "The same pattern appears with the Philippian jailer and his household after they heard the word of the Lord.",
        ],
      },
      {
        heading: "Faith comes first",
        paragraphs: [
          "A ceremony cannot replace faith. Baptism announces a faith that is already there.",
          "So the question is not whether you are good enough. It is whether you are trusting Jesus.",
        ],
      },
      {
        heading: "What faith looks like",
        paragraphs: [
          "Believing is more than knowing the story. It is trusting Jesus to forgive you and accepting him as Lord.",
          "A person ready for baptism can usually explain in simple words who Jesus is, what he did, and why they are trusting him. It does not need to sound polished.",
        ],
      },
      {
        heading: "Common reasons people delay",
        paragraphs: [
          "Some are afraid of water or of crowds. Talk about it. A leader can help with practical arrangements and go at a calm pace.",
          "Some worry about how family will react. Pray, seek wise counsel, and consider your safety. Jesus sees the courage it takes.",
          "Some feel they need to conquer every habit first. Baptism is a beginning of discipleship, not a graduation from it.",
        ],
      },
      {
        heading: "A conversation to have",
        paragraphs: [
          "Read Acts 2 and Acts 8 with a mature believer. Ask your questions out loud. Then agree on a next step and pray about it together.",
          "If you are a parent asking for a child, listen to how they describe Jesus in their own words, and keep the door open without rushing.",
        ],
      },
      {
        heading: "If you are still deciding about Jesus",
        paragraphs: [
          "You do not need to hurry into the water to be welcome. Keep reading, keep asking, and count the cost honestly.",
          "When you are ready to trust him, say so to God and to a believer you know. Then baptism becomes a natural and glad next step.",
        ],
      },
      {
        heading: "Do not wait to be perfect",
        paragraphs: [
          "If you trust Jesus, you should be baptized. Do not wait for a perfect record. Nobody has one.",
          "Speak with a Bible-believing church or with the leader of a group you trust, and take the step Jesus commanded.",
        ],
      },
    ],
  },
  {
    slug: "why-read-the-bible",
    title: "Why Read the Bible?",
    topic: "The Bible",
    topicSlug: "the-bible",
    keywords: ["scripture", "word of god", "bible", "reading", "authority"],
    intro: "The Bible is God's Word and the authority for faith, doctrine, and Christian living.",
    answerSummary:
      "Read the Bible because it is God’s Word. It shows who God is, what Jesus has done, and how to follow him. Scripture teaches, corrects, comforts, and equips us for good work. Reading it regularly, especially with others, helps your faith grow and guides everyday decisions.",
    faq: [
      {
        question: "How much should I read each day?",
        answer:
          "Start with one chapter or even a few verses. Reading a little with attention is better than racing through many pages.",
      },
      {
        question: "What if I find the Bible boring or confusing?",
        answer:
          "Begin with a story-filled book like Mark or John, use a clear translation, and read with someone. Questions are part of learning.",
      },
      {
        question: "Which translation should I use?",
        answer:
          "Choose a faithful translation you can understand. The World English Bible and the King James Version are free to read; the WEB uses more modern English.",
      },
    ],
    references: ["2 Timothy 3:16–17", "Psalm 119:105", "Romans 15:4", "James 1:22"],
    paragraphs: [],
    cta: { label: "Read the Gospel of John", href: "/bible/john/1" },
    sections: [
      {
        heading: "God speaks through it",
        paragraphs: [
          "Paul writes, “Every Scripture is God-breathed and profitable for teaching, for reproof, for correction, and for instruction in righteousness” (2 Timothy 3:16, WEB).",
          "Reading the Bible is how a person hears who God is, what Jesus has done, and how to follow him.",
        ],
      },
      {
        heading: "It gives light",
        paragraphs: [
          "Psalm 119:105 says, “Thy word is a lamp unto my feet, and a light unto my path” (KJV). A lamp helps you take the next step, even when you cannot see the whole road.",
          "Romans 15:4 adds that what was written before was written for our learning, so that we might have hope.",
        ],
      },
      {
        heading: "To meet Jesus",
        paragraphs: [
          "Jesus said the Scriptures testify about him. The goal of reading is more than collecting information. It is knowing the Lord the Bible points to.",
          "As you read the Gospels, you see how he speaks to the proud, the ashamed, the grieving, and the curious. You may find yourself in one of them.",
        ],
      },
      {
        heading: "To know what is true",
        paragraphs: [
          "We hear many voices about what matters and who we are. Scripture gives a steady standard to test them by.",
          "The people of Berea checked even an apostle’s message against the Scriptures. That is a healthy habit for listening to any teacher today.",
        ],
      },
      {
        heading: "To find strength and hope",
        paragraphs: [
          "The Bible does not only correct. It comforts. The Psalms give words to sorrow, and the promises of God give something firm to hold.",
          "Verses you read on an ordinary day often come back to mind on a hard one.",
        ],
      },
      {
        heading: "Start today",
        paragraphs: [
          "You do not have to understand everything for reading to do you good. Open the Gospel of John and read the first chapter.",
          "Pray a short prayer for help, notice one thing about Jesus, and tell a friend about it. Then come back tomorrow.",
        ],
      },
      {
        heading: "It is meant to be lived",
        paragraphs: [
          "James says, “But be doers of the word, and not only hearers” (James 1:22, WEB). Each time you read, look for one thing to believe, thank God for, or do.",
          "Read Talk Pray starts here on purpose. Open a chapter, talk about what it says, and pray. That is a simple way to let Scripture lead.",
        ],
      },
    ],
  },
  {
    slug: "where-should-i-start-reading-the-bible",
    title: "Where Should I Start Reading the Bible?",
    topic: "The Bible",
    topicSlug: "the-bible",
    keywords: ["start", "bible", "john", "beginner", "gospel", "reading plan", "new to the bible"],
    intro: "Start with the Gospel of John. Read one chapter at a time and ask what it says, what it means, and what you should do.",
    answerSummary:
      "Start with the Gospel of John, which introduces Jesus clearly and explains how to have life in him. Read one chapter a day. Then read Mark or Luke, followed by Acts and Romans. Add a Psalm when you want help praying. Reading with a friend makes it easier.",
    faq: [
      {
        question: "Should I read the Bible from the beginning to the end?",
        answer:
          "You can later, and it is worth doing. For a first read, begin with Jesus so the rest of the story has a clear center.",
      },
      {
        question: "Should I start with the Old Testament or the New Testament?",
        answer:
          "Start in the New Testament with John. Then go back to Genesis and Exodus, which explain much of what Jesus and his followers talk about.",
      },
      {
        question: "What should I read when I am anxious or discouraged?",
        answer:
          "Try Psalm 23, Psalm 42, Matthew 6:25–34, Romans 8, and Philippians 4:4–9. Read slowly and turn the words into prayer.",
      },
      {
        question: "How long does it take to read the Gospel of John?",
        answer:
          "John has 21 chapters. At one chapter a day you can finish in three weeks.",
      },
    ],
    references: ["John 20:31", "Luke 24:27", "Psalm 1:1–2", "Acts 1:8"],
    paragraphs: [],
    cta: { label: "Read John 1", href: "/bible/john/1" },
    sections: [
      {
        heading: "Why start with John",
        paragraphs: [
          "John tells you why he wrote: “that you may believe that Jesus is the Christ, the Son of God, and that believing you may have life in his name” (John 20:31, WEB).",
          "It is a clear front door. You will meet Jesus talking with a religious leader, a woman at a well, a man born blind, and grieving friends. Most chapters stand well on their own.",
        ],
      },
      {
        heading: "A simple first reading path",
        paragraphs: [
          "Weeks one to three: read John, one chapter a day. Mark is a good second book because it is short and moves quickly.",
          "Next read Luke, then Acts. Luke wrote both, and Acts shows what happened after Jesus rose and sent out his followers with the Holy Spirit.",
          "After that, try Philippians, Ephesians, and Romans. These letters explain what Jesus’ death and resurrection mean for daily life.",
        ],
      },
      {
        heading: "Then explore the whole story",
        paragraphs: [
          "Genesis shows creation, the entrance of sin, and God’s promise to Abraham. Exodus shows God rescuing his people. Isaiah looks ahead to the servant who would suffer for others.",
          "Keep a Psalm or a Proverb beside your reading. The Psalms teach us how to pray honestly. Proverbs offers practical wisdom.",
          "The whole Bible matters. Jesus showed his friends how Moses and the prophets pointed to him (Luke 24:27).",
        ],
      },
      {
        heading: "How to read a chapter",
        paragraphs: [
          "First, ask God to help you understand. Read the chapter once without stopping.",
          "Read it again and ask: What does this show about God? What does it show about people? Is there something to believe, obey, or thank God for?",
          "Write down one sentence and one question. Pray about them before you close the book.",
        ],
      },
      {
        heading: "When you get stuck",
        paragraphs: [
          "You will meet names, places, and customs that are unfamiliar. That is normal. Note your question and keep going. Later chapters often answer it.",
          "If you miss a few days, do not start over. Pick up where you left off. The goal is to know God, not to keep a streak.",
        ],
      },
      {
        heading: "What you need to begin",
        paragraphs: [
          "You need a Bible you can understand and a few quiet minutes. You can read a print copy or a free public-domain translation online, such as the World English Bible.",
          "You do not need a long plan, special tools, or background knowledge. A notebook is helpful but optional.",
        ],
      },
      {
        heading: "Your first seven days",
        paragraphs: [
          "Day one, John 1: Jesus is introduced. Day two, John 2: a wedding and the temple. Day three, John 3: new birth. Day four, John 4: a conversation at a well.",
          "Day five, John 5: Jesus’ authority. Day six, John 6: the bread of life. Day seven, John 7: people disagree about who he is.",
          "At the end of the week, ask what you have learned about Jesus and what question you still have. Bring both to God and to a friend.",
        ],
      },
      {
        heading: "Starting points for special questions",
        paragraphs: [
          "If you want to know how Christians live, try James or Ephesians. If you feel guilty, read Luke 15 and Romans 8. If you are grieving, sit with the Psalms and John 11.",
          "These are good side trips. Come back to your main book afterward so you keep hearing the whole message.",
        ],
      },
      {
        heading: "If you have started before and stopped",
        paragraphs: [
          "Many people begin at Genesis, reach long lists or laws, and give up. That does not mean the Bible is not for you.",
          "Begin again with John and keep the portion small. Ask one friend to read the same chapter and send you one thought each day. Having someone waiting to talk about it makes a real difference.",
          "When you finish, celebrate it. Then choose your next book together.",
        ],
      },
      {
        heading: "Read it with someone",
        paragraphs: [
          "A group helps. You do not have to understand every verse alone. Read with someone, talk about the passage, and pray before you leave.",
          "Find a Read Talk Pray group near you, or invite a friend to read John with you this week. If it grows, you can start a group.",
        ],
      },
    ],
  },
  {
    slug: "is-the-bible-trustworthy",
    title: "Is the Bible Trustworthy?",
    topic: "The Bible",
    topicSlug: "the-bible",
    keywords: ["inspiration", "bible", "truth", "authority", "reliable", "manuscripts", "apologetics"],
    intro: "Christians receive the Bible as God's Word. It is the authority for what we believe and how we live.",
    answerSummary:
      "Yes. Christians trust the Bible as God’s inspired Word, written by people carried along by the Holy Spirit. Jesus treated Scripture as true and authoritative. Its books are preserved in many ancient manuscripts, and its message centers on real events, especially the death and resurrection of Jesus.",
    faq: [
      {
        question: "Hasn’t the Bible been changed over the centuries?",
        answer:
          "Scholars compare thousands of ancient copies. Most differences are small, such as spelling or word order, and good modern Bibles note the significant ones in footnotes.",
      },
      {
        question: "Who wrote the Bible?",
        answer:
          "About forty human writers, including shepherds, kings, prophets, a doctor, and fishermen, over many centuries. Christians believe God guided what they wrote.",
      },
      {
        question: "What about passages that seem to disagree?",
        answer:
          "Read the context, note the kind of writing, and compare accounts patiently. Many difficulties become clearer with study. It is fine to hold a question while you keep learning.",
      },
    ],
    references: ["2 Timothy 3:16–17", "2 Peter 1:20–21", "Matthew 4:4", "Luke 1:1–4"],
    paragraphs: [],
    cta: { label: "Read Luke 1", href: "/bible/luke/1" },
    sections: [
      {
        heading: "What the Bible says about itself",
        paragraphs: [
          "Peter says no prophecy of Scripture came from someone’s private interpretation. People spoke from God as they were moved by the Holy Spirit.",
          "Paul calls every Scripture God-breathed. God used real writers with their own voices, and he spoke through them.",
        ],
      },
      {
        heading: "How Jesus treated Scripture",
        paragraphs: [
          "Jesus treated Scripture as the Word people live by. He answered temptation with what is written, saying that man shall not live by bread alone, but by every word that comes from God (Matthew 4:4).",
          "His followers do the same. Trusting Jesus and taking his view of Scripture seriously belong together.",
        ],
      },
      {
        heading: "Rooted in history",
        paragraphs: [
          "Luke says he carefully investigated the accounts of eyewitnesses before writing (Luke 1:1–4). The Bible names rulers, towns, and dates that can be studied.",
          "The Dead Sea Scrolls, found in the twentieth century, include copies of Old Testament books about a thousand years older than the Hebrew copies known before. They show how carefully the text was handed down.",
        ],
      },
      {
        heading: "One story from many writers",
        paragraphs: [
          "The Bible was written across many centuries, in different places and languages. Yet it tells a connected story of creation, sin, rescue, and restoration that centers on Jesus.",
          "Its writers also include their own heroes’ failures. Abraham lies, David sins badly, and Peter denies Jesus. They did not polish the story to make themselves look good.",
        ],
      },
      {
        heading: "Testing it for yourself",
        paragraphs: [
          "Evidence from history and manuscripts can remove obstacles, but it does not replace listening. Read a Gospel with an open mind and see what you find.",
          "Jesus said that anyone who is willing to do God’s will would come to know whether his teaching is from God (see John 7:17).",
        ],
      },
      {
        heading: "Where the question really leads",
        paragraphs: [
          "For many people, the deeper question is whether Jesus can be trusted. The Gospels invite you to meet him and decide.",
          "Read with someone who will let you voice doubts without being brushed off. Honest study has nothing to fear from honest questions.",
        ],
      },
      {
        heading: "Trust that keeps learning",
        paragraphs: [
          "Trusting the Bible does not mean you will understand every line on the first reading. It means you come to it as God’s Word, ready to believe and obey what it says.",
          "Bring your hard questions. Read the passage in context and talk it over with others.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-pray",
    title: "How Do I Pray?",
    topic: "Prayer",
    topicSlug: "prayer",
    keywords: ["prayer", "pray", "how to pray", "talk to god", "talking to god", "lords prayer", "ask"],
    image: "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/readtalkpray/how%20to%20pray.png",
    intro: "Prayer is talking honestly with God. You do not need special language. You need a willing heart and the truth.",
    answerSummary:
      "Pray by talking honestly with God as your Father. Thank him, praise him, confess your sin, and ask for what you and others need. Jesus gave the Lord’s Prayer as a pattern. You do not need special words or a special place. Start with a few sincere sentences.",
    faq: [
      {
        question: "Why do Christians pray “in Jesus’ name”?",
        answer:
          "Jesus is the one who brings us to the Father. Praying in his name means coming on the basis of what he has done and asking what fits his character. It is not a magic phrase.",
      },
      {
        question: "How long should I pray?",
        answer:
          "There is no required length. Five honest minutes is a good start. Add short prayers during the day as needs come up.",
      },
      {
        question: "What if my mind keeps wandering?",
        answer:
          "Gently come back. Try praying out loud, writing your prayer, taking a walk, or praying through a psalm one line at a time.",
      },
      {
        question: "Can I pray if I have not decided what I believe?",
        answer:
          "Yes. Tell God that. Ask him to show you who Jesus is, and then read one of the Gospels with an open heart.",
      },
      {
        question: "Do I have to close my eyes or kneel?",
        answer:
          "No. People in the Bible prayed standing, kneeling, lying down, and looking up. Choose whatever helps you pay attention.",
      },
    ],
    references: ["Matthew 6:9–13", "Luke 11:1", "Philippians 4:6–7", "1 Thessalonians 5:17", "Romans 8:26"],
    paragraphs: [],
    cta: { label: "Read Matthew 6", href: "/bible/matthew/6" },
    sections: [
      {
        heading: "Talk to God as Father",
        paragraphs: [
          "Jesus taught his disciples to begin, “Our Father in heaven” (Matthew 6:9, WEB). That is close and respectful at the same time. You are speaking to the holy God, and in Christ you are invited to come as a child.",
          "You can pray out loud or quietly, kneeling or walking. The posture is less important than the honesty.",
          "Jesus also warned against praying to impress people. He told his followers to find a quiet place and speak to their Father, who sees in secret.",
        ],
      },
      {
        heading: "Learn from the Lord’s Prayer",
        paragraphs: [
          "One of the disciples asked, “Lord, teach us to pray” (Luke 11:1, WEB). You can ask him the same thing.",
          "The Lord’s Prayer walks through worship, God’s will, daily needs, forgiveness, and protection. Use it as a guide, and put the requests in your own words.",
          "For example: Father, you are holy. Let your will be done in my home today. Give us what we need. Forgive me, and help me forgive. Keep me from temptation.",
        ],
      },
      {
        heading: "A simple pattern",
        paragraphs: [
          "Praise: tell God what is true about him. Thank: name specific gifts from today. Confess: say plainly where you have sinned. Ask: bring your needs and the needs of others.",
          "Then listen. God speaks clearly in Scripture, so read a few verses and let them shape what you pray next. Trust his wisdom with what you asked.",
        ],
      },
      {
        heading: "When you do not know what to say",
        paragraphs: [
          "Paul says the Spirit helps us in our weakness when we do not know how to pray as we ought. A sigh can be a prayer if it is aimed at God.",
          "The Psalms give words for joy, fear, anger, guilt, and grief. Read one aloud and make it your own.",
          "Scripture also says, “Pray without ceasing” (1 Thessalonians 5:17, WEB). Prayer belongs in ordinary hours, not only in emergencies.",
        ],
      },
      {
        heading: "When you are anxious",
        paragraphs: [
          "Philippians tells anxious people to bring their requests to God with thanksgiving. The promise is that God’s peace will guard their hearts and thoughts in Christ Jesus.",
          "That peace is promised alongside the asking, not only after every problem is solved. Ongoing anxiety is also a good reason to seek wise help from others, including a counselor or doctor.",
        ],
      },
      {
        heading: "A short prayer you can use",
        paragraphs: [
          "Father, thank you for hearing me. I worship you as the God who made me and who sent Jesus. Forgive me for the ways I have turned from you. I need your help today, and I ask you to care for the people I love. Teach me to trust your will. Amen.",
          "Pray that, or pray something truer to your own day.",
        ],
      },
      {
        heading: "Why we can come at all",
        paragraphs: [
          "Sin separates people from God. Jesus died and rose to bring us back. That is why Christians come to the Father with confidence instead of fear.",
          "You do not have to earn a hearing with a good week. If you have sinned, say so and come anyway.",
        ],
      },
      {
        heading: "How Jesus prayed",
        paragraphs: [
          "Jesus often went to quiet places early in the morning or late at night. If he made time to pray, we can learn to do the same.",
          "He thanked the Father for food, prayed before big decisions, prayed for his friends, and prayed honestly in deep distress in the garden.",
        ],
      },
      {
        heading: "Make it a daily habit",
        paragraphs: [
          "Pick a moment you already have, such as your first cup of coffee, a commute, or bedtime. Start with five minutes.",
          "Keep a short list of people to pray for and spread them across the week. Note answers when you see them.",
        ],
      },
      {
        heading: "Pray with other people",
        paragraphs: [
          "Praying aloud with others can feel awkward at first. One sentence is enough. No one is grading you.",
          "In a Read Talk Pray group, people read the Bible, talk about it, and pray for one another. Find a group, or invite a friend to pray with you this week.",
        ],
      },
    ],
  },
  {
    slug: "what-does-it-mean-to-follow-jesus",
    title: "What Does It Mean to Follow Jesus?",
    topic: "Christian Living",
    topicSlug: "christian-living",
    keywords: ["disciple", "obedience", "lordship", "follow", "discipleship"],
    intro: "Following Jesus means trusting him as Savior and Lord and learning to obey him day by day.",
    answerSummary:
      "Following Jesus means trusting him as Savior and obeying him as Lord in everyday life. A follower, or disciple, learns his words, turns from sin, loves God and people, and helps others follow too. It costs self-rule, but it leads to real life with him.",
    faq: [
      {
        question: "Is a disciple different from a Christian?",
        answer:
          "In the book of Acts, the disciples were the people called Christians. Following is not an advanced level for a few. It is the Christian life.",
      },
      {
        question: "What does it mean to take up your cross?",
        answer:
          "It means putting Jesus first even when it costs comfort, reputation, or your own plans. It is not simply putting up with everyday annoyances.",
      },
      {
        question: "What happens when I fail to follow well?",
        answer:
          "Return to him. Peter denied Jesus three times, and Jesus restored him and gave him work to do.",
      },
    ],
    references: ["Luke 9:23", "John 14:15", "John 13:34–35", "Matthew 28:18–20"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "The invitation",
        paragraphs: [
          "Jesus said, “If anyone desires to come after me, let him deny himself, take up his cross, and follow me” (Luke 9:23, WEB). Luke records that this is a daily choice.",
          "Following costs comfort and self-rule. It also brings you close to the one who gave his life for you.",
        ],
      },
      {
        heading: "Love that obeys",
        paragraphs: [
          "Jesus said, “If you love me, keep my commandments” (John 14:15, WEB). Obedience is not how we earn him. It is how we walk with him.",
          "He also said people would recognize his disciples by their love for one another (John 13:34–35).",
        ],
      },
      {
        heading: "Everyday practice",
        paragraphs: [
          "Read a part of the Gospels and ask what Jesus is teaching. Choose one thing to obey this week, such as forgiving someone, telling the truth, or serving a neighbor.",
          "Pray for help. The Holy Spirit gives the strength to live this way.",
        ],
      },
      {
        heading: "From fishing nets to a new life",
        paragraphs: [
          "When Jesus called Peter and Andrew, he said, “Follow me,” and promised to make them fishers of people. They learned by being with him, watching him, and trying what he taught.",
          "We follow him today through his words in Scripture, by the help of the Spirit, and alongside other believers.",
        ],
      },
      {
        heading: "Following in ordinary places",
        paragraphs: [
          "At home it may mean patience and apology. At work it may mean honesty when a shortcut is available. Online it may mean refusing to mock people.",
          "With money and time, it means asking what Jesus wants and not only what you want.",
        ],
      },
      {
        heading: "Grace for the road",
        paragraphs: [
          "The first disciples argued, doubted, and ran away. Jesus kept teaching them.",
          "He is patient with learners. Progress matters more than looking impressive.",
        ],
      },
      {
        heading: "Where to begin this week",
        paragraphs: [
          "Pick one Gospel and read a short section each day. After each one, ask: what is Jesus showing me, and what is one thing I can do about it?",
          "Share your answer with a friend or your group. Following grows stronger when someone walks beside you.",
        ],
      },
      {
        heading: "Helping others follow",
        paragraphs: [
          "Jesus also sends his followers to make disciples. Following includes helping someone else learn to read, talk, and pray.",
          "You do not have to be an expert. Invite one person to read a chapter with you.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-grow-as-a-christian",
    title: "How Do I Grow as a Christian?",
    topic: "Christian Living",
    topicSlug: "christian-living",
    keywords: ["growth", "discipleship", "holy spirit", "habits", "spiritual growth"],
    intro: "The Holy Spirit grows believers through the Bible, prayer, and the people of God. Growth is real, and it is not instant.",
    answerSummary:
      "You grow as a Christian as the Holy Spirit works through simple habits: reading the Bible, praying, meeting with other believers, obeying what you learn, and serving people. Growth is gradual. Look for more love, joy, peace, patience, and self-control over time, not instant perfection.",
    faq: [
      {
        question: "What should a new Christian do first?",
        answer:
          "Read the Gospel of John, talk to God daily, be baptized, and find a group and a local church where people can help you.",
      },
      {
        question: "Why do I feel stuck?",
        answer:
          "Seasons of slow growth are normal. Check for hidden sin, exhaustion, or isolation. Ask God for help and invite a trusted believer to walk with you.",
      },
      {
        question: "Who is the Holy Spirit and how does he help?",
        answer:
          "The Holy Spirit is God, living in believers. He helps them understand Scripture, pray, turn from sin, and become more like Jesus.",
      },
    ],
    references: ["2 Peter 3:18", "Galatians 5:22–23", "Colossians 3:16", "Hebrews 10:24–25"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Growth is expected",
        paragraphs: [
          "Peter tells Christians to grow in the grace and knowledge of our Lord and Savior Jesus Christ. Like a child or a tree, growth can be hard to see day by day.",
          "Look back over months. Are you quicker to forgive? Slower to lash out? More willing to tell God the truth?",
        ],
      },
      {
        heading: "The Spirit does the growing",
        paragraphs: [
          "The Spirit produces love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Those are his fruit, not a costume we put on.",
          "Effort still matters. We make room for his work and we do what he shows us.",
        ],
      },
      {
        heading: "Simple habits",
        paragraphs: [
          "Read a passage. Talk about it with someone. Pray. Do not give up meeting together. A Bible group is one clear way to do all four.",
          "Colossians says, “Let the word of Christ dwell in you richly” (Colossians 3:16, WEB). Start small and stay steady.",
        ],
      },
      {
        heading: "Stay connected to Jesus",
        paragraphs: [
          "Jesus described himself as a vine and his followers as branches. A branch bears fruit by staying connected, not by straining on its own.",
          "Reading, prayer, and obedience are ways of staying close to him. They are not points to collect.",
        ],
      },
      {
        heading: "Growth through hard things",
        paragraphs: [
          "James says trials can produce endurance. God does not call pain good in itself, yet he can use it to deepen trust.",
          "In hard seasons, shrink the goal if you need to. A psalm, a short prayer, and one honest friend can keep you going.",
        ],
      },
      {
        heading: "A weekly rhythm to try",
        paragraphs: [
          "Read a chapter on five days. Pray each day. Meet once with a group or a church. Serve or encourage one person.",
          "After a month, ask what is helping and what needs to change. Adjust the plan without giving up.",
        ],
      },
      {
        heading: "Be patient with the process",
        paragraphs: [
          "A farmer cannot pull on a plant to make it taller. He waters, weeds, and waits.",
          "Do not compare your beginning with someone else’s many years. Thank God for small changes, and keep asking him for more of his life in yours.",
        ],
      },
      {
        heading: "Serve someone",
        paragraphs: [
          "Faith grows when it is used. Encourage a friend, help a neighbor, or share what you read this week.",
          "If you have been in a group for a while, ask whether God may be calling you to help start a new one.",
        ],
      },
    ],
  },
  {
    slug: "what-is-the-church",
    title: "What Is the Church?",
    topic: "Finding a Church",
    topicSlug: "finding-a-church",
    keywords: ["church", "body of christ", "gathering", "local church", "congregation"],
    intro: "The church is the body of Christ. It is people, not a building.",
    answerSummary:
      "The church is the people who belong to Jesus, called the body of Christ. It includes every believer everywhere and shows up in local gatherings. Those gatherings read Scripture, pray, worship, baptize, share the Lord’s Supper, care for one another, and make disciples. It is not a building.",
    faq: [
      {
        question: "Can I be a Christian without going to church?",
        answer:
          "Salvation comes through faith in Jesus, not attendance. But the New Testament expects believers to gather, and isolation leaves you without care, teaching, and encouragement.",
      },
      {
        question: "Who leads a church?",
        answer:
          "Christ is the head. The New Testament describes elders, also called overseers or pastors, and deacons who serve. They are to have proven character and stay accountable.",
      },
      {
        question: "Why are there so many kinds of churches?",
        answer:
          "Christians differ on some questions of practice and organization. Look for the essentials: the Bible as God’s Word, Jesus as Lord, and salvation by grace through faith.",
      },
      {
        question: "Is a home Bible group a church?",
        answer:
          "Early believers often met in homes. A group can be a real expression of Christian community, but it should not cut itself off from the care, baptism, and communion of a healthy church.",
      },
    ],
    references: ["Matthew 16:18", "Acts 2:42–47", "1 Corinthians 12:12–27", "Ephesians 1:22–23", "Matthew 18:20"],
    paragraphs: [],
    cta: { label: "How to find a church", href: "/christianity/how-to-find-a-church" },
    sections: [
      {
        heading: "People, not a building",
        paragraphs: [
          "The Greek word translated “church” means a gathered assembly. In the New Testament it refers to people who have been called to Jesus.",
          "Jesus said, “on this rock I will build my assembly, and the gates of Hades will not prevail against it” (Matthew 16:18, WEB). The church belongs to him, and he is the one building it.",
        ],
      },
      {
        heading: "The body of Christ",
        paragraphs: [
          "Paul writes, “Now you are the body of Christ, and members individually” (1 Corinthians 12:27, WEB). A body has many parts with different jobs.",
          "The eye cannot tell the hand it is not needed. Quiet people and visible people both matter. Every believer has something to give and something to receive.",
          "Christ is the head of this body. No pastor, founder, or movement takes his place.",
        ],
      },
      {
        heading: "What the first church did",
        paragraphs: [
          "Acts says, “They continued steadfastly in the apostles’ teaching and fellowship, in the breaking of bread, and prayer” (Acts 2:42, WEB).",
          "They met in the temple courts and in homes. They shared with those in need. They ate together with gladness, and more people came to faith.",
        ],
      },
      {
        heading: "What a church does today",
        paragraphs: [
          "A church teaches the Bible, worships God, and prays. It baptizes new believers and shares the Lord’s Supper to remember Jesus’ death until he comes.",
          "It cares for the sick, the lonely, and the poor. It lovingly corrects, forgives, and restores. It shares the good news and sends people out.",
        ],
      },
      {
        heading: "Local and worldwide",
        paragraphs: [
          "There is one church across every nation and century. You experience it up close in a local gathering, where people know your name.",
          "No local church is perfect, because it is made of forgiven sinners. The New Testament letters were often written to churches with real problems, and they were still called God’s people.",
        ],
      },
      {
        heading: "Pictures the Bible uses",
        paragraphs: [
          "Scripture calls the church a body, a family, a building made of living stones, and a bride loved by Christ. Each picture adds something.",
          "A family means you have brothers and sisters. Living stones mean God is building something together that one stone cannot be alone. The bride shows how much Jesus loves his people.",
        ],
      },
      {
        heading: "Why the church matters to Jesus",
        paragraphs: [
          "Paul says Christ loved the church and gave himself up for her. To care about Jesus is to care about the people he died for.",
          "He also prayed that his followers would be one, so that the world would believe. How believers treat each other is part of their witness.",
        ],
      },
      {
        heading: "Your part in it",
        paragraphs: [
          "The Spirit gives every believer something to offer: teaching, serving, giving, encouraging, leading, or showing mercy.",
          "You may not know your gift yet. Start by meeting a need in front of you, and others will often help you see how God has equipped you.",
        ],
      },
      {
        heading: "Visiting for the first time",
        paragraphs: [
          "If you have never been part of a church, it is normal to feel unsure. You can attend and simply watch and listen.",
          "You may hear singing, prayer, Bible reading, and teaching. If there is something you do not understand, ask someone afterward.",
          "Communion is meant for those who trust Jesus, and churches handle it in different ways. It is fine to let the bread and cup pass while you are still considering.",
        ],
      },
      {
        heading: "Where a Bible group fits",
        paragraphs: [
          "A Read Talk Pray group is a simple way to gather around the Bible. Read, talk, and pray, with room for honest questions.",
          "It does not replace a healthy local church. Baptism, communion, and the ongoing care of a congregation belong with a church.",
          "If you do not have one yet, start by visiting a group near you, and ask the people there about churches that teach the Bible faithfully.",
        ],
      },
    ],
  },
  {
    slug: "how-to-find-a-church",
    title: "How to Find a Church",
    topic: "Finding a Church",
    topicSlug: "finding-a-church",
    keywords: ["find a church", "church near me", "new church", "choose a church", "visit a church", "how to find a church"],
    intro: "Look for a church where Jesus is at the center, the Bible is taught, and people care for one another.",
    answerSummary:
      "To find a church, pray for wisdom, check that it teaches the Bible and the gospel clearly, and visit more than once. Notice how leaders serve, how people care for each other, and whether there is prayer, baptism, and the Lord’s Supper. Then commit and join in.",
    faq: [
      {
        question: "What should I expect on a first visit?",
        answer:
          "Usually singing, prayer, and teaching from the Bible. You can sit and observe. You do not have to sing, give, or speak, and it is fine to ask questions afterward.",
      },
      {
        question: "What are warning signs in a church?",
        answer:
          "Leaders who cannot be questioned, pressure for money, secrecy, claims of new revelation above the Bible, or efforts to cut you off from family and friends.",
      },
      {
        question: "Does the denomination matter?",
        answer:
          "Read what the church believes. Look for the essentials: one God in three persons, Jesus’ death and resurrection, salvation by grace through faith, and the authority of Scripture.",
      },
      {
        question: "How many churches should I visit before choosing?",
        answer:
          "There is no set number. Give a promising church a few weeks. Looking for a perfect one can keep you from ever belonging to a good one.",
      },
      {
        question: "What if I have been hurt by a church before?",
        answer:
          "That hurt is real. Go slowly, talk with someone safe, and remember that Jesus is gentle with wounded people. Abuse should be reported to the proper authorities.",
      },
    ],
    references: ["Acts 2:42–47", "Hebrews 10:24–25", "Acts 17:11", "1 Peter 5:2–3", "Ephesians 4:11–16"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Start with prayer",
        paragraphs: [
          "Ask God to lead you to people who will help you follow Jesus. Ask him for wisdom, patience, and a humble heart.",
          "Remember what you are looking for. A church is a family to belong to, not a show to rate.",
        ],
      },
      {
        heading: "Make a short list",
        paragraphs: [
          "Ask Christians you trust where they worship. Search for churches close enough that you can attend regularly and see people during the week.",
          "Read each church’s statement of beliefs. If you cannot find one, ask for it. A healthy church will be glad to tell you what it teaches.",
        ],
      },
      {
        heading: "Look for what matters most",
        paragraphs: [
          "Is the Bible opened and explained? The people of Berea examined the Scriptures daily to check what they heard (Acts 17:11). You can do that too.",
          "Is the gospel clear? You should hear that we are saved by grace through faith in Jesus, not by being good enough.",
          "Do the people pray, baptize believers, and share the Lord’s Supper? Do they care for one another and reach out to others?",
        ],
      },
      {
        heading: "Notice how leaders lead",
        paragraphs: [
          "Peter tells leaders to shepherd God’s flock willingly, not for dishonest gain, and not as lords over people but as examples (1 Peter 5:2–3).",
          "Ask who the leaders are accountable to and how concerns are handled. Good leaders welcome sincere questions.",
        ],
      },
      {
        heading: "Visit and talk",
        paragraphs: [
          "Go more than once. One Sunday may not show you much. Stay for a few minutes afterward and meet someone.",
          "Ask about small groups, new-believer classes, and ways to serve. Much of church life happens between Sundays.",
        ],
      },
      {
        heading: "Then belong",
        paragraphs: [
          "Hebrews says not to forsake assembling together, but to encourage one another. When you find a faithful church, commit to it.",
          "Show up, learn names, serve in a small way, and let people know you. Friendship takes time.",
        ],
      },
      {
        heading: "Questions worth asking a leader",
        paragraphs: [
          "What do you believe about the Bible and about Jesus? How does someone become a Christian? How are new believers helped to grow?",
          "How are leaders chosen and held accountable? What happens when someone raises a concern? How are children kept safe?",
          "A healthy leader will answer plainly and will not be offended that you asked.",
        ],
      },
      {
        heading: "Essentials and preferences",
        paragraphs: [
          "Essentials include who God is, who Jesus is, salvation by grace through faith, and the authority of Scripture. Do not compromise on these.",
          "Preferences include music style, building size, service length, and clothing. It is fine to have them. Hold them loosely.",
        ],
      },
      {
        heading: "If you have just moved",
        paragraphs: [
          "Start looking soon, before weekends fill up with other things. Give yourself a simple plan: visit one church each week for a few weeks, then return to the most faithful one.",
          "Ask your former church if they know of a congregation near your new home. Tell people you are new. Many will be glad to help.",
        ],
      },
      {
        heading: "If you cannot attend easily",
        paragraphs: [
          "Illness, shift work, or distance can make Sundays hard. Tell a local church. Some offer midweek gatherings, rides, or visits.",
          "Online teaching can help for a while. Keep looking for people who can know you and pray with you face to face.",
        ],
      },
      {
        heading: "A short checklist",
        paragraphs: [
          "Before you settle, ask yourself: Did I hear the Bible taught? Was Jesus clearly at the center? Were people treated with kindness, including those who could offer nothing in return?",
          "Is there a way to be known, such as a small group? Are leaders accountable to others? Can I serve here and help someone else grow?",
        ],
      },
      {
        heading: "While you are looking",
        paragraphs: [
          "Do not wait to read the Bible and pray with others. A Read Talk Pray group can be a welcoming place to begin while you search. It does not replace a local church.",
          "Look for a group near you. If there is none, invite a few friends to read the Gospel of John, and consider starting one.",
        ],
      },
    ],
  },
  {
    slug: "why-join-a-bible-group",
    title: "Why Join a Bible Group?",
    topic: "Bible Study & Groups",
    topicSlug: "bible-study-groups",
    keywords: ["group", "join", "community", "read talk pray", "fellowship", "church", "friends", "bible study", "small group"],
    intro: "A Bible group gives you people to read with, talk with, and pray with. Faith grows in conversation, not only in private.",
    answerSummary:
      "Join a Bible group so you do not have to read, learn, or struggle alone. A small group helps you understand Scripture, ask honest questions, pray for one another, and put what you read into practice. The first Christians gathered regularly, and believers still grow stronger together.",
    faq: [
      {
        question: "Do I need to know the Bible before I join?",
        answer:
          "No. Come as a beginner. You can listen, ask simple questions, and follow along at your own pace.",
      },
      {
        question: "Do I have to pray or read out loud?",
        answer:
          "A welcoming group will not force you. Join in when you are ready. One short sentence of prayer is plenty.",
      },
      {
        question: "Does a Bible group replace church?",
        answer:
          "No. A group is a close circle for reading and prayer. A healthy local church also provides baptism, the Lord’s Supper, and wider care and accountability.",
      },
      {
        question: "What if I am not sure I am a Christian?",
        answer:
          "You are welcome to bring your questions. Reading about Jesus with others is a good way to find out who he is.",
      },
      {
        question: "How do I find a Bible group near me?",
        answer:
          "Use the Read Talk Pray group finder on the home page and ask to join a group. If none is close, you can apply to start one.",
      },
    ],
    references: ["Acts 2:42", "Hebrews 10:24–25", "Matthew 18:20", "Colossians 3:16", "Proverbs 27:17"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Christians have always gathered",
        paragraphs: [
          "The first believers held to the apostles’ teaching, shared fellowship, broke bread, and prayed. They met in larger gatherings and in homes.",
          "Meeting together is normal Christian life. Jesus said, “For where two or three are gathered together in my name, there I am in the middle of them” (Matthew 18:20, WEB).",
        ],
      },
      {
        heading: "You understand more together",
        paragraphs: [
          "Someone else will notice a word you skipped or ask the question you were too shy to ask. Talking about a passage helps it stick.",
          "A group also keeps everyone honest. Instead of bending a verse to fit one person’s opinion, you read it together in context.",
          "Proverbs says, “Iron sharpens iron; so a man sharpens his friend’s countenance” (Proverbs 27:17, WEB).",
        ],
      },
      {
        heading: "Someone prays for you",
        paragraphs: [
          "Life gets heavy. In a group, people can hear what you are carrying and bring it to God with you.",
          "You also get to pray for others. That has a way of lifting your eyes beyond your own week.",
        ],
      },
      {
        heading: "Encouragement to keep going",
        paragraphs: [
          "Hebrews urges believers to “consider how to provoke one another to love and good works, not forsaking our own assembling together” (Hebrews 10:24–25, WEB).",
          "When people expect you, you are more likely to keep reading. When you drift, a friend can notice and reach out.",
        ],
      },
      {
        heading: "Faith that gets practiced",
        paragraphs: [
          "A good group does not stop at discussion. It asks, “What will we do with this?” Then people forgive, serve, share, and obey.",
          "Friendships grow naturally around that kind of life. You do not need to be an extrovert to belong.",
        ],
      },
      {
        heading: "What a Read Talk Pray group is like",
        paragraphs: [
          "In about an hour you open the Bible, talk about what it means, and pray. You can come as you are. You do not need a church building or a polished testimony.",
          "A healthy group keeps Scripture in front, respects different levels of knowledge, keeps personal stories private, and gives everyone room to speak.",
        ],
      },
      {
        heading: "Questions are welcome",
        paragraphs: [
          "In a large gathering it can be hard to stop and ask what something means. A small group gives room for that.",
          "You might ask why Jesus said a hard thing, how a story fits your life, or whether God can be trusted with a loss. Others may have wondered the same.",
        ],
      },
      {
        heading: "Learning to pray out loud",
        paragraphs: [
          "Many people first learn to pray by hearing friends speak honestly to God. You discover that prayer can be plain.",
          "Over time you may find courage to ask for help with something you have carried alone.",
        ],
      },
      {
        heading: "A place to serve",
        paragraphs: [
          "A group is not only somewhere to receive. You can welcome a newcomer, bring a meal, give a ride, or check on someone during the week.",
          "Those small acts are how people learn they belong.",
        ],
      },
      {
        heading: "Honest expectations",
        paragraphs: [
          "No group is perfect. Some weeks the conversation flows and other weeks it is quiet. Keep coming.",
          "If something is unhealthy, such as gossip, pressure, or teaching that goes against Scripture, speak with the leader and seek wise counsel.",
        ],
      },
      {
        heading: "When you are busy",
        paragraphs: [
          "Work, school, and family fill the calendar quickly. A group does not have to be long or elaborate to matter.",
          "An hour a week can become the steady point that keeps you reading and praying. Choose a time you can realistically keep, and tell the group when you cannot make it.",
          "If weekly is impossible for now, ask one friend to read a chapter with you over breakfast or a phone call. Start where you are.",
        ],
      },
      {
        heading: "Take the next step",
        paragraphs: [
          "If a group is near you, join it. Try it a few times before you decide how it fits.",
          "If one is not, you can learn the same simple pattern and start one.",
        ],
      },
    ],
  },
  {
    slug: "what-happens-in-a-read-talk-pray-group",
    title: "What Happens in a Read Talk Pray Group?",
    topic: "Bible Study & Groups",
    topicSlug: "bible-study-groups",
    keywords: ["meeting", "hour", "format", "read talk pray", "gathering", "bible study"],
    intro: "A group meets for about an hour. You read a passage, talk about it, and pray. Any day, any place.",
    answerSummary:
      "A Read Talk Pray group meets for about an hour. People read a Bible passage together, usually a chapter, talk about what it says and how to live it, and then pray for one another and others. Groups can meet any day, in homes, coffee shops, workplaces, or campuses.",
    faq: [
      {
        question: "What should I bring?",
        answer:
          "Just yourself. A Bible or a phone with a Bible on it helps, and a question or prayer request is welcome.",
      },
      {
        question: "Do I have to share personal things?",
        answer:
          "No. Share what you are comfortable sharing. Trust usually grows with time.",
      },
      {
        question: "Who leads the conversation?",
        answer:
          "A local leader who has agreed to the statement of faith and leader commitments. The leader guides and cares for the group rather than lecturing.",
      },
    ],
    references: ["Acts 2:42", "Nehemiah 8:8", "James 1:22"],
    paragraphs: [],
    cta: { label: "Find a Bible Group", href: "/#groups" },
    sections: [
      {
        heading: "Read",
        paragraphs: [
          "Read the Bible together, usually a chapter. Stay with the passage in front of you instead of chasing a long list of side topics.",
          "In Nehemiah’s day, the Law was read clearly and explained so the people understood. Understanding is still the aim.",
        ],
      },
      {
        heading: "Talk",
        paragraphs: [
          "Talk about what the passage says and what it asks of you. The goal is understanding and obedience, not winning a debate.",
          "Helpful questions include: What does this show about God? What stands out? What will I do this week?",
        ],
      },
      {
        heading: "Pray",
        paragraphs: [
          "Pray before you leave. Thank God, pray for one another, and pray for people who do not yet know Jesus.",
          "The leader is responsible for the gathering and the care of the people who come.",
        ],
      },
      {
        heading: "Why it is this simple",
        paragraphs: [
          "A simple pattern is easy to join and easy to pass on. It does not depend on a gifted speaker, a budget, or a special room.",
          "It keeps the attention on God’s Word and on one another, so that ordinary people can take part and, in time, lead.",
        ],
      },
      {
        heading: "An example hour",
        paragraphs: [
          "The first few minutes are for greeting one another. Someone opens with a short prayer. People take turns reading the chapter, and anyone may pass.",
          "Most of the time goes to conversation about the passage. The last part is for requests and prayer. Timing is a guide, not a stopwatch.",
        ],
      },
      {
        heading: "What a group is not",
        paragraphs: [
          "It is not a debate club, a therapy session, or a place to sell things. It is not a replacement for a healthy local church.",
          "It is a circle of people learning from the Bible, caring for one another, and asking God for help.",
        ],
      },
      {
        heading: "After the meeting",
        paragraphs: [
          "Take one thing from the passage into your week. You might reread it, act on it, or share it with someone who was not there.",
          "Check on anyone who shared something heavy. Care does not stop when the hour ends, and it is often between meetings that a group begins to feel like family.",
        ],
      },
      {
        heading: "Your first visit",
        paragraphs: [
          "Ask to join a group near you. The leader can confirm the time and place. Arrive as you are, listen, and take part as much as you like.",
          "There is no test to pass and no need to prepare a speech.",
        ],
      },
    ],
  },
  {
    slug: "can-i-start-a-bible-group",
    title: "Can I Start a Bible Group?",
    topic: "Bible Study & Groups",
    topicSlug: "bible-study-groups",
    keywords: ["start", "lead", "leader", "new group", "multiply", "bible study", "host"],
    intro: "Yes. You need a Bible and a few people. New groups are reviewed before they are listed publicly.",
    answerSummary:
      "Yes. If you follow Jesus and want to serve others, you can start a Bible group with a few people. Read, talk, and pray together. To be listed on Read Talk Pray, agree to the statement of faith and leader commitments, submit your group, and wait for review.",
    faq: [
      {
        question: "Do I need seminary or pastoral training?",
        answer:
          "No. You need faithfulness to Scripture, godly character, a willingness to serve, and accountability. It is fine to say, “I don’t know. Let’s find out.”",
      },
      {
        question: "How many people do I need to begin?",
        answer:
          "Two or three is enough to start. A small circle makes it easy for everyone to talk.",
      },
      {
        question: "Where can the group meet?",
        answer:
          "A home, coffee shop, workplace, campus, park, or church room. A private home address is not published as the public meeting place.",
      },
      {
        question: "What if someone asks a question I cannot answer?",
        answer:
          "Be honest. Look at the passage together, bring what you learn next time, and ask a mature believer or your local church for help.",
      },
      {
        question: "Does it cost anything to start a group?",
        answer:
          "You only need a Bible and a place to meet. Public-domain Bibles are available to read for free.",
      },
    ],
    references: ["Matthew 28:18–20", "2 Timothy 2:2", "1 Peter 5:2–3", "Titus 1:5–9"],
    paragraphs: [],
    cta: { label: "Start a Group", href: "/app/start" },
    sections: [
      {
        heading: "Ordinary people can do this",
        paragraphs: [
          "Jesus sends his followers to make disciples. Paul told Timothy to entrust the message to faithful people who would be able to teach others also (2 Timothy 2:2).",
          "Ordinary Christians can open the Bible with a few friends. You are not the hero of the group. God’s Word is at the center.",
        ],
      },
      {
        heading: "Check your heart first",
        paragraphs: [
          "Leadership is service. A leader lives a life that reflects Jesus: humility, integrity, and faithfulness to Scripture.",
          "Peter tells leaders not to lord it over people but to be examples. If you are very new to faith, join a group for a while and learn alongside a mature believer.",
        ],
      },
      {
        heading: "Gather a few people",
        paragraphs: [
          "Pray for names. Think of friends, neighbors, coworkers, or family who might be curious. Invite them simply: “Would you read the Gospel of John with me?”",
          "Some will say no. That is fine. You are looking for the people who are ready.",
        ],
      },
      {
        heading: "Keep the meeting simple",
        paragraphs: [
          "Plan about an hour. Open with a short prayer, read a chapter aloud, talk about it, and pray for one another.",
          "Ask what the passage says, what it means, and what you will do. Then listen more than you talk.",
          "Keep the same day and time when you can. Consistency helps people make room for it.",
        ],
      },
      {
        heading: "Apply to be listed",
        paragraphs: [
          "Read Talk Pray asks a new leader to agree to the statement of faith and the leader commitments, then submit the group. An admin reviews the application.",
          "A private home address is not published as the public meeting place. Approval comes before the group is shown to everyone else.",
        ],
      },
      {
        heading: "Why start one",
        paragraphs: [
          "Some people will read the Bible at a friend’s table before they ever walk into a church building. Your invitation may be the first one they receive.",
          "Starting a group also grows the person who leads. Preparing to help others makes you listen to Scripture more carefully.",
        ],
      },
      {
        heading: "Prepare without overpreparing",
        paragraphs: [
          "Read the chapter a few times during the week. Note what it says, one question that might be hard, and one way to live it.",
          "Pray for each person by name. You do not need a lecture. A few good questions will do more than a long speech.",
        ],
      },
      {
        heading: "Lead the conversation well",
        paragraphs: [
          "Welcome people warmly and start on time. Invite quieter members without putting them on the spot. Gently bring long stories back to the passage.",
          "When people disagree, return to the text and speak with respect. You do not have to settle every debate in one meeting.",
        ],
      },
      {
        heading: "Raise up another leader",
        paragraphs: [
          "Ask someone to help from early on. Let them open in prayer, then guide a discussion, then lead a whole meeting.",
          "If the group grows too large for everyone to talk, a second group may be the next step.",
        ],
      },
      {
        heading: "Your first month",
        paragraphs: [
          "In week one, share why you are gathering and agree on the time, place, and length. Begin reading John.",
          "In weeks two and three, keep the pattern steady and check in with people between meetings.",
          "In week four, ask what is helping and what could be better. Thank God together for what you have seen.",
        ],
      },
      {
        heading: "Stay supported",
        paragraphs: [
          "Leaders stay connected for encouragement, prayer, guidance, and accountability. Do not carry the group by yourself.",
          "Care for people, keep what is shared private, and get help quickly when someone is in danger or needs more than a group can give.",
          "If you are ready to serve that way, start the application.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-a-bible-study",
    title: "How to Start a Bible Study",
    topic: "Bible Study & Groups",
    topicSlug: "bible-study-groups",
    keywords: ["how to start a bible study", "study the bible", "bible study method", "questions", "lead", "friends"],
    intro: "Pick one book of the Bible, invite one or two people, and meet to read, talk, and pray.",
    answerSummary:
      "To start a Bible study, pray, invite one or two people, choose a time and place, and pick a book such as John. Each meeting, read one chapter, ask what it says, what it means, and what you will do, then pray together. Keep it simple and consistent.",
    faq: [
      {
        question: "What book of the Bible is best for a first study?",
        answer:
          "John is a great first choice because it focuses on who Jesus is. Mark, Philippians, and James also work well.",
      },
      {
        question: "Can I study the Bible by myself?",
        answer:
          "Yes, and you should. The same three questions work alone. Add at least one person when you can, so you can learn and pray together.",
      },
      {
        question: "Do I need a study guide?",
        answer:
          "No. The Bible and a few good questions are enough to begin. A study Bible can help with background when a passage is unclear.",
      },
      {
        question: "How long should a study last?",
        answer:
          "Plan about an hour per meeting. Set a short first series, such as four weeks, so people know what they are saying yes to.",
      },
    ],
    references: ["Acts 17:11", "Nehemiah 8:8", "2 Timothy 2:15", "James 1:22", "Matthew 18:20"],
    paragraphs: [],
    cta: { label: "Start a Group", href: "/app/start" },
    sections: [
      {
        heading: "Pray and invite",
        paragraphs: [
          "Ask God to bring one or two people to mind. Then ask them directly. “I want to read the Bible more. Would you read it with me?”",
          "You do not need a crowd. Jesus promised to be with even two or three who gather in his name.",
        ],
      },
      {
        heading: "Choose a time, place, and book",
        paragraphs: [
          "Pick a time you can keep, such as one evening or lunch break a week. A kitchen table, coffee shop, or office corner will do.",
          "Choose one book and work through it in order. That keeps each passage in context and saves you from hunting for a topic every week.",
        ],
      },
      {
        heading: "Use three questions",
        paragraphs: [
          "What does it say? Notice who is speaking, who is listening, and what happens.",
          "What does it mean? Ask what it shows about God and people, and how it fits the chapters around it.",
          "What will we do? Name one clear step. James says to be doers of the word and not only hearers.",
        ],
      },
      {
        heading: "Plan your first meeting",
        paragraphs: [
          "Spend ten minutes getting to know each other. Open with a short prayer. Read John 1 aloud, taking turns if people are willing.",
          "Spend about thirty minutes on the three questions. End by sharing one request each and praying for it.",
        ],
      },
      {
        heading: "A simple four-week start",
        paragraphs: [
          "Week one, John 1: who is Jesus? Week two, John 2: what do his actions show? Week three, John 3: what does it mean to be born again?",
          "Week four, John 4: how does Jesus treat the woman at the well? Then decide together whether to keep going.",
        ],
      },
      {
        heading: "Keep it healthy",
        paragraphs: [
          "Let the passage set the agenda. When a side debate starts, write it down and come back to the text.",
          "Make room for quiet people. Be honest when you do not know. Check what you hear against Scripture, as the people of Berea did.",
        ],
      },
      {
        heading: "What a Bible study is",
        paragraphs: [
          "A Bible study is simply people paying close attention to Scripture in order to know God and follow him. It can be two friends and one chapter.",
          "In Nehemiah’s day the people listened as the Law was read and explained so that they could understand. Reading, understanding, and responding are still the heart of it.",
        ],
      },
      {
        heading: "An example with one passage",
        paragraphs: [
          "Take Mark 4:35–41, where Jesus calms a storm. What does it say? The disciples are afraid, Jesus is asleep, and he speaks to the wind and sea.",
          "What does it mean? Jesus has authority over what frightens us, and he invites trust. What will we do? Each person might name one fear and bring it to him this week.",
        ],
      },
      {
        heading: "Set a few simple agreements",
        paragraphs: [
          "Start and end on time. Listen without interrupting. Keep personal stories private, while being honest that safety concerns must be shared with those who can help.",
          "Agree that no one has to read or pray aloud. People relax when they know what to expect.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Do not try to cover too much. Do not turn the hour into a lecture. Do not wait until you feel ready for every question.",
          "Also avoid jumping from verse to verse to support one opinion. Stay with the passage and let it speak.",
        ],
      },
      {
        heading: "If people stop coming",
        paragraphs: [
          "Do not take it as failure. Schedules change and some people are not ready.",
          "Send a kind message without guilt, keep the door open, and continue with whoever comes. Faithfulness with one person is worth it.",
          "Look again at the time and place. A small change can make it much easier for someone to return.",
        ],
      },
      {
        heading: "When it grows",
        paragraphs: [
          "If friends bring friends, you may be ready to lead a group. Read Talk Pray leaders agree to the statement of faith and leader commitments, and each new group is reviewed before it is listed.",
          "You can also join an existing group first to see how one works.",
        ],
      },
    ],
  },
  {
    slug: "who-is-god",
    title: "Who Is God?",
    topic: "God & the Holy Spirit",
    topicSlug: "god-holy-spirit",
    keywords: ["who is god", "god", "creator", "father", "holy spirit", "trinity", "know god"],
    intro: "God is the Creator of heaven and earth. He is holy, loving, and personal, and he has made himself known most clearly in Jesus Christ.",
    answerSummary:
      "God is the eternal Creator who made heaven and earth. He is one God, revealed as Father, Son, and Holy Spirit. He is holy, just, and loving. The Bible says he knows every person, and he invites people to know him through Jesus Christ, who shows us what God is like.",
    faq: [
      {
        question: "Can anyone really know God?",
        answer:
          "Yes. God is not a distant force. Jesus said eternal life is knowing the only true God and Jesus Christ whom he sent. You come to know God by trusting Jesus and listening to Scripture.",
      },
      {
        question: "Is God the same as Jesus?",
        answer:
          "Jesus is God the Son, not a second god. Christians believe there is one God: Father, Son, and Holy Spirit. The Father sent the Son, and the Son became man to save sinners.",
      },
      {
        question: "Why does God allow people to choose?",
        answer:
          "God made people in his image, able to love and to refuse him. He does not force faith. He calls people to turn to him, and he holds people accountable for what they do with that invitation.",
      },
      {
        question: "How can I start knowing God?",
        answer:
          "Pray honestly, read the Gospel of John, and ask God to show you who Jesus is. Then talk with other believers. A Bible group is a simple place to keep asking and to keep listening.",
      },
    ],
    references: ["Genesis 1:1", "Exodus 34:6–7", "John 1:18", "John 17:3", "1 John 4:8"],
    paragraphs: [],
    cta: { label: "Start with the Gospel of John", href: "/bible/john/1" },
    sections: [
      {
        heading: "God made everything",
        paragraphs: [
          "The Bible opens with a simple claim: “In the beginning, God created the heavens and the earth” (Genesis 1:1, WEB). The world is not an accident, and human life is not a leftover of chance.",
          "Because God made you, your life has a Giver. You do not have to invent a meaning from scratch. You can ask the One who made you what he made you for.",
        ],
      },
      {
        heading: "God is holy and good",
        paragraphs: [
          "God is not like us at our best day. He is holy. He does not wink at evil, and he does not change his character when culture changes.",
          "The Lord described himself to Moses as “a merciful and gracious God, slow to anger, and abundant in loving kindness and truth” (Exodus 34:6, WEB). His justice and his mercy belong together. He will not call evil good, and he still draws near to people who turn to him.",
        ],
      },
      {
        heading: "God is personal",
        paragraphs: [
          "God speaks. He hears prayer. He knows your name. The Bible is full of people talking with God, arguing with him, thanking him, and waiting on him.",
          "Jesus taught his followers to pray, “Our Father in heaven.” That is not a casual nickname. It means the Creator invites people into a real relationship, not only a set of rules.",
        ],
      },
      {
        heading: "One God, three persons",
        paragraphs: [
          "Christians believe there is one God. The Bible also reveals the Father, the Son, and the Holy Spirit. This is the Trinity. It is not three gods, and it is not one person wearing three masks.",
          "Jesus is the Son, fully God and fully man. The Holy Spirit is God with us, convicting, comforting, and growing people who trust Christ. You do not have to explain every mystery before you can worship.",
        ],
      },
      {
        heading: "God has shown himself in Jesus",
        paragraphs: [
          "John writes that no one has seen God at any time, and that the only born Son has declared him. If you want to know what God is like, look at Jesus.",
          "Jesus welcomed outsiders, told the truth, died for sinners, and rose from the dead. That is not a side story. It is how God showed his love and opened the way home.",
        ],
      },
      {
        heading: "You can come to him",
        paragraphs: [
          "Knowing about God is not the same as knowing him. He calls people to repent and believe. Turning to Jesus is how a person comes to the Father.",
          "Then keep going. Read the Bible, pray, and walk with people who are doing the same. God is not hiding from a sincere seeker. He is the one who finds the lost.",
        ],
      },
    ],
  },
  {
    slug: "who-is-the-holy-spirit",
    title: "Who Is the Holy Spirit?",
    topic: "God & the Holy Spirit",
    topicSlug: "god-holy-spirit",
    keywords: ["holy spirit", "spirit of god", "comforter", "helper", "fruit of the spirit"],
    intro: "The Holy Spirit is God. He is not a force or a mood. He convicts people of sin, gives new life, and helps believers follow Jesus.",
    answerSummary:
      "The Holy Spirit is the third person of the Trinity, fully God with the Father and the Son. Jesus promised the Spirit as a Helper. The Spirit convicts the world of sin, gives new birth to those who trust Jesus, and lives in believers to teach, comfort, and produce Christlike character.",
    faq: [
      {
        question: "Is the Holy Spirit a person or a power?",
        answer:
          "The Holy Spirit is a person, not an impersonal power. Jesus called him the Helper. Scripture says the Spirit teaches, intercedes, can be grieved, and distributes gifts as he wills.",
      },
      {
        question: "How do I receive the Holy Spirit?",
        answer:
          "The Spirit is given to those who turn to Jesus. Peter told the crowd at Pentecost to repent and be baptized, and they would receive the gift of the Holy Spirit. Ask God to fill you and to lead you.",
      },
      {
        question: "How can I tell if the Spirit is at work in me?",
        answer:
          "Look for love for Jesus, a growing hatred of sin, hunger for Scripture, and the fruit of the Spirit: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control.",
      },
      {
        question: "Does the Holy Spirit still work today?",
        answer:
          "Yes. The Spirit still opens hearts to the gospel, helps believers pray, and builds the church. Christians test every claim by Scripture, because the Spirit does not contradict the Word he inspired.",
      },
    ],
    references: ["John 14:16–17", "John 16:7–14", "Acts 1:8", "Galatians 5:22–23", "Romans 8:26"],
    paragraphs: [],
    cta: { label: "Read John 14", href: "/bible/john/14" },
    sections: [
      {
        heading: "The Spirit is God",
        paragraphs: [
          "Jesus told his disciples to baptize in the name of the Father and of the Son and of the Holy Spirit. The Spirit is named with the Father and the Son because the Spirit is God.",
          "He is not a replacement for Jesus. He makes Jesus known. Jesus said the Spirit would not speak from himself, but would take what belongs to Christ and declare it.",
        ],
      },
      {
        heading: "Jesus promised a Helper",
        paragraphs: [
          "On the night before the cross, Jesus told his friends he would not leave them as orphans. He would ask the Father, and the Father would give another Helper, the Spirit of truth.",
          "That promise was for ordinary followers, not only for apostles. After Jesus rose and ascended, the Spirit came at Pentecost and the church began to speak the gospel with courage.",
        ],
      },
      {
        heading: "What the Spirit does",
        paragraphs: [
          "The Spirit convicts the world concerning sin, righteousness, and judgment. He opens blind eyes to see who Jesus is. No one comes to faith by cleverness alone.",
          "He also gives new birth. Jesus told Nicodemus that a person must be born of water and the Spirit. Christian life starts as God’s work, not as self-improvement.",
          "Then the Spirit stays. He teaches, reminds believers of Jesus’ words, and helps them pray when they do not know what to say.",
        ],
      },
      {
        heading: "Fruit, not a performance",
        paragraphs: [
          "Paul lists the fruit of the Spirit: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Those are grown in a life yielded to God.",
          "Spiritual gifts are real, and they are for serving others. They are not a scoreboard. A loud experience is not the measure. Christlike love is.",
        ],
      },
      {
        heading: "Walk with the Spirit",
        paragraphs: [
          "Paul says, walk by the Spirit, and you will not fulfill the lust of the flesh. That walk is daily. Read Scripture, confess sin, pray, and obey what you already know.",
          "You do not have to chase a feeling. Ask the Father for the Spirit, trust Jesus, and take the next faithful step with other believers.",
        ],
      },
    ],
  },
  {
    slug: "what-does-the-bible-say-about-marriage",
    title: "What Does the Bible Say About Marriage?",
    topic: "Relationships & Family",
    topicSlug: "relationships-family",
    keywords: ["marriage", "husband", "wife", "covenant", "family", "wedding"],
    intro: "The Bible presents marriage as a covenant between one man and one woman, made before God, meant for love, faithfulness, and a shared life of worship.",
    answerSummary:
      "The Bible teaches that marriage is a lifelong covenant God designed when he made man and woman. A husband and wife leave their parents, become one flesh, and love each other with faithfulness and sacrifice. Marriage is a gift, not a way to earn God’s favor, and Jesus is the pattern for self-giving love.",
    faq: [
      {
        question: "Does the Bible require every Christian to marry?",
        answer:
          "No. Jesus and Paul both honor singleness. Marriage is good, and a single life given to the Lord is also good. Neither status makes a person more loved by God.",
      },
      {
        question: "What if my marriage is struggling?",
        answer:
          "Start with honesty before God and with your spouse. Seek wise help from mature believers or a trusted church. Abuse is never something to hide. Safety comes first, and help is right to ask for.",
      },
      {
        question: "Can God restore a broken marriage?",
        answer:
          "God can bring repentance, forgiveness, and a new start. Restoration is not always possible when one person refuses, and the Bible speaks to divorce in hard cases. Keep praying, and do not walk through it alone.",
      },
      {
        question: "How should a Christian prepare for marriage?",
        answer:
          "Build the relationship on friendship, purity, and shared faith in Jesus. Talk about money, family, church, and conflict before the wedding. Ask older believers to walk with you.",
      },
    ],
    references: ["Genesis 2:18–24", "Matthew 19:4–6", "Ephesians 5:22–33", "1 Corinthians 13:4–7", "Hebrews 13:4"],
    paragraphs: [],
    cta: { label: "Find a Bible group", href: "/#groups" },
    sections: [
      {
        heading: "Marriage begins with God",
        paragraphs: [
          "Genesis says it is not good for the man to be alone. God made a helper fit for him, and the man said, “This is now bone of my bones, and flesh of my flesh” (Genesis 2:23, WEB).",
          "Then Scripture gives the pattern: a man leaves his father and mother and is joined to his wife, and they become one flesh. Marriage is God’s idea, not a modern invention.",
        ],
      },
      {
        heading: "A covenant, not a contract of convenience",
        paragraphs: [
          "Jesus pointed back to Genesis when people asked about divorce. “What therefore God has joined together, don’t let man tear apart” (Matthew 19:6, WEB). Marriage is meant to last.",
          "A covenant is a promise kept before God, not a feeling that lasts only while it is easy. Feelings matter. Faithfulness holds the marriage when feelings dip.",
        ],
      },
      {
        heading: "Love that looks like Jesus",
        paragraphs: [
          "Ephesians tells wives to respect their husbands and husbands to love their wives as Christ loved the church and gave himself up for her. The pattern is sacrifice, not control.",
          "Love is patient and kind. It does not keep a record of wrongs. A Christian marriage is two sinners learning to forgive because they have been forgiven.",
        ],
      },
      {
        heading: "Marriage and the rest of life",
        paragraphs: [
          "Marriage does not replace the church or a person’s walk with God. A husband or wife is still first a follower of Jesus.",
          "Couples grow when they read the Bible together, pray together, and let other believers know them. A Read Talk Pray group can be one simple place to do that, whether you are married, single, or hoping to be.",
        ],
      },
      {
        heading: "When marriage is hard",
        paragraphs: [
          "The Bible does not pretend every home is peaceful. Sin shows up in words, neglect, money, and betrayal. Pretending will not heal it.",
          "Bring the truth into the light. Confess your part. Ask for help. If you are in danger, get to safety and tell someone who can protect you. God sees what happens behind closed doors.",
        ],
      },
    ],
  },
  {
    slug: "how-should-christians-treat-family",
    title: "How Should Christians Treat Family?",
    topic: "Relationships & Family",
    topicSlug: "relationships-family",
    keywords: ["family", "parents", "children", "honor", "home", "relationships"],
    intro: "Christians honor family by loving people at home the way Jesus loves his people: with patience, truth, forgiveness, and practical care.",
    answerSummary:
      "The Bible calls Christians to honor parents, love spouses, train children in the Lord, and care for relatives in need. Family is a gift, and it is not ultimate. Jesus comes first. Believers treat family with kindness and honesty, and they also welcome people who have no family of their own into the household of faith.",
    faq: [
      {
        question: "What if my family does not share my faith?",
        answer:
          "Honor them, pray for them, and let your life show the difference Jesus makes. Do not nag. Be ready to explain your hope with gentleness when they ask. Keep the door open.",
      },
      {
        question: "Should I obey my parents in everything?",
        answer:
          "Children are told to obey their parents in the Lord. If a parent asks you to sin, you obey God rather than people. You can still speak with respect while you refuse what is wrong.",
      },
      {
        question: "How should parents raise children?",
        answer:
          "Fathers are told not to provoke children to anger, but to bring them up in the discipline and instruction of the Lord. Teach Scripture at home, keep promises, and show grace when they fail.",
      },
      {
        question: "What if I have no close family?",
        answer:
          "Jesus said his mother and brothers are those who hear God’s word and do it. The church is a family. Join a Bible group and a local church so you are not walking alone.",
      },
    ],
    references: ["Exodus 20:12", "Ephesians 6:1–4", "1 Timothy 5:8", "Mark 3:35", "Colossians 3:12–14"],
    paragraphs: [],
    cta: { label: "Find a Bible group", href: "/#groups" },
    sections: [
      {
        heading: "Honor starts at home",
        paragraphs: [
          "One of the Ten Commandments is, “Honor your father and your mother” (Exodus 20:12, WEB). Honor is more than childhood obedience. It is respect, care, and gratitude as parents age.",
          "Paul tells children to obey their parents in the Lord, and he tells fathers not to provoke their children. Authority in a Christian home is meant to protect and teach, not to crush.",
        ],
      },
      {
        heading: "Love that tells the truth",
        paragraphs: [
          "Family love is not pretending everything is fine. Christians tell the truth without cruelty. They forgive as the Lord forgave them.",
          "Put on tender mercies, kindness, humility, meekness, and patience. Bear with one another. Home is often where those words are hardest, and where they matter most.",
        ],
      },
      {
        heading: "Care for those in need",
        paragraphs: [
          "Paul writes that if anyone does not provide for his own, especially his household, he has denied the faith. Practical care is part of following Jesus.",
          "That care can look ordinary: a meal, a ride, a visit, help with bills, sitting with someone who is sick. Love is visible.",
        ],
      },
      {
        heading: "Jesus first",
        paragraphs: [
          "Jesus loved his mother and still said that whoever does the will of God is his brother, sister, and mother. Family is precious. It is not God.",
          "If following Jesus creates tension at home, keep loving your family and keep following Christ. Pray for them. Do not trade the gospel for peace at any price, and do not use truth as an excuse to be unkind.",
        ],
      },
      {
        heading: "A wider family",
        paragraphs: [
          "The first church shared meals, prayed, and cared for widows. People with families and people without them belonged at the same table.",
          "Read the Bible with friends and relatives when you can. Talk about what it means. Pray together. That is a simple way to treat family, and the family of God, as Jesus does.",
        ],
      },
    ],
  },
];

const SEEDED_AT = "2026-11-17";
const UPDATED_AT = "2026-12-22";
const NEW_SLUGS = new Set([
  "how-to-find-a-church",
  "how-to-start-a-bible-study",
  "who-is-god",
  "who-is-the-holy-spirit",
  "what-does-the-bible-say-about-marriage",
  "how-should-christians-treat-family",
]);

export const ARTICLES: ChristianityArticle[] = [...CORE_ARTICLES, ...QUESTION_ARTICLES].map((article) => ({
  author: DEFAULT_AUTHOR,
  publishedAt: NEW_SLUGS.has(article.slug) ? UPDATED_AT : SEEDED_AT,
  updatedAt: UPDATED_AT,
  ...article,
}));

/** Pillar display names that currently have at least one article, in pillar order. */
export const TOPICS: ChristianityTopic[] = TOPIC_PILLARS.map((pillar) => pillar.label).filter((label) =>
  ARTICLES.some((article) => article.topic === label),
);

const ES_BOOK_ALIASES: Record<string, string[]> = {
  genesis: ["génesis"],
  exodus: ["éxodo"],
  leviticus: ["levítico"],
  numbers: ["números"],
  deuteronomy: ["deuteronomio"],
  joshua: ["josué"],
  judges: ["jueces"],
  "1-samuel": ["1 samuel"],
  "2-samuel": ["2 samuel"],
  "1-kings": ["1 reyes"],
  "2-kings": ["2 reyes"],
  "1-chronicles": ["1 crónicas"],
  "2-chronicles": ["2 crónicas"],
  nehemiah: ["nehemías"],
  esther: ["ester"],
  job: ["job"],
  psalms: ["salmos", "salmo"],
  proverbs: ["proverbios"],
  ecclesiastes: ["eclesiastés"],
  "song-of-solomon": ["cantares", "cantar de los cantares"],
  isaiah: ["isaías"],
  jeremiah: ["jeremías"],
  lamentations: ["lamentaciones"],
  ezekiel: ["ezequiel"],
  hosea: ["oseas"],
  obadiah: ["abdías"],
  jonah: ["jonás"],
  micah: ["miqueas"],
  habakkuk: ["habacuc"],
  zephaniah: ["sofonías"],
  haggai: ["hageo"],
  zechariah: ["zacarías"],
  malachi: ["malaquías"],
  matthew: ["mateo"],
  mark: ["marcos"],
  luke: ["lucas"],
  john: ["juan"],
  acts: ["hechos"],
  romans: ["romanos"],
  "1-corinthians": ["1 corintios"],
  "2-corinthians": ["2 corintios"],
  galatians: ["gálatas"],
  ephesians: ["efesios"],
  philippians: ["filipenses"],
  colossians: ["colosenses"],
  "1-thessalonians": ["1 tesalonicenses"],
  "2-thessalonians": ["2 tesalonicenses"],
  "1-timothy": ["1 timoteo"],
  "2-timothy": ["2 timoteo"],
  philemon: ["filemón"],
  hebrews: ["hebreos"],
  james: ["santiago", "jacobo"],
  "1-peter": ["1 pedro"],
  "2-peter": ["2 pedro"],
  "1-john": ["1 juan"],
  "2-john": ["2 juan"],
  "3-john": ["3 juan"],
  jude: ["judas"],
  revelation: ["apocalipsis"],
};

const BOOK_NAMES: [string, (typeof BOOKS)[number]][] = BOOKS.flatMap((book) => {
  const names =
    book.slug === "psalms"
      ? ["psalms", "psalm", ...(ES_BOOK_ALIASES.psalms ?? [])]
      : [book.name.toLowerCase(), ...(ES_BOOK_ALIASES[book.slug] ?? [])];
  return names.map((name): [string, (typeof BOOKS)[number]] => [name, book]);
});

export function scriptureHref(reference: string) {
  const normalized = reference.toLowerCase().replace(/[–—]/g, "-");
  for (const [name, book] of BOOK_NAMES) {
    if (!normalized.startsWith(`${name} `)) continue;
    const chapter = Number(normalized.slice(name.length).trim().match(/^(\d+)/)?.[1]);
    if (!chapter || chapter > book.chapterCount) return null;
    return `/bible/${book.slug}/${chapter}`;
  }
  return null;
}

export function articlePlainText(article: ChristianityArticle) {
  const parts = [article.intro];
  if (article.sections?.length) {
    for (const section of article.sections) parts.push(section.heading, ...section.paragraphs);
  } else {
    parts.push(...article.paragraphs);
  }
  return parts.join(" ");
}

export function getArticle(slug: string) {
  return ARTICLES.find((article) => article.slug === slug);
}

export function relatedArticles(slug: string, limit = 3) {
  const current = getArticle(slug);
  if (!current) return [];
  const others = ARTICLES.filter((article) => article.slug !== slug);
  const sameTopic = others.filter((article) => article.topic === current.topic);
  const rest = others.filter((article) => article.topic !== current.topic);
  return [...sameTopic, ...rest].slice(0, limit);
}

export type ArticleSearchItem = Pick<ChristianityArticle, "slug" | "title" | "topic" | "topicSlug" | "intro" | "keywords">;

export function articleSearchIndex(articles: ChristianityArticle[] = ARTICLES): ArticleSearchItem[] {
  return articles.map(({ slug, title, topic, topicSlug, intro, keywords }) => ({ slug, title, topic, topicSlug, intro, keywords }));
}

export function filterArticles<T extends { title: string; topic: string; intro: string; keywords: string[] }>(articles: T[], query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return articles;
  return articles.filter((article) => {
    const haystack = [article.title, article.topic, article.intro, ...article.keywords].join(" ").toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}
