import type { ChristianityArticle } from "./types";

const IMAGE = "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/readtalkpray";

export const ES_FEATURED = [
  {
    slug: "who-is-jesus",
    title: "¿Quién es Jesús?",
    description: "Descubre su vida, su amor y por qué lo cambia todo.",
    button: "Conoce a Jesús",
    image: `${IMAGE}/jesus.png`,
  },
  {
    slug: "why-get-baptized",
    title: "¿Por qué bautizarse?",
    description: "Un paso público de fe que muestra que sigues a Jesús.",
    button: "Aprende sobre el bautismo",
    image: `${IMAGE}/Baptisim.png`,
  },
  {
    slug: "why-join-a-bible-group",
    title: "¿Por qué unirme a un grupo bíblico?",
    description: "Lee la Biblia, habla sobre ella, ora junto a otros y crece en tu fe.",
    button: "Aprende sobre los grupos",
    image: `${IMAGE}/groups.png`,
  },
] as const;

export const ES_QUESTION_CARDS = [
  { slug: "who-is-jesus", title: "¿Quién es Jesús?", image: `${IMAGE}/jesus.png` },
  { slug: "does-god-hear-my-prayers", title: "¿Escucha Dios mis oraciones?", image: `${IMAGE}/prayers.png` },
  { slug: "how-do-i-pray", title: "¿Cómo orar?", image: `${IMAGE}/how%20to%20pray.png` },
  { slug: "how-do-i-read-the-bible", title: "¿Cómo leer la Biblia?", image: `${IMAGE}/read%20bible.png` },
  { slug: "what-does-the-bible-say-about-anxiety", title: "¿Qué dice la Biblia sobre la ansiedad?", image: `${IMAGE}/suffering.png` },
  { slug: "how-do-i-follow-jesus", title: "¿Cómo seguir a Jesús?", image: `${IMAGE}/follow%20jesus.png` },
] as const;

const ES_CORE_ARTICLES: ChristianityArticle[] = [
  {
    slug: "who-is-jesus",
    title: "¿Quién es Jesús?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: [
      "quién es jesús", "jesucristo", "hijo de dios", "salvador", "señor", "evangelio",
      "quien fue jesus", "jesús de nazaret",
    ],
    intro:
      "Jesús es el Cristo, el Hijo de Dios. Es completamente Dios y completamente hombre, y es el único camino al Padre.",
    answerSummary:
      "Jesús es el Cristo, el eterno Hijo de Dios que se hizo hombre de verdad. Vivió sin pecado, murió en la cruz por nuestros pecados y resucitó corporalmente de entre los muertos. Los cristianos lo adoran como Señor y Salvador, y él invita a cada persona a confiar en él y seguirle.",
    faq: [
      {
        question: "¿Es Jesús el único camino a Dios?",
        answer:
          "Jesús dijo: «Yo soy el camino, la verdad y la vida; nadie viene al Padre, sino por mí» (ver Juan 14:6). Él invita a toda clase de personas a venir, y es quien las lleva a casa con Dios.",
      },
      {
        question: "¿Qué afirmó Jesús sobre sí mismo?",
        answer:
          "Afirmó perdonar pecados, ser uno con el Padre y ser el juez de toda la humanidad. Dijo: «Antes que Abraham fuera, yo soy» (ver Juan 8:58), usando un lenguaje que apuntaba al propio Dios.",
      },
      {
        question: "¿Existió Jesús realmente en la historia?",
        answer:
          "Sí. Además de los cuatro Evangelios y el Nuevo Testamento, escritores externos a la Biblia como Josefo y Tácito lo mencionan. Tácito registra que Cristo fue ejecutado bajo Poncio Pilato.",
      },
      {
        question: "¿Cómo puedo comenzar a seguir a Jesús hoy?",
        answer:
          "Habla con Dios con honestidad, apártate del pecado y confía en Jesús como el que murió y resucitó por ti. Luego lee el Evangelio de Juan, bautízate y busca personas que caminen contigo.",
      },
    ],
    references: ["Juan 1:1–14", "Juan 3:16", "Juan 14:6", "Marcos 8:27–29", "1 Corintios 15:3–4"],
    paragraphs: [],
    image: `${IMAGE}/jesus.png`,
    cta: { label: "Lee el Evangelio de Juan", href: "/bible/john/1" },
    sections: [
      {
        heading: "La pregunta que Jesús hizo",
        paragraphs: [
          "Jesús preguntó a sus amigos más cercanos qué decía la gente sobre él. Algunos pensaban que era un profeta. Otros tenían sus propias teorías. Luego les preguntó: «Y vosotros, ¿quién decís que soy yo?». Pedro respondió: «Tú eres el Cristo, el Hijo del Dios viviente» (ver Mateo 16:15–16).",
          "Esa sigue siendo la pregunta más importante que alguien puede responder. Muchas personas respetan a Jesús como un gran maestro. La Biblia te invita a mirar más de cerca.",
        ],
      },
      {
        heading: "Jesús es verdaderamente Dios",
        paragraphs: [
          "Juan abre su Evangelio llamando a Jesús «el Verbo». El Verbo estaba con Dios, y el Verbo era Dios. Todo fue hecho por medio de él. Luego Juan afirma algo asombroso: «Y el Verbo se hizo carne y habitó entre nosotros» (ver Juan 1:14).",
          "Jesús hizo cosas que solo Dios puede hacer. Perdonó los pecados de un paralítico antes de sanar sus piernas. Calmó una tormenta con una sola palabra. Recibió adoración tras resucitar de entre los muertos.",
          "Los líderes religiosos entendían lo que él afirmaba. Por eso querían que lo condenaran a muerte. Sus palabras no dejan mucho espacio para «simplemente un buen maestro».",
        ],
      },
      {
        heading: "Jesús es verdaderamente humano",
        paragraphs: [
          "Jesús nació en Belén y creció en Nazaret. Trabajó, comió, durmió, se cansó y lloró junto a la tumba de un amigo. Fue tentado como nosotros, pero no pecó.",
          "Eso importa para ti. Dios no está lejos ni es incapaz de entender. En Jesús, Dios ha caminado en nuestros zapatos y ha sentido dolor y tristeza reales.",
        ],
      },
      {
        heading: "Lo que Jesús hizo mientras estuvo aquí",
        paragraphs: [
          "Jesús anunció que el Reino de Dios estaba cerca y llamó a las personas a arrepentirse y creer en la buena noticia. Enseñó con autoridad. Sanó enfermos, alimentó a los hambrientos y acogió a quienes otros rechazaban.",
          "Dijo la verdad sobre el pecado, incluidos los tipos silenciosos como el orgullo y la hipocresía. También mostró misericordia a quienes sabían que habían fallado. Ambos gestos eran amor.",
          "Dijo que había venido «a buscar y salvar lo que se había perdido» (ver Lucas 19:10). Esa fue su misión desde el principio.",
        ],
      },
      {
        heading: "Por qué la cruz importa",
        paragraphs: [
          "Jesús no fue simplemente víctima de la política. Dijo que había venido «a dar su vida en rescate por muchos» (ver Marcos 10:45). En la cruz llevó el castigo del pecado en lugar de los pecadores.",
          "Su amor no es un sentimiento vago. Le costó la vida. Romanos dice que Dios muestra su amor hacia nosotros en que, siendo aún pecadores, Cristo murió por nosotros.",
        ],
      },
      {
        heading: "Por qué la resurrección lo cambia todo",
        paragraphs: [
          "Jesús fue sepultado y al tercer día resucitó bodalmente de entre los muertos. Sus seguidores lo vieron, hablaron con él y comieron con él. Pablo escribió que más de quinientas personas lo vieron al mismo tiempo.",
          "Por eso los primeros cristianos lo llamaron Señor. Un maestro muerto puede dejar buenos consejos. Un Salvador resucitado puede perdonar, guiar y dar vida eterna. Él también volverá, tal como prometió.",
        ],
      },
      {
        heading: "Nombres que te dicen quién es él",
        paragraphs: [
          "El nombre Jesús significa «el Señor salva». Cristo no es su apellido; significa el Ungido, el rey prometido que el pueblo de Dios estaba esperando.",
          "La Biblia también lo llama el Cordero de Dios, porque se entregó por el pecado. Él se llama a sí mismo el Buen Pastor, el Pan de vida y la Luz del mundo. Cada nombre revela algo de lo que él hace por las personas.",
        ],
      },
    ],
  },
  {
    slug: "how-can-i-be-saved",
    title: "¿Cómo ser salvo?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: [
      "cómo ser salvo", "salvación", "nacer de nuevo", "cómo me salvo", "fe en jesús",
      "arrepentimiento", "vida eterna", "cómo ser cristiano",
    ],
    intro:
      "La salvación es un regalo de Dios. No se gana con buenas obras ni con esfuerzo religioso, sino que se recibe confiando en Jesús, que murió por tus pecados y resucitó.",
    answerSummary:
      "Para ser salvo, arrepiéntete de tu pecado y confía en que Jesús murió por ti y resucitó. La salvación es un regalo de la gracia de Dios, no algo que se gana. Díselo a Dios con honestidad, recibe su perdón y comienza a seguir a Jesús junto a otros creyentes.",
    faq: [
      {
        question: "¿Qué significa arrepentirse?",
        answer:
          "Arrepentirse es dar la vuelta. Dejas de confiar en ti mismo para estar bien con Dios y empiezas a confiar en Cristo. Incluye reconocer el pecado y querer vivir de manera diferente.",
      },
      {
        question: "¿Puedo perder la salvación?",
        answer:
          "Los cristianos difieren en este punto. Todos coinciden en que quien confía genuinamente en Jesús tiene vida eterna según Juan 3:16. Si te preocupa, habla con Dios honestamente y sigue caminando cerca de él.",
      },
      {
        question: "¿Necesito ser bautizado para ser salvo?",
        answer:
          "La salvación viene por la gracia mediante la fe en Cristo, no por el bautismo. El bautismo es el primer paso de obediencia pública que Jesús ordena a quienes le siguen.",
      },
      {
        question: "¿Qué pasa si mis pecados son muy grandes?",
        answer:
          "No hay pecado que supere la gracia de Dios. Pablo escribió que, siendo aún pecadores, Cristo murió por nosotros (ver Romanos 5:8). Ven tal como eres.",
      },
    ],
    references: ["Romanos 10:9–10", "Efesios 2:8–9", "Juan 3:16", "Romanos 5:8", "Hechos 2:38"],
    paragraphs: [],
    cta: { label: "Comienza tu camino", href: "/app/start" },
    sections: [
      {
        heading: "El problema: todos hemos pecado",
        paragraphs: [
          "Romanos 3:23 dice que todos pecaron y no alcanzan la gloria de Dios. El pecado no es solo hacer algo malo; es vivir como si Dios no existiera o no importara.",
          "El pecado nos separa de Dios, y no podemos salvar esa distancia con esfuerzo propio, religión o buenos modales.",
        ],
      },
      {
        heading: "La solución: lo que Jesús hizo",
        paragraphs: [
          "Dios, en su amor, envió a su Hijo. Jesús vivió sin pecado, murió en la cruz en nuestro lugar y resucitó al tercer día. Eso es el evangelio.",
          "Juan 3:16 lo resume así: Dios amó tanto al mundo que dio a su Hijo único, para que todo el que crea en él no se pierda, sino que tenga vida eterna. Es un regalo, no un salario.",
        ],
      },
      {
        heading: "Tu respuesta: arrepiéntete y cree",
        paragraphs: [
          "Jesús llamó a arrepentirse y creer en la buena noticia (ver Marcos 1:15). Puedes decírselo a Dios con tus propias palabras: reconocer tu pecado, confiar en que Jesús murió y resucitó por ti, y pedirle que sea el Señor de tu vida.",
          "No necesitas palabras perfectas. Dios oye el corazón honesto.",
        ],
      },
      {
        heading: "La fe que salva",
        paragraphs: [
          "Efesios 2:8–9 dice que por gracia sois salvos por medio de la fe; y esto no es de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe.",
          "La fe no es un sentimiento ni una opinión positiva sobre Jesús. Es confiar en él como la única razón por la que estás bien con Dios.",
        ],
      },
      {
        heading: "Una vida nueva comienza",
        paragraphs: [
          "La salvación no es solo el perdón del pasado; es el comienzo de una relación con Dios. Recibes su Espíritu Santo, que vive en ti y te ayuda a conocer a Dios y seguirle.",
          "No tendrás que caminar solo. Jesús promete estar con sus discípulos todos los días hasta el fin del mundo (ver Mateo 28:20).",
        ],
      },
      {
        heading: "Próximos pasos",
        paragraphs: [
          "Cuéntaselo a alguien que siga a Jesús. Pregunta sobre el bautismo. Lee el Evangelio de Juan y ora todos los días, aunque sea brevemente.",
          "Busca un grupo de personas que lean la Biblia, hablen sobre lo que dice y oren juntos. La fe crece mejor en comunidad.",
        ],
      },
    ],
  },
  {
    slug: "how-to-start-a-bible-study",
    title: "¿Cómo empezar un estudio bíblico?",
    topic: "Bible Study & Groups",
    topicSlug: "bible-study-groups",
    keywords: [
      "cómo empezar un estudio bíblico", "grupo bíblico", "estudiar la Biblia",
      "reunión bíblica", "cómo hacer un estudio bíblico en casa", "grupo de estudio",
    ],
    intro:
      "Empezar un estudio bíblico es más sencillo de lo que parece. Solo necesitas a dos o tres personas dispuestas, una Biblia y unas pocas preguntas sencillas.",
    answerSummary:
      "Para empezar un estudio bíblico, invita a dos o tres personas, elige un pasaje corto, y usa tres preguntas sencillas: ¿Qué dice el texto? ¿Qué significa para nosotros? ¿Qué vamos a hacer? Termina con oración. No necesitas ser experto; solo ser fiel.",
    faq: [
      {
        question: "¿Necesito ser teólogo para liderar un estudio bíblico?",
        answer:
          "No. El líder no tiene que tener todas las respuestas. Haz buenas preguntas, deja que el texto hable y está dispuesto a decir «no sé, investiguemos juntos».",
      },
      {
        question: "¿Cuántas personas necesito para comenzar?",
        answer:
          "Jesús dijo que donde dos o tres se reúnen en su nombre, él está presente (ver Mateo 18:20). Con dos personas ya puedes comenzar.",
      },
      {
        question: "¿Por dónde empezamos a leer la Biblia en grupo?",
        answer:
          "El Evangelio de Marcos o Juan son buenos puntos de partida. Son relatos directos de la vida de Jesús y se leen bien en grupo.",
      },
      {
        question: "¿Con qué frecuencia debería reunirse el grupo?",
        answer:
          "Una vez por semana es un ritmo saludable. Lo más importante es la consistencia: una reunión breve y regular supera a las largas reuniones esporádicas.",
      },
    ],
    references: ["Mateo 18:20", "2 Timoteo 3:16–17", "Hechos 17:11", "Hebreos 10:24–25"],
    paragraphs: [],
    cta: { label: "Encuentra un grupo", href: "/#groups" },
    sections: [
      {
        heading: "Por qué estudiar la Biblia juntos",
        paragraphs: [
          "La Biblia fue dada a una comunidad, no solo a individuos. Leerla juntos nos ayuda a entenderla mejor, a animarnos y a rendir cuentas unos a otros.",
          "Hebreos 10:24–25 nos anima a reunirnos y estimularnos al amor y las buenas obras. Un estudio bíblico es una de las formas más sencillas de hacerlo.",
        ],
      },
      {
        heading: "Cómo invitar a las personas",
        paragraphs: [
          "Piensa en dos o tres personas: amigos, vecinos, compañeros de trabajo o familiares. No necesitan ser creyentes ya convencidos. Una invitación simple y directa es lo mejor: «¿Te gustaría leer la Biblia conmigo una vez por semana?».",
          "No esperes las condiciones perfectas. Comienza con quienes estén dispuestos ahora.",
        ],
      },
      {
        heading: "Una estructura sencilla",
        paragraphs: [
          "Lee un pasaje corto (5–15 versículos). Luego haz tres preguntas: ¿Qué dice el texto exactamente? ¿Qué nos dice sobre Dios, sobre las personas o sobre la vida? ¿Qué vamos a hacer esta semana como respuesta?",
          "Termina orando juntos, aunque sea brevemente. Esta estructura Read Talk Pray (Leer, Hablar, Orar) puede caber en 45 minutos.",
        ],
      },
      {
        heading: "El lugar y el tiempo",
        paragraphs: [
          "El lugar no tiene que ser un templo ni una sala elegante. Una mesa de cocina, un parque o una cafetería funcionan perfectamente. Lo que importa es que todos puedan llegar con regularidad.",
          "Elige un horario fijo cada semana para que se convierta en hábito.",
        ],
      },
      {
        heading: "Qué hacer cuando el grupo se queda en silencio",
        paragraphs: [
          "El silencio no es fracaso. Da tiempo para pensar y reformula la pregunta de otra manera. Puedes compartir lo que tú observas y luego preguntar qué piensan los demás.",
          "Si nadie tiene respuestas definitivas, está bien. Pueden anotar la pregunta y buscarla para la próxima reunión.",
        ],
      },
      {
        heading: "Mantén el grupo saludable",
        paragraphs: [
          "Celebra el progreso, no la perfección. Si alguien falta, contáctale durante la semana. Ora por los miembros fuera de las reuniones.",
          "Un grupo sano es un lugar donde las personas se sienten escuchadas, donde la Biblia tiene la última palabra y donde todos están creciendo.",
        ],
      },
    ],
  },
  {
    slug: "how-to-find-a-church",
    title: "¿Cómo encontrar una iglesia?",
    topic: "Finding a Church",
    topicSlug: "finding-a-church",
    keywords: [
      "cómo encontrar una iglesia", "buscar iglesia cristiana", "iglesia local", "iglesia bíblica",
      "cómo elegir iglesia", "iglesia cerca de mí",
    ],
    intro:
      "Dios diseñó la fe para vivirse en comunidad. Encontrar una iglesia local que enseñe la Biblia y ame a las personas es un paso importante en el camino de fe.",
    answerSummary:
      "Busca una iglesia que enseñe la Biblia fielmente, que ame a Dios y a las personas, y en la que puedas crecer y servir. Ve varias semanas antes de decidir, ora para que Dios te guíe y no esperes la iglesia perfecta, sino la que sea fiel.",
    faq: [
      {
        question: "¿Cómo sé si una iglesia es saludable?",
        answer:
          "Una iglesia saludable predica la Biblia fielmente, practica el bautismo y la comunión, se preocupa por los más vulnerables y es transparente en su liderazgo.",
      },
      {
        question: "¿Debo probar varias iglesias?",
        answer:
          "Es razonable visitar algunas antes de comprometerte. Cuando encuentres una que enseñe la Biblia y en la que puedas crecer, comprométete y quédate.",
      },
      {
        question: "¿Qué hago si ninguna iglesia cerca de mí me convence?",
        answer:
          "Comienza con un pequeño grupo de estudio bíblico en tu casa. Dios puede usarte para plantar algo donde no hay nada.",
      },
      {
        question: "¿Necesito ser creyente para visitar una iglesia?",
        answer:
          "No. Las iglesias sanas dan la bienvenida a quienes tienen preguntas. Muchas personas conocen a Jesús por primera vez visitando una iglesia.",
      },
    ],
    references: ["Hechos 2:42–47", "Hebreos 10:24–25", "Efesios 4:11–16", "Mateo 18:20"],
    paragraphs: [],
    cta: { label: "Encuentra un grupo", href: "/#groups" },
    sections: [
      {
        heading: "Por qué necesitamos una iglesia local",
        paragraphs: [
          "El Nuevo Testamento no imagina a ningún cristiano viviendo la fe en solitario. Los primeros creyentes se reunían regularmente para enseñar, partir el pan, orar y animarse mutuamente (ver Hechos 2:42–47).",
          "Hebreos nos dice que no dejemos de congregarnos, sino que nos animemos los unos a los otros, especialmente cuando los tiempos son difíciles.",
        ],
      },
      {
        heading: "Qué buscar",
        paragraphs: [
          "Busca una iglesia que predique la Biblia como autoridad, que celebre el bautismo y la Cena del Señor, que ame a su comunidad y que sea transparente en su gobierno.",
          "No busques la iglesia perfecta; busca una que sea fiel. Todas las iglesias tienen personas imperfectas, incluida tú.",
        ],
      },
      {
        heading: "Cómo dar el primer paso",
        paragraphs: [
          "Busca iglesias en tu área en línea o pregunta a un amigo cristiano de confianza. Visita el servicio principal varias semanas seguidas antes de tomar una decisión.",
          "Presenta brevemente a quien esté en la puerta y no tengas miedo de hacer preguntas sobre los grupos pequeños o cómo involucrarse.",
        ],
      },
      {
        heading: "Comprométete y participa",
        paragraphs: [
          "Cuando encuentres una iglesia fiel, comprométete. Asiste con regularidad, únete a un grupo pequeño y busca una manera de servir.",
          "La pertenencia crece con el tiempo y la participación, no simplemente asistiendo a los servicios.",
        ],
      },
      {
        heading: "Si te has alejado de la iglesia",
        paragraphs: [
          "Quizás fuiste herido, decepcionado o simplemente te fuiste alejando. Esas razones son reales. Dios no te abandona por eso.",
          "Da un paso a la vez. Un grupo bíblico pequeño puede ser un buen punto de entrada antes de volver a una congregación más grande.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-pray",
    title: "¿Cómo orar?",
    topic: "Prayer",
    topicSlug: "prayer",
    keywords: [
      "cómo orar", "cómo rezar", "aprender a orar", "oración", "orar a dios",
      "cómo hacer oración", "oración cristiana",
    ],
    intro:
      "La oración es una conversación con Dios. No necesitas palabras perfectas ni postura especial. Él invita a sus hijos a venir tal como son.",
    answerSummary:
      "Ora hablando con Dios honestamente, como hablarías con un padre amoroso. Puedes adorarle, agradecer, pedir y confesar. Jesús nos dio el Padrenuestro como modelo. Ora a solas y con otros, en cualquier lugar, con tus propias palabras.",
    faq: [
      {
        question: "¿Necesito arrodillarme para orar?",
        answer:
          "La Biblia muestra personas que oran de rodillas, de pie, con el rostro en tierra y caminando. La postura importa menos que el corazón honesto.",
      },
      {
        question: "¿Cuánto tiempo debo orar?",
        answer:
          "No hay una regla fija. Jesús pasó noches enteras en oración, pero también enseñó brevedad sobre cantidad. Comienza con 5 minutos regulares y deja que el hábito crezca.",
      },
      {
        question: "¿Qué hago cuando no encuentro palabras?",
        answer:
          "El Espíritu Santo intercede por nosotros cuando no sabemos cómo orar (ver Romanos 8:26). Puedes simplemente decir: «Señor, aquí estoy». Eso ya es oración.",
      },
      {
        question: "¿Debo orar en voz alta o en silencio?",
        answer:
          "Las dos formas son válidas. La Biblia muestra oraciones en voz alta y en silencio. Lo que importa es la sinceridad, no el volumen.",
      },
    ],
    references: ["Mateo 6:9–13", "Filipenses 4:6–7", "1 Tesalonicenses 5:17", "Lucas 18:1", "Romanos 8:26"],
    paragraphs: [],
    cta: { label: "Lee Mateo 6", href: "/bible/matthew/6" },
    sections: [
      {
        heading: "Qué es la oración",
        paragraphs: [
          "La oración es hablar con Dios. No es un ritual mágico ni una fórmula que hay que recitar. Es una conversación real con el Padre que creó el universo y que te conoce por nombre.",
          "Jesús nos enseñó a llamar a Dios «Padre nuestro». Eso dice mucho: puedes acercarte a él con confianza, como un hijo a un padre amoroso.",
        ],
      },
      {
        heading: "El modelo del Padrenuestro",
        paragraphs: [
          "En Mateo 6:9–13, Jesús enseñó una oración que cubre todo lo que necesitamos: adorar a Dios, pedir que su voluntad se haga, pedir el pan de cada día, pedir perdón y perdonar a otros, y pedir protección contra el mal.",
          "No tienes que recitar estas palabras de memoria como una fórmula. Úsalas como un mapa de lo que puedes traer a Dios.",
        ],
      },
      {
        heading: "Ora en cuatro dimensiones",
        paragraphs: [
          "Puedes usar el sencillo patrón A-C-C-S: Adoración (di quién es Dios), Confesión (di lo que has hecho mal), Consagración o agradecimiento (da gracias), Súplica (pide por tus necesidades y las de otros).",
          "No tienes que seguir un orden fijo. Lo importante es que tu corazón esté presente.",
        ],
      },
      {
        heading: "Ora con constancia",
        paragraphs: [
          "Pablo dice «orad sin cesar» (1 Tesalonicenses 5:17). Eso no significa estar de rodillas todo el día, sino vivir con una actitud de dependencia de Dios, como un canal de comunicación siempre abierto.",
          "Fija un momento regular para orar: al despertar, al comer o antes de dormir. La consistencia importa más que la duración.",
        ],
      },
      {
        heading: "Ora con otros",
        paragraphs: [
          "Jesús prometió estar presente donde dos o tres se reúnen en su nombre (ver Mateo 18:20). Orar juntos en un grupo bíblico te anima y te ayuda a ver cómo Dios responde.",
          "No tienes que saber mucho para orar en grupo. Una oración breve y sincera vale más que un discurso largo e impresionante.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-read-the-bible",
    title: "¿Cómo leer la Biblia?",
    topic: "The Bible",
    topicSlug: "the-bible",
    keywords: [
      "cómo leer la biblia", "cómo estudiar la biblia", "biblia para principiantes",
      "cómo entender la biblia", "por dónde empezar a leer la biblia",
    ],
    intro:
      "Comienza poco a poco, comienza con Jesús y sigue adelante. La Biblia es la Palabra de Dios, y un principiante puede leerla sin necesidad de saberlo todo de antemano.",
    answerSummary:
      "Lee la Biblia poco a poco, comenzando por el Evangelio de Juan. Ora pidiendo entendimiento, lee en contexto y pregúntate qué dice el pasaje sobre Dios, qué significa y qué debes hacer. Luego ponlo en práctica y habla de ello con otras personas.",
    faq: [
      {
        question: "¿Qué significan los números en referencias como Juan 3:16?",
        answer:
          "Juan es el libro, 3 es el capítulo y 16 es el versículo. Los números fueron agregados después para ayudar a los lectores a encontrar los lugares.",
      },
      {
        question: "¿Cuál es la diferencia entre el Antiguo y el Nuevo Testamento?",
        answer:
          "El Antiguo Testamento narra la creación, el pueblo de Israel y las promesas de Dios antes de Jesús. El Nuevo Testamento narra a Jesús, sus seguidores y el significado de su venida.",
      },
      {
        question: "¿Puedo escuchar la Biblia en lugar de leerla?",
        answer:
          "Sí. Gran parte de las Escrituras fue escuchada antes de ser leída. Escucha con atención, haz pausas para reflexionar y repite lo que no captaste.",
      },
      {
        question: "¿Cómo sé si estoy entendiéndola correctamente?",
        answer:
          "Lee los capítulos que la rodean, compara los pasajes claros con los más difíciles y habla de ella con creyentes más maduros. Está dispuesto a que el texto te corrija.",
      },
    ],
    references: ["2 Timoteo 3:16–17", "Salmo 119:105", "Hechos 17:11", "Lucas 24:27", "Santiago 1:22"],
    paragraphs: [],
    cta: { label: "Lee Juan 1", href: "/bible/john/1" },
    sections: [
      {
        heading: "Comienza por el Evangelio de Juan",
        paragraphs: [
          "Juan fue escrito para que los lectores creyeran que Jesús es el Cristo y tuvieran vida en su nombre. Es un buen punto de partida. Lee un capítulo, o incluso una escena, a la vez.",
          "No necesitas comenzar por el Génesis y forzarte hasta el final. La Biblia entera apunta a Jesús, como él mismo mostró a sus amigos en el camino a Emaús.",
        ],
      },
      {
        heading: "Qué tipo de libro es",
        paragraphs: [
          "La Biblia es una biblioteca de sesenta y seis libros. Incluye historia, ley, poesía, sabiduría, profecía, Evangelios y cartas.",
          "Cada tipo se lee de manera un poco diferente. Un salmo usa imágenes y sentimientos. Una carta desarrolla un argumento para personas reales. Una historia muestra lo que sucedió, lo cual no siempre es lo que Dios aprueba.",
        ],
      },
      {
        heading: "Lee con algunas preguntas",
        paragraphs: [
          "Pregunta qué dice el pasaje sobre Dios. Pregunta qué dice sobre las personas. Fíjate en el contexto: quién habla, quién escucha y qué sucedió justo antes de este capítulo.",
          "Pregunta qué significaba para los primeros lectores y cómo se aplica hoy. No tomes una sola línea y la conviertas en algo que el capítulo no dice.",
          "Luego pregunta qué debes hacer con ello. Las Escrituras son útiles para enseñar, corregir y entrenar en justicia; están hechas para ser obedecidas, no solo admiradas.",
        ],
      },
      {
        heading: "Crea un hábito que puedas mantener",
        paragraphs: [
          "Elige un momento regular y un lugar tranquilo. Diez o quince minutos es un buen comienzo. Guarda un marcador de páginas para nunca preguntarte qué leer.",
          "Escribe una frase o pregunta cada día. Si un día no lo haces, simplemente continúa. La culpa es mal motivador.",
        ],
      },
      {
        heading: "Lee con otras personas",
        paragraphs: [
          "Los bereanos fueron elogiados por examinar las Escrituras a diario para ver si las cosas eran así (ver Hechos 17:11). Escucha, abre la Biblia y comprueba lo que dice.",
          "Read Talk Pray está construido para esto. Lee un pasaje juntos, habla sobre lo que significa y ora. Encuentra un grupo cerca de ti o comienza uno con un amigo.",
        ],
      },
    ],
  },
  {
    slug: "does-god-hear-my-prayers",
    title: "¿Escucha Dios mis oraciones?",
    topic: "Prayer",
    topicSlug: "prayer",
    keywords: [
      "escucha dios mis oraciones", "dios escucha la oración", "oración sin respuesta",
      "dios responde oraciones", "por qué dios no responde mis oraciones",
    ],
    intro:
      "Sí. Dios invita a las personas a orar y las escucha. Responde con sabiduría, no como una máquina que concede cada pedido a nuestra manera y en nuestro tiempo.",
    answerSummary:
      "Sí. Dios escucha a sus hijos y recibe sus oraciones por medio de Jesús. Responde como un Padre sabio: a veces con sí, a veces con todavía no, y a veces con algo diferente. El silencio o la demora no significan que fuiste ignorado. Sigue pidiendo con honestidad y confía en su voluntad.",
    faq: [
      {
        question: "¿Por qué Dios no ha respondido mi oración?",
        answer:
          "Puede estar diciendo espera, dando algo diferente y mejor, o haciendo algo que aún no puedes ver. Algunas cosas no las aprendemos en esta vida. Sigue trayéndoselas.",
      },
      {
        question: "¿El pecado impide que Dios me escuche?",
        answer:
          "Aferrarse al pecado daña la comunión con Dios (ver Salmo 66:18). Confiésalo honestamente. Él es fiel para perdonar, así que la culpa no necesita mantenerte alejado.",
      },
      {
        question: "¿Escucha Dios las oraciones de alguien que todavía no cree?",
        answer:
          "Dios conoce cada corazón. Un clamor sincero por misericordia es exactamente lo que Jesús recibe con gusto. Ven al Padre por medio de él.",
      },
      {
        question: "¿Necesito más fe para que Dios responda?",
        answer:
          "Jesús alentó la fe, incluso la fe pequeña. Pero una petición sin respuesta no es prueba de que tu fe falló. Pablo pidió tres veces que le quitaran un aguijón, y Dios le dio gracia en lugar de quitarlo.",
      },
    ],
    references: ["1 Juan 5:14–15", "Filipenses 4:6–7", "Salmo 34:17", "Mateo 7:7–11", "Mateo 6:9–13"],
    paragraphs: [],
    cta: { label: "Lee Mateo 6", href: "/bible/matthew/6" },
    sections: [
      {
        heading: "Dios te invita a hablar con él",
        paragraphs: [
          "La oración no es un ritual reservado para personas que tienen las palabras correctas. Jesús enseñó a sus seguidores a orar de forma sencilla, llamando a Dios Padre. Filipenses dice que traigamos nuestras peticiones a Dios con acción de gracias en lugar de consumirnos con la ansiedad.",
          "Jesús también les dijo que pidieran, buscaran y llamaran. Comparó a Dios con un padre que da buenos regalos a sus hijos, no con un extraño que ignora la puerta (ver Mateo 7:7–11).",
        ],
      },
      {
        heading: "Él escucha",
        paragraphs: [
          "Juan escribe: «si pedimos cualquier cosa según su voluntad, él nos oye» (ver 1 Juan 5:14). Los Salmos dicen que el Señor escucha el clamor de los justos y los libra de sus angustias.",
          "Escuchar no es lo mismo que estar de acuerdo instantáneamente con cada plan que traemos. Dios es un Padre, no una máquina expendedora. Sabe lo que necesitamos antes de que lo pidamos, y aun así quiere que lo pidamos. El pedir es parte de la relación.",
        ],
      },
      {
        heading: "Él responde según su voluntad",
        paragraphs: [
          "A veces la respuesta es sí. A veces es todavía no. A veces Dios da un bien diferente al que nombramos. Algunas peticiones son rechazadas porque no nos harían bien. Esa también es una respuesta.",
          "El propio Jesús oró en el huerto antes de la cruz: «no se haga mi voluntad, sino la tuya» (ver Lucas 22:42). El Padre lo escuchó, y el camino aun así pasó por el sufrimiento hasta llegar a la resurrección.",
        ],
      },
      {
        heading: "Cuando parece que nadie escucha",
        paragraphs: [
          "Algunos Salmos preguntan: «¿Hasta cuándo?». Sus autores se sintieron olvidados y siguieron orando de todas formas. Estás en buena compañía.",
          "Cuando no puedas encontrar palabras, pide a un amigo que ore contigo. Deja que otra persona lleve la frase por un tiempo.",
        ],
      },
      {
        heading: "Sigue orando",
        paragraphs: [
          "El Padrenuestro es un patrón: adora a Dios, pide que se haga su voluntad, pide el pan de cada día, pide perdón y pide ayuda frente a la tentación. Puedes orar así con tus propias palabras.",
          "Lleva una lista corta de peticiones y fechas. Con el tiempo puede que notes respuestas que habrías olvidado. Ora a solas y con otras personas.",
        ],
      },
    ],
  },
  {
    slug: "what-does-the-bible-say-about-anxiety",
    title: "¿Qué dice la Biblia sobre la ansiedad?",
    topic: "Christian Living",
    topicSlug: "christian-living",
    keywords: [
      "qué dice la biblia sobre la ansiedad", "biblia ansiedad", "ansiedad cristiana",
      "versículos sobre la ansiedad", "miedo ansiedad biblia", "cómo vencer la ansiedad",
    ],
    intro:
      "La ansiedad es real, y la Biblia no pretende lo contrario. Dios no reprende a los que se preocupan; los invita a traerle su carga y recibir su paz.",
    answerSummary:
      "La Biblia toma en serio la ansiedad. Nos invita a traer cada preocupación a Dios en oración, con acción de gracias. Su promesa es una paz que supera todo entendimiento. Jesús también llama a los agotados a ir a él y encontrar descanso. No tienes que cargar solo el peso.",
    faq: [
      {
        question: "¿Significa tener ansiedad que tengo poca fe?",
        answer:
          "No. La Biblia muestra a personas de gran fe que experimentaron miedo y angustia. El llamado a no angustiarse va acompañado de una promesa de ayuda, no de una acusación.",
      },
      {
        question: "¿Puedo buscar ayuda profesional si soy cristiano?",
        answer:
          "Sí. La oración y la comunidad no excluyen la atención médica. Un médico o consejero puede ser parte de cómo Dios te ayuda. No hay vergüenza en pedir ayuda.",
      },
      {
        question: "¿Qué versículos puedo leer cuando me siento ansioso?",
        answer:
          "Filipenses 4:6–7, Mateo 11:28–30, Salmo 23, Isaías 41:10 y 1 Pedro 5:7 son buenos puntos de partida. Léelos despacio y orálos de vuelta a Dios.",
      },
      {
        question: "¿Qué hago si mi ansiedad es muy grave?",
        answer:
          "Busca ayuda ahora. Habla con alguien de confianza, un médico o un consejero. Si piensas en hacerte daño, llama a una línea de crisis o a los servicios de emergencia. Tu vida importa.",
      },
    ],
    references: ["Filipenses 4:6–7", "Mateo 11:28–30", "1 Pedro 5:7", "Salmo 23", "Isaías 41:10"],
    paragraphs: [],
    cta: { label: "Encuentra un grupo", href: "/#groups" },
    sections: [
      {
        heading: "Dios conoce tu ansiedad",
        paragraphs: [
          "Jesús no dice «no tengas miedo» como si preocuparse fuera un pecado que debes suprimir. Lo dice como el Dios que entiende nuestra fragilidad y quiere hacerse cargo de ella.",
          "El Salmo 139 dice que Dios conoce nuestros pensamientos desde lejos. No tienes que llegar a Dios con un corazón que ya está en paz. Puedes llegar con la ansiedad misma.",
        ],
      },
      {
        heading: "El remedio que Dios ofrece",
        paragraphs: [
          "Filipenses 4:6–7 dice: «No os afanéis por nada; sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús».",
          "El patrón es: en lugar de dar vueltas a la preocupación, llévala a Dios. Añade acción de gracias, que ancla la mente en lo que ya es verdad. Luego recibe la paz que Dios da.",
        ],
      },
      {
        heading: "Jesús llama a los agotados",
        paragraphs: [
          "Jesús dijo: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar» (Mateo 11:28). No dice «ven cuando te hayas calmado». Dice ven ahora, tal como estás.",
          "El descanso que Jesús ofrece no es la ausencia de dificultades; es la presencia de un Señor que lleva la carga contigo.",
        ],
      },
      {
        heading: "Prácticas concretas",
        paragraphs: [
          "Cuando llegue la ansiedad, escribe la preocupación y luego escribe una verdad de la Biblia sobre ese tema. Ora por ello y entrégaselo a Dios.",
          "Habla de lo que sientes con una persona de confianza. La ansiedad crece en el silencio y en la soledad. Un grupo bíblico puede ser un lugar seguro para ser honesto.",
        ],
      },
      {
        heading: "Una paz que no depende de las circunstancias",
        paragraphs: [
          "Pablo escribió Filipenses desde la prisión. La paz que describe no es el resultado de tener todo resuelto. Viene de conocer a Cristo en cualquier circunstancia.",
          "No tienes que esperar a que el problema se resuelva para tener paz. Puedes tenerla en medio del problema, cuando tu corazón está anclado en Dios.",
        ],
      },
    ],
  },
  {
    slug: "why-join-a-bible-group",
    title: "¿Por qué unirme a un grupo bíblico?",
    topic: "Bible Study & Groups",
    topicSlug: "bible-study-groups",
    keywords: [
      "por qué unirme a un grupo bíblico", "grupo de estudio bíblico", "comunidad cristiana",
      "grupos bíblicos", "beneficios de un grupo bíblico", "compañerismo cristiano",
    ],
    intro:
      "Dios no diseñó la fe para vivirla en solitario. Un grupo bíblico es el lugar donde la Biblia se lee, se entiende mejor y la fe se vive en comunidad real.",
    answerSummary:
      "Un grupo bíblico te ayuda a crecer en fe, entender mejor la Biblia, recibir ánimo en momentos difíciles y desarrollar amistades reales. Los primeros cristianos lo hacían, y Jesús prometió estar donde dos o tres se reúnen en su nombre. No tienes que crecer solo.",
    faq: [
      {
        question: "¿Qué ocurre en un grupo bíblico?",
        answer:
          "Un grupo típico lee un pasaje, hace preguntas sobre él, habla de lo que significa y termina orando juntos. Algunos también comparten comida. Es sencillo y efectivo.",
      },
      {
        question: "¿Qué pasa si soy nuevo en la Biblia?",
        answer:
          "Un buen grupo te da la bienvenida en el punto donde estás. Tus preguntas enriquecen la discusión. No necesitas saber nada de antemano.",
      },
      {
        question: "¿Con qué frecuencia se reúne un grupo?",
        answer:
          "La mayoría se reúne semanalmente. La consistencia importa más que la duración. Una reunión breve y regular tiene más impacto que las reuniones esporádicas largas.",
      },
      {
        question: "¿Cómo encuentro un grupo cerca de mí?",
        answer:
          "Puedes buscar en nuestra página de grupos, preguntar en tu iglesia local o invitar a un par de amigos y comenzar uno tú mismo.",
      },
    ],
    references: ["Hechos 2:42–47", "Hebreos 10:24–25", "Gálatas 6:2", "Mateo 18:20"],
    paragraphs: [],
    cta: { label: "Encuentra un grupo", href: "/#groups" },
    sections: [
      {
        heading: "Fuimos hechos para la comunidad",
        paragraphs: [
          "El libro de Hechos describe a la primera iglesia como personas que se dedicaban a la enseñanza, al compañerismo, a partir el pan y a la oración. Compartían la vida, no solo una reunión semanal.",
          "Jesús dijo que donde dos o tres se reúnen en su nombre, él está presente (ver Mateo 18:20). Un grupo pequeño no es una iglesia de segunda clase; es una de las formas en que su pueblo se encuentra con él.",
        ],
      },
      {
        heading: "Entendemos mejor la Biblia juntos",
        paragraphs: [
          "Cada persona trae algo diferente al texto: una experiencia, una pregunta, un ángulo que tú no habías visto. Eso enriquece la lectura.",
          "Los bereanos examinaban las Escrituras a diario para ver si lo que escuchaban era verdad (ver Hechos 17:11). Leer en comunidad te ayuda a ir más despacio, a preguntar más y a recordar más.",
        ],
      },
      {
        heading: "Nos sostenemos unos a otros",
        paragraphs: [
          "Hebreos dice que nos estimulemos al amor y a las buenas obras, y que no dejemos de congregarnos (ver Hebreos 10:24–25). Las personas notan cuando no estás. Se preocupan. Oran.",
          "Pablo escribe: «Sobrellevad los unos las cargas de los otros, y cumplid así la ley de Cristo» (Gálatas 6:2). La fe en comunidad es práctica: alguien te dice la verdad cuando te desvías y te ayuda a levantarte cuando caes.",
        ],
      },
      {
        heading: "Crecemos en nuestra fe",
        paragraphs: [
          "Escuchar cómo Dios ha estado trabajando en la vida de otra persona fortalece tu propia fe. Orar juntos amplía tu perspectiva de lo que Dios puede hacer.",
          "La fe que se comparte se profundiza. No es que la fe solitaria sea mala; es que la fe comunitaria tiene dimensiones que no se pueden experimentar solo.",
        ],
      },
      {
        heading: "Cómo dar el primer paso",
        paragraphs: [
          "Busca un grupo en nuestra página, visita tu iglesia local o invita a un par de amigos y comienza uno en tu casa o en una cafetería.",
          "No esperes las condiciones perfectas. El grupo imperfecto que se reúne hoy es mejor que el grupo perfecto que nunca se forma.",
        ],
      },
    ],
  },
  {
    slug: "how-do-i-follow-jesus",
    title: "¿Cómo seguir a Jesús?",
    topic: "Jesus Christ",
    topicSlug: "jesus-christ",
    keywords: [
      "cómo seguir a jesús", "ser discípulo de jesús", "cómo ser cristiano",
      "seguir a cristo", "discipulado cristiano",
    ],
    intro:
      "Seguir a Jesús comienza con confiar en él, no con ganarse una puntuación religiosa. Él llama a las personas a arrepentirse del pecado, creer el evangelio y aprender su camino junto a otros.",
    answerSummary:
      "Comienza a seguir a Jesús apartándote del pecado y confiando en que él murió por ti y resucitó. Díselo a Dios. Luego bautízate, lee los Evangelios, ora a diario, obedece lo que aprendes y camina con otros creyentes en un grupo e iglesia.",
    faq: [
      {
        question: "¿Tengo que cambiar mi vida antes de seguir a Jesús?",
        answer:
          "No. Ven como eres y disponte a ser cambiado. Jesús llamó a las personas en medio de sus vidas ordinarias y desordenadas.",
      },
      {
        question: "¿Qué es un buen primer semana siguiendo a Jesús?",
        answer:
          "Lee Juan del capítulo 1 al 7, un capítulo por día. Ora cada día, cuéntale a un cristiano tu decisión y busca un grupo al que unirte.",
      },
      {
        question: "¿Qué hago si mi familia no entiende?",
        answer:
          "Sé paciente, amable y honesto. Deja que vean amor y humildad con el tiempo. Si enfrentas peligro, busca ayuda sabia y protección.",
      },
    ],
    references: ["Marcos 1:15", "Lucas 9:23", "Romanos 10:9–10", "Juan 14:15", "Mateo 28:19–20"],
    paragraphs: [],
    cta: { label: "Encuentra un grupo", href: "/#groups" },
    sections: [
      {
        heading: "El evangelio como punto de partida",
        paragraphs: [
          "Jesús, el Hijo de Dios, vivió sin pecado, murió en la cruz por nuestros pecados y resucitó de entre los muertos. Esa es la buena noticia. Él es Salvador y Señor.",
          "La salvación es un regalo de Dios. Se recibe por gracia mediante la fe en Jesús. No puedes ganártela con asistencia a la iglesia, bondad o esfuerzo. Esas cosas importan, pero no compran el perdón.",
        ],
      },
      {
        heading: "Arrepiéntete y confía en él",
        paragraphs: [
          "El primer llamado público de Jesús fue sencillo: arrepentíos y creed en el evangelio (ver Marcos 1:15). El arrepentimiento es un giro. Dejas de confiar en ti mismo para estar bien con Dios y empiezas a confiar en Cristo.",
          "Pablo dice que si confiesas con tu boca que Jesús es Señor y crees en tu corazón que Dios lo resucitó de entre los muertos, serás salvo (ver Romanos 10:9). Díselo a él con tus propias palabras y de corazón.",
        ],
      },
      {
        heading: "Da tus primeros pasos",
        paragraphs: [
          "Cuéntaselo a un creyente. Pregunta sobre el bautismo, la señal pública de que perteneces a Jesús.",
          "Consigue una Biblia que puedas entender y empieza con Juan. Habla con Dios todos los días, aunque sea brevemente.",
        ],
      },
      {
        heading: "Una vida de discípulo",
        paragraphs: [
          "Jesús dijo que cualquiera que quisiera seguirle debía negarse a sí mismo, tomar su cruz a diario y seguirle. Seguirle cuesta comodidad. También es donde se encuentra la vida real.",
          "Cuando tropieces, confiésalo y levántate de nuevo. El Espíritu Santo vive en los creyentes para ayudarlos.",
        ],
      },
      {
        heading: "Camina con otros",
        paragraphs: [
          "Jesús envía a su pueblo a hacer discípulos, bautizarlos y enseñarles a obedecer todo lo que él mandó. Nadie está diseñado para descubrir esto en solitario.",
          "Encuentra un grupo bíblico. Lee con ellos, habla sobre lo que Jesús dijo y ora juntos. Así la fe se convierte en una vida compartida en lugar de una idea privada.",
        ],
      },
    ],
  },
  {
    slug: "why-get-baptized",
    title: "¿Por qué bautizarse?",
    topic: "New Christians",
    topicSlug: "new-christians",
    keywords: [
      "por qué bautizarse", "bautismo cristiano", "qué es el bautismo", "bautismo en agua",
      "bautismo bíblico", "importancia del bautismo",
    ],
    intro:
      "El bautismo es el primer paso de obediencia pública que Jesús ordena a quienes le siguen. Es una declaración visible de fe, no un ritual que gana la salvación.",
    answerSummary:
      "El bautismo es el acto por el que un creyente dice públicamente que pertenece a Jesús. Jesús lo ordenó y los primeros discípulos lo practicaron de inmediato. No salva por sí solo, pero es el paso obediente que sigue a la fe. Si confías en Jesús, bautízate.",
    faq: [
      {
        question: "¿Necesito bautizarme para ser salvo?",
        answer:
          "La salvación viene por gracia mediante la fe, no por el bautismo (ver Efesios 2:8–9). Sin embargo, Jesús lo ordenó, y la obediencia es parte de seguirle.",
      },
      {
        question: "¿Se puede bautizar a bebés?",
        answer:
          "Las iglesias difieren en este punto. Algunos bautizan a bebés como señal de la promesa de la alianza. Otros bautizan solo a creyentes que confiesan su fe. Habla con tu iglesia local sobre lo que enseña la Biblia.",
      },
      {
        question: "¿Importa si es por inmersión o por aspersión?",
        answer:
          "Las iglesias también difieren aquí. La imagen bíblica del bautismo como «ser sepultado y resucitar» apunta a la inmersión, aunque hay tradiciones respetables que practican la aspersión.",
      },
      {
        question: "¿Qué debo hacer si ya fui bautizado de bebé y luego creí?",
        answer:
          "Habla con un pastor de confianza. Algunos consideran suficiente el bautismo de infantes; otros recomiendan rebautizarse después de la fe personal. Lo más importante es la fe en Cristo.",
      },
    ],
    references: ["Mateo 28:19–20", "Hechos 2:38", "Romanos 6:3–4", "Marcos 16:16", "Efesios 2:8–9"],
    paragraphs: [],
    image: `${IMAGE}/Baptisim.png`,
    cta: { label: "Comienza tu camino", href: "/app/start" },
    sections: [
      {
        heading: "Qué es el bautismo",
        paragraphs: [
          "El bautismo es ser sumergido (o rociado con) agua en el nombre del Padre, del Hijo y del Espíritu Santo. Es el rito de iniciación que Jesús instituyó para todos sus seguidores (ver Mateo 28:19–20).",
          "No es una tradición opcional. Jesús fue bautizado, ordenó el bautismo y los primeros convertidos en Hechos fueron bautizados ese mismo día.",
        ],
      },
      {
        heading: "Qué simboliza",
        paragraphs: [
          "Romanos 6:3–4 dice que al ser bautizados en Cristo Jesús somos bautizados en su muerte; y así como Cristo fue resucitado de entre los muertos, también nosotros andamos en novedad de vida.",
          "El bautismo es una imagen viva: la vida antigua queda atrás (sepultada bajo el agua) y surge una vida nueva. Dice públicamente: «Pertenezco a Jesús».",
        ],
      },
      {
        heading: "Una declaración pública",
        paragraphs: [
          "La fe puede ser privada, pero el bautismo es un acto comunitario. Se hace delante de testigos. Es como poner tu nombre en la lista.",
          "Para los primeros creyentes, el bautismo podía costarles algo. Era una línea que cruzaban delante de su familia y vecinos.",
        ],
      },
      {
        heading: "El primer paso de obediencia",
        paragraphs: [
          "Jesús dijo que quien lo amaba guardaría sus mandamientos (ver Juan 14:15). El bautismo es el primero de ellos que un nuevo creyente da. Es la respuesta obediente a la fe.",
          "Si confías en Jesús y no te has bautizado, el siguiente paso es claro. Habla con tu iglesia o grupo bíblico y da ese paso.",
        ],
      },
      {
        heading: "El bautismo y la comunidad",
        paragraphs: [
          "Bautizarse en el nombre de Jesús es ser incorporado a su pueblo. No es un acto solitario; es entrar en la familia.",
          "Celebrar el bautismo de alguien es uno de los momentos más gozosos en la vida de una iglesia. Es una muestra de que el evangelio sigue llegando a nuevas personas.",
        ],
      },
    ],
  },
  {
    slug: "what-is-the-gospel",
    title: "¿Qué es el evangelio?",
    topic: "Salvation",
    topicSlug: "salvation",
    keywords: [
      "qué es el evangelio", "evangelio cristiano", "buenas nuevas", "mensaje de salvación",
      "qué es el evangelio de jesús", "resumen del evangelio",
    ],
    intro:
      "El evangelio es la buena noticia de que Jesucristo murió por nuestros pecados, fue sepultado y resucitó al tercer día, y que todo el que confía en él es perdonado y recibe vida eterna.",
    answerSummary:
      "El evangelio es la buena noticia sobre Jesucristo. Murió por nuestros pecados, fue sepultado y resucitó al tercer día. Dios perdona y da vida eterna a todo el que se aparta del pecado y confía en él. Es un regalo de gracia, no una recompensa por buena conducta.",
    faq: [
      {
        question: "¿Cuál es la diferencia entre «el evangelio» y «los Evangelios»?",
        answer:
          "El evangelio es el mensaje de lo que Jesús ha hecho. Mateo, Marcos, Lucas y Juan son cuatro relatos escritos, llamados Evangelios, que cuentan esa historia.",
      },
      {
        question: "¿Cómo explico el evangelio a un amigo?",
        answer:
          "Mantenlo sencillo: Dios nos hizo y nos ama; hemos pecado; Jesús murió y resucitó por nosotros; somos invitados a arrepentirnos y confiar en él. Luego abre Juan 3 juntos.",
      },
      {
        question: "¿Los creyentes todavía necesitan el evangelio después de creer?",
        answer:
          "Sí. Es de donde siguen viniendo el perdón, la seguridad y la fuerza para obedecer. Los creyentes nunca se gradúan de la buena noticia.",
      },
    ],
    references: ["1 Corintios 15:1–4", "Romanos 1:16", "Romanos 3:23", "Marcos 1:15", "Juan 3:16"],
    paragraphs: [],
    cta: { label: "Encuentra un grupo", href: "/#groups" },
    sections: [
      {
        heading: "Buenas noticias, no buenos consejos",
        paragraphs: [
          "Evangelio significa buenas noticias. Son noticias sobre lo que Jesús ha hecho, no una escalera de tareas para ganarse el favor de Dios.",
          "Pablo da un resumen breve: «Cristo murió por nuestros pecados, conforme a las Escrituras; y que fue sepultado, y que resucitó al tercer día, conforme a las Escrituras» (ver 1 Corintios 15:3–4).",
        ],
      },
      {
        heading: "La historia en cuatro pasos",
        paragraphs: [
          "Dios hizo a las personas para conocerlo y vivir con él. De ahí viene nuestra dignidad y nuestro valor.",
          "Todos nos hemos apartado. Romanos 3:23 dice que todos pecaron y no alcanzan la gloria de Dios. El pecado nos separa de Dios, y no podemos reparar eso nosotros solos.",
          "Jesús, el Hijo de Dios, vivió sin pecado, murió en nuestro lugar y resucitó de entre los muertos.",
          "Ahora somos invitados a responder. Jesús dijo: «Arrepentíos y creed en el evangelio» (Marcos 1:15).",
        ],
      },
      {
        heading: "Qué sucede cuando crees",
        paragraphs: [
          "Eres perdonado y quedas en paz con Dios. Recibes el Espíritu Santo y te conviertes en parte de la familia de Dios. La vida eterna comienza ahora y continúa más allá de la muerte.",
          "Esto no es porque tu fe sea impresionante. Es porque Jesús es capaz de salvar.",
        ],
      },
      {
        heading: "Lo que el evangelio no es",
        paragraphs: [
          "No es una promesa de que la vida será fácil o de que te harás rico. No es un programa político ni una lista de reglas.",
          "También es más que «sé buena persona». Los buenos consejos te dicen qué debes hacer. Las buenas noticias te dicen qué se ha hecho por ti.",
        ],
      },
      {
        heading: "Una imagen de gracia",
        paragraphs: [
          "Jesús contó la historia de dos hombres que oraron. Uno enumeró sus buenas obras. El otro no podía ni levantar los ojos y pidió a Dios que tuviera misericordia de él, un pecador. Jesús dijo que el segundo se fue a su casa justificado.",
          "Así es como las personas siguen viniendo. Con las manos vacías es suficiente.",
        ],
      },
      {
        heading: "Un mensaje para compartir",
        paragraphs: [
          "Pablo dijo que el evangelio es el poder de Dios para salvación de todo aquel que cree (ver Romanos 1:16). Las personas ordinarias pueden transmitirlo.",
          "Los grupos de Read Talk Pray aprenden a compartirlo con palabras sencillas: el amor de Dios, nuestro pecado, la muerte y resurrección de Jesús, y la invitación a confiar en él.",
        ],
      },
    ],
  },
];

export const ES_ARTICLES: ChristianityArticle[] = ES_CORE_ARTICLES;

export function getEsArticle(slug: string): ChristianityArticle | undefined {
  return ES_ARTICLES.find((article) => article.slug === slug);
}

export type EsArticleSearchItem = Pick<
  ChristianityArticle,
  "slug" | "title" | "topic" | "topicSlug" | "intro" | "keywords"
>;

export function esArticleSearchIndex(articles: ChristianityArticle[] = ES_ARTICLES): EsArticleSearchItem[] {
  return articles.map(({ slug, title, topic, topicSlug, intro, keywords }) => ({
    slug,
    title,
    topic,
    topicSlug,
    intro,
    keywords,
  }));
}
