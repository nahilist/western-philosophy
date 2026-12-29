"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Copy,
  Check,
  ExternalLink,
  Home,
  Quote,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DailyWisdomModal from "@/components/DailyWisdomModal";
import AuthModal from "@/components/AuthModal";
import { AuthProvider } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

interface EpochData {
  num: string;
  roman: string;
  period: string;
  title: string;
  focus: string;
  axiom: string;
  thinkers: { name: string; id?: string; role: string }[];
}

interface PillarData {
  code: string;
  num: string;
  title: string;
  greekTerm: string;
  question: string;
  desc: string;
  keyProblems: string[];
}

interface InstrumentData {
  id: string;
  name: string;
  originalName: string;
  origin: string;
  philosopher: string;
  philosopherId?: string;
  definition: string;
  steps: string[];
  impact: string;
}

interface MaximData {
  original: string;
  transliteration: string;
  translation: string;
  language: string;
  author: string;
  authorId?: string;
  date: string;
  context: string;
}

function AboutPageContent() {
  const { t, language } = useLanguage();
  const isHi = language === "hi";

  const [dailyWisdomOpen, setDailyWisdomOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [copiedMaxim, setCopiedMaxim] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "overview",
        "epochs",
        "branches",
        "instruments",
        "maxims",
        "thinkers",
        "glossary",
      ];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyMaxim = (text: string, key: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedMaxim(key);
      setTimeout(() => setCopiedMaxim(null), 2000);
    }
  };

  // Four Historical Epochs
  const epochs: EpochData[] = [
    {
      num: "01",
      roman: "I",
      period: isHi
        ? "शास्त्रीय प्राचीन काल (600 ईसा पूर्व – 400 ईस्वी)"
        : "Classical Antiquity (600 BCE – 400 CE)",
      title: isHi
        ? "आयोनिआ से एथेंस: मिथक से विवेक की ओर"
        : "From Mythos to Logos: The Ionian & Athenian Dawn",
      focus: isHi
        ? "अलौकिक मान्यताओं और देवी-देवताओं के मिथकों के स्थान पर प्राकृतिक कारणों की खोज। पूर्व-सुकराती विचारकों (थेल्स, एनाक्सिमेंडर) ने 'आर्के' (विश्व का मूल तत्व) खोजा; सुकरात ने दर्शन को स्वर्ग से उतारकर मानव अंतःकरण और सद्गुण में स्थापित किया; प्लेटो ने शाश्वत प्रत्ययों (Theory of Forms) का जगत् रचा; और अरस्तू ने शास्त्रीय तर्कशास्त्र, जीवविज्ञान एवं आचारशास्त्र की सार्वभौमिक रूपरेखा तैयार की।"
        : "The radical rupture with mythological explanation. Pre-Socratic thinkers sought the natural arche (primordial principle) behind the cosmos without recourse to Olympus; Socrates radically repositioned philosophy into human conscience, civic virtue, and self-interrogation; Plato constructed the transcendent metaphysical realm of Forms; and Aristotle formalized formal deductive logic, teleology, physics, and empirical taxonomy.",
      axiom: isHi
        ? "‘परीक्षणहीन जीवन मनुष्य के लिए जीने योग्य नहीं है।’ — सुकरात"
        : "‘The unexamined life is not worth living.’ — Socrates",
      thinkers: [
        { name: "Socrates", id: "socrates", role: "Virtue Ethics & Dialectics" },
        { name: "Plato", id: "plato", role: "Idealism & The Republic" },
        { name: "Aristotle", id: "aristotle", role: "Organon & Nichomachean Ethics" },
        { name: "Heraclitus", role: "Doctrine of Eternal Flux" },
        { name: "Seneca", role: "Roman Stoicism & Epistles" },
        { name: "Marcus Aurelius", role: "Imperial Meditations" },
      ],
    },
    {
      num: "02",
      roman: "II",
      period: isHi
        ? "मध्यकालीन पांडित्य परंपरा (400 – 1400 ईस्वी)"
        : "Medieval Scholasticism (400 – 1400 CE)",
      title: isHi
        ? "श्रद्धा और तर्क का समन्वय"
        : "The Grand Synthesis of Faith & Rationality",
      focus: isHi
        ? "यूनानी शास्त्रीय तर्कवाद और ईसाई, यहूदी व इस्लामी धर्मशास्त्र का ऐतिहासिक मिलन। सेंट ऑगस्टीन ने प्लेटोवाद को ईसाई दर्शन में समाहित किया; थॉमस एक्विनास ने अरस्तू के दर्शन को कैथोलिक धर्ममीमांसा के साथ संश्लेषित कर ईश्वर के अस्तित्व के पांच अकाट्य प्रमाण दिए; और विलियम ऑफ ओकम ने 'ओकम के उस्तरे' द्वारा अनावश्यक वैचारिक कल्पनाओं को छांटने का नियम दिया।"
        : "A monumental synthesis integrating Greek classical rationalism with Abrahamic theology. St. Augustine harmonized Platonic idealism with spiritual inwardness; St. Thomas Aquinas accomplished an intellectual feat by weaving Aristotelian natural philosophy into Christian dogma, formulating the Quinque Viae (Five Proofs); and William of Ockham laid the bedrock of nominalism with his razor-sharp parsimony.",
      axiom: isHi
        ? "‘बिना आवश्यकता के व्याख्याओं को जटिल न करें।’ — विलियम ऑफ ओकम"
        : "‘Entities should not be multiplied beyond necessity.’ — William of Ockham",
      thinkers: [
        { name: "St. Augustine", role: "Neo-Platonic Christianity & The City of God" },
        { name: "Thomas Aquinas", role: "Summa Theologiae & Aristotelian Synthesis" },
        { name: "William of Ockham", role: "Nominalism & Methodological Parsimony" },
        { name: "Anselm of Canterbury", role: "Ontological Argument" },
      ],
    },
    {
      num: "03",
      roman: "III",
      period: isHi
        ? "प्रबोधन एवं प्रारंभिक आधुनिकता (1500 – 1800 ईस्वी)"
        : "The Enlightenment & Early Modernity (1500 – 1800 CE)",
      title: isHi
        ? "संशय, विज्ञान एवं ज्ञानमीमांसक क्रांति"
        : "The Epistemological Revolution & The Age of Reason",
      focus: isHi
        ? "वैज्ञानिक क्रांति के साथ दर्शन का केंद्र 'वास्तविकता क्या है' से बदलकर 'हम क्या निश्चित जान सकते हैं' बन गया। देकार्त के चरम संशय और 'कोगितो' (Cogito) ने आधुनिक व्यक्तिपरक चेतना को जन्म दिया; स्पिनोज़ा ने सर्वेश्वरवादी अद्वैतवाद रचा; लॉक और ह्यूम ने ब्रिटिश अनुभववाद की नींव रखी; और इमैनुएल कांट ने 'शुद्ध तर्क की आलोचना' में तर्कवाद और अनुभववाद का ऐतिहासिक समन्वय कर आधुनिक ज्ञानमीमांसा को पुनर्परिभाषित किया।"
        : "Galvanized by the Copernican and Newtonian scientific breakthroughs, Western thought turned inward to epistemological sovereignty: How does human consciousness reliably comprehend truth? Continental Rationalism (Descartes, Spinoza, Leibniz) clashed with British Empiricism (Locke, Berkeley, Hume), reaching a Copernican resolution when Immanuel Kant delineated the precise boundaries of human cognitive faculties.",
      axiom: isHi
        ? "‘मैं सोचता हूँ, इसलिए मैं हूँ।’ — रेने देकार्त"
        : "‘Cogito, ergo sum.’ (I think, therefore I am.) — René Descartes",
      thinkers: [
        { name: "René Descartes", id: "descartes", role: "Radical Doubt & Dualism" },
        { name: "Baruch Spinoza", id: "spinoza", role: "Substance Monism & Ethics" },
        { name: "David Hume", id: "hume", role: "Empiricism & Skepticism" },
        { name: "Immanuel Kant", id: "kant", role: "Critical Philosophy & Deontology" },
        { name: "Niccolò Machiavelli", id: "machiavelli", role: "Political Realism" },
      ],
    },
    {
      num: "04",
      roman: "IV",
      period: isHi
        ? "19वीं व 20वीं सदी: आधुनिक युग (1800 – वर्तमान)"
        : "Modernity, Crisis & Linguistic Critique (1800 – Present)",
      title: isHi
        ? "अस्तित्ववाद, ऐतिहासिक द्वंद्व एवं विखंडन"
        : "Dialectics, Existential Anguish & Language",
      focus: isHi
        ? "पारंपरिक तत्वमीमांसीय प्रणालियों का विखंडन। हेगेल ने इतिहास को आत्मा के द्वंद्वात्मक आत्म-विकास के रूप में देखा; मार्क्स ने इसे भौतिक उत्पादन और वर्ग-संघर्ष में रूपांतरित किया; शोपेनहावर और नीत्शे ने अंध तर्कवाद को चुनौती देकर 'जीने की इच्छा' और 'शक्ति की इच्छा' की घोषणा की; 20वीं सदी में कामू और सार्त्र ने अस्तित्ववादी स्वतंत्रता व विसंगतिवाद (Absurdism) का अन्वेषण किया, जबकि रसेल और विट्गेन्स्टाइन ने भाषा और गणितीय तर्क को दर्शन का केंद्र बनाया।"
        : "The fracturing of grand transcendent systems. G.W.F. Hegel conceptualized history as the dialectical progression of Spirit; Karl Marx inverted this into historical materialism and class struggle; Arthur Schopenhauer and Friedrich Nietzsche dismantled teleological optimism, declaring the Primacy of the Will and the Death of God; the 20th century grappled with Sartrean freedom, Camusian absurdity, and Russell-Wittgenstein linguistic analysis.",
      axiom: isHi
        ? "‘वही बनो जो तुम वास्तव में हो।’ — फ्रेडरिक नीत्शे"
        : "‘Become who you are.’ — Friedrich Nietzsche",
      thinkers: [
        { name: "G.W.F. Hegel", id: "hegel", role: "Historical Dialectic & Absolute Spirit" },
        { name: "Arthur Schopenhauer", id: "schopenhauer", role: "World as Will & Representation" },
        { name: "Karl Marx", id: "marx", role: "Historical Materialism" },
        { name: "Friedrich Nietzsche", id: "nietzsche", role: "Will to Power & Revaluation" },
        { name: "Bertrand Russell", id: "russell", role: "Mathematical Logic & Analytic Philosophy" },
        { name: "Albert Camus", id: "camus", role: "Absurdism & Rebellion" },
      ],
    },
  ];

  // Five Cardinal Pillars (Taxonomy of Western Reason)
  const pillars: PillarData[] = [
    {
      code: "MET",
      num: "01",
      title: isHi ? "तत्वमीमांसा (Metaphysics & Ontology)" : "Metaphysics & Ontology",
      greekTerm: "τὰ μετὰ τὰ φυσικά • Ὄν (Being)",
      question: isHi
        ? "शून्य के स्थान पर कुछ अस्तित्वमान क्यों है? वास्तविकता का मूल स्वरूप क्या है?"
        : "Why is there something rather than nothing? What is the fundamental architecture of reality?",
      desc: isHi
        ? "यह भौतिक विज्ञान की सीमाओं से परे जाकर अस्तित्व (Being), द्रव्य (Substance), कारणत्व (Causality), समय, अवकाश और चेतना की अंतिम प्रकृति की परीक्षा करता है।"
        : "The foundational inquiry into reality beyond empirical appearance: substance, identity, time, modal possibility, mind-matter duality, and the ontological conditions under which anything can exist at all.",
      keyProblems: [
        isHi ? "द्रव्य एवं गुण (Substance vs. Accidents)" : "Substance vs. Properties",
        isHi ? "चेतना एवं भौतिक मन (Mind-Body Problem)" : "The Mind-Body Dualism",
        isHi ? "सार्वभौमिक सत्य बनाम नाममात्रवाद (Universals)" : "The Problem of Universals",
        isHi ? "नियतिवाद बनाम स्वतंत्र इच्छा (Free Will)" : "Determinism vs. Free Agency",
      ],
    },
    {
      code: "EPI",
      num: "02",
      title: isHi ? "ज्ञानमीमांसा (Epistemology)" : "Epistemology",
      greekTerm: "ἐπιστήμη (Knowledge) + λόγος (Account)",
      question: isHi
        ? "सच्चा ज्ञान क्या है, और हम किसी विश्वास को सत्य कैसे सिद्ध करते हैं?"
        : "What constitutes justified true belief, and how are the limits of human knowledge demarcated?",
      desc: isHi
        ? "सत्य, विश्वास और प्रमाण के मानकों की परीक्षा। तर्कवाद (विवेक द्वारा ज्ञान) और अनुभववाद (इंद्रियों द्वारा ज्ञान) के बीच का ऐतिहासिक विमर्श, तथा संशयवाद की सीमाएं।"
        : "The rigorous dissection of cognitive claims: sensory perception, methodological skepticism, inductive justification, and the boundary separating subjective opinion from verified objective truth.",
      keyProblems: [
        isHi ? "तर्कवाद बनाम अनुभववाद (Rationalism vs. Empiricism)" : "Rationalism vs. Empiricism",
        isHi ? "कार्तेशियन संशयवाद (Hyperbolic Doubt)" : "Methodological Skepticism",
        isHi ? "प्राक्-अनुभव बनाम अनुभवाश्रित (A Priori vs. A Posteriori)" : "A Priori vs. A Posteriori",
        isHi ? "गेटीयर समस्या (Gettier Justification Problem)" : "The Justification Crisis",
      ],
    },
    {
      code: "ETH",
      num: "03",
      title: isHi ? "नीतिशास्त्र (Ethics & Moral Philosophy)" : "Ethics & Moral Duty",
      greekTerm: "ἦθος (Character / Custom)",
      question: isHi
        ? "सद्गुणी जीवन क्या है, और हमारा दूसरों के प्रति सार्वभौमिक नैतिक कर्तव्य क्या है?"
        : "What is the Good, and by what universal standard ought human beings conduct their actions?",
      desc: isHi
        ? "मानव आचरण, शुभ-अशुभ और नैतिक मूल्यों की दार्शनिक परीक्षा। अरस्तू का सद्गुण नीतिशास्त्र, कांट का निरपेक्ष आदेश (Categorical Imperative), और मिल का अधिकतम सुख सिद्धांत।"
        : "The normative evaluation of human conduct, moral value, and duty. It spans Aristotelian eudaimonia (flourishing), Kantian deontological imperative, and Bentham-Mill utilitarian calculus.",
      keyProblems: [
        isHi ? "सद्गुण नीतिशास्त्र (Aristotelian Virtue)" : "Virtue Ethics (Eudaimonia)",
        isHi ? "कर्तव्यशास्त्र (Kantian Deontology)" : "Categorical Imperative (Duty)",
        isHi ? "उपयोगितावाद (Utilitarian Maximization)" : "Utilitarian Consequentialism",
        isHi ? "नीतिशास्त्रीय सापेक्षतावाद (Moral Nihilism vs. Realism)" : "Moral Relativism & Nihilism",
      ],
    },
    {
      code: "LOG",
      num: "04",
      title: isHi ? "तर्कशास्त्र व द्वंद्व (Logic & Dialectics)" : "Logic & Dialectics",
      greekTerm: "λογική (Art of Reason)",
      question: isHi
        ? "सही, सुसंगत और अकाट्य विचार कैसे निर्मित किए जाते हैं?"
        : "What governs valid inference, conceptual soundness, and rigorous dialectical synthesis?",
      desc: isHi
        ? "निगमन और आगमन तर्क, हेत्वाभासों (fallacies) की पहचान, और द्वंद्वात्मक संवाद का विज्ञान। यह दर्शन का मौलिक गणितीय औजार है जिसके द्वारा सभी दावों की परीक्षा होती है।"
        : "The formal calculus of sound thinking. From Aristotle’s syllogistic Organon to Frege and Russell’s symbolic logic, it provides the deductive scaffolding through which all philosophy is validated.",
      keyProblems: [
        isHi ? "अरस्तू का निगमन तर्क (Syllogistic Deduction)" : "Syllogistic Deduction",
        isHi ? "तार्किक विसंगतियां व हेत्वाभास (Formal & Informal Fallacies)" : "Logical Fallacies Identification",
        isHi ? "हेगेलियन द्वंद्व (Dialectical Triad)" : "Dialectical Movement",
        isHi ? "प्रतीकात्मक तर्कशास्त्र (Mathematical & Symbolic Logic)" : "Mathematical Propositional Logic",
      ],
    },
    {
      code: "POL",
      num: "05",
      title: isHi ? "राजनीतिक दर्शन (Political Philosophy)" : "Political Philosophy",
      greekTerm: "πολιτικά (Affairs of the Polis)",
      question: isHi
        ? "राज्य की संप्रभु सत्ता, न्याय और व्यक्तिगत स्वतंत्रता का वैध आधार क्या है?"
        : "What legitimates political authority, and how should justice, power, and freedom be structured?",
      desc: isHi
        ? "न्याय, संप्रभुता, कानून का शासन, प्राकृतिक अधिकार और सामाजिक अनुबंध (Social Contract) का विश्लेषण—प्लेटो के आदर्श दार्शनिक राजा से लेकर आधुनिक संवैधानिक लोकतंत्र तक।"
        : "The philosophical investigation of sovereign power, liberty, law, and human rights. It examines how autonomous individuals negotiate the Social Contract to erect just civic commonwealths.",
      keyProblems: [
        isHi ? "सामाजिक अनुबंध सिद्धांत (Hobbes, Locke, Rousseau)" : "The Social Contract Theory",
        isHi ? "राजनीतिक यथार्थवाद बनाम आदर्शवाद (Machiavellian Realism)" : "Machiavellian Realpolitik",
        isHi ? "वितरणात्मक न्याय (Rawlsian Justice as Fairness)" : "Distributive Justice & Rights",
        isHi ? "व्यक्तिगत स्वतंत्रता बनाम राज्य सत्ता (Liberty vs. Authority)" : "Individual Liberty vs. Authority",
      ],
    },
  ];

  // The Dialectical Instruments (Methods of Inquiry)
  const instruments: InstrumentData[] = [
    {
      id: "elenchus",
      name: isHi ? "सुकराती प्रश्नोत्तरी" : "The Socratic Elenchus",
      originalName: "ἔλεγχος (Elenchos)",
      origin: "Athens, c. 400 BCE",
      philosopher: "Socrates",
      philosopherId: "socrates",
      definition: isHi
        ? "सतही उत्तरों पर निरंतर तर्कपूर्ण प्रतिप्रश्न पूछकर विरोधी के मूल विश्वासों में छिपे अंतर्विरोधों को उजागर करना, ताकि वह अपनी अज्ञानता स्वीकार कर सच्चे ज्ञान की ओर अग्रसर हो।"
        : "A method of sustained cooperative interrogative dialogue. By systematically cross-examining foundational premises, it exposes latent inconsistencies in unexamined dogma, reducing assumptions to intellectual aporia (productive perplexity).",
      steps: [
        isHi ? "प्रारंभिक दावा (थीसिस)" : "Initial Proposition Offered",
        isHi ? "तार्किक प्रतिपरीक्षण (क्रॉस-एग्जामिनेशन)" : "Sustained Counter-Examination",
        isHi ? "आंतरिक अंतर्विरोध का प्रकटीकरण (Aporia)" : "Identification of Contradiction",
        isHi ? "शुद्धतर ज्ञान की खोज" : "Refinement of Definition",
      ],
      impact: isHi
        ? "नैतिक प्रश्नों पर पश्चिमी संवाद और आलोचनात्मक चिंतन की नींव।"
        : "The bedrock of Western critical inquiry, trial law, and pedagogical dialectic.",
    },
    {
      id: "cartesian-doubt",
      name: isHi ? "कार्तेशियन चरम संशय" : "Cartesian Methodological Doubt",
      originalName: "Dubito, ergo cogito",
      origin: "France / Holland, 1641",
      philosopher: "René Descartes",
      philosopherId: "descartes",
      definition: isHi
        ? "हर उस धारणा को जानबूझकर असत्य मान लेना जिस पर रत्ती भर भी संदेह संभव हो—इंद्रियों के भ्रम से लेकर गणितीय सिद्धांतों तक—ताकि कोई ऐसा अकाट्य सत्य मिले जो हर संशय से परे हो।"
        : "The deliberate hyperbolic dismantling of all prior beliefs that can sustain even the slightest theoretical uncertainty. By sweeping away deceptive sensory data, it uncovers the indubitable bedrock of conscious existence: the thinking self.",
      steps: [
        isHi ? "इंद्रिय-भ्रम का संशय (Sensory Deception)" : "Skepticism of Sensory Data",
        isHi ? "स्वप्न एवं दुष्ट दानव परिकल्पना (Evil Demon)" : "The Malicious Demon Hypothesis",
        isHi ? "हर संदेहास्पद विचार का उन्मूलन" : "Total Epistemic Stripping",
        isHi ? "अकाट्य सत्य की प्राप्ति: 'मैं सोचता हूँ, इसलिए मैं हूँ'" : "The Cogito: Indubitable Bedrock",
      ],
      impact: isHi
        ? "आधुनिक वैज्ञानिक पद्धति और ज्ञानमीमांसा का प्रारंभिक बिंदु।"
        : "Founded modern subjective rationalism and foundationalist epistemology.",
    },
    {
      id: "hegelian-dialectic",
      name: isHi ? "हेगेलियन द्वंद्वात्मक त्रयी" : "The Dialectical Triad",
      originalName: "Aufhebung (Sublation)",
      origin: "Jena & Berlin, 1807",
      philosopher: "G.W.F. Hegel",
      philosopherId: "hegel",
      definition: isHi
        ? "विचारों और ऐतिहासिक शक्तियों का द्वंद्वात्मक विकास: एक मूल विचार (वाद/Thesis) अपनी आंतरिक सीमाओं से एक विरोधी विचार (प्रतिवाद/Antithesis) को जन्म देता है, जिसका टकराव एक उच्चतर समन्वय (संवाद/Synthesis) में परिणत होता है।"
        : "The developmental movement of thought and historical reality. A proposition (Thesis) generates its internal contradiction (Antithesis); their dynamic tension resolves into an integrated, higher comprehension (Synthesis) that preserves the truth of both while transcending their limitations.",
      steps: [
        isHi ? "वाद (Thesis / मूल स्थिति)" : "Thesis: Initial Affirmation",
        isHi ? "प्रतिवाद (Antithesis / आंतरिक विरोध)" : "Antithesis: Necessary Negation",
        isHi ? "संवाद (Synthesis / Aufhebung)" : "Synthesis: Higher Integration",
        isHi ? "नया वाद (अनवरत ऐतिहासिक प्रवाह)" : "Genesis of the Next Dialectical Cycle",
      ],
      impact: isHi
        ? "इतिहास के दर्शन, मार्क्सवादी द्वंद्व, और समाजशास्त्रीय विकास की रीढ़।"
        : "Supplied the engine for 19th-century philosophy of history and political economy.",
    },
    {
      id: "ockhams-razor",
      name: isHi ? "ओकम का उस्तरा (मितव्ययिता का नियम)" : "Principle of Parsimony (Ockham's Razor)",
      originalName: "Lex Parsimoniae",
      origin: "Oxford & Munich, c. 1320",
      philosopher: "William of Ockham",
      definition: isHi
        ? "जब किसी परिघटना की व्याख्या करने के लिए एक से अधिक सिद्धांत उपलब्ध हों, तो बिना पर्याप्त प्रमाण के अतिरिक्त तत्वों या पूर्वधारणाओं की कल्पना नहीं करनी चाहिए। सबसे सरल व्याख्या ही श्रेष्ठ है।"
        : "The methodological heuristic dictating that among competing hypotheses explaining the same phenomenon, the model requiring the fewest unwarranted assumptions is to be preferred. Redundant explanatory entities must be surgically excised.",
      steps: [
        isHi ? "परिघटना का निरीक्षण" : "Empirical Observation of Phenomenon",
        isHi ? "प्रतिद्वंद्वी परिकल्पनाओं की तुलना" : "Comparison of Competing Explanations",
        isHi ? "अनावश्यक धारणाओं का विखंडन" : "Excising Redundant Postulates",
        isHi ? "न्यूनतम एवं पुष्ट सिद्धांत का चयन" : "Adoption of Most Parsimonious Model",
      ],
      impact: isHi
        ? "आधुनिक वैज्ञानिक पद्धति, गणितीय प्रमाण और विश्लेषणात्मक दर्शन का स्वर्ण नियम।"
        : "Standard methodological pillar of theoretical physics, statistics, and logic.",
    },
  ];

  // Immortal Maxims & Axioms
  const maxims: MaximData[] = [
    {
      original: "Γνῶθι Σεαυτόν",
      transliteration: "Gnōthi Seauton",
      translation: isHi ? "स्वयं को जानो।" : "Know Thyself.",
      language: "Classical Greek",
      author: "Socrates / Temple of Delphi",
      authorId: "socrates",
      date: "c. 500 BCE",
      context: isHi
        ? "डेल्फी के अपोलो मंदिर पर अंकित यह सूत्र सुकराती दर्शन का केंद्र बिंदु बना—बाहरी जगत् को जानने से पहले अपने आंतरिक मन, अज्ञान और सीमाओं की पहचान अनिवार्य है।"
        : "Inscribed upon the Temple of Apollo at Delphi, this precept became Socrates' moral imperative: all authentic wisdom originates in discerning one's own ignorance and inner nature.",
    },
    {
      original: "Cogito, Ergo Sum",
      transliteration: "Cogito, Ergo Sum",
      translation: isHi ? "मैं सोचता हूँ, इसलिए मैं हूँ।" : "I think, therefore I am.",
      language: "Latin",
      author: "René Descartes",
      authorId: "descartes",
      date: "1637 / 1641 CE",
      context: isHi
        ? "देकार्त का प्रथम अकाट्य सत्य: यदि मैं किसी बात पर संदेह कर रहा हूँ, तो यह संदेह स्वयं सिद्ध करता है कि एक सोचने वाला मन अवश्य अस्तित्वमान है।"
        : "The Archimedean point of Modern Epistemology. Even if an evil demon deceives every sensation, the very act of doubting inescapably confirms the presence of a doubting mind.",
    },
    {
      original: "Sapere Aude",
      transliteration: "Sapere Aude",
      translation: isHi
        ? "अपनी बुद्धि का उपयोग करने का साहस करो।"
        : "Dare to know; have courage to use your own understanding.",
      language: "Latin",
      author: "Horace / Immanuel Kant",
      authorId: "kant",
      date: "1784 CE",
      context: isHi
        ? "कांट ने प्रबोधन (Enlightenment) को परिभाषित करते हुए इसे उसका आदर्श वाक्य बनाया: पराई बौद्धिक निर्भरता त्यागकर स्वतंत्र विवेक से सोचने का साहस जुटाना।"
        : "Chosen by Kant as the supreme motto of the Enlightenment (Aufklärung)—emancipation from self-incurred immaturity by wielding reason without dogmatic external guidance.",
    },
    {
      original: "Amor Fati",
      transliteration: "Amor Fati",
      translation: isHi
        ? "अपनी नियति से प्रेम करो; हर क्षण को अंगीकार करो।"
        : "Love of fate; embrace necessity with joyful defiance.",
      language: "Latin",
      author: "Friedrich Nietzsche",
      authorId: "nietzsche",
      date: "1882 CE",
      context: isHi
        ? "नीत्शे का सर्वोच्च दार्शनिक संकल्प: जीवन के कष्टों, असफलताओं और अनिवार्यता को केवल सहन न करना, बल्कि उसे अपने आत्म-विकास का आवश्यक अंग मानकर प्रेम करना।"
        : "Nietzsche’s formula for human greatness: that one wants nothing to be different, neither backward nor forward, not for all eternity. Not merely enduring pain, but loving it.",
    },
    {
      original: "Tabula Rasa",
      transliteration: "Tabula Rasa",
      translation: isHi
        ? "कोरी पट्टिका (मस्तिष्क जन्म के समय खाली स्लेट होता है)।"
        : "A blank slate (the human mind free of innate concepts at birth).",
      language: "Latin",
      author: "John Locke",
      date: "1689 CE",
      context: isHi
        ? "ब्रिटिश अनुभववाद का आधार: मनुष्य के मन में जन्मजात विचार नहीं होते; हमारा सारा ज्ञान केवल संवेदी अनुभव और आत्म-चिंतन से लिखा जाता है।"
        : "The foundation of British Empiricism: countering Platonic and Cartesian innate ideas by positing that all knowledge, reason, and moral sentiments derive solely from experiential impression.",
    },
    {
      original: "Πάντα ῥεῖ",
      transliteration: "Panta Rhei",
      translation: isHi
        ? "सब कुछ निरंतर प्रवाहमान है; कुछ भी स्थिर नहीं।"
        : "Everything flows; nothing remains identical or stationary.",
      language: "Ancient Greek",
      author: "Heraclitus of Ephesus",
      date: "c. 500 BCE",
      context: isHi
        ? "द्वंद्वात्मक तत्वमीमांसा का मूल: संसार कोई स्थिर वस्तु नहीं बल्कि निरंतर परिवर्तन की प्रक्रिया है। 'आप एक ही नदी में दो बार पैर नहीं रख सकते।'"
        : "The cosmological axiom that dynamic strife and flux are the fundamental conditions of being. Stability is an illusion; the universe is an eternal, living, self-consuming flame.",
    },
  ];

  // The 14 Canonical Thinkers with routes to their dossiers
  const thinkersCatalog = [
    { id: "socrates", name: "Socrates", dates: "470 – 399 BCE", era: "Classical Antiquity", school: "Virtue Ethics & Elenchus" },
    { id: "plato", name: "Plato", dates: "428 – 348 BCE", era: "Classical Antiquity", school: "Theory of Forms & Ideal State" },
    { id: "aristotle", name: "Aristotle", dates: "384 – 322 BCE", era: "Classical Antiquity", school: "Classical Logic & Teleology" },
    { id: "machiavelli", name: "Niccolò Machiavelli", dates: "1469 – 1527 CE", era: "Renaissance", school: "Political Realism & Virtù" },
    { id: "descartes", name: "René Descartes", dates: "1596 – 1650 CE", era: "Early Modernity", school: "Rationalism & Cartesian Doubt" },
    { id: "spinoza", name: "Baruch Spinoza", dates: "1632 – 1677 CE", era: "Early Modernity", school: "Substance Monism & Pantheism" },
    { id: "hume", name: "David Hume", dates: "1711 – 1776 CE", era: "Enlightenment", school: "Radical Empiricism & Skepticism" },
    { id: "kant", name: "Immanuel Kant", dates: "1724 – 1804 CE", era: "Enlightenment", school: "Critical Philosophy & Deontology" },
    { id: "hegel", name: "G.W.F. Hegel", dates: "1770 – 1831 CE", era: "German Idealism", school: "Absolute Spirit & Historicism" },
    { id: "schopenhauer", name: "Arthur Schopenhauer", dates: "1788 – 1860 CE", era: "19th Century", school: "World as Will & Pessimism" },
    { id: "marx", name: "Karl Marx", dates: "1818 – 1883 CE", era: "19th Century", school: "Historical Materialism" },
    { id: "nietzsche", name: "Friedrich Nietzsche", dates: "1844 – 1900 CE", era: "19th Century", school: "Perspectivism & Übermensch" },
    { id: "russell", name: "Bertrand Russell", dates: "1872 – 1970 CE", era: "20th Century", school: "Analytic Philosophy & Logic" },
    { id: "camus", name: "Albert Camus", dates: "1913 – 1960 CE", era: "20th Century", school: "Absurdism & Heroic Defiance" },
  ];

  // Encyclopedic Glossary Terms
  const glossaryTerms = [
    {
      term: "Logos (λόγος)",
      trans: isHi ? "विवेक, तार्किक नियम या सार्वभौमिक बौद्धिक व्यवस्था" : "Reason, Discourse & Cosmic Law",
      desc: isHi
        ? "प्राचीन यूनानी दर्शन में मिथक (Mythos) के विपरीत तर्कसंगत, व्यवस्थित विचार और ब्रह्मांडीय संतुलन का सिद्धांत।"
        : "The rational principle governing the universe; reasoned discourse that replaces myth with verifiable argument.",
    },
    {
      term: "Arche (ἀρχή)",
      trans: isHi ? "प्रथम कारण या ब्रह्मांड का मूल तत्व" : "First Principle / Primordial Origin",
      desc: isHi
        ? "पूर्व-सुकराती विचारकों द्वारा खोजी गई वह मौलिक सत्ता जिससे संपूर्ण विश्व उत्पन्न हुआ (जैसे थेल्स का जल, या हेराक्लिटस की अग्नि)।"
        : "The originating source and underlying substance of all physical reality sought by the early Ionian naturalists.",
    },
    {
      term: "Aporia (ἀπορία)",
      trans: isHi ? "दार्शनिक असमंजस या तार्किक गतिरोध" : "Impasse, Perplexity & Productive Puzzle",
      desc: isHi
        ? "सुकराती संवाद में वह क्षण जब पूर्वाग्रह टूट जाते हैं और व्यक्ति अपनी अज्ञानता स्वीकार कर सच्ची जिज्ञासा में प्रवेश करता है।"
        : "The state of intellectual disorientation achieved when existing definitions contradict themselves, marking the birth of true philosophical inquiry.",
    },
    {
      term: "Eudaimonia (εὐδαιμονία)",
      trans: isHi ? "मानवीय उत्कर्ष या सर्वोच्च आनंद" : "Flourishing, Fulfillment & Highest Good",
      desc: isHi
        ? "अरस्तू के नीतिशास्त्र में सद्गुणी जीवन जीने से प्राप्त होने वाला समग्र मानव कल्याण—यह मात्र क्षणिक सुख नहीं बल्कि चरित्र का पूर्ण विकास है।"
        : "Aristotle’s ultimate human end (telos): the realization of one’s rational potential through active virtue across a complete lifetime.",
    },
    {
      term: "A Priori / A Posteriori",
      trans: isHi ? "अनुभव-पूर्व बनाम अनुभवाश्रित ज्ञान" : "Prior to Experience vs. Derived from Senses",
      desc: isHi
        ? "कांट के दर्शन में गणित और शुद्ध तर्क 'ए प्रायरी' (अनुभव से स्वतंत्र) हैं, जबकि वैज्ञानिक परीक्षण 'ए पोस्टीरियोरी' (इंद्रिय-अनुभव पर आधारित) हैं।"
        : "Epistemic distinction: propositions knowable independently of sensory input versus those verified strictly through observation.",
    },
    {
      term: "Categorical Imperative",
      trans: isHi ? "कांट का निरपेक्ष नैतिक आदेश" : "Unconditional Moral Duty",
      desc: isHi
        ? "वह नैतिक नियम जो बिना किसी शर्त के हर विवेकशील प्राणी पर लागू होता है: 'केवल उसी नियम के अनुसार कार्य करो जिसे तुम सार्वभौमिक नियम बना सको।'"
        : "Kant’s supreme moral principle requiring individuals to act only according to maxims they could rationally will to become universal laws.",
    },
  ];

  const tocSections = [
    { id: "overview", label: isHi ? "अवधारणा" : "Overview" },
    { id: "epochs", label: isHi ? "चार युग" : "Four Epochs" },
    { id: "branches", label: isHi ? "पांच शाखाएं" : "Five Branches" },
    { id: "instruments", label: isHi ? "चिंतन पद्धतियां" : "Methods" },
    { id: "maxims", label: isHi ? "शाश्वत सूत्र" : "Maxims" },
    { id: "thinkers", label: isHi ? "14 दार्शनिक" : "14 Thinkers" },
    { id: "glossary", label: isHi ? "शब्दावली" : "Glossary" },
  ];

  return (
    <div className="min-h-screen w-full bg-black text-white selection:bg-white selection:text-black flex flex-col justify-between">
      <Navbar onOpenDailyWisdom={() => setDailyWisdomOpen(true)} />

      <main className="flex-1 pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 w-full max-w-6xl mx-auto space-y-12">
        {/* Top Breadcrumb & Quiet Read Time */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-400">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isHi ? "होम" : "Home"}</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-neutral-200 font-medium">
              {isHi ? "परिचय" : "About"}
            </span>
          </nav>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] text-xs text-neutral-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{isHi ? "अनुमानित पठन: 8 मिनट" : "~8 min read"}</span>
          </span>
        </div>

        {/* Hero & Quick Reference Summary */}
        <section
          id="overview"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-10 border-b border-white/[0.08]"
        >
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/[0.06] text-xs font-medium text-neutral-300">
              {t.aboutPage?.tag || "2,500 Years of Free Inquiry"}
            </span>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              {t.aboutPage?.title || "What is Western Philosophy?"}
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              {t.aboutPage?.subtitle ||
                "Western philosophy began not as an academic dogma, but as humanity’s daring transition from myth to reason. It is the systematic pursuit of truth through critical questioning, logical rigor, and unrelenting skepticism."}
            </p>

            <p className="text-[15.5px] text-neutral-400 leading-[1.8] max-w-2xl">
              {isHi
                ? "एथेंस के सार्वजनिक बाजारों से लेकर आधुनिक यूरोपीय विश्वविद्यालयों तक, पश्चिमी दर्शन ने कभी किसी विचार को केवल इसलिए स्वीकार नहीं किया कि वह परंपरा या सत्ता द्वारा समर्थित था। प्रत्येक विचार को निष्पक्ष संवाद, अनुभवजन्य प्रमाण और तार्किक संगति की कसौटी पर परखा जाना अनिवार्य माना गया।"
                : "Unlike mythological traditions that explained cosmic phenomena through divine caprice, the Western philosophical lineage originated with a bold metaphysical premise: the universe is inherently rational, intelligible, and governed by underlying principles (Logos) accessible to the disciplined human mind."}
            </p>

            <blockquote className="rounded-xl border-l-2 border-white/[0.25] bg-white/[0.02] px-5 py-4 space-y-1.5 max-w-2xl">
              <p className="font-garamond text-xl text-white italic leading-snug">
                {t.aboutPage?.leadQuote || "“The unexamined life is not worth living.”"}
              </p>
              <cite className="block text-xs text-neutral-400 not-italic">
                {t.aboutPage?.leadQuoteAuthor || "— Socrates (470 – 399 BCE)"}
              </cite>
            </blockquote>

            <div className="pt-2 space-y-2 max-w-2xl">
              <h2 className="text-base font-semibold text-white">
                {isHi ? "व्युत्पत्ति एवं दार्शनिक आधार" : "Etymology & Foundations"}
              </h2>
              <p className="text-[15px] text-neutral-400 leading-[1.8]">
                {isHi
                  ? "शब्द 'दर्शन' यूनानी मूल 'फ़िलोस' (φίλος - प्रेम) और 'सोफ़िया' (σοφία - विवेक) से मिलकर बना है, जिसका अर्थ है 'ज्ञान के प्रति प्रेम'। पाइथागोरस ने स्वयं को 'ज्ञानी' कहने के स्थान पर विनम्रतापूर्वक 'फ़िलोसोफ़ोस' (ज्ञान का प्रेमी) कहा।"
                  : "The word philosophy derives from the Ancient Greek philosophia (φιλοσοφία)—from phílos (beloved) and sophía (wisdom). Attributed to Pythagoras, the title was an act of intellectual humility: humans cannot possess absolute wisdom, but can dedicate their lives to pursuing it."}
              </p>
            </div>
          </div>

          {/* Right Compact Quick Reference Card */}
          <aside
            aria-label="Quick reference"
            className="lg:col-span-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 space-y-5 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-400">
                {isHi ? "संक्षिप्त संदर्भ" : "Quick reference"}
              </span>
              <span className="text-xs text-neutral-500">c. 600 BCE – Present</span>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                {isHi ? "पाश्चात्य दर्शन" : "Western Philosophy"}
              </h2>
              <p className="text-xs text-neutral-400 italic">Traditio Philosophica Occidentalis</p>
            </div>

            <dl className="divide-y divide-white/[0.06] text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-400">{isHi ? "उद्गम" : "Origin"}</dt>
                <dd className="text-neutral-200 text-right">
                  {isHi ? "आयोनिआ एवं एथेंस" : "Miletus & Athens"}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-400">{isHi ? "प्रथम विचारक" : "First thinker"}</dt>
                <dd className="text-neutral-200 text-right">Thales of Miletus</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-400">{isHi ? "मुख्य कालखंड" : "Eras"}</dt>
                <dd className="text-neutral-200 text-right">
                  Antiquity, Medieval, Modern
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-400">{isHi ? "शाखाएं" : "Branches"}</dt>
                <dd className="text-neutral-200 text-right">
                  Metaphysics, Ethics, Logic
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-neutral-400">{isHi ? "संग्रह" : "Catalog"}</dt>
                <dd className="text-right">
                  <Link href="/#courses" className="text-white hover:underline underline-offset-4">
                    {isHi ? "14 दार्शनिक मार्गदर्शक →" : "14 Master Dossiers →"}
                  </Link>
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDailyWisdomOpen(true)}
                className="w-full py-2 px-4 rounded-full border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.09] text-xs font-medium text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isHi ? "आज का सुविचार खोलें" : "Daily Aphorism"}</span>
              </button>

              <Link
                href="/#courses"
                className="w-full py-2 px-4 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{isHi ? "14 दार्शनिक देखें" : "Explore 14 Thinkers"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </section>

        {/* Two-Column Compendium: Sticky Contents Rail + Clean Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 lg:gap-12 items-start">
          {/* Contents Rail */}
          <nav
            aria-label="Table of contents"
            className="lg:sticky lg:top-24 flex lg:flex-col gap-1 overflow-x-auto scrollbar-none pb-2 lg:pb-0"
          >
            <span className="hidden lg:block px-3 pb-2 text-xs font-medium text-neutral-500">
              {isHi ? "अनुक्रमणिका" : "On this page"}
            </span>
            {tocSections.map((sec) => {
              const active = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`px-3 py-1.5 rounded-full lg:rounded-xl text-[13px] whitespace-nowrap transition-colors shrink-0 ${
                    active
                      ? "bg-white/[0.09] text-white font-medium"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>

          {/* Editorial Content Sections */}
          <div className="min-w-0 space-y-16">
            {/* SECTION 02: THE FOUR HISTORICAL EPOCHS */}
            <section id="epochs" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-neutral-400">
                  {t.aboutPage?.epochsBadge || "Chronological lineage"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.aboutPage?.epochsTitle || "The Four Great Epochs"}
                </h2>
                <p className="text-sm text-neutral-400">
                  {isHi
                    ? "2,500 वर्षों का बौद्धिक सफ़र: मिथक से आधुनिक अस्तित्व चिंतन तक।"
                    : "A continuous 2,500-year trajectory from mythological dawn to modern critique."}
                </p>
              </div>

              <div className="space-y-4">
                {epochs.map((epoch, idx) => (
                  <article
                    key={epoch.num}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-xs font-medium text-neutral-300">
                        {isHi ? `युग ${epoch.roman}` : `Epoch ${epoch.roman}`}
                      </span>
                      <span className="text-xs text-neutral-400">{epoch.period}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {epoch.title}
                    </h3>

                    <p className="text-[15px] text-neutral-300 leading-[1.75]">{epoch.focus}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {epoch.thinkers.map((thinker) =>
                        thinker.id ? (
                          <Link
                            key={thinker.name}
                            href={`/course/${thinker.id}`}
                            title={`Open ${thinker.name} Monograph`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs text-neutral-200 transition-colors"
                          >
                            <span>{thinker.name}</span>
                            <ExternalLink className="w-2.5 h-2.5 text-neutral-400" />
                          </Link>
                        ) : (
                          <span
                            key={thinker.name}
                            className="px-2.5 py-1 rounded-full bg-white/[0.03] text-xs text-neutral-400"
                          >
                            {thinker.name}
                          </span>
                        )
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <Quote className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                        <blockquote className="font-garamond text-base sm:text-lg text-neutral-200 italic">
                          {epoch.axiom}
                        </blockquote>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyMaxim(epoch.axiom, `epoch-${idx}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                      >
                        {copiedMaxim === `epoch-${idx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* SECTION 03: TAXONOMY OF REASON */}
            <section id="branches" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-neutral-400">
                  {t.aboutPage?.branchesBadge || "Taxonomy of reason"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.aboutPage?.branchesTitle || "The Five Cardinal Branches"}
                </h2>
                <p className="text-sm text-neutral-400">
                  {isHi
                    ? "ज्ञान, अस्तित्व और कर्म का वर्गीकरण: दार्शनिक चिंतन के पांच आधार स्तंभ।"
                    : "The core domains through which philosophical inquiry organizes reality."}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] divide-y divide-white/[0.06]">
                {pillars.map((pillar) => (
                  <article key={pillar.code} className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2 py-0.5 rounded-md bg-white/[0.07] text-[11px] font-medium text-neutral-300">
                          {pillar.code}
                        </span>
                        <h3 className="text-base sm:text-lg font-semibold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <span className="text-xs text-neutral-400">{pillar.greekTerm}</span>
                    </div>

                    <p className="font-garamond text-lg text-neutral-100 italic">
                      &ldquo;{pillar.question}&rdquo;
                    </p>

                    <p className="text-[15px] text-neutral-300 leading-relaxed">{pillar.desc}</p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pillar.keyProblems.map((prob) => (
                        <span
                          key={prob}
                          className="px-2.5 py-1 rounded-full bg-white/[0.05] text-xs text-neutral-300"
                        >
                          {prob}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* SECTION 04: DIALECTICAL INSTRUMENTS */}
            <section id="instruments" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-neutral-400">
                  {t.aboutPage?.methodsBadge || "Methods of inquiry"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.aboutPage?.methodsTitle || "The Dialectical Instruments"}
                </h2>
                <p className="text-sm text-neutral-400">
                  {isHi
                    ? "चार ऐतिहासिक पद्धतियां जिन्होंने अंधविश्वास को तर्क में बदला।"
                    : "Procedural methods of Western skepticism, verification, and synthesis."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {instruments.map((inst, idx) => (
                  <article
                    key={inst.id}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between text-xs text-neutral-400">
                        <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-neutral-300 font-medium">
                          Method 0{idx + 1}
                        </span>
                        <span>{inst.origin}</span>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-white">{inst.name}</h3>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {inst.originalName} •{" "}
                          {inst.philosopherId ? (
                            <Link
                              href={`/course/${inst.philosopherId}`}
                              className="text-neutral-300 hover:text-white underline underline-offset-4"
                            >
                              {inst.philosopher}
                            </Link>
                          ) : (
                            inst.philosopher
                          )}
                        </p>
                      </div>

                      <p className="text-sm text-neutral-300 leading-relaxed">{inst.definition}</p>

                      <ol className="space-y-2 pt-1">
                        {inst.steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                            <span className="w-5 h-5 rounded-full bg-white/[0.06] text-neutral-300 font-medium flex items-center justify-center shrink-0">
                              {sIdx + 1}
                            </span>
                            <span className="pt-0.5">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <p className="pt-3 border-t border-white/[0.06] text-xs text-neutral-400">
                      {inst.impact}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* SECTION 05: IMMORTAL MAXIMS */}
            <section id="maxims" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-neutral-400">
                  {t.aboutPage?.axiomsBadge || "Timeless principles"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.aboutPage?.axiomsTitle || "Foundational Axioms & Maxims"}
                </h2>
                <p className="text-sm text-neutral-400">
                  {isHi
                    ? "यूनानी एवं लैटिन भाषा के अमर सिद्धांत जिन्होंने सभ्यता को दिशा दी।"
                    : "Canonical Greek and Latin maxims encoding foundational breakthroughs."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {maxims.map((maxim, idx) => (
                  <article
                    key={idx}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-xs text-neutral-300">
                          {maxim.language}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyMaxim(
                              `${maxim.original} (${maxim.translation}) — ${maxim.author}`,
                              `maxim-${idx}`
                            )
                          }
                          aria-label={`Copy ${maxim.transliteration}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                        >
                          {copiedMaxim === `maxim-${idx}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="font-garamond text-2xl font-semibold text-white">
                        {maxim.original}
                      </h3>
                      <p className="text-xs text-neutral-400 italic">
                        {maxim.transliteration} — &ldquo;{maxim.translation}&rdquo;
                      </p>
                      <p className="text-sm text-neutral-300 leading-relaxed pt-1">
                        {maxim.context}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.06] text-xs text-neutral-400 flex items-center justify-between">
                      {maxim.authorId ? (
                        <Link
                          href={`/course/${maxim.authorId}`}
                          className="text-neutral-200 hover:text-white hover:underline underline-offset-4"
                        >
                          {maxim.author}
                        </Link>
                      ) : (
                        <span>{maxim.author}</span>
                      )}
                      <span>{maxim.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* SECTION 06: 14 CANONICAL THINKERS */}
            <section id="thinkers" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-neutral-400">
                  {isHi ? "दार्शनिक संग्रह" : "Canonical treatises"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {isHi ? "14 महान विचारकों का संग्रह" : "The Fourteen Canonical Thinkers"}
                </h2>
                <p className="text-sm text-neutral-400">
                  {isHi
                    ? "प्रत्येक विचारक की जीवनी, मूल अवधारणाएं एवं अध्ययन पाठ्यक्रम पढ़ें।"
                    : "Explore structured guides, biographies, and concepts across our archive."}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-xs font-medium text-neutral-400">
                        <th className="py-3 px-4 w-10">#</th>
                        <th className="py-3 px-4">{isHi ? "दार्शनिक" : "Thinker"}</th>
                        <th className="py-3 px-4">{isHi ? "कालखंड" : "Dates & Era"}</th>
                        <th className="py-3 px-4">{isHi ? "दर्शन धारा" : "Tradition"}</th>
                        <th className="py-3 px-4 text-right">{isHi ? "पाठ्यक्रम" : "Guide"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {thinkersCatalog.map((thinker, tIdx) => (
                        <tr key={thinker.id} className="hover:bg-white/[0.03] transition-colors">
                          <td className="py-3.5 px-4 text-xs text-neutral-500 tabular-nums">
                            {String(tIdx + 1).padStart(2, "0")}
                          </td>
                          <td className="py-3.5 px-4 font-medium text-white whitespace-nowrap">
                            <Link
                              href={`/course/${thinker.id}`}
                              className="hover:underline underline-offset-4"
                            >
                              {thinker.name}
                            </Link>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-neutral-400 whitespace-nowrap">
                            <div className="text-neutral-300">{thinker.dates}</div>
                            <div>{thinker.era}</div>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-neutral-300">
                            {thinker.school}
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <Link
                              href={`/course/${thinker.id}`}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-white transition-colors"
                            >
                              <span>{isHi ? "पढ़ें" : "Read"}</span>
                              <ChevronRight className="w-3 h-3" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* SECTION 07: GLOSSARY */}
            <section id="glossary" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-neutral-400">
                  {isHi ? "शास्त्रीय शब्दावली" : "Scholarly apparatus"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {isHi ? "दार्शनिक पारिभाषिक शब्दावली" : "Glossary of Classical Terms"}
                </h2>
                <p className="text-sm text-neutral-400">
                  {isHi
                    ? "पश्चिमी दर्शन के मूल यूनानी एवं लैटिन शब्दों की सटीक व्याख्या।"
                    : "Core Greek and Latin nomenclature foundational to Western thought."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {glossaryTerms.map((item, gIdx) => (
                  <div
                    key={gIdx}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 space-y-1.5"
                  >
                    <h3 className="text-base font-semibold text-white">{item.term}</h3>
                    <p className="text-xs text-neutral-400 italic">{item.trans}</p>
                    <p className="text-sm text-neutral-300 leading-relaxed pt-1">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 space-y-1.5">
                <span className="text-xs font-medium text-neutral-300 block">
                  {isHi ? "अकादमिक संदर्भ एवं उद्धरण निर्देश" : "Scholarly provenance"}
                </span>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {isHi
                    ? "यह डिजिटल आर्काइव शास्त्रीय ग्रंथों, अकादमिक शोध एवं ऐतिहासिक मूल पाठों पर आधारित है। सुकरात के संवादों के लिए प्लेटो के आरंभिक संवाद, ज्ञानमीमांसा के लिए देकार्त के 'मेडिटेशन्स' एवं कांट की 'क्रिटिक ऑफ प्योर रीज़न', तथा अस्तित्ववाद के लिए नीत्शे एवं कामू के मूल ग्रंथों का उपयोग किया गया है।"
                    : "Curated from primary canonical sources including the Platonic Dialogues, Aristotle's Organon and Nicomachean Ethics, Descartes' Meditationes, Spinoza's Ethica, Kant's Kritik der reinen Vernunft, and Nietzsche's collected works."}
                </p>
              </div>
            </section>

            {/* SECTION 08: CALL TO INQUIRY */}
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 sm:p-10 text-center space-y-4">
              <span className="text-xs font-medium text-neutral-400 block">
                {isHi ? "दार्शनिक परंपरा में प्रवेश" : "Start exploring"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {t.aboutPage?.ctaTitle || "Begin Your Dialectical Inquiry"}
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
                {t.aboutPage?.ctaBody ||
                  "Examine our curated monographs on 14 legendary thinkers spanning from Antiquity to Modernity."}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  href="/#courses"
                  className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
                >
                  {t.aboutPage?.ctaButton || "Explore 14 Thinkers"}
                </Link>
                <Link
                  href="/"
                  className="px-6 py-2.5 rounded-full border border-white/[0.12] hover:bg-white/[0.06] text-sm font-medium text-neutral-200 transition-colors"
                >
                  {isHi ? "मुख्य पृष्ठ" : "Back to Home"}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />

      <DailyWisdomModal
        isOpen={dailyWisdomOpen}
        onClose={() => setDailyWisdomOpen(false)}
      />
      <AuthModal />
    </div>
  );
}

export default function AboutPage() {
  return (
    <AuthProvider>
      <AboutPageContent />
    </AuthProvider>
  );
}
