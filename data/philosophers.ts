export interface PhilosophicalConcept {
  name: string;
  latinOrGreek?: string;
  explanation: string;
}

export interface SeminalWork {
  title: string;
  year: string;
  summary: string;
}

export interface PureWisdomPrinciple {
  axiom: string;
  latinOrGreek?: string;
  essence: string;
  contemplation: string;
}

export interface SimpleWordsGuide {
  readTime: string;
  hook: string;
  simpleSummary: string;
  modernRelevance: string;
  takeaways: {
    title: string;
    detail: string;
  }[];
  dailyPractice: string;
}

export interface PhilosopherCourse {
  id: string;
  name: string;
  title: string;
  tagline: string;
  image: string;
  era: string;
  school: string;
  quote: string;
  quoteSource: string;
  overview: string;
  simpleWords: SimpleWordsGuide;
  biography: string;
  coreQuestion: string;
  epistemicParadox: string;
  pureWisdom: PureWisdomPrinciple[];
  keyConcepts: PhilosophicalConcept[];
  seminalWorks: SeminalWork[];
  famousQuotes: string[];
  modules: {
    title: string;
    description: string;
    lessons: string[];
  }[];
  duration: string;
  level: string;
}

export const PHILOSOPHER_COURSES: PhilosopherCourse[] = [
  // 1. DESCARTES
  {
    id: "descartes",
    name: "RENÉ DESCARTES",
    title: "Cartesian Doubt & Foundations of Modern Rationalism",
    tagline: "How to question what you were taught until you find what is undeniably true.",
    image: "/images/descartes.webp",
    era: "1596 – 1650 (Early Modern • France)",
    school: "Rationalism, Epistemology & Dualism",
    quote: "Cogito, ergo sum. (I think, therefore I am.)",
    quoteSource: "Discourse on the Method (1637) & Meditations on First Philosophy (1641)",
    overview:
      "Regarded as the Father of Modern Western Philosophy, René Descartes fundamentally disrupted Scholastic traditions by refusing to accept any belief that could possibly be doubted. Through radical doubt, he reconstructed knowledge on the bedrock of self-conscious thought.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "What if everything you see, hear, and believe could be an illusion?",
      simpleSummary:
        "In 1637, Descartes wiped his mental slate clean and decided to doubt every belief that wasn't 100% certain—even his own senses. He realized that even if everything around him were a dream, one thing could never be faked: the fact that he was thinking and doubting right now. That single spark of awareness became his solid ground for rebuilding truth.",
      modernRelevance:
        "In an age of viral misinformation, deepfakes, and algorithm-driven opinions, Descartes gives us a practical filter: pause, question inherited assumptions, and examine the evidence yourself before trusting it.",
      takeaways: [
        {
          title: "Audit inherited beliefs",
          detail: "Most opinions we hold were absorbed passively from others. Test them before treating them as facts.",
        },
        {
          title: "Doubt is a tool, not despair",
          detail: "Questioning doesn't mean giving up on truth—it clears away false noise so real clarity remains.",
        },
        {
          title: "Break big problems small",
          detail: "Split overwhelming life decisions into clear, manageable pieces until the next honest step is obvious.",
        },
      ],
      dailyPractice:
        "Pick one strong assumption you hold today—about success, news, or yourself—and ask: do I know this firsthand, or did I simply inherit it?",
    },
    biography:
      "Born in La Haye en Touraine (now Descartes), France, in 1596, René Descartes was educated by the Jesuits at the Collège Royal Henry-Le-Grand in La Flèche, where he studied classical literature, Aristotelian logic, mathematics, and physics. After earning a law degree at Poitiers in 1616, he grew disillusioned with bookish Scholasticism and enlisted in Dutch and Bavarian armies in order to study what he called 'the great book of the world.' While quartered in a stove-heated room near Ulm in November 1619, three vivid dreams convinced him of his vocation to unify mathematics and natural science under a single rational method.\n\nSettling in the Dutch Republic in 1628 for its relative intellectual freedom, Descartes spent twenty years producing foundational breakthroughs across mathematics, physics, and metaphysics. In La Géométrie (1637), he invented analytic (Cartesian) geometry by uniting algebra and Euclidean space via coordinate systems, while his Discourse on the Method (1637) and Meditations on First Philosophy (1641) inaugurated modern epistemology by subjecting sensory beliefs to hyperbolic doubt until arriving at the indubitable Cogito, ergo sum. He subsequently systematized his mechanistic physics and mind–body substance dualism in Principles of Philosophy (1644) and analyzed human emotion physiologically in The Passions of the Soul (1649).\n\nDescartes's rejection of Aristotelian substantial forms provoked sharp theological opposition in both Dutch universities and Catholic France, leading the Church to place his works on the Index Librorum Prohibitorum in 1663. In 1649, Queen Christina of Sweden invited him to Stockholm to serve as her philosophy tutor; unaccustomed to the harsh winter and 5:00 a.m. lessons, he contracted pneumonia and died in February 1650. Revered as the father of modern Western philosophy and rationalist science, his framework set the central problems of mind, certainty, and scientific method for Spinoza, Leibniz, Locke, and Kant.",
    coreQuestion: "Can the human intellect, through radical and relentless doubt, discover a foundational truth that is utterly immune to skepticism?",
    epistemicParadox: "To doubt everything is to unveil the one truth that cannot be doubted: the self-luminous reality of the doubting consciousness itself.",
    pureWisdom: [
      {
            "axiom": "The Indubitable Sovereign",
            "latinOrGreek": "Cogito, Ergo Sum",
            "essence": "Even under the supreme illusion of an omnipotent deceiver, consciousness cannot doubt its own immediate reality. The very act of doubting confirms the thinker.",
            "contemplation": "Notice the silent observer behind every passing worry, concept, and sensation. Who is aware of the thought right now?"
      },
      {
            "axiom": "Methodical Dissolution",
            "latinOrGreek": "De Omnibus Dubitandum Est",
            "essence": "Strip away acquired opinions, inherited dogmas, and sensory appearances until only that which is self-evident and crystalline survives.",
            "contemplation": "Identify one core belief you hold purely because society or tradition handed it to you. Question it down to its first principles."
      },
      {
            "axiom": "The Clear & Distinct Intellect",
            "latinOrGreek": "Clara et Distincta Perceptio",
            "essence": "Truth reveals itself not through emotional conviction or rhetorical eloquence, but through intellectual lucidity that leaves zero room for ambiguity.",
            "contemplation": "When facing a chaotic dilemma, divide it into its irreducible components until the next true step becomes unmistakable."
      }
],
    keyConcepts: [
      {
        name: "Method of Hyperbolic Doubt",
        latinOrGreek: "Dubito, ergo cogito",
        explanation:
          "Systematically stripping away all sensory beliefs, mathematical assumptions, and worldly observations to test if anything indubitable survives.",
      },
      {
        name: "The Cogito",
        latinOrGreek: "Cogito, ergo sum",
        explanation:
          "Even if an all-powerful Evil Genius deceives me about mathematics and physics, my very act of doubting proves with certainty that I exist as a thinking thing.",
      },
      {
        name: "Substance Dualism",
        latinOrGreek: "Res Cogitans vs. Res Extensa",
        explanation:
          "The strict metaphysical distinction between the unextended, conscious mind (Res Cogitans) and the extended, spatial, mechanical matter (Res Extensa).",
      },
      {
        name: "Innate Ideas",
        latinOrGreek: "Clare et distincte",
        explanation:
          "Certain foundational truths (mathematical axioms, the concept of God, and identity) are stamped into the intellect prior to sensory experience.",
      },
    ],
    seminalWorks: [
      {
        title: "Discourse on the Method",
        year: "1637",
        summary: "Descartes' intellectual autobiography introducing four rules of reasoning and Cartesian geometry.",
      },
      {
        title: "Meditations on First Philosophy",
        year: "1641",
        summary: "Six intellectual meditations establishing the foundations of epistemology and mind-body dualism.",
      },
      {
        title: "Passions of the Soul",
        year: "1649",
        summary: "A comprehensive treatise on human emotions, moral psychology, and mind-body interaction.",
      },
    ],
    famousQuotes: [
      "I think, therefore I am.",
      "It is not enough to have a good mind; the main thing is to use it well.",
      "If you would be a real seeker after truth, it is necessary that at least once in your life you doubt, as far as possible, all things.",
      "Divide each difficulty into as many parts as is feasible and necessary to resolve it.",
    ],
    modules: [
      {
        title: "I. The Method of Radical Doubt",
        description: "Deconstructing sensory deception, dreams, and the Evil Demon hypothesis.",
        lessons: ["1.1 Scholastic Breakdown", "1.2 The Dream Argument", "1.3 The Genius Malignus"],
      },
      {
        title: "II. The Archimedian Point: Cogito",
        description: "Why consciousness is the bedrock of epistemological certainty.",
        lessons: ["2.1 The Nature of Thinking", "2.2 The Wax Argument", "2.3 Solipsism and Objective Reality"],
      },
      {
        title: "III. Mind-Body Dualism",
        description: "The ontological split between conscious soul and mechanical body.",
        lessons: ["3.1 Res Extensa and Cartesian Physics", "3.2 The Pineal Interaction Problem", "3.3 Princess Elisabeth's Critiques"],
      },
      {
        title: "IV. The Cartesian Legacy in Modern AI",
        description: "How Descartes shaped cognitive science, Artificial Intelligence, and analytical philosophy.",
        lessons: ["4.1 Rationalism vs. Empiricism", "4.2 The Ghost in the Machine", "4.3 Contemporary Epistemology"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Foundational to Intermediate",
  },

  // 2. NIETZSCHE
  {
    id: "nietzsche",
    name: "FRIEDRICH NIETZSCHE",
    title: "The Will to Power, Nihilism & The Overman (Übermensch)",
    tagline: "How to create your own meaning when traditional beliefs collapse.",
    image: "/images/nietzsche.webp",
    era: "1844 – 1900 (Late Modern • Germany)",
    school: "Existentialism, Perspectivism, Vitalism & Cultural Critique",
    quote: "Become who you are.",
    quoteSource: "Thus Spoke Zarathustra (1883) & The Gay Science (1882)",
    overview:
      "Confronting the supreme existential crisis of Western civilization—the collapse of traditional religious metaphysics—Nietzsche waged intellectual war on dogmatic morality, championing life affirmation, creative overcoming, and the revaluation of all values.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "If no one hands you a rulebook for life, who decides what makes your life worth living?",
      simpleSummary:
        "Nietzsche saw that modern society was losing faith in inherited rules and religion—and warned that this could leave people feeling empty and directionless. Instead of giving up, he challenged individuals to stop borrowing second-hand values, author their own purpose, and treat hardship as fuel for personal growth.",
      modernRelevance:
        "When career paths, social scripts, or old expectations fall apart, Nietzsche reminds you not to drift into cynicism or crowd conformity—use the open canvas to live by values you actually believe in.",
      takeaways: [
        {
          title: "Author your own values",
          detail: "Don't live on autopilot chasing status or approval defined by everyone else.",
        },
        {
          title: "Use resistance as fuel",
          detail: "Growth comes from leaning into meaningful difficulty, not avoiding every discomfort.",
        },
        {
          title: "Love your fate (Amor Fati)",
          detail: "Even painful chapters shaped who you are—own your entire story without bitterness.",
        },
      ],
      dailyPractice:
        "Before a tough decision today, ask: if I had to repeat this exact choice forever, would I be proud of how I showed up?",
    },
    biography:
      "Born in Röcken, Saxony (Prussia), in 1844, Friedrich Wilhelm Nietzsche was raised in a pious Lutheran household after his father, a pastor, died when Friedrich was four. Educated at the elite Schulpforta boarding school and later at Bonn and Leipzig under classical philologist Friedrich Ritschl, he showed such extraordinary scholarly brilliance that the University of Basel appointed him professor of classical philology in 1869 at age 24—before he had even completed a doctoral dissertation. During the Franco-Prussian War (1870), he briefly served as a medical orderly, contracting diphtheria and dysentery that permanently weakened his constitution.\n\nHis first book, The Birth of Tragedy (1872), alienated traditional classicists by interpreting Greek culture as a tense union of Apollonian form and Dionysian vitality, while championing Richard Wagner's operas before an eventual ideological break. Resigning from Basel in 1879 due to chronic migraines and failing eyesight, Nietzsche spent a decade wandering between the Swiss Engadine (Sils Maria) and northern Italy (Genoa, Turin, Nice), writing aphoristic masterpieces at feverish speed: Human, All Too Human, The Gay Science, Thus Spoke Zarathustra, Beyond Good and Evil, and On the Genealogy of Morality. Across them, he diagnosed European nihilism ('God is dead'), critiqued herd morality, and proposed the Übermensch, the will to power, and amor fati (loving one's fate) as antidotes to cultural decay.\n\nIn January 1889, Nietzsche suffered a catastrophic mental collapse in Turin, spending his final eleven years mute and incapacitated under the care of his mother and sister, Elisabeth Förster-Nietzsche, until his death in Weimar in 1900. Although Elisabeth later distorted and selectively edited his unpublished notebooks (The Will to Power) to align with German nationalism—a misreading later debunked by post-war scholars like Walter Kaufmann—Nietzsche stands as one of modernity's most decisive thinkers, profoundly shaping existentialism, depth psychology, literary modernism, and post-structuralism.",
    coreQuestion: "When all metaphysical and religious illusions crumble, how can humanity affirm life with unconditional joy, beauty, and creative strength?",
    epistemicParadox: "The truth that frees us is that there are no absolute dogmatic truths—only perspectives fighting to elevate or diminish human vitality.",
    pureWisdom: [
      {
            "axiom": "The Supreme Affirmation of Fate",
            "latinOrGreek": "Amor Fati",
            "essence": "Do not merely tolerate necessity, much less conceal it; love it entirely. Every tear, tragedy, and triumph was essential to forge who you are.",
            "contemplation": "Take the single most painful disappointment in your life and contemplate how it sculpted your resilience and depth. Affirm it completely."
      },
      {
            "axiom": "The Eternal Recurrence of the Same",
            "latinOrGreek": "Die Ewige Wiederkunft",
            "essence": "Live each second with such uncompromising presence and nobility that you would joyfully desire to repeat this exact life an infinite number of times.",
            "contemplation": "Ask yourself before every major decision: 'Would I choose to repeat this action across an eternity of cycles?'"
      },
      {
            "axiom": "Self-Overcoming as Highest Art",
            "latinOrGreek": "Selbstüberwindung",
            "essence": "Man is a bridge, not a destination. Greatness does not lie in comfortable equilibrium, but in the relentless willingness to surpass one's past self.",
            "contemplation": "Where have you become complacent? What obsolete habit or fear must you shed to cross the next threshold?"
      }
],
    keyConcepts: [
      {
        name: "The Death of God & Nihilism",
        latinOrGreek: "Gott ist tot",
        explanation:
          "The historical recognition that European culture no longer truly believes in transcendent metaphysical foundations, creating a void between despair and absolute liberation.",
      },
      {
        name: "The Overman (Übermensch)",
        latinOrGreek: "Übermensch",
        explanation:
          "The autonomous creator of meaning who rises above herd complacency and reactive moral codes to embody peak creative and spiritual vitality.",
      },
      {
        name: "Will to Power",
        latinOrGreek: "Wille zur Macht",
        explanation:
          "The fundamental instinct of all living organisms not merely to survive, but to expand, master, discharge energy, and transcend existing limitations.",
      },
      {
        name: "Amor Fati & Eternal Recurrence",
        latinOrGreek: "Amor fati",
        explanation:
          "The ultimate affirmative spiritual test: to love one's fate so unreservedly that one would willingly repeat every moment of existence infinitely.",
      },
    ],
    seminalWorks: [
      {
        title: "Thus Spoke Zarathustra",
        year: "1883",
        summary: "A poetic philosophical masterpiece teaching the Übermensch and the Eternal Return of the same.",
      },
      {
        title: "Beyond Good and Evil",
        year: "1886",
        summary: "A fierce critique of dogmatic philosophers, slave morality, and the psychology of truth.",
      },
      {
        title: "On the Genealogy of Morality",
        year: "1887",
        summary: "A linguistic and psychological deconstruction of moral values, guilt, and the ascetic ideal.",
      },
    ],
    famousQuotes: [
      "He who has a why to live can bear almost any how.",
      "What does not kill me makes me stronger.",
      "And those who were seen dancing were thought to be insane by those who could not hear the music.",
      "You must have chaos within you to give birth to a dancing star.",
    ],
    modules: [
      {
        title: "I. The Crisis of European Nihilism",
        description: "Diagnosing the cultural collapse of universal moral teleology.",
        lessons: ["1.1 The Madman's Parable", "1.2 Passive vs. Active Nihilism", "1.3 The Last Man"],
      },
      {
        title: "II. Master vs. Slave Morality",
        description: "The psychological roots of guilt, bad conscience, and ressentiment.",
        lessons: ["2.1 Noble Self-Affirmation", "2.2 The Inversion of Values", "2.3 The Ascetic Ideal"],
      },
      {
        title: "III. Perspectivism & The Will to Power",
        description: "Deconstructing objective absolute truth in favor of interpretive depth.",
        lessons: ["3.1 No Facts, Only Interpretations", "3.2 Psychology as Queen Science", "3.3 Artistic Self-Creation"],
      },
      {
        title: "IV. The Supreme Affirmation: Amor Fati",
        description: "Living dangerously and mastering the thought of Eternal Return.",
        lessons: ["4.1 The Greatest Weight", "4.2 Dionysian Vitality", "4.3 Becoming Who You Are"],
      },
    ],
    duration: "8 Weeks • 24 Lectures",
    level: "Intermediate to Advanced",
  },

  // 3. SOCRATES
  {
    id: "socrates",
    name: "Socrates",
    title: "The Socratic Elenchus: Virtue, Dialectic & Self-Knowledge",
    tagline: "Why admitting what you don't know is the real secret to clear thinking.",
    image: "/images/socrates_bust.webp",
    era: "c. 470 – 399 BCE (Classical Antiquity • Athens)",
    school: "Classical Greek Philosophy & Virtue Ethics",
    quote: "I know that I am intelligent, because I know that I know nothing.",
    quoteSource: "Plato's Apology & The Socratic Dialogues",
    overview:
      "Socrates revolutionized human thought by bringing philosophy down from the stars into the Agora of Athens. Rather than studying cosmology, he interrogated human ethics: What is justice? What is courage? What makes life truly worthwhile?",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "Why do the loudest, most confident voices in the room often understand the least?",
      simpleSummary:
        "Socrates never wrote a book or charged for lectures—he simply walked through Athens asking sharp, honest questions. By gently uncovering contradictions in people's confident claims, he showed that genuine wisdom begins the moment you admit 'I don't actually know,' opening your mind to real clarity.",
      modernRelevance:
        "In heated arguments, workplace meetings, or personal doubts, asking calm, curious questions defuses ego and uncovers blind spots that rushed certainty misses.",
      takeaways: [
        {
          title: "Question certainty",
          detail: "Pretending to know shuts down learning; honest curiosity keeps your thinking sharp.",
        },
        {
          title: "Examine your life",
          detail: "A busy calendar isn't a meaningful life unless you pause to ask where you're heading.",
        },
        {
          title: "Character over applause",
          detail: "Doing what is right matters far more than winning popularity in the crowd.",
        },
      ],
      dailyPractice:
        "In your next conversation, ask two calm follow-up questions ('What makes you think that?') before jumping in with your own opinion.",
    },
    biography:
      "Born around 470 BCE in the Attic deme of Alopece outside Athens, Socrates was the son of Sophroniscus, a stonemason, and Phaenarete, a midwife—professions he later invoked as metaphors for shaping character and 'delivering' latent ideas from interlocutors' minds. As an Athenian citizen, he served bravely as an armored hoplite infantryman during the Peloponnesian War, fighting at Potidaea, Delium, and Amphipolis, where contemporaries noted his physical endurance and calm under retreat. Unlike the Sophists of his day, he wrote no books and accepted no tuition fees, living simply in deliberate poverty.\n\nSocrates spent his mature years in the Athenian Agora, gymnasia, and private symposia conversing with statesmen, generals, poets, and youths. Practicing elenchus (the Socratic method of cross-examination), he tested conventional definitions of justice, courage, piety, and wisdom until interlocutors confronted their own contradictions (aporia). Inspired by the Delphic Oracle's pronouncement that no man was wiser than Socrates, he concluded that human wisdom begins in recognizing one's own ignorance and caring for the health of the soul (psychē) above wealth or reputation—insisting that 'the unexamined life is not worth living.'\n\nFollowing Athens's defeat by Sparta and the brutal rule of the Thirty Tyrants—several of whom, like Critias and Alcibiades, had associated with Socrates—democratic resentment turned toward him. In 399 BCE, Meletus, Anytus, and Lycon indicted him for impiety ('not believing in the gods of the city') and corrupting the youth. Refusing to flatter the 501-member jury or escape into exile when his friends arranged it, Socrates drank hemlock in prison at age seventy. Through the writings of his students Plato and Xenophon, he permanently shifted Western philosophy from cosmological speculation to ethics, rational inquiry, and moral integrity.",
    coreQuestion: "What is the true nature of virtue, and how does a human being cultivate a soul worthy of existence?",
    epistemicParadox: "The wisest man in Athens is he who alone understands that his human wisdom is worth nothing.",
    pureWisdom: [
      {
            "axiom": "The Sanity of Learned Ignorance",
            "latinOrGreek": "Scio Me Nihil Scire / Aporia",
            "essence": "The greatest impediment to truth is not ignorance, but the illusion of knowledge. The admission of not knowing is the sanctuary where genuine inquiry begins.",
            "contemplation": "Observe how often your ego rushes to pretend certainty. Sit in quiet humility with the vast mystery of existence."
      },
      {
            "axiom": "The Inviolability of the Examined Life",
            "latinOrGreek": "Ho De Anexetastos Bios Ou Biōtos Anthrōpō",
            "essence": "To wander through the years driven by unexamined desires, cultural scripts, and tribal impulses is to sleepwalk through mortality.",
            "contemplation": "Audit the routine of your days: Which desires are authentically your own, and which are passive imitations of external pressure?"
      },
      {
            "axiom": "Integrity over Survival",
            "latinOrGreek": "Epimeleia Heautou",
            "essence": "It is infinitely better to suffer injustice than to commit it; for inflicting injustice poisons the soul, whereas suffering it touches only the perishable body.",
            "contemplation": "When tempted to compromise your conscience for convenience or approval, remember that your character is the only possession you never leave behind."
      }
],
    keyConcepts: [
      {
        name: "Socratic Ignorance",
        latinOrGreek: "Aporia / Docta Ignorantia",
        explanation:
          "The admission of one's own ignorance is the prerequisite for all wisdom; true philosophy begins only when false pretenses of knowledge are destroyed.",
      },
      {
        name: "The Socratic Method",
        latinOrGreek: "Elenchus",
        explanation:
          "A dialectical method of cooperative inquiry and cross-examination to stimulate critical thinking and expose internal contradictions.",
      },
      {
        name: "Virtue is Knowledge",
        latinOrGreek: "Arete / Episteme",
        explanation:
          "No one does evil willingly; wrongdoing is the result of ignorance about what is truly good and beneficial for the human soul.",
      },
      {
        name: "Care of the Soul",
        latinOrGreek: "Epimeleia heautou",
        explanation:
          "The supreme duty of human life is not the accumulation of wealth or power, but the moral and intellectual perfection of one's inner being.",
      },
    ],
    seminalWorks: [
      {
        title: "Plato's Apology",
        year: "c. 399 BCE",
        summary: "Socrates' defense at his trial, declaring that the unexamined life is not worth living.",
      },
      {
        title: "Plato's Crito & Phaedo",
        year: "c. 385 BCE",
        summary: "Socrates' final dialogues in prison on civic duty, justice, and the immortality of the soul.",
      },
      {
        title: "Plato's Republic (Book I)",
        year: "c. 375 BCE",
        summary: "Socrates demolishing the cynical claim that justice is merely the advantage of the stronger.",
      },
    ],
    famousQuotes: [
      "The unexamined life is not worth living.",
      "I know that I am intelligent, because I know that I know nothing.",
      "True wisdom comes to each of us when we realize how little we understand about life.",
      "Be kind, for everyone you meet is fighting a hard battle.",
    ],
    modules: [
      {
        title: "I. The Oracle of Delphi & The Quest for Wisdom",
        description: "Why recognizing our blindness is the foundational awakening of philosophy.",
        lessons: ["1.1 The Delphic Oracle", "1.2 Questioning the Athenian Elites", "1.3 The Paradox of Knowing Nothing"],
      },
      {
        title: "II. The Art of the Socratic Dialogue",
        description: "Mastering the dialectical method of moral inquiry in the Agora.",
        lessons: ["2.1 Socratic Irony & Intellectual Midwifery", "2.2 Searching for Universal Definitions", "2.3 Reaching Productive Aporia"],
      },
      {
        title: "III. Moral Psychology: The Care of the Soul",
        description: "Why committing injustice harms the wrongdoer more than the victim.",
        lessons: ["3.1 The Inviolability of the Good Soul", "3.2 All Sin is Ignorance", "3.3 The Daimonion's Voice"],
      },
      {
        title: "IV. The Trial, Death & Martyrdom of Reason",
        description: "The Athenian political crisis and Socrates' heroic stand for intellectual freedom.",
        lessons: ["4.1 The Charges & Thirty Tyrants", "4.2 The Gadfly of Athens", "4.3 The Serenity of Phaedo"],
      },
    ],
    duration: "6 Weeks • 16 Lectures",
    level: "Foundational",
  },

  // 4. MACHIAVELLI
  {
    id: "machiavelli",
    name: "Niccolò Machiavelli",
    title: "Realpolitik: Power Dynamics, Fortuna & Civic Republicanism",
    tagline: "How power actually works in the real world—not how we wish it worked.",
    image: "/images/machiavelli.webp",
    era: "1469 – 1527 (Italian Renaissance • Florence)",
    school: "Political Realism, Classical Republicanism & Statecraft",
    quote: "It is better to be feared than loved, if you cannot be both.",
    quoteSource: "The Prince (Il Principe, 1513)",
    overview:
      "Niccolò Machiavelli decoupled politics from theological moralism, pioneering modern political science through the cold-eyed observation of how leaders actually govern rather than how they ought to govern. His philosophy balances audacious human agency (Virtù) against the unpredictable floods of fate (Fortuna).",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "Why do well-meaning leaders so often get outmaneuvered by ruthless operators?",
      simpleSummary:
        "After years as a Florentine diplomat, Machiavelli grew tired of advice books written for imaginary saints. In *The Prince*, he looked honestly at history and showed that politics runs on incentives, reputation, preparation, and decisive timing—not wishful thinking.",
      modernRelevance:
        "From workplace dynamics to negotiations and public leadership, Machiavelli teaches practical realism: read people's true incentives, prepare while times are calm, and never rely solely on good intentions for protection.",
      takeaways: [
        {
          title: "See reality clearly",
          detail: "Wishful thinking leaves you unprepared when others are playing by practical rules.",
        },
        {
          title: "Prepare before the storm",
          detail: "Luck (Fortuna) favors people who build safeguards during quiet seasons.",
        },
        {
          title: "Combine strength and tact",
          detail: "Know when to stand firm with courage and when to spot traps early with foresight.",
        },
      ],
      dailyPractice:
        "Look at one tense situation at work or in public life through incentives rather than ideals: what does each side actually stand to gain or lose?",
    },
    biography:
      "Born in Florence in 1469 to a respectable but modest legal family, Niccolò Machiavelli received a thorough humanist education in Latin, Roman history, and rhetoric during the height of the Italian Renaissance. In 1498, shortly after the fall and execution of the Dominican friar Girolamo Savonarola, the newly restored Florentine Republic appointed Machiavelli head of the Second Chancery and secretary to the Ten of War. For fourteen years he organized Florence's civic militia and led diplomatic missions to King Louis XII of France, Emperor Maximilian I, the papal court in Rome, and Cesare Borgia in the Romagna, observing firsthand how power was won and lost.\n\nWhen Spanish-backed Medici forces overthrew the Florentine Republic in 1512, Machiavelli was dismissed, accused of conspiracy, imprisoned, and tortured on the strappado before being banished to his small farm at Sant'Andrea in Percussina. In enforced exile he wrote his two foundational treatises of modern political science: The Prince (1513, published posthumously in 1532), a stark manual on princely statecraft and la verità effettuale ('the effectual truth'), and Discourses on Livy (c. 1517), a deep defense of mixed republican government, civic virtù, and institutional checks against corruption.\n\nIn his later years Machiavelli also authored The Art of War, the satirical comedy Mandragola, and the Florentine Histories commissioned by Cardinal Giulio de' Medici, dying in Florence in 1527 just weeks after the Medici were briefly expelled again. Though condemned by Renaissance moralists and the Catholic Church as an apostle of cynicism ('Machiavellianism'), thinkers from Spinoza, Rousseau, and Montesquieu to modern political realists recognize him as the founder of empirical political science—the first to analyze politics by its actual mechanisms rather than religious ideals.",
    coreQuestion: "How does political and moral power actually operate in the treacherous, shifting reality of the human condition?",
    epistemicParadox: "The leader who attempts to be good in all circumstances inevitably brings about ruin among so many who are not good.",
    pureWisdom: [
      {
            "axiom": "The Effectual Truth of Reality",
            "latinOrGreek": "La Verità Effettuale della Cosa",
            "essence": "Distrust idealistic utopias and pious illusions. Observe the world as it genuinely functions, not as poets and theologians wish it were.",
            "contemplation": "In your work and relationships, strip away wishful thinking. What are the unspoken incentives and real forces at play?"
      },
      {
            "axiom": "The Mastery of the Unforeseen",
            "latinOrGreek": "Virtù contro Fortuna",
            "essence": "Fortune is like a raging torrential river; it drowns those who took no precautions, but yields its riches to those who build dykes and dams in quiet times.",
            "contemplation": "Prepare in peace for the storms of adversity. Cultivate discipline, foresight, and adaptability before crisis strikes."
      },
      {
            "axiom": "The Dual Nature of Leadership",
            "latinOrGreek": "Il Leone e la Volpe",
            "essence": "Strength without cunning falls into hidden snares; cunning without strength is devoured by wolves. Mastery requires knowing when to roar and when to vanish.",
            "contemplation": "Are you relying exclusively on blunt force or naive diplomacy? How can strategic patience serve your long-term aims?"
      }
],
    keyConcepts: [
      {
        name: "The Effective Truth of Things",
        latinOrGreek: "La verità effettuale della cosa",
        explanation:
          "Analyzing the reality of human behavior as it genuinely exists in politics, rather than indulging in utopian fantasies of how men ought to live.",
      },
      {
        name: "Virtù vs. Fortuna",
        latinOrGreek: "Virtù / Fortuna",
        explanation:
          "Fortuna is an erratic raging river; Virtù is the foresight, boldness, and calculated courage to build dams in calm times to master the torrent.",
      },
      {
        name: "The Lion and The Fox",
        latinOrGreek: "Il leone e la volpe",
        explanation:
          "A ruler must know how to deploy both the beast and the man: the lion to frighten wolves, and the fox to recognize and navigate traps.",
      },
      {
        name: "Feared Rather Than Loved",
        latinOrGreek: "Meglio essere temuto che amato",
        explanation:
          "Love is held by a chain of obligation which men break whenever it suits them; fear is maintained by a dread of punishment which never fails.",
      },
    ],
    seminalWorks: [
      {
        title: "The Prince",
        year: "1513",
        summary: "A revolutionary handbook on acquiring, consolidating, and defending political power.",
      },
      {
        title: "Discourses on Livy",
        year: "1517",
        summary: "Machiavelli's profound treatise on republican liberty, civic virtue, and checks on tyranny.",
      },
      {
        title: "The Art of War",
        year: "1521",
        summary: "A dialogue advocating citizen-soldier militias over treacherous mercenary armies.",
      },
    ],
    famousQuotes: [
      "Everyone sees what you appear to be, few experience what you really are.",
      "It is much safer to be feared than loved when you have to choose between the two.",
      "The lion cannot protect himself from traps, and the fox cannot defend himself from wolves.",
      "There is nothing more difficult to take in hand than the introduction of a new order of things.",
    ],
    modules: [
      {
        title: "I. The Renaissance & The Diplomatic Cauldron",
        description: "The Medici, Cesare Borgia, and the fall of the Florentine Republic.",
        lessons: ["1.1 Chancery Diplomacy", "1.2 Cesare Borgia Paradigm", "1.3 Torture & Country Exile"],
      },
      {
        title: "II. The Effective Truth: Deconstructing Idealism",
        description: "Why rulers guided purely by private morality invite collective ruin.",
        lessons: ["2.1 Types of Principalities", "2.2 Cruelty Well Used vs. Abused", "2.3 The Reputation of Mercy"],
      },
      {
        title: "III. Virtù, Fortuna and Political Agency",
        description: "Mastering the unpredictability of human affairs through audacious statecraft.",
        lessons: ["3.1 Fortuna as a Torrent", "3.2 Necessity of Audacity", "3.3 Military Self-Reliance"],
      },
      {
        title: "IV. The Republican Vision of Rome",
        description: "Why democratic institutions and civic virtue outlast dictatorships.",
        lessons: ["4.1 Checks and Balances in Rome", "4.2 Friction as the Engine of Liberty", "4.3 Modern Constitutional Legacy"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Intermediate",
  },

  // 5. PLATO
  {
    id: "plato",
    name: "PLATO",
    title: "The Theory of Forms, The Allegory of the Cave & The Ideal State",
    tagline: "How to tell the difference between viral illusions and lasting truth.",
    image: "/images/plato.webp",
    era: "c. 428 – 348 BCE (Classical Antiquity • Athens)",
    school: "Classical Greek Philosophy, Idealism & Political Theory",
    quote: "Reality is created by the mind; we can change our reality by changing our mind.",
    quoteSource: "The Republic & The Socratic Dialogues",
    overview:
      "Student of Socrates and teacher of Aristotle, Plato founded the Academy in Athens, the Western world's first institution of higher learning. His dialogues laid the metaphysical, epistemological, and political foundations of Western civilization, postulating an eternal realm of transcendent Forms beyond sensory illusions.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "What if most of what people call 'normal' is just shadows projected on a cave wall?",
      simpleSummary:
        "Plato imagined humanity sitting inside a dark cave, mistaking flickering wall shadows for the real world. Education, he wrote, is turning around toward the sunlight—training your mind to look past surface hype and trends toward enduring ideals like justice, truth, and inner balance.",
      modernRelevance:
        "Social media feeds, status symbols, and echo chambers work just like Plato's Cave. Stepping back to think independently helps you separate real value from curated noise.",
      takeaways: [
        {
          title: "Question the consensus",
          detail: "Just because an idea or trend is loud and popular doesn't make it true.",
        },
        {
          title: "Keep reason at the wheel",
          detail: "Inner peace happens when thoughtful judgment guides your impulses, not the reverse.",
        },
        {
          title: "Seek what endures",
          detail: "Invest in integrity, knowledge, and deep character rather than fleeting applause.",
        },
      ],
      dailyPractice:
        "Notice one distracting 'shadow' you spend hours watching each week, and swap 20 minutes of it for quiet reflection or deep reading.",
    },
    biography:
      "Born in Athens around 428/427 BCE into an aristocratic family connected to both the statesman Solon and several figures in the oligarchic Thirty Tyrants, Plato originally aspired to a political career. However, witnessing the corruption of Athens's wartime factions and, above all, the trial and execution of his mentor Socrates in 399 BCE permanently soured him on conventional politics. Leaving Athens, he traveled widely across Greece, Egypt, and southern Italy, where he encountered Pythagorean mathematicians and forged an ill-fated political friendship with Dion of Syracuse.\n\nReturning to Athens around 387 BCE, Plato founded the Academy in a sacred olive grove dedicated to the hero Academus—widely regarded as the Western world's first institution of higher learning, welcoming both men and women to study mathematics, astronomy, and dialectic. Across roughly thirty philosophical dialogues (including Apology, Symposium, Phaedo, Republic, Parmenides, and Laws), he articulated the Theory of Forms, arguing that changeable sensory objects are mere reflections of eternal, intelligible archetypes such as Justice, Beauty, and the Good, famously illustrated in the Allegory of the Cave.\n\nPlato spent his later decades teaching at the Academy—mentoring Aristotle for twenty years—and making two perilous return voyages to Sicily in futile attempts to educate Dionysius II into a 'philosopher-king,' before dying in Athens around 348/347 BCE at roughly eighty years of age. His Academy endured for centuries, and his synthesis of metaphysics, epistemology, psychology, and political theory shaped Neoplatonism, Christian and Islamic theology, and virtually every branch of Western philosophy—prompting Alfred North Whitehead's famous remark that European philosophy is 'a series of footnotes to Plato.'",
    coreQuestion: "What is the eternal, unchanging reality that transcends the fleeting shadows of sensory experience?",
    epistemicParadox: "The shadows on the cave wall appear vivid and real to the chained prisoners, while the blinding sun of absolute truth is perceived as madness.",
    pureWisdom: [
      {
            "axiom": "The Metanoia of the Soul",
            "latinOrGreek": "Hē Periagōgē Tēs Psychēs",
            "essence": "Education is not putting sight into blind eyes, but turning the entire eye of the soul away from darkness toward the radiance of True Being.",
            "contemplation": "Turn your attention away from sensory distractions and digital spectacles. Contemplate the timeless ideals of Truth, Beauty, and Goodness."
      },
      {
            "axiom": "The Architecture of the Good",
            "latinOrGreek": "To Agathon",
            "essence": "Just as the sun gives light and life to the physical earth, the Form of the Good illuminates all intelligible truth and gives meaning to reality.",
            "contemplation": "Let your actions be guided not by temporary gains, but by an enduring standard of moral harmony and objective goodness."
      },
      {
            "axiom": "Inner Justice as Harmony",
            "latinOrGreek": "Dikaiosynē",
            "essence": "Justice is not external law; it is the perfect internal symphony of the soul, where Reason rules with wisdom, Spirit defends with courage, and Appetite obeys in temperance.",
            "contemplation": "Look inside: Is your rational mind governing your impulsive appetites, or are your appetites driving your intellect?"
      }
],
    keyConcepts: [
      {
        name: "The Theory of Forms",
        latinOrGreek: "Eidos / Idea",
        explanation:
          "The physical material world is only a shadow or copy of the true, transcendent, unchanging realm of immaterial Forms (Justice, Beauty, Truth, and the Good).",
      },
      {
        name: "The Allegory of the Cave",
        latinOrGreek: "Republic Book VII",
        explanation:
          "Mankind is chained inside a subterranean cave mistaking projected shadows for reality, until the philosopher breaks free into the blinding sunlight of true knowledge.",
      },
      {
        name: "The Tripartite Soul",
        latinOrGreek: "Logistikon, Thymoeides, Epithymetikon",
        explanation:
          "Human consciousness is composed of Reason (Logos), Spirit/Courage (Thymos), and Appetite (Epithymia), requiring Reason to govern like a charioteer.",
      },
      {
        name: "The Philosopher King",
        latinOrGreek: "Kallipolis",
        explanation:
          "Societies will never escape corruption and suffering until either philosophers become kings or the kings of this world genuinely philosophize.",
      },
    ],
    seminalWorks: [
      {
        title: "The Republic (Politeia)",
        year: "c. 375 BCE",
        summary: "Plato's masterwork on the nature of justice, the ideal state, the philosopher king, and the immortality of the soul.",
      },
      {
        title: "The Symposium",
        year: "c. 385 BCE",
        summary: "A magnificent dramatic dialogue investigating the metaphysical nature, origins, and philosophical ascent of Eros (Love).",
      },
      {
        title: "Phaedo",
        year: "c. 380 BCE",
        summary: "Socrates' final conversation on the day of his death discussing the transmigration and immortality of the rational soul.",
      },
    ],
    famousQuotes: [
      "The greatest wealth is to live content with little.",
      "Wise men speak because they have something to say; fools because they have to say something.",
      "We can easily forgive a child who is afraid of the dark; the real tragedy of life is when men are afraid of the light.",
      "Knowledge becomes evil if the aim be not virtuous.",
    ],
    modules: [
      {
        title: "I. The Metaphysics of Forms",
        description: "The ontological division between the realm of becoming and the realm of being.",
        lessons: ["1.1 Socratic Definitions to Platonic Forms", "1.2 The Divided Line", "1.3 The Form of the Good as the Intellectual Sun"],
      },
      {
        title: "II. The Allegory of the Cave & Epistemology",
        description: "The journey of philosophical liberation from shadows to radiant truth.",
        lessons: ["2.1 Prisoners in Chains", "2.2 The Pain of Ascending to Sunlight", "2.3 The Return and Peril of the Enlightened"],
      },
      {
        title: "III. The Architecture of the Just State",
        description: "The tripartite city: Guardians, Auxiliaries, and Producers.",
        lessons: ["3.1 The Myth of the Metals", "3.2 Censorship, Education, and Gymnastics", "3.3 Justice as Internal Harmony"],
      },
      {
        title: "IV. Eros & The Ascent to Beauty",
        description: "Platonic love as the ladder of metaphysical contemplation.",
        lessons: ["4.1 Aristophanes' Myth of the Split Beings", "4.2 Diotima's Ladder of Love", "4.3 Intellectual Immortality"],
      },
    ],
    duration: "8 Weeks • 24 Lectures",
    level: "Foundational to Advanced",
  },

  // 6. ARISTOTLE
  {
    id: "aristotle",
    name: "ARISTOTLE",
    title: "Teleology, Nicomachean Ethics & The Golden Mean",
    tagline: "Why daily habits—not big intentions—build a genuinely fulfilling life.",
    image: "/images/aristotle.webp",
    era: "384 – 322 BCE (Classical Antiquity • Greece)",
    school: "Classical Greek Philosophy, Empirical Inquiry & Virtue Ethics",
    quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    quoteSource: "Nicomachean Ethics (Book II)",
    overview:
      "Known throughout the Middle Ages simply as 'The Philosopher', Aristotle was the master of those who know. Tutored by Plato for twenty years and later tutor to Alexander the Great, Aristotle founded the Lyceum, pioneering formal logic, biology, physics, metaphysics, poetics, and virtue ethics.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "Is happiness a lucky mood, or a practical skill you train like playing an instrument?",
      simpleSummary:
        "Aristotle grounded philosophy in real life. Fulfilling happiness (Eudaimonia), he argued, isn't a burst of luck or pleasure—it is built through steady daily habits and aiming for the 'Golden Mean,' the wise balance between too little and too much.",
      modernRelevance:
        "Aristotle laid the foundation for modern habit psychology: small, repeated choices shape your character far more than dramatic New Year's resolutions.",
      takeaways: [
        {
          title: "Habits build character",
          detail: "You become calm, courageous, or reliable by practicing those actions daily.",
        },
        {
          title: "Find the Golden Mean",
          detail: "Courage lives in the middle—between cowardice on one side and recklessness on the other.",
        },
        {
          title: "Value true friendships",
          detail: "Deep friendships built on mutual respect are essential to a thriving life.",
        },
      ],
      dailyPractice:
        "Spot one habit where you swing into excess or avoidance, and take one steady, balanced step toward the middle today.",
    },
    biography:
      "Born in 384 BCE in Stagira, a Greek colony on the Chalcidice peninsula, Aristotle was the son of Nicomachus, court physician to King Amyntas III of Macedon—an upbringing that instilled a lifelong empirical fascination with biology, anatomy, and classification. Orphaned young, he moved to Athens at age seventeen to study at Plato's Academy, where he remained for twenty years as its most brilliant researcher and teacher until Plato's death in 347 BCE. Departing Athens, he conducted marine biological studies on Lesbos with Theophrastus before King Philip II of Macedon summoned him in 343 BCE to tutor the thirteen-year-old Alexander the Great.\n\nIn 335 BCE, Aristotle returned to Athens and founded his own school, the Lyceum, known as the Peripatetic school because he lectured while strolling along its covered walkways (peripatoi). Working collaboratively with his students, he built a vast research library and authored treatises across nearly every discipline: formal syllogistic logic (Organon), metaphysics, physics, zoology, psychology (De Anima), ethics (Nicomachean Ethics), politics, rhetoric, and literary criticism (Poetics). Unlike Plato's transcendent Forms, Aristotle anchored reality in concrete individual substances combining matter and form (hylomorphism) and defined human flourishing (eudaimonia) as rational virtue cultivated through habit.\n\nWhen Alexander the Great died in 323 BCE, anti-Macedonian sentiment surged in Athens and Aristotle was charged with impiety; declaring he would not allow Athens 'to sin twice against philosophy' (referring to Socrates), he withdrew to his mother's family estate in Chalcis on Euboea, where he died in 322 BCE. Rediscovered through Arabic translations by Ibn Sina and Ibn Rushd and synthesized into medieval Scholasticism by Thomas Aquinas as 'The Philosopher,' Aristotle's logic, ethics, and biology remained authoritative for nearly two millennia and continue to anchor contemporary virtue ethics and metaphysics.",
    coreQuestion: "What constitutes the supreme, flourishing realization (Telos) of a human life?",
    epistemicParadox: "We become just by doing just acts, temperate by doing temperate acts, and brave by doing brave acts—virtue is formed by the very actions it produces.",
    pureWisdom: [
      {
            "axiom": "The Flourishing of Being",
            "latinOrGreek": "Eudaimonia",
            "essence": "Supreme happiness is neither passive contentment nor hedonistic indulgence; it is a life of active excellence in accordance with reason over a complete lifespan.",
            "contemplation": "Do not ask: 'How can I feel pleasure today?' Ask: 'How can I exercise my highest rational and creative potential today?'"
      },
      {
            "axiom": "The Golden Mean",
            "latinOrGreek": "To Meson",
            "essence": "Virtue is an exquisite equilibrium between two vices: deficiency and excess. Courage stands poised between cowardice and recklessness.",
            "contemplation": "Examine your habits: Where are you in deficiency (neglect, fear) or in excess (obsession, arrogance)? Seek the dynamic center."
      },
      {
            "axiom": "Teleological Purpose",
            "latinOrGreek": "Telos & Energeia",
            "essence": "An acorn holds within it the blueprint of the oak; nature does nothing in vain. Understand every living entity by the ultimate perfection it is meant to realize.",
            "contemplation": "What is your unique potential waiting to be actualized? Move each day from dormant potency (dynamis) into radiant activity (energeia)."
      }
],
    keyConcepts: [
      {
        name: "Teleology & The Final Cause",
        latinOrGreek: "Telos",
        explanation:
          "Everything in nature has an intrinsic purpose, goal, or function (Telos), and a thing is good when it successfully realizes its natural end.",
      },
      {
        name: "The Golden Mean",
        latinOrGreek: "Mesotes",
        explanation:
          "Virtue is the harmonious middle point between two extremes of excess and deficiency (e.g., Courage is the mean between Cowardice and Recklessness).",
      },
      {
        name: "Eudaimonia",
        latinOrGreek: "Eudaimonia",
        explanation:
          "True human flourishing, wholeness, and supreme happiness achieved not through fleeting pleasure, but through a lifetime of rational virtuous action.",
      },
      {
        name: "Hylomorphism",
        latinOrGreek: "Hyle & Morphe",
        explanation:
          "Rejection of Plato's detached Forms: substance is a composite of primary matter (Hyle) and structural form (Morphe) unified within things.",
      },
    ],
    seminalWorks: [
      {
        title: "Nicomachean Ethics",
        year: "c. 340 BCE",
        summary: "The definitive ancient treatise on human happiness, moral character, virtue, and friendship.",
      },
      {
        title: "Politics (Politika)",
        year: "c. 335 BCE",
        summary: "Analyzing human nature as a 'political animal' (zoon politikon) and comparing constitution types.",
      },
      {
        title: "Metaphysics (Metaphysica)",
        year: "c. 330 BCE",
        summary: "The study of being qua being, substance, potentiality vs. actuality, and the Unmoved Mover.",
      },
    ],
    famousQuotes: [
      "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
      "Knowing yourself is the beginning of all wisdom.",
      "It is the mark of an educated mind to be able to entertain a thought without accepting it.",
      "Man is by nature a political animal.",
    ],
    modules: [
      {
        title: "I. Teleological Metaphysics & Nature",
        description: "The four causes and the dynamics of potentiality becoming actuality.",
        lessons: ["1.1 Material, Formal, Efficient, and Final Causes", "1.2 Actuality (Entelecheia) vs. Potentiality (Dynamis)", "1.3 The Prime Unmoved Mover"],
      },
      {
        title: "II. Virtue Ethics & The Golden Mean",
        description: "Cultivating moral character and finding the harmonious balance of action.",
        lessons: ["2.1 What is Eudaimonia?", "2.2 Moral Virtues as Acquired Habits", "2.3 Navigating Excess and Deficiency"],
      },
      {
        title: "III. The Philosophy of Friendship (Philia)",
        description: "The highest fulfillment of human virtue in shared intellectual life.",
        lessons: ["3.1 Friendships of Utility vs. Pleasure", "3.2 The Friendship of the Good", "3.3 The Friend as Another Self"],
      },
      {
        title: "IV. Politics, Justice & The Lyceum Legacy",
        description: "The ideal polity and the birth of scientific classification.",
        lessons: ["4.1 The Zoon Politikon", "4.2 Distributive and Corrective Justice", "4.3 The Peripatetic Scientific Legacy"],
      },
    ],
    duration: "8 Weeks • 20 Lectures",
    level: "Foundational to Intermediate",
  },

  // 7. BARUCH SPINOZA
  {
    id: "spinoza",
    name: "BARUCH SPINOZA",
    title: "Substance Monism, Deus Sive Natura & Intellectual Freedom",
    tagline: "Finding calm freedom by understanding why reality unfolds the way it does.",
    image: "/images/spinoza.webp",
    era: "1632 – 1677 (Early Modern • Dutch Republic)",
    school: "Rationalism, Substance Monism & Pantheism",
    quote: "All things excellent are as difficult as they are rare.",
    quoteSource: "Ethics (Ethica, 1677)",
    overview:
      "Baruch Spinoza was one of the boldest minds in human history. Excommunicated from the Jewish community of Amsterdam for his radical heresies, Spinoza lived a quiet life grinding optical lenses while composing his geometric masterpiece, 'Ethics'—demonstrating that God and Nature are one single infinite substance.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "What happens to stress when you stop fighting reality and start understanding it?",
      simpleSummary:
        "Lens-grinder Baruch Spinoza argued that God and Nature are one interconnected whole operating by clear, consistent laws. Instead of wasting life in anger or superstition, real freedom comes from zooming out, understanding why things happen, and meeting the world with calm clarity.",
      modernRelevance:
        "When plans collapse or people frustrate you, Spinoza's big-picture mindset replaces reactive rage with emotional resilience and perspective.",
      takeaways: [
        {
          title: "Zoom out to the big picture",
          detail: "Personal setbacks shrink when seen as small moments inside a vast, connected world.",
        },
        {
          title: "Understand, don't rage",
          detail: "Seeing the causes behind human behavior cools anger faster than blame ever can.",
        },
        {
          title: "Mind and body are one",
          detail: "Physical health and mental clarity are two sides of the same living system.",
        },
      ],
      dailyPractice:
        "Next time irritation flares up, pause for 30 seconds and trace the chain of causes behind the situation instead of reacting impulsively.",
    },
    biography:
      "Born in Amsterdam in 1632 to a prosperous family of Portuguese Sephardic Jews who had fled the Iberian Inquisition, Baruch (later Benedictus) de Spinoza received a rigorous education in Hebrew, the Torah, and medieval Jewish philosophy at the Talmud Torah school before mastering Latin, Cartesianism, and natural science outside the community. Questioning biblical literalism, the immortality of the soul, and a transcendent anthropomorphic God, Spinoza was issued an exceptionally severe cherem (ban and excommunication) by the Amsterdam synagogue elders in July 1656 at age twenty-three, permanently severing him from his family and mercantile livelihood.\n\nSupporting himself modestly as a skilled lens grinder for microscopes and telescopes—corresponding with leading scientists such as Christiaan Huygens and Robert Boyle—Spinoza settled near Leiden and later in The Hague to safeguard his independence. In 1670 he anonymously published the Theological-Political Treatise, pioneering historical-critical biblical scholarship and defending freedom of thought and secular democracy. His magnum opus, the Ethics (published posthumously in 1677), was written in strict Euclidean geometric order of axioms and propositions, arguing that God and Nature are a single infinite substance (Deus sive Natura) and that human freedom lies in understanding emotional bondage through reason.\n\nWhen the Elector Palatine offered him a prestigious professorship at Heidelberg in 1673 on condition that he not disturb established religion, Spinoza politely declined rather than compromise his intellectual autonomy. Weakened for years by tuberculosis and chronic inhalation of glass dust from lens polishing, he died peacefully in The Hague in February 1677 at just forty-four years old. Vilified for over a century as an atheist heretic, Spinoza was later celebrated by Goethe, Hegel, Nietzsche, and Albert Einstein—who famously declared, 'I believe in Spinoza's God'—as the purest exemplar of philosophical courage and Radical Enlightenment thought.",
    coreQuestion: "How does understanding the absolute, infinite unity of Nature liberate the human soul from fear, superstition, and bondage?",
    epistemicParadox: "The moment we understand that all things happen by eternal necessity, we attain the supreme peace of absolute freedom.",
    pureWisdom: [
      {
            "axiom": "The Infinite Singularity",
            "latinOrGreek": "Deus Sive Natura",
            "essence": "There is only one infinite, indivisible Substance: Nature, or God. Mind and matter are not separate entities, but two eternal expressions of the same single reality.",
            "contemplation": "Look upon the universe not as an external creation, but as an infinite living ocean of which you are an inseparable wave."
      },
      {
            "axiom": "The Gaze of Eternity",
            "latinOrGreek": "Sub Specie Aeternitatis",
            "essence": "View individual events not through the narrow lens of personal anxiety, but from the vantage point of eternal universal causality. Sorrow dissolves when seen in its cosmic context.",
            "contemplation": "When anger or disappointment strikes, pull back your perspective: See this event as a tiny, necessary ripple in an eternal cosmos."
      },
      {
            "axiom": "The Intellectual Love of Reality",
            "latinOrGreek": "Amor Dei Intellectualis",
            "essence": "Freedom is not arbitrary caprice, but the clear rational comprehension of necessity. To understand why things are as they are is to experience serene, indestructible joy.",
            "contemplation": "Shift your mental energy from futile resentment against reality into clear, scientific comprehension of causes and effects."
      }
],
    keyConcepts: [
      {
        name: "God or Nature",
        latinOrGreek: "Deus sive Natura",
        explanation:
          "There is only one infinite substance in the universe: God and the physical universe are identical, operating through eternal natural laws.",
      },
      {
        name: "The Conatus",
        latinOrGreek: "Conatus sese conservandi",
        explanation:
          "The fundamental striving inherent to every entity to persevere in its own being and increase its vitality, power, and active understanding.",
      },
      {
        name: "Intellectual Love of God",
        latinOrGreek: "Amor Dei intellectualis",
        explanation:
          "The highest state of human serenity and blessedness, attained through rational comprehension of the universe's geometric necessity.",
      },
      {
        name: "Sub Specie Aeternitatis",
        latinOrGreek: "Under the aspect of eternity",
        explanation:
          "Perceiving events not through fleeting personal emotions or mortal fears, but as necessary links in the infinite causal chain of reality.",
      },
    ],
    seminalWorks: [
      {
        title: "Ethics (Ethica)",
        year: "1677",
        summary: "Demonstrated in geometric order (axioms, propositions, proofs), deconstructing Cartesian dualism and founding pantheistic rationalism.",
      },
      {
        title: "Theological-Political Treatise",
        year: "1670",
        summary: "A groundbreaking defense of free speech, secular democracy, and the historical-critical reading of religious texts.",
      },
      {
        title: "On the Improvement of the Understanding",
        year: "1662",
        summary: "An unfinished epistemological treatise detailing the four levels of perception and the purification of the mind.",
      },
    ],
    famousQuotes: [
      "All things excellent are as difficult as they are rare.",
      "I have made a ceaseless effort not to ridicule, not to bewail, not to scorn human actions, but to understand them.",
      "Peace is not an absence of war; it is a virtue, a state of mind, a disposition for benevolence, confidence, justice.",
      "The highest activity a human being can attain is learning for understanding, because to understand is to be free.",
    ],
    modules: [
      {
        title: "I. Substance Monism: God is Nature",
        description: "Deconstructing the anthropomorphic deity in favor of infinite nature.",
        lessons: ["1.1 The Excommunication of 1656", "1.2 Definition of Substance and Attributes", "1.3 Natura Naturans vs. Natura Naturata"],
      },
      {
        title: "II. Mind, Body and Parallelism",
        description: "Solving Descartes' dualism: Mind and Body as two attributes of the same substance.",
        lessons: ["2.1 Psychophysical Parallelism", "2.2 The Fallacy of Free Will as Uncaused Agency", "2.3 The Conatus as Vital Striving"],
      },
      {
        title: "III. The Affects & Freedom from Servitude",
        description: "How passive passions become active virtues through rational comprehension.",
        lessons: ["3.1 Bondage to the Passions", "3.2 The Transformation of Negative Affects", "3.3 Seeing Under the Aspect of Eternity"],
      },
      {
        title: "IV. The Free Republic & Spinoza's Legacy",
        description: "Spinoza's revolutionary defense of democratic free speech and modern secularism.",
        lessons: ["4.1 The Theological-Political Breakthrough", "4.2 Freedom of Thought as Non-Negotiable", "4.3 The Pantheism Controversy"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Intermediate to Advanced",
  },

  // 8. DAVID HUME
  {
    id: "hume",
    name: "DAVID HUME",
    title: "Radical Empiricism, The Problem of Induction & The Passions",
    tagline: "Why emotion steers our choices—and how to stay humble about certainty.",
    image: "/images/hume.webp",
    era: "1711 – 1776 (The Enlightenment • Scotland)",
    school: "British Empiricism, Skepticism & Naturalism",
    quote: "Reason is, and ought only to be the slave of the passions.",
    quoteSource: "A Treatise of Human Nature (1739)",
    overview:
      "David Hume was the great champion of British Empiricism and the Scottish Enlightenment. By subjecting human reason, causation, miracles, and the concept of the self to relentless empirical scrutiny, Hume famously awoke Immanuel Kant from his 'dogmatic slumber'.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "Are our big life decisions purely logical—or do feelings decide first and logic justify later?",
      simpleSummary:
        "David Hume challenged the flattering myth that humans are pure logic machines. He showed that feelings and empathy set our goals while reason figures out how to get there—and reminded us that expecting tomorrow to match yesterday is just a helpful habit, not a mathematical guarantee.",
      modernRelevance:
        "Long before behavioral psychology, Hume explained cognitive bias: keep expectations flexible, watch how emotions steer judgment, and proportion belief to evidence.",
      takeaways: [
        {
          title: "Empathy drives morality",
          detail: "Cold logic organizes facts, but human care and sympathy motivate decency.",
        },
        {
          title: "Stay humble about predictions",
          detail: "Just because something always worked before doesn't guarantee it can never surprise you.",
        },
        {
          title: "Match confidence to evidence",
          detail: "Holding strong beliefs lightly protects you from arrogance and polarization.",
        },
      ],
      dailyPractice:
        "Think of one strong opinion you defended recently: did facts come first, or did a gut feeling steer your logic?",
    },
    biography:
      "Born in Edinburgh, Scotland, in 1711 to a modest landed family of the Scottish Border gentry, David Hume entered the University of Edinburgh at around age twelve, studying classics, natural philosophy, and moral reasoning. Expected to pursue law, he suffered a nervous exhaustion from relentless solitary study before moving to France—first Reims and then La Flèche, where Descartes had studied—to write A Treatise of Human Nature between 1734 and 1737. Published in 1739–40, the ambitious work initially 'fell dead-born from the press,' prompting Hume to recast its ideas into clearer essays.\n\nRejected from university chairs at Edinburgh and Glasgow due to accusations of religious skepticism and heresy, Hume instead served as librarian to the Faculty of Advocates in Edinburgh, diplomat in Paris (where he was feted by French philosophes and briefly befriended Jean-Jacques Rousseau), and Britain's Under-Secretary of State. He rose to European fame through An Enquiry Concerning Human Understanding (1748), An Enquiry Concerning the Principles of Morals (1751), Political Discourses, and his multi-volume History of England. Challenging rationalism, he argued that all ideas derive from sensory impressions, exposed the Problem of Induction (custom, not logical proof, grounds cause and effect), and maintained that 'reason is, and ought only to be the slave of the passions.'\n\nCelebrated by friends—including economist Adam Smith—as 'le bon David' for his warmth, wit, and equanimity, Hume revised his Dialogues Concerning Natural Religion on his deathbed before dying serenely of bowel cancer in Edinburgh in August 1776, declining religious consolation to the end. His radical empiricism famously woke Immanuel Kant from his 'dogmatic slumber,' and Hume remains a cornerstone of modern epistemology, philosophy of science, utilitarian ethics, and cognitive science.",
    coreQuestion: "What are the true, modest limits of human understanding when stripped of metaphysical fantasies and grounded in sensory experience?",
    epistemicParadox: "Reason cannot logically prove that the sun will rise tomorrow, yet human life flourishes through the steady grace of natural custom.",
    pureWisdom: [
      {
            "axiom": "Custom as the Compass of Life",
            "latinOrGreek": "Consuetudo Est Altera Natura",
            "essence": "It is not cold mathematical reason, but instinct, habit, and sensory custom that guides human survival across the uncharted waters of experience.",
            "contemplation": "Recognize that your daily certainties are rooted in natural habit rather than absolute deduction. Cultivate philosophical modesty."
      },
      {
            "axiom": "The Dissolution of the Ego",
            "latinOrGreek": "Bundle of Perceptions",
            "essence": "When you look deeply within yourself, you never stumble upon a fixed, isolated 'Self'—only an ever-flowing river of fleeting sensations, memories, and impressions.",
            "contemplation": "Sit in meditation and look for the 'I'. Notice that there are thoughts, sounds, and breaths, but no rigid, unmoving ego trapped inside."
      },
      {
            "axiom": "Mitigated Skeptical Tranquility",
            "latinOrGreek": "Scepticismus Mitigatus",
            "essence": "Do not let philosophical doubt paralyze life. Dine with friends, play backgammon, and balance sharp intellect with warm human sentiment.",
            "contemplation": "Use skepticism to dismantle fanaticism and intolerance, but retain the warmth of human sympathy to live fully in the everyday world."
      }
],
    keyConcepts: [
      {
        name: "The Problem of Induction",
        latinOrGreek: "Skepticism of Causality",
        explanation:
          "Just because the sun has risen every morning does not logically guarantee it will rise tomorrow; inductive reasoning rests on habit and custom, not deductive necessity.",
      },
      {
        name: "Bundle Theory of Self",
        latinOrGreek: "The Illusion of the Ego",
        explanation:
          "Introspecting into consciousness reveals no permanent soul or unified 'self'—only a perpetually changing bundle of fleeting perceptions, sensations, and thoughts.",
      },
      {
        name: "The Is-Ought Problem",
        latinOrGreek: "Hume's Guillotine",
        explanation:
          "One cannot logically deduce moral obligations ('ought') purely from descriptive factual claims ('is'); morality is grounded in human sentiments, not dry logic.",
      },
      {
        name: "Relations of Ideas vs. Matters of Fact",
        latinOrGreek: "Hume's Fork",
        explanation:
          "All meaningful knowledge is either logically tautological (mathematics) or empirically verified by sensory experience; everything else should be committed to the flames.",
      },
    ],
    seminalWorks: [
      {
        title: "A Treatise of Human Nature",
        year: "1739",
        summary: "Hume's monumental attempt to introduce the experimental method of reasoning into moral subjects.",
      },
      {
        title: "An Enquiry Concerning Human Understanding",
        year: "1748",
        summary: "A streamlined, powerful reformulation of his epistemology, critique of miracles, and skepticism of causality.",
      },
      {
        title: "Dialogues Concerning Natural Religion",
        year: "1779",
        summary: "A masterpiece of philosophical dialogue devastating the classical argument from design for the existence of God.",
      },
    ],
    famousQuotes: [
      "Reason is, and ought only to be the slave of the passions, and can never pretend to any other office than to serve and obey them.",
      "Custom, then, is the great guide of human life.",
      "A wise man proportions his belief to the evidence.",
      "Be a philosopher; but, amidst all your philosophy, be still a man.",
    ],
    modules: [
      {
        title: "I. Impressions and Ideas",
        description: "The foundations of empirical psychology and cognitive perception.",
        lessons: ["1.1 The Priority of Sense Impressions", "1.2 Association of Ideas: Resemblance, Contiguity, Cause", "1.3 Hume's Fork"],
      },
      {
        title: "II. The Skeptical Destruction of Causality",
        description: "Why necessity exists only in our minds, not in the physical collisions of objects.",
        lessons: ["2.1 The Billiard Ball Experiment", "2.2 Custom as the Cement of the Universe", "2.3 The Scandal of Induction"],
      },
      {
        title: "III. The Disappearing Self & Morality as Sentiment",
        description: "Deconstructing the Cartesian soul and grounding ethics in human empathy.",
        lessons: ["3.1 The Theater of the Mind with No Stage", "3.2 The Fallacy of Pure Rational Morality", "3.3 Sympathy and Moral Sentiment"],
      },
      {
        title: "IV. Miracles, Religion & The Enlightenment",
        description: "The empirical critique of supernatural claims and the design argument.",
        lessons: ["4.1 The Essay on Miracles", "4.2 The Philo vs. Cleanthes Debate", "4.3 Awakening Kant from Dogmatic Slumber"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Intermediate",
  },

  // 9. IMMANUEL KANT
  {
    id: "kant",
    name: "IMMANUEL KANT",
    title: "Transcendental Idealism, The Categorical Imperative & Pure Reason",
    tagline: "The courage to think for yourself and treat every person with respect.",
    image: "/images/kant.webp",
    era: "1724 – 1804 (German Idealism • Prussia)",
    school: "Critical Philosophy, Deontology & Transcendental Idealism",
    quote: "Sapere aude — Dare to use your own understanding.",
    quoteSource: "An Answer to the Question: What Is Enlightenment? (1784) & Critique of Pure Reason (1781)",
    overview:
      "Immanuel Kant orchestrated a Copernican Revolution in Western philosophy. Synthesizing rationalism and empiricism, Kant demonstrated that while our knowledge begins with experience, the mind actively structures that experience through a priori categories of space, time, and causality.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "How do you decide what is truly right when doing the right thing feels inconvenient?",
      simpleSummary:
        "Kant gave modern philosophy two timeless standards: first, have the courage to think for yourself (*Sapere aude*); second, never bend moral rules just to benefit yourself. Before acting, ask: 'Could I honestly want everyone on Earth to act this way?'—and never treat people merely as tools.",
      modernRelevance:
        "From workplace ethics to friendships and AI design, Kant offers a clear shield against hypocrisy, manipulation, and peer pressure.",
      takeaways: [
        {
          title: "Think for yourself",
          detail: "Maturity starts when you stop outsourcing your judgment to authority or crowds.",
        },
        {
          title: "Apply the universal rule",
          detail: "If your excuse only works when you make an exception for yourself, it fails the test.",
        },
        {
          title: "Respect human dignity",
          detail: "Never treat another person solely as a stepping stone for your own convenience.",
        },
      ],
      dailyPractice:
        "Before making a tough call today, ask: 'Would I be okay if everyone else followed this exact same rule toward me?'",
    },
    biography:
      "Born in 1724 in Königsberg, East Prussia (now Kaliningrad), Immanuel Kant was the fourth of nine children of a harness-maker and a devout Pietist mother whose moral earnestness shaped his lifelong sense of duty. Educated at the Collegium Fridericianum and the University of Königsberg, where he studied Newton's physics and Leibnizian-Wolffian metaphysics, he worked for nine years as a private tutor before becoming a poorly paid Privatdozent (lecturer) at Königsberg for fifteen years, finally winning the chair of logic and metaphysics in 1770. Famously methodical, he never left East Prussia and regulated his daily walks with such precision that neighbors joked they could set their clocks by him.\n\nStirred from his 'dogmatic slumber' by David Hume's skepticism about causality, Kant withdrew from publishing for over a decade ('the silent decade') before releasing his monumental Critique of Pure Reason (1781, revised 1787) at age fifty-seven. In this 'Copernican revolution' in philosophy, he argued that the human mind is not a passive mirror of nature; rather, space, time, and categories like causality are innate cognitive frameworks shaping phenomenal experience, even though things-in-themselves (noumena) remain unknowable. He completed his critical trilogy with the Critique of Practical Reason (1788)—establishing the universal Categorical Imperative and human dignity as an end in itself—and the Critique of Judgment (1790), alongside essays like 'What Is Enlightenment?' and Perpetual Peace (1795).\n\nIn the 1790s, Kant's Religion within the Bounds of Bare Reason drew a royal censorship reprimand from King Frederick William II, prompting Kant to abstain from public religious lectures until the monarch's death. As his memory and eyesight faded, he worked until near exhaustion on his unfinished Opus Postumum, dying in Königsberg in February 1804 with the reported final words 'Es ist gut' ('It is good'). Bridging rationalism and empiricism, Kant became the foundational architect of German Idealism, modern deontological ethics, human rights theory, and international cosmopolitanism.",
    coreQuestion: "How does the human mind synthesize experience, and what is our unconditional moral duty as autonomous, rational beings?",
    epistemicParadox: "We can never know the Thing-in-Itself (Noumenon), yet our mind actively structures and illuminates the entire phenomenal world we experience.",
    pureWisdom: [
      {
            "axiom": "The Moral Law Within",
            "latinOrGreek": "Lex Moralis / Imperativus Categoricus",
            "essence": "Two things fill the mind with ever new and increasing admiration: the starry heavens above me and the moral law within me. Duty is unconditional.",
            "contemplation": "Before acting, universalize your maxim: 'If every person on earth did what I am about to do, would the world remain coherent and just?'"
      },
      {
            "axiom": "The Sacred Kingdom of Ends",
            "latinOrGreek": "Reich der Zwecke",
            "essence": "Never treat humanity—whether in your own person or in that of any other—merely as a means to an end, but always at the same time as an end in itself.",
            "contemplation": "Are you using any person in your life merely for convenience, utility, or ego? Restore their absolute, unconditional human dignity."
      },
      {
            "axiom": "The Courage of Intellectual Autonomy",
            "latinOrGreek": "Sapere Aude!",
            "essence": "Enlightenment is humanity's emergence from its self-imposed immaturity. Have the courage to think for yourself without the crutch of authority.",
            "contemplation": "Break free from mental dependency. Think through moral and intellectual issues using your own rigorous, impartial reason."
      }
],
    keyConcepts: [
      {
        name: "The Copernican Revolution",
        latinOrGreek: "Transcendental Turn",
        explanation:
          "Instead of our mind conforming to external objects, objects of experience conform to the mind's innate cognitive structures of space, time, and categories.",
      },
      {
        name: "Phenomena vs. Noumena",
        latinOrGreek: "Ding an sich (Thing-in-itself)",
        explanation:
          "We can only know the world as it appears to our sensory apparatus (Phenomena); the underlying reality in itself (Noumena) is forever inaccessible to human knowledge.",
      },
      {
        name: "The Categorical Imperative",
        latinOrGreek: "Categorical Imperative",
        explanation:
          "Act only according to that maxim whereby you can at the same time will that it should become a universal law; never treat humanity merely as a means, but always as an end.",
      },
      {
        name: "Sapere Aude! (Dare to Know)",
        latinOrGreek: "Was ist Aufklärung?",
        explanation:
          "Enlightenment is humanity's emergence from its self-incurred immaturity: the courage to use your own reason without the guidance of another.",
      },
    ],
    seminalWorks: [
      {
        title: "Critique of Pure Reason",
        year: "1781",
        summary: "The architectural cornerstone of modern philosophy investigating the limits, conditions, and boundaries of human reason.",
      },
      {
        title: "Groundwork of the Metaphysics of Morals",
        year: "1785",
        summary: "The classic formulation of deontological ethics, duty, moral autonomy, and the Categorical Imperative.",
      },
      {
        title: "Critique of Judgment",
        year: "1790",
        summary: "Investigating the nature of aesthetic beauty, the sublime, and teleological judgment in nature.",
      },
    ],
    famousQuotes: [
      "Two things awe me most: the starry sky above and the moral law within.",
      "Dare to know! Have the courage to use your own reason.",
      "Thoughts without content are empty, intuitions without concepts are blind.",
      "Live your life as though your every act were to become a universal law.",
    ],
    modules: [
      {
        title: "I. The Copernican Revolution in Epistemology",
        description: "How the mind synthesizes the raw data of sensation through space and time.",
        lessons: ["1.1 The Synthetic A Priori Question", "1.2 The Transcendental Aesthetic (Space and Time)", "1.3 The 12 Categories of Understanding"],
      },
      {
        title: "II. The Boundaries of Pure Reason",
        description: "Why traditional metaphysics generates insoluble antinomies when overreaching.",
        lessons: ["2.1 Phenomena and the Ding an sich", "2.2 The Paralogisms and Antinomies", "2.3 The Destruction of Ontological Proofs for God"],
      },
      {
        title: "III. Duty, Autonomy and the Categorical Imperative",
        description: "The purity of deontological ethics and the kingdom of ends.",
        lessons: ["3.1 The Good Will as the Only Absolute Good", "3.2 Formula of Universal Law", "3.3 Humanity as an End in Itself"],
      },
      {
        title: "IV. The Sublime, Perpetual Peace & Legacy",
        description: "Kant's vision of universal human rights, republican federations, and the sublime.",
        lessons: ["4.1 The Mathematical and Dynamical Sublime", "4.2 Perpetual Peace (Zum ewigen Frieden)", "4.3 The Rise of German Idealism"],
      },
    ],
    duration: "8 Weeks • 24 Lectures",
    level: "Advanced",
  },

  // 10. HEGEL
  {
    id: "hegel",
    name: "GEORG W. F. HEGEL",
    title: "Dialectical Idealism, The Master-Slave Dialectic & Absolute Spirit",
    tagline: "Why conflict and setbacks are often the hidden engine of real growth.",
    image: "/images/hegel.webp",
    era: "1770 – 1831 (German Idealism • Germany)",
    school: "German Idealism, Dialectical Metaphysics & Historicism",
    quote: "The history of the world is none other than the progress of the consciousness of freedom.",
    quoteSource: "Phenomenology of Spirit (1807) & Philosophy of History (1837)",
    overview:
      "Georg Wilhelm Friedrich Hegel constructed the most comprehensive and ambitious system in Western idealism. For Hegel, reality is not static substance, but dynamic historical process: the unfolding of Spirit (Geist) through dialectical struggle and self-recognition toward absolute freedom.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "Why do our biggest breakthroughs often come directly out of disagreement and struggle?",
      simpleSummary:
        "Hegel believed neither history nor personal growth moves in a straight line. One idea (Thesis) collides with its opposite (Antithesis), and from that tension emerges a wiser perspective (Synthesis) that keeps what was valuable in both while leaving their flaws behind.",
      modernRelevance:
        "When caught in polarized debates, creative blocks, or painful transitions, Hegel teaches you to look past extreme either/or traps toward deeper integration.",
      takeaways: [
        {
          title: "Friction reveals blind spots",
          detail: "Opposing views challenge stale assumptions we would never question alone.",
        },
        {
          title: "Outgrow without erasing",
          detail: "Real progress preserves hard-won wisdom from the past while evolving beyond its limits.",
        },
        {
          title: "We grow through recognition",
          detail: "Self-understanding deepens through genuine respect and dialogue with others.",
        },
      ],
      dailyPractice:
        "Take a disagreement where two sides feel completely opposed, and write down one genuine truth hidden inside each perspective.",
    },
    biography:
      "Born in Stuttgart in 1770 to a civil servant in the Duchy of Württemberg, Georg Wilhelm Friedrich Hegel entered the Tübingen Stift seminary in 1788, sharing a room and passionate enthusiasm for the French Revolution and ancient Greek polis with poet Friedrich Hölderlin and young philosopher Friedrich Schelling. After working as a house tutor in Bern and Frankfurt, he joined Schelling in 1801 at the University of Jena, where he struggled financially as an unsalaried lecturer while forging his dialectical critique of Kantian dualism.\n\nIn October 1806, as French cannon fire echoed outside Jena and Hegel glimpsed Napoleon riding through town—calling him 'the world-soul on horseback'—he hurried to complete the manuscript of The Phenomenology of Spirit (1807), tracing how human consciousness evolves through contradiction and mutual recognition ('master–slave dialectic') toward Absolute Knowing. Forced out when Jena closed, he edited a newspaper in Bamberg and directed a Nuremberg gymnasium while writing his Science of Logic (1812–1816), before holding professorships in Heidelberg and, from 1818, the prestigious chair formerly held by Fichte at the University of Berlin, where his Philosophy of Right (1820) and lectures on history, art, and religion drew students from across Europe.\n\nAppointed rector of the University of Berlin in 1830 at the pinnacle of his acclaim, Hegel died suddenly in November 1831 during a cholera epidemic. Almost immediately his followers split into conservative 'Right Hegelians' and radical 'Young Hegelians' (including Ludwig Feuerbach and Karl Marx), while his historical dialectics and account of freedom later shaped Marxism, existentialism, pragmatism, British idealism, and modern theories of social recognition.",
    coreQuestion: "How does cosmic Reason (Geist) awaken to its own freedom through the dialectical struggle of human history?",
    epistemicParadox: "Contradiction is not the failure of thought, but the very engine and lifeblood through which all truth moves and evolves.",
    pureWisdom: [
      {
            "axiom": "The Living Whole is the True",
            "latinOrGreek": "Das Wahre ist das Ganze",
            "essence": "Truth is not a static dogma or isolated proposition; it is the complete, unfolding dialectical process that includes its own stages of error and growth.",
            "contemplation": "When judging an event or your own past, do not isolate one painful fragment. Look at the whole developmental journey."
      },
      {
            "axiom": "The Alchemy of Aufhebung",
            "latinOrGreek": "Negation & Preservation",
            "essence": "Every thesis generates its antithesis. Maturity does not destroy opposition, but elevates and preserves the core truth of both into a higher synthesis.",
            "contemplation": "When confronted with deep conflict, look beyond either/or polarities. Search for the higher vantage point that integrates both truths."
      },
      {
            "axiom": "Freedom through Mutual Recognition",
            "latinOrGreek": "Anerkennung",
            "essence": "A solitary consciousness cannot know its own dignity in isolation; we become truly free and self-conscious only when we recognize and are recognized by another.",
            "contemplation": "Acknowledge the full humanity and freedom of those around you; in elevating their dignity, your own consciousness deepens."
      }
],
    keyConcepts: [
      {
        name: "The Dialectical Method",
        latinOrGreek: "Aufhebung (Sublation)",
        explanation:
          "Thought and history develop through contradictions: a thesis encounters its antithesis, resolving into a higher synthesis (Aufhebung) that preserves, cancels, and elevates both.",
      },
      {
        name: "The Master-Slave Dialectic",
        latinOrGreek: "Herrschaft und Knechtschaft",
        explanation:
          "Self-consciousness emerges only through recognition by another; the slave through labor and transformative mastery ultimately surpasses the dependent master.",
      },
      {
        name: "The World Spirit (Geist)",
        latinOrGreek: "Geist",
        explanation:
          "The collective consciousness of humanity realizing its own freedom and self-awareness across successive historical civilizations.",
      },
      {
        name: "The Owl of Minerva",
        latinOrGreek: "Philosophy as Retrospection",
        explanation:
          "Philosophy always arrives too late to teach the world what it should be; the owl of Minerva spreads its wings only with the falling of the dusk.",
      },
    ],
    seminalWorks: [
      {
        title: "Phenomenology of Spirit",
        year: "1807",
        summary: "The epic odyssey of consciousness journeying from sense-certainty to absolute knowing.",
      },
      {
        title: "Elements of the Philosophy of Right",
        year: "1820",
        summary: "Hegel's political philosophy analyzing ethical life (Sittlichkeit), the family, civil society, and the constitutional state.",
      },
      {
        title: "Science of Logic",
        year: "1812",
        summary: "The reconstruction of pure thought categories from pure Being, Nothing, to Becoming.",
      },
    ],
    famousQuotes: [
      "The history of the world is none other than the progress of the consciousness of freedom.",
      "The owl of Minerva spreads its wings only with the falling of the dusk.",
      "Nothing great in the world has ever been accomplished without passion.",
      "What is rational is actual; and what is actual is rational.",
    ],
    modules: [
      {
        title: "I. The Odyssey of Consciousness",
        description: "The journey from raw sense-certainty to self-reflective spirit.",
        lessons: ["1.1 The Jena Battlefield & Napoleon", "1.2 The Illusion of Immediate Sense-Certainty", "1.3 The Birth of Self-Consciousness"],
      },
      {
        title: "II. The Struggle for Recognition",
        description: "The Master-Slave dialectic and the existential origins of labor.",
        lessons: ["2.1 The Death-Struggle for Recognition", "2.2 The Master's Stagnation", "2.3 The Slave's Transformative Labor"],
      },
      {
        title: "III. Ethical Life (Sittlichkeit) & The State",
        description: "The reconciliation of individual liberty within institutional life.",
        lessons: ["3.1 Abstract Right vs. Moral Conscience", "3.2 Civil Society as the Battlefield of Interests", "3.3 The Constitutional State as Actualized Freedom"],
      },
      {
        title: "IV. Absolute Spirit & The Hegelian Fracture",
        description: "Art, religion, and philosophy, and the split between Left and Right Hegelians.",
        lessons: ["4.1 The End of Art", "4.2 Philosophy as Comprehended History", "4.3 The Emergence of Marx and Kierkegaard"],
      },
    ],
    duration: "8 Weeks • 24 Lectures",
    level: "Advanced",
  },

  // 11. SCHOPENHAUER
  {
    id: "schopenhauer",
    name: "ARTHUR SCHOPENHAUER",
    title: "The World as Will and Representation & The Metaphysics of Art",
    tagline: "Why chasing endless desires keeps us restless—and how art brings peace.",
    image: "/images/schopenhauer.webp",
    era: "1788 – 1860 (19th Century • Germany)",
    school: "Philosophical Pessimism, Transcendental Idealism & Aesthetics",
    quote: "Life swings like a pendulum backward and forward between pain and boredom.",
    quoteSource: "The World as Will and Representation (1818)",
    overview:
      "Arthur Schopenhauer was the great contrarian of 19th-century philosophy. Bridging Kantian idealism with Eastern Buddhist and Hindu philosophy, Schopenhauer revealed reality to be a blind, insatiable, irrational metaphysical force—the Will—and championed artistic contemplation and compassion as the only escapes from cosmic suffering.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "Why does getting the thing you chased so often fade into boredom five minutes later?",
      simpleSummary:
        "Schopenhauer argued that human craving works like a pendulum swinging between frustration (wanting what you lack) and boredom (getting it and immediately wanting more). His cure wasn't chasing bigger status symbols, but quieting the ego through music, art, and deep compassion.",
      modernRelevance:
        "In a hyper-consumer feed built on comparison and dopamine loops, Schopenhauer explains why 'more' rarely brings lasting peace—and points back to stillness and empathy.",
      takeaways: [
        {
          title: "Notice the craving loop",
          detail: "Lasting calm doesn't live inside the next purchase; constant wanting creates its own friction.",
        },
        {
          title: "Rest in music and art",
          detail: "Deeply absorbing beauty quiets the anxious, demanding ego.",
        },
        {
          title: "Lead with compassion",
          detail: "Seeing that everyone carries hidden struggles turns judgment into kindness.",
        },
      ],
      dailyPractice:
        "Spend 15 minutes listening to a piece of music or sitting quietly outdoors without checking your phone or chasing a goal.",
    },
    biography:
      "Born in the Baltic trading city of Danzig (Gdańsk) in 1788 to a wealthy cosmopolitan merchant father and the celebrated novelist Johanna Schopenhauer, Arthur Schopenhauer spent his youth touring France and England, acquiring fluent command of European languages and a sharp eye for human suffering. After his father's probable suicide in 1805, he abandoned commercial apprenticeship to study medicine, natural science, and philosophy at Göttingen and Berlin, completing his doctoral dissertation On the Fourfold Root of the Principle of Sufficient Reason in 1813 while also absorbing the Upanishads and Buddhist texts in Latin translation.\n\nBy age thirty, Schopenhauer published his magnum opus, The World as Will and Representation (1818/1819), synthesizing Kant's distinction between appearance and thing-in-itself with Eastern thought. He argued that beneath our rational world of objects surges a blind, irrational, insatiable cosmic striving—the Will—making desire and suffering intrinsic to existence, with temporary relief found only in selfless aesthetic contemplation (especially music) and universal compassion. Attempting to dethrone Hegel at the University of Berlin in 1820, he deliberately scheduled his lectures at the exact same hour as Hegel's; nearly empty lecture halls forced him out of academia altogether.\n\nSettling permanently in Frankfurt am Main in 1833 on his inherited income, Schopenhauer lived an eccentric, disciplined bachelor life alongside a succession of beloved white poodles until his late-life essay collection Parerga and Paralipomena (1851) finally won him European celebrity. Dying peacefully in Frankfurt in 1860, he profoundly reshaped modern culture—directly igniting Friedrich Nietzsche's philosophy, Richard Wagner's operas, Sigmund Freud's theory of the unconscious drives, and the literature of Tolstoy, Thomas Mann, and Jorge Luis Borges.",
    coreQuestion: "In a world driven by a blind, insatiable, and suffering cosmic Will, how can the human intellect find lasting liberation and peace?",
    epistemicParadox: "All life is suffering because all desire is lack; yet by seeing through the illusion of individuality, the door to universal compassion swings wide.",
    pureWisdom: [
      {
            "axiom": "The Veil of Maya and the Cosmic Will",
            "latinOrGreek": "Principium Individuationis",
            "essence": "Beneath the physical world of separate objects burns the single, blind Will to Live. Space and time are merely illusions dividing what is fundamentally one.",
            "contemplation": "Notice the insatiable hunger of your ego desires: as soon as one is fed, another starves. Step back from the wheel of craving."
      },
      {
            "axiom": "The Sanctuary of Disinterested Contemplation",
            "latinOrGreek": "Aesthetica Meditatio",
            "essence": "In the sublime contemplation of pure music, art, and philosophical thought, the frantic clamor of personal appetite ceases. The mind rests in timeless tranquility.",
            "contemplation": "Immerse yourself completely in a piece of great art or the quiet stillness of nature. Relinquish wanting anything from the moment."
      },
      {
            "axiom": "Compassion as Ontological Truth",
            "latinOrGreek": "Tat Tvam Asi (Thou Art That) / Mitleid",
            "essence": "Genuine morality is not born of abstract duty, but of spontaneous compassion—the intuitive realization that the person suffering before you is yourself in another form.",
            "contemplation": "When someone hurts or offends you, remember: they too are trapped in the agonizing restlessness of the Will. Respond with boundless mercy."
      }
],
    keyConcepts: [
      {
        name: "The World as Will",
        latinOrGreek: "Der Wille zum Leben",
        explanation:
          "The underlying thing-in-itself (Noumenon) is not a benevolent God or rational Spirit, but a blind, irrational, ceaseless striving called the Will to Live.",
      },
      {
        name: "The Metaphysics of Suffering",
        latinOrGreek: "Pessimism",
        explanation:
          "All willing springs from lack, from deficiency, and therefore from suffering; the satisfaction of a desire brings only momentary respite before boredom or new desires strike.",
      },
      {
        name: "Aesthetic Liberation & Music",
        latinOrGreek: "Pure Contemplation",
        explanation:
          "In aesthetic experience—especially music—the individual ceases to be a striving ego and becomes the pure, will-less subject of knowledge, briefly escaping pain.",
      },
      {
        name: "Ethics of Compassion (Mitleid)",
        latinOrGreek: "Tat Tvam Asi (Thou Art That)",
        explanation:
          "Recognizing that the same suffering Will breathes within all sentient creatures leads to genuine compassion, empathy, and ascetic self-overcoming.",
      },
    ],
    seminalWorks: [
      {
        title: "The World as Will and Representation",
        year: "1818",
        summary: "Schopenhauer's masterwork unveiling the blind metaphysical Will and the pathways of aesthetic and ascetic salvation.",
      },
      {
        title: "Parerga and Paralipomena",
        year: "1851",
        summary: "A brilliant collection of philosophical essays on fame, suffering, suicide, and the wisdom of life.",
      },
      {
        title: "On the Basis of Morality",
        year: "1840",
        summary: "A devastating critique of Kantian deontological duty, arguing that compassion alone is the true ground of ethical value.",
      },
    ],
    famousQuotes: [
      "Life swings like a pendulum backward and forward between pain and boredom.",
      "A man can do what he wills, but he cannot will what he wills.",
      "Talent hits a target no one else can hit; Genius hits a target no one else can see.",
      "Compassion for animals is intimately associated with goodness of character.",
    ],
    modules: [
      {
        title: "I. The World as Representation",
        description: "The subjective lens of perception and the principle of sufficient reason.",
        lessons: ["1.1 The World is My Representation", "1.2 The Kantian Roots", "1.3 Space, Time, and Causality as Intellectual Forms"],
      },
      {
        title: "II. The Discovery of the Blind Will",
        description: "Recognizing the body as the direct physical manifestation of metaphysical striving.",
        lessons: ["2.1 The Body as Will", "2.2 The Blind Drive in Nature", "2.3 The Inevitability of Suffering"],
      },
      {
        title: "III. Art, Genius & The Platonic Ideas",
        description: "How aesthetic transcendence frees consciousness from the wheel of desire.",
        lessons: ["3.1 The Genius as Will-less Eye", "3.2 The Hierarchy of the Arts", "3.3 Music as the Direct Copy of the Will"],
      },
      {
        title: "IV. Compassion, Asceticism & Eastern Echoes",
        description: "The moral breakthrough of Tat Tvam Asi and the denial of the Will to Live.",
        lessons: ["4.1 Mitleid as the Universal Moral Root", "4.2 Buddhist and Upanishadic Confluences", "4.3 The Quietist Saint and Eternal Peace"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Intermediate",
  },

  // 12. KARL MARX
  {
    id: "marx",
    name: "KARL MARX",
    title: "Historical Materialism, Alienation & The Critique of Capital",
    tagline: "How work and economic conditions quietly shape our daily stress and values.",
    image: "/images/marx.webp",
    era: "1818 – 1883 (19th Century • Germany / UK)",
    school: "Historical Materialism, Political Economy & Critical Theory",
    quote: "The philosophers have only interpreted the world in various ways; the point is to change it.",
    quoteSource: "Theses on Feuerbach (1845) & Das Kapital (1867)",
    overview:
      "Karl Marx turned Hegelian idealism on its head, arguing that history is driven not by disembodied Spirit, but by the material conditions of economic production and class struggle. His critique of capitalism, wage labor, and alienation remains one of the most consequential forces in modern global history.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "How much of your daily burnout comes from personal habits—versus the economic system around you?",
      simpleSummary:
        "Marx flipped philosophy from abstract ideas down to real-world material life: how people work, eat, and earn. He warned about 'alienation'—the hollow burnout that hits when people feel disconnected from what they build, from colleagues, and from their own creativity just to pay bills.",
      modernRelevance:
        "From hustle-culture exhaustion to gig labor and automation, Marx's lens helps separate structural workplace pressure from self-blame.",
      takeaways: [
        {
          title: "Follow material incentives",
          detail: "Laws, culture, and stress don't float in thin air—they reflect how society structures work and wealth.",
        },
        {
          title: "Spot work alienation",
          detail: "Humans thrive when craft feels purposeful rather than mechanical and disposable.",
        },
        {
          title: "Ideas should serve real life",
          detail: "Philosophy matters most when it improves real conditions for living people.",
        },
      ],
      dailyPractice:
        "Reflect on your week: where did your effort feel genuinely meaningful, and where did you feel treated like a cog on autopilot?",
    },
    biography:
      "Born in Trier in the Prussian Rhineland in 1818 into a secularized Jewish middle-class family, Karl Marx studied law and philosophy at Bonn and Berlin, earning a doctorate in 1841 on the materialism of Democritus and Epicurus while joining the radical Young Hegelians. Turning to political journalism as editor of the Rheinische Zeitung, his sharp critiques of censorship and rural poverty led Prussian authorities to shut down the paper, driving Marx to Paris in 1843, where he met his lifelong collaborator and financial patron, Friedrich Engels.\n\nExpelled sequentially from France and Belgium for revolutionary agitation, Marx co-authored The German Ideology (1845)—formulating historical materialism—and The Communist Manifesto (1848) on the eve of Europe's 1848 revolutions. After the uprisings collapsed, he moved to London in 1849, enduring years of severe poverty and the deaths of three children in Soho while spending daily hours inside the British Museum Reading Room dissecting classical economics and factory reports. In 1867 he published Volume I of Das Kapital, analyzing surplus value, commodity fetishism, wage labor, and capital accumulation, while helping lead the International Workingmen's Association.\n\nWeakened by chronic illness, bereavement after his wife Jenny and daughter died, and decades of overwork, Marx died stateless in London in March 1883 and was buried in Highgate Cemetery, where Engels delivered his eulogy. Volumes II and III of Capital were edited posthumously by Engels. Few thinkers altered modern history more deeply: Marx's critique of political economy and class alienation reshaped sociology, historiography, labor movements, and twentieth-century geopolitics—even as later democratic and authoritarian regimes fiercely contested his legacy.",
    coreQuestion: "How do material economic structures condition human consciousness, and how can humanity emancipate itself from alienation?",
    epistemicParadox: "The ideas that rule every age are the ideas of its ruling class, yet the material contradictions of society inevitably produce the tools for its own liberation.",
    pureWisdom: [
      {
            "axiom": "The Primacy of Praxis",
            "latinOrGreek": "Thesen über Feuerbach",
            "essence": "Philosophers have hitherto only interpreted the world in various ways; the point, however, is to change it. Pure theory without ethical action is sterile.",
            "contemplation": "Do not let philosophy remain a decorative hobby for passive intellects. Ask how your knowledge directly serves human emancipation and justice."
      },
      {
            "axiom": "Consciousness Grounded in Reality",
            "latinOrGreek": "Materialismus Historicus",
            "essence": "It is not the consciousness of men that determines their existence, but their social and material existence that determines their consciousness.",
            "contemplation": "Analyze your own opinions and worldview: To what degree were they molded by your economic class, material conditions, and cultural era?"
      },
      {
            "axiom": "The Overcoming of Alienation",
            "latinOrGreek": "Entfremdung",
            "essence": "Human beings flourish when their work is an authentic expression of creative dignity, rather than a coerced commodity stripped of soul.",
            "contemplation": "Reclaim your creative agency. Transform routine tasks into acts of conscious craft and communal contribution."
      }
],
    keyConcepts: [
      {
        name: "Historical Materialism",
        latinOrGreek: "Base and Superstructure",
        explanation:
          "The economic substructure (forces and relations of production) conditions the legal, political, religious, and ideological superstructure of society.",
      },
      {
        name: "Alienation of Labor",
        latinOrGreek: "Entfremdung",
        explanation:
          "Under capitalism, workers become alienated from the product of their labor, the act of production, their human essence (Gattungswesen), and fellow workers.",
      },
      {
        name: "Surplus Value & Exploitation",
        latinOrGreek: "Mehrwert",
        explanation:
          "Capitalist profit originates from the unpaid surplus labor extracted from wage workers above the cost of their subsistence.",
      },
      {
        name: "Commodity Fetishism",
        latinOrGreek: "Warenfetischismus",
        explanation:
          "Social relationships between human beings are masked as objective economic relationships between inanimate commodities and prices in the marketplace.",
      },
    ],
    seminalWorks: [
      {
        title: "Das Kapital (Volume I)",
        year: "1867",
        summary: "Marx's magnum opus dissecting the commodity, surplus value, labor exploitation, and systemic crises of capital.",
      },
      {
        title: "The Communist Manifesto",
        year: "1848",
        summary: "A fiery polemical declaration outlining world history as the history of class struggles.",
      },
      {
        title: "Economic and Philosophic Manuscripts of 1844",
        year: "1844",
        summary: "The Paris manuscripts articulating his humanist theory of alienated labor under industrial capitalism.",
      },
    ],
    famousQuotes: [
      "The philosophers have only interpreted the world in various ways; the point is to change it.",
      "The history of all hitherto existing society is the history of class struggles.",
      "From each according to his ability, to each according to his needs.",
      "Religion is the sigh of the oppressed creature, the heart of a heartless world, and the soul of soulless conditions.",
    ],
    modules: [
      {
        title: "I. Turning Hegel on His Head",
        description: "From German idealism to dialectical and historical materialism.",
        lessons: ["1.1 The Young Hegelians and Feuerbach", "1.2 The Primacy of Material Conditions", "1.3 Base and Superstructure"],
      },
      {
        title: "II. The Theory of Alienation",
        description: "How industrial production strips workers of their creative species-being.",
        lessons: ["2.1 Alienation from the Product", "2.2 Alienation from Nature and Species-Essence", "2.3 The Competitive Estrangement of Humanity"],
      },
      {
        title: "III. Capital & Surplus Value",
        description: "The mechanics of exploitation, primitive accumulation, and value theory.",
        lessons: ["3.1 The Mystery of the Commodity", "3.2 The Transformation of Money into Capital", "3.3 Surplus Labor and the Working Day"],
      },
      {
        title: "IV. Crises, Revolution & Modern Critical Theory",
        description: "Systemic contractions of capitalism and 20th-century critical theory.",
        lessons: ["4.1 The Tendency of the Rate of Profit to Fall", "4.2 Proletarian Consciousness", "4.3 The Frankfurt School and Contemporary Neo-Marxism"],
      },
    ],
    duration: "8 Weeks • 22 Lectures",
    level: "Intermediate",
  },

  // 13. BERTRAND RUSSELL
  {
    id: "russell",
    name: "BERTRAND RUSSELL",
    title: "Analytic Philosophy, Mathematical Logic & The Limits of Dogma",
    tagline: "How clear logic and healthy skepticism protect you from propaganda.",
    image: "/images/russell.webp",
    era: "1872 – 1970 (20th Century • United Kingdom)",
    school: "Analytic Philosophy, Logicism & Scientific Empiricism",
    quote: "The whole problem with the world is that fools are certain and the wise full of doubts.",
    quoteSource: "The Triumph of Stupidity (1933) & The Problems of Philosophy (1912)",
    overview:
      "Nobel Laureate, mathematician, and public intellectual, Bertrand Russell co-founded modern Analytic Philosophy. By striving to ground mathematics in formal symbolic logic in 'Principia Mathematica', Russell revolutionized epistemology, language analysis, and secular humanism.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "How do you stay clear-headed when everyone online speaks with 100% certainty?",
      simpleSummary:
        "Mathematician and philosopher Bertrand Russell spent nearly a century fighting sloppy logic and blind fanaticism. His golden rule: never believe an idea just because it sounds comforting or loud—the person making a big claim owes the proof, and true wisdom stays comfortable with healthy doubt.",
      modernRelevance:
        "Russell is a practical toolkit for media literacy and calm critical thinking in an age of viral outrage and confident nonsense.",
      takeaways: [
        {
          title: "Check the evidence",
          detail: "Confidence isn't proof; proportion your belief to what facts actually support.",
        },
        {
          title: "Respect the burden of proof",
          detail: "Extraordinary claims require real evidence—not just a demand to prove them wrong.",
        },
        {
          title: "Pair clarity with kindness",
          detail: "Sharp thinking works best when guided by genuine care for human suffering.",
        },
      ],
      dailyPractice:
        "When you see a viral claim or bold headline today, ask: 'What concrete evidence would actually confirm or disprove this?'",
    },
    biography:
      "Born in Monmouthshire, Wales, in 1872 into an aristocratic Whig family—his paternal grandfather, Lord John Russell, had twice served as British Prime Minister—Bertrand Russell was orphaned at age three and raised strictly by his grandmother at Pembroke Lodge. Entering Trinity College, Cambridge, in 1890, he excelled in mathematics and moral sciences, initially embracing British Idealism before breaking sharply toward analytic realism alongside G. E. Moore.\n\nBetween 1900 and 1914, Russell revolutionized modern logic and analytic philosophy: he discovered Russell's Paradox in naive set theory, published 'On Denoting' (1905) to pioneer logical analysis of language, and co-authored the monumental three-volume Principia Mathematica (1910–1913) with Alfred North Whitehead to ground mathematics in formal logic, while mentoring Ludwig Wittgenstein. Dismissed from Trinity College and imprisoned for six months in 1918 for his outspoken pacifism during World War I, he authored accessible classics such as The Problems of Philosophy, A History of Western Philosophy (1945), and Marriage and Morals, receiving the Nobel Prize in Literature in 1950.\n\nIn his eighties and nineties, Russell became one of the world's most visible public intellectuals: co-signing the Russell–Einstein Manifesto (1955), founding the Campaign for Nuclear Disarmament, leading civil disobedience sit-ins in London at age eighty-nine, and opposing the Vietnam War before dying at ninety-seven in Wales in 1970. Bridging mathematical logic, epistemology, and civic humanism, Russell helped define twentieth-century analytic philosophy and the modern standard of evidence-based skepticism.",
    coreQuestion: "How can logical clarity, empirical skepticism, and compassionate humanism free the mind from dogmatism and cruelty?",
    epistemicParadox: "The fundamental cause of the trouble is that in the modern world the stupid are cocksure while the intelligent are full of doubt.",
    pureWisdom: [
      {
            "axiom": "The Freedom of Intellectual Humility",
            "latinOrGreek": "The Enlargement of the Self",
            "essence": "Philosophy is to be studied not for the sake of definitive dogmatic answers, but for the sake of the questions themselves—because they expand our conception of what is possible.",
            "contemplation": "Cherish the open questions that resist easy closure. An unsettled, questing mind is the badge of a free human spirit."
      },
      {
            "axiom": "The Golden Rule of Evidence",
            "latinOrGreek": "Ratio et Veritas",
            "essence": "Never permit yourself to be diverted either by what you wish to believe, or by what you think would have beneficent social effects if it were believed. Look solely at the facts.",
            "contemplation": "Where are you clinging to a belief merely because it brings emotional comfort? Dare to look at empirical reality with absolute clarity."
      },
      {
            "axiom": "The Trinity of a Worthy Life",
            "latinOrGreek": "Amor, Scientia, Misericordia",
            "essence": "Three passions have governed my life: the longing for love, the search for knowledge, and unbearable pity for the suffering of mankind.",
            "contemplation": "Harmonize your intellectual pursuit of truth with active kindness toward the vulnerability of all living beings."
      }
],
    keyConcepts: [
      {
        name: "Russell's Paradox",
        latinOrGreek: "Set Theory Crisis",
        explanation:
          "Does the set of all sets that do not contain themselves contain itself? If it does, it doesn't; if it doesn't, it does—shaking the foundations of mathematics.",
      },
      {
        name: "Theory of Definite Descriptions",
        latinOrGreek: "Logic of Language",
        explanation:
          "Solving linguistic illusions by demonstrating that grammatical surface forms mask the true underlying logical structure of propositions.",
      },
      {
        name: "Russell's Teapot",
        latinOrGreek: "Burden of Proof",
        explanation:
          "If one claims a tiny china teapot orbits the Sun between Earth and Mars, the burden of proof rests on the claimant, not on skeptics to disprove it.",
      },
      {
        name: "Knowledge by Acquaintance",
        latinOrGreek: "Acquaintance vs. Description",
        explanation:
          "Direct cognitive awareness of immediate sense data versus inferential descriptive knowledge of physical objects and external truths.",
      },
    ],
    seminalWorks: [
      {
        title: "Principia Mathematica",
        year: "1910",
        summary: "The colossal three-volume treatise with A.N. Whitehead attempting to deduce all mathematical truths from pure logic.",
      },
      {
        title: "The Problems of Philosophy",
        year: "1912",
        summary: "A sparkling, accessible masterclass in epistemological skepticism, appearance versus reality, and the value of philosophy.",
      },
      {
        title: "A History of Western Philosophy",
        year: "1945",
        summary: "A sweeping, witty, and critically acclaimed chronicle of Western thought from Thales to the logical positivists.",
      },
    ],
    famousQuotes: [
      "The whole problem with the world is that fools and fanatics are always so certain of themselves, and wiser people so full of doubts.",
      "Three passions have governed my life: the longing for love, the search for knowledge, and unbearable pity for the suffering of mankind.",
      "Do not fear to be eccentric in opinion, for every opinion now accepted was once eccentric.",
      "The good life is one inspired by love and guided by knowledge.",
    ],
    modules: [
      {
        title: "I. The Revolt Against Idealism",
        description: "Breaking with British Hegelianism to invent analytic philosophy.",
        lessons: ["1.1 The Cambridge Rebellion with G.E. Moore", "1.2 The Logic of Symbolic Relations", "1.3 Russell's Paradox and Type Theory"],
      },
      {
        title: "II. Language, Logic & Definite Descriptions",
        description: "Exposing metaphysical illusions through linguistic analysis.",
        lessons: ["2.1 On Denoting (1905)", "2.2 The Present King of France is Bald", "2.3 Logical Atomism"],
      },
      {
        title: "III. Appearance, Reality & Sense Data",
        description: "Epistemological inquiry into what we can truly know of the physical world.",
        lessons: ["3.1 The Table Argument", "3.2 Knowledge by Acquaintance", "3.3 Inductive Probability and Scientific Inference"],
      },
      {
        title: "IV. Pacifism, Morals & Russell's Teapot",
        description: "The public intellectual, secular humanism, and the ethics of doubt.",
        lessons: ["4.1 Why I Am Not a Christian", "4.2 The Russell-Einstein Manifesto", "4.3 The Value of Philosophical Uncertainty"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Foundational to Intermediate",
  },

  // 14. ALBERT CAMUS
  {
    id: "camus",
    name: "ALBERT CAMUS",
    title: "Absurdism, The Myth of Sisyphus & The Ethics of Rebellion",
    tagline: "How to live boldly and joyfully even when life offers no grand cosmic script.",
    image: "/images/camus.webp",
    era: "1913 – 1960 (20th Century • France / Algeria)",
    school: "Absurdism, Existential Philosophy & Moral Humanism",
    quote: "In the depth of winter, I finally learned that within me there lay an invincible summer.",
    quoteSource: "The Myth of Sisyphus (1942) & Return to Tipasa (1952)",
    overview:
      "Awarded the Nobel Prize in Literature at age 44, Albert Camus was the luminous voice of French Absurdism. Confronting an indifferent universe stripped of cosmic meaning, Camus rejected both physical and philosophical suicide, demanding that humanity live with passionate defiance, lucid freedom, and profound solidarity.",
    simpleWords: {
      readTime: "3-Min Read",
      hook: "If the universe doesn't hand you a guaranteed cosmic plan, how do you still live joyfully?",
      simpleSummary:
        "Albert Camus called the clash between our deep hunger for meaning and a silent, unpredictable universe 'the Absurd.' Instead of giving up or hiding in illusions, he urged us to face uncertainty wide-eyed and embrace today with fierce presence—imagining Sisyphus smiling as he pushes his stone uphill.",
      modernRelevance:
        "When routines feel repetitive or the future feels uncertain, Camus reminds you that joy comes from full presence in the climb and standing with others.",
      takeaways: [
        {
          title: "Accept uncertainty openly",
          detail: "You don't need every mystery solved before you start living fully today.",
        },
        {
          title: "Own the daily climb",
          detail: "Even ordinary, repetitive effort becomes meaningful when met with deliberate presence.",
        },
        {
          title: "Choose solidarity",
          detail: "Facing an indifferent world means treating other people with warmth, decency, and courage.",
        },
      ],
      dailyPractice:
        "Take one repetitive chore on your list today and meet it intentionally—fully awake in the moment instead of wishing it away.",
    },
    biography:
      "Born in 1913 in Mondovi, French Algeria, to a French-Algerian working-class family, Albert Camus lost his father at the Battle of the Marne in 1914 and grew up in a crowded Algiers apartment raised by his deaf, illiterate mother and strict grandmother. Excelling at school under mentor Louis Germain, he studied philosophy at the University of Algiers while playing goalkeeper on the university football team until severe tuberculosis cut short his athletic career and barred him from an academic teaching license.\n\nWorking first as an investigative reporter exposing poverty among Algeria's Kabyle people and staging theater in Algiers, Camus moved to France during World War II and became editor-in-chief of the clandestine French Resistance newspaper Combat. In 1942 he achieved sudden acclaim with his 'Cycle of the Absurd'—the novel The Stranger and the philosophical essay The Myth of Sisyphus—arguing that life lacks pre-given cosmic meaning yet calls for lucid defiance rather than suicide or false hope. Later works such as The Plague (1947) and The Rebel (1951) shifted from absurdism toward solidarity and moral limits against political terror, sparking a famous public rift with Jean-Paul Sartre.\n\nAwarded the 1957 Nobel Prize in Literature at age forty-four—the second-youngest laureate in its history—for illuminating 'the problems of the human conscience in our times,' Camus wrestled painfully with the Algerian War of Independence, advocating a civilian truce over violent extremism on either side. On January 4, 1960, at just forty-six, he died instantly in a car crash in Villeblevin with an unused train ticket and the unfinished autobiographical manuscript The First Man in his briefcase. Camus endures worldwide as an icon of moral clarity, Mediterranean humanism, and dignity without illusions.",
    coreQuestion: "In a silent, indifferent universe where existence has no pre-packaged meaning, how can one live with lucidity, passion, and uncompromising freedom?",
    epistemicParadox: "The Absurd is born of the confrontation between human longing for meaning and the unreasonable silence of the world—yet from this collision springs absolute rebellion and joy.",
    pureWisdom: [
      {
            "axiom": "Lucid Rebellion against the Void",
            "latinOrGreek": "La Révolte",
            "essence": "Do not escape into superstitious hope or collapse into nihilistic despair. Living without appeal is the highest act of human dignity and defiance.",
            "contemplation": "Accept the fleeting, unscripted nature of life without flinching. Find boundless gratitude in the crisp reality of the present hour."
      },
      {
            "axiom": "The Invincible Summer Within",
            "latinOrGreek": "L'Été Invincible",
            "essence": "In the midst of winter, I found there was, within me, an invincible summer. No circumstance can extinguish the flame of a conscious soul that refuses to surrender.",
            "contemplation": "When facing sorrow, despair, or desolation, breathe deeply into the core of your being. Rediscover your unconquerable inner vitality."
      },
      {
            "axiom": "The Joy of Sisyphus",
            "latinOrGreek": "Il Faut Imaginer Sisyphe Heureux",
            "essence": "The struggle itself toward the heights is enough to fill a man's heart. One must imagine Sisyphus smiling as he descends the mountain to roll the stone once more.",
            "contemplation": "Reframe the heavy, repetitive duties of your life not as an onerous punishment, but as your own deliberate, heroic creation of meaning."
      }
],
    keyConcepts: [
      {
        name: "The Absurd",
        latinOrGreek: "Le Sentiment de l'Absurde",
        explanation:
          "The irreconcilable clash between the human soul's desperate desire for meaning, purpose, and clarity, and the cold, unreasonable silence of the universe.",
      },
      {
        name: "The Myth of Sisyphus",
        latinOrGreek: "One must imagine Sisyphus happy",
        explanation:
          "Condemned eternally to roll a boulder up a mountain only to watch it roll down, Sisyphus masters his destiny through defiant consciousness and joy in the struggle.",
      },
      {
        name: "Rejection of Suicide",
        latinOrGreek: "Lucidity over Escape",
        explanation:
          "Neither physical suicide nor 'philosophical suicide' (leaping into dogmatic religious or political faith) resolves the Absurd; only living in continuous rebellion honors human dignity.",
      },
      {
        name: "The Rebel & Solidarity",
        latinOrGreek: "Je me révolte, donc nous sommes",
        explanation:
          "'I rebel, therefore we exist': Rebellion is not nihilistic destruction, but the affirmation of a shared human limit that opposes totalitarian tyranny.",
      },
    ],
    seminalWorks: [
      {
        title: "The Myth of Sisyphus",
        year: "1942",
        summary: "Camus' defining philosophical treatise opening with the declaration that there is only one really serious philosophical problem: suicide.",
      },
      {
        title: "The Stranger (L'Étranger)",
        year: "1942",
        summary: "The legendary novel following Meursault, a detached clerk who refuses to lie about his feelings in a hypocritical society.",
      },
      {
        title: "The Rebel (L'Homme révolté)",
        year: "1951",
        summary: "A profound critique of historical revolutions that devolved into murderous totalitarian state tyrannies.",
      },
    ],
    famousQuotes: [
      "In the depth of winter, I finally learned that within me there lay an invincible summer.",
      "There is only one really serious philosophical problem, and that is suicide.",
      "The only way to deal with an unfree world is to become so absolutely free that your very existence is an act of rebellion.",
      "You will never be happy if you continue to search for what happiness consists of. You will never live if you are looking for the meaning of life.",
    ],
    modules: [
      {
        title: "I. The Discovery of the Absurd",
        description: "The collapse of daily illusions and the awakening of existential absurdity.",
        lessons: ["1.1 The Stage Sets Collapse", "1.2 The Feeling vs. The Concept of the Absurd", "1.3 The Only Serious Philosophical Problem"],
      },
      {
        title: "II. The Three Consequences: Revolt, Freedom, Passion",
        description: "Living without appeal: lucid defiance in an indifferent cosmos.",
        lessons: ["2.1 Rejecting the Leap of Faith", "2.2 The Don Juan and Actor Archetypes", "2.3 The Conquest of Present Freedom"],
      },
      {
        title: "III. Sisyphus at the Foot of the Mountain",
        description: "Transforming punishment into triumph: the tragic hero's smile.",
        lessons: ["3.1 The Absurd Hero", "3.2 The Pause at the Summit", "3.3 One Must Imagine Sisyphus Happy"],
      },
      {
        title: "IV. From Solitary Absurd to Communal Revolt",
        description: "The ethics of moderation, human solidarity, and the critique of tyranny.",
        lessons: ["4.1 The Plague (La Peste) as Collective Trial", "4.2 The Camus-Sartre Rift on Totalitarianism", "4.3 The Invincible Summer"],
      },
    ],
    duration: "6 Weeks • 18 Lectures",
    level: "Foundational to Intermediate",
  },
];

export const DAILY_QUOTES = [
  {
    quote: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    era: "1889",
  },
  {
    quote: "The unexamined life is not worth living.",
    author: "Socrates",
    era: "399 BCE",
  },
  {
    quote: "It is not enough to have a good mind; the main thing is to use it well.",
    author: "René Descartes",
    era: "1637",
  },
  {
    quote: "He who wishes to be obeyed must know how to command.",
    author: "Niccolò Machiavelli",
    era: "1513",
  },
  {
    quote: "Two things awe me most, the starry sky above and the moral law within.",
    author: "Immanuel Kant",
    era: "1788",
  },
  {
    quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Aristotle",
    era: "c. 340 BCE",
  },
  {
    quote: "Reality is created by the mind; we can change our reality by changing our mind.",
    author: "Plato",
    era: "c. 375 BCE",
  },
  {
    quote: "All things excellent are as difficult as they are rare.",
    author: "Baruch Spinoza",
    era: "1677",
  },
  {
    quote: "Reason is, and ought only to be the slave of the passions.",
    author: "David Hume",
    era: "1739",
  },
  {
    quote: "The history of the world is none other than the progress of the consciousness of freedom.",
    author: "Georg W. F. Hegel",
    era: "1837",
  },
  {
    quote: "Life swings like a pendulum backward and forward between pain and boredom.",
    author: "Arthur Schopenhauer",
    era: "1818",
  },
  {
    quote: "The philosophers have only interpreted the world in various ways; the point is to change it.",
    author: "Karl Marx",
    era: "1845",
  },
  {
    quote: "The whole problem with the world is that fools and fanatics are always so certain of themselves, and wiser people so full of doubts.",
    author: "Bertrand Russell",
    era: "1933",
  },
  {
    quote: "In the depth of winter, I finally learned that within me there lay an invincible summer.",
    author: "Albert Camus",
    era: "1952",
  },
];
