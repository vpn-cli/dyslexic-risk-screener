export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicMediaItem {
  id: string;
  type: "video" | "diagram";
  title: string;
  description: string;
  embedUrl?: string;
  externalUrl?: string;
  diagramSteps?: string[];
  diagramAlt?: string;
}

export interface TopicDefinition {
  id: string;
  title: string;
  description: string;
  content: string;
  keyConcepts: string[];
  media?: TopicMediaItem[];
  quiz: QuizQuestion[];
}

export interface SubjectDefinition {
  progressKey: string;
  displayName: string;
  icon: string;
  topics: TopicDefinition[];
}

export const SUBJECT_DEFINITIONS: Record<string, SubjectDefinition> = {
  Physics: {
    progressKey: "Physics",
    displayName: "Physics",
    icon: "🧪",
    topics: [
      {
        id: "mechanics",
        title: "Mechanics",
        description: "Forces, motion, and energy",
        content:
          "Mechanics describes how objects move and interact. Newton's first law states that an object stays at rest or in uniform motion unless a net force acts on it. The second law links force, mass, and acceleration: F = ma. The third law reminds us that every action has an equal and opposite reaction. Kinetic energy depends on speed, while potential energy depends on position—together they help us track how energy transforms in real systems.",
        keyConcepts: [
          "Newton's three laws of motion",
          "Force, mass, and acceleration (F = ma)",
          "Kinetic and potential energy",
          "Friction and net force",
        ],
        media: [
          {
            id: "mechanics-diagram",
            type: "diagram",
            title: "From push to motion",
            description:
              "Follow how a net force changes velocity and how energy shifts between kinetic and potential forms.",
            diagramAlt: "Three-step diagram of force, acceleration, and energy",
            diagramSteps: [
              "Apply net force",
              "Acceleration changes velocity",
              "Energy transforms (KE ↔ PE)",
            ],
          },
          {
            id: "mechanics-video",
            type: "video",
            title: "Newton's laws overview",
            description:
              "Short visual introduction to inertia, F = ma, and action–reaction pairs.",
            embedUrl: "https://www.youtube-nocookie.com/embed/kKKM8Y-u7ds",
            externalUrl: "https://www.khanacademy.org/science/physics/forces-newtons-laws",
          },
        ],
        quiz: [
          {
            question: "What does Newton's second law relate?",
            options: [
              "Force, mass, and acceleration",
              "Volume, pressure, and temperature",
              "Charge, voltage, and current",
              "Wavelength, frequency, and speed",
            ],
            correctIndex: 0,
            explanation:
              "F = ma connects the net force on an object to its mass and acceleration.",
          },
          {
            question: "An object at rest with no net force will:",
            options: [
              "Stay at rest",
              "Always accelerate",
              "Instantly move at constant speed",
              "Lose all mass",
            ],
            correctIndex: 0,
            explanation:
              "Newton's first law: without a net force, velocity does not change.",
          },
        ],
      },
      {
        id: "thermodynamics",
        title: "Thermodynamics",
        description: "Heat, temperature, and energy transfer",
        content:
          "Temperature measures average particle motion, while heat is energy transferred due to a temperature difference. The first law of thermodynamics is conservation of energy: energy cannot be created or destroyed, only transferred or transformed. Entropy tends to increase in isolated systems, which is why heat flows from hot to cold spontaneously.",
        keyConcepts: [
          "Heat vs. temperature",
          "First law (energy conservation)",
          "Second law and entropy",
          "Conduction, convection, radiation",
        ],
        quiz: [
          {
            question: "Heat flows spontaneously from:",
            options: [
              "Hot to cold",
              "Cold to hot",
              "Only solids to liquids",
              "Only in a vacuum",
            ],
            correctIndex: 0,
            explanation:
              "Energy transfer by heat moves from higher to lower temperature unless work is done.",
          },
        ],
      },
      {
        id: "waves",
        title: "Waves and Oscillations",
        description: "Wave properties and harmonic motion",
        content:
          "Waves carry energy without transporting matter. Key properties include amplitude, wavelength, frequency, and period. For any wave, wave speed equals frequency times wavelength. Simple harmonic motion—like a mass on a spring—repeats with a characteristic period determined by the system.",
        keyConcepts: [
          "Amplitude and wavelength",
          "Frequency and period",
          "v = fλ",
          "Simple harmonic motion",
        ],
        quiz: [
          {
            question: "If frequency doubles and wavelength stays the same, wave speed:",
            options: ["Doubles", "Halves", "Stays the same", "Becomes zero"],
            correctIndex: 0,
            explanation: "Wave speed v = fλ, so doubling f doubles v when λ is fixed.",
          },
        ],
      },
      {
        id: "optics",
        title: "Optics",
        description: "Light, reflection, and refraction",
        content:
          "Light can reflect off surfaces and refract when passing between media. The law of reflection states the angle of incidence equals the angle of reflection. Snell's law describes refraction: n₁ sin θ₁ = n₂ sin θ₂. Lenses use refraction to focus or spread light, enabling tools from eyeglasses to microscopes.",
        keyConcepts: [
          "Reflection and refraction",
          "Index of refraction",
          "Snell's law",
          "Converging and diverging lenses",
        ],
        quiz: [
          {
            question: "When light enters a denser medium at an angle, it generally:",
            options: [
              "Bends toward the normal",
              "Bends away from the normal",
              "Stops completely",
              "Reverses direction always",
            ],
            correctIndex: 0,
            explanation:
              "In a denser medium (higher n), light typically slows and bends toward the normal.",
          },
        ],
      },
      {
        id: "electricity",
        title: "Electricity and Magnetism",
        description: "Electric circuits and magnetic fields",
        content:
          "Electric charge creates electric fields; moving charge creates magnetic fields. In circuits, voltage drives current through resistance: V = IR (Ohm's law). Power in a circuit is P = IV. Magnetic fields exert forces on moving charges, linking electricity and magnetism in motors, generators, and everyday electronics.",
        keyConcepts: [
          "Charge and current",
          "Ohm's law (V = IR)",
          "Electric power (P = IV)",
          "Magnetic fields and force on charges",
        ],
        quiz: [
          {
            question: "Ohm's law states:",
            options: ["V = IR", "F = ma", "E = mc²", "pV = nRT"],
            correctIndex: 0,
            explanation: "Voltage equals current times resistance in many simple circuits.",
          },
        ],
      },
    ],
  },
  Chemistry: {
    progressKey: "Chemistry",
    displayName: "Chemistry",
    icon: "⚗️",
    topics: [
      {
        id: "atomic",
        title: "Atomic Structure",
        description: "Protons, neutrons, electrons, and the periodic table",
        content:
          "Atoms contain a dense nucleus (protons and neutrons) surrounded by electrons. Atomic number counts protons and defines the element; mass number is protons plus neutrons. Electron configuration explains periodic trends such as reactivity and atomic radius.",
        keyConcepts: [
          "Protons, neutrons, electrons",
          "Atomic number and mass number",
          "Isotopes",
          "Periodic trends",
        ],
        quiz: [
          {
            question: "The atomic number is the number of:",
            options: ["Protons", "Neutrons", "Electrons only", "Nucleons in all isotopes combined"],
            correctIndex: 0,
            explanation: "Atomic number Z equals the number of protons in the nucleus.",
          },
        ],
      },
      {
        id: "bonding",
        title: "Chemical Bonding",
        description: "Ionic, covalent, and metallic bonds",
        content:
          "Atoms bond to reach more stable electron arrangements. Ionic bonds form between metals and nonmetals through electron transfer. Covalent bonds share electron pairs between nonmetals. Bond type influences melting point, conductivity, and how substances dissolve.",
        keyConcepts: ["Ionic bonds", "Covalent bonds", "Electronegativity", "Lewis structures"],
        quiz: [
          {
            question: "Covalent bonds typically form between:",
            options: ["Two nonmetals", "Two metals", "Metal and noble gas only", "Any two ions"],
            correctIndex: 0,
            explanation: "Nonmetals often share electrons to form covalent bonds.",
          },
        ],
      },
      {
        id: "reactions",
        title: "Chemical Reactions",
        description: "Balancing equations and reaction types",
        content:
          "Chemical reactions rearrange atoms; mass is conserved. Common types include synthesis, decomposition, single replacement, and double replacement. Balanced equations show equal numbers of each atom on both sides. Energy may be absorbed (endothermic) or released (exothermic).",
        keyConcepts: [
          "Conservation of mass",
          "Balancing equations",
          "Endothermic vs exothermic",
          "Reaction types",
        ],
        quiz: [
          {
            question: "A balanced equation ensures:",
            options: [
              "Equal atoms of each element on both sides",
              "Equal volumes of all gases",
              "No energy change",
              "Only one product",
            ],
            correctIndex: 0,
            explanation: "Balancing reflects conservation of atoms in chemical reactions.",
          },
        ],
      },
      {
        id: "acids",
        title: "Acids and Bases",
        description: "pH, neutralization, and indicators",
        content:
          "Acids donate H⁺ (or increase H₃O⁺) in water; bases accept H⁺ or increase OH⁻. The pH scale measures acidity from 0–14. Neutralization combines acid and base to form water and salt. Indicators change color near specific pH values.",
        keyConcepts: ["pH scale", "Arrhenius acids and bases", "Neutralization", "Indicators"],
        quiz: [
          {
            question: "A solution with pH 3 is:",
            options: ["Acidic", "Neutral", "Basic", "Always dangerous without context"],
            correctIndex: 0,
            explanation: "pH below 7 is acidic on the standard scale at room temperature.",
          },
        ],
      },
    ],
  },
  Biology: {
    progressKey: "Biology",
    displayName: "Biology",
    icon: "🧬",
    topics: [
      {
        id: "cells",
        title: "Cell Biology",
        description: "Structure and function of cells",
        content:
          "Cells are the basic units of life. Prokaryotes lack a nucleus; eukaryotes have membrane-bound organelles. The cell membrane controls transport; mitochondria produce ATP; ribosomes synthesize proteins. Understanding cell parts explains how tissues and organs function.",
        keyConcepts: ["Prokaryotes vs eukaryotes", "Organelles", "Membrane transport", "ATP and mitochondria"],
        quiz: [
          {
            question: "Which organelle is the main site of ATP production in many eukaryotic cells?",
            options: ["Mitochondria", "Ribosome", "Golgi apparatus", "Cell wall"],
            correctIndex: 0,
            explanation: "Mitochondria carry out aerobic respiration to produce ATP.",
          },
        ],
      },
      {
        id: "genetics",
        title: "Genetics",
        description: "DNA, genes, and inheritance",
        content:
          "DNA stores genetic information in a sequence of nucleotides. Genes code for proteins or functional RNA. Mendelian inheritance describes dominant and recessive alleles. Modern genetics includes probability, pedigrees, and how mutations can change traits.",
        keyConcepts: ["DNA structure", "Genes and alleles", "Dominant/recessive traits", "Mutations"],
        quiz: [
          {
            question: "Genes are segments of:",
            options: ["DNA", "Only proteins", "Cell walls", "Water"],
            correctIndex: 0,
            explanation: "Genes are regions of DNA that encode functional products.",
          },
        ],
      },
      {
        id: "ecology",
        title: "Ecology",
        description: "Ecosystems, food webs, and cycles",
        content:
          "Ecology studies interactions among organisms and their environment. Energy flows through food chains; nutrients cycle through carbon, nitrogen, and water cycles. Biodiversity supports ecosystem resilience. Human activity can alter habitats and climate patterns.",
        keyConcepts: ["Food webs", "Energy flow", "Nutrient cycles", "Biodiversity"],
        quiz: [
          {
            question: "In most ecosystems, energy primarily enters as:",
            options: ["Sunlight", "Heat from the core", "Moonlight", "Radio waves"],
            correctIndex: 0,
            explanation: "Photosynthetic producers capture solar energy.",
          },
        ],
      },
      {
        id: "human",
        title: "Human Body Systems",
        description: "Major organ systems and homeostasis",
        content:
          "Organ systems work together to maintain homeostasis. The circulatory system transports nutrients and oxygen; the respiratory system exchanges gases; the nervous system coordinates responses. Feedback loops—such as temperature regulation—keep internal conditions stable.",
        keyConcepts: ["Homeostasis", "Circulatory and respiratory systems", "Nervous system", "Feedback loops"],
        quiz: [
          {
            question: "Homeostasis means:",
            options: [
              "Maintaining stable internal conditions",
              "Always increasing body temperature",
              "Stopping all chemical reactions",
              "Eliminating the need for food",
            ],
            correctIndex: 0,
            explanation: "Homeostasis is regulation of stable internal conditions.",
          },
        ],
      },
    ],
  },
  Mathematics: {
    progressKey: "Mathematics",
    displayName: "Mathematics",
    icon: "📐",
    topics: [
      {
        id: "algebra",
        title: "Algebra",
        description: "Equations, expressions, and functions",
        content:
          "Algebra uses symbols to represent numbers and relationships. Linear equations graph as straight lines; slope measures steepness. Systems of equations can be solved by substitution or elimination. Functions map inputs to outputs and model real-world patterns.",
        keyConcepts: ["Variables and expressions", "Linear equations", "Slope", "Functions"],
        quiz: [
          {
            question: "The slope of y = 3x + 2 is:",
            options: ["3", "2", "5", "x"],
            correctIndex: 0,
            explanation: "In y = mx + b, m is the slope.",
          },
        ],
      },
      {
        id: "geometry",
        title: "Geometry",
        description: "Shapes, angles, and spatial reasoning",
        content:
          "Geometry studies shapes, sizes, and properties of space. Angle sums in a triangle equal 180°. The Pythagorean theorem relates sides of a right triangle: a² + b² = c². Area and volume formulas help measure real objects.",
        keyConcepts: ["Angles and triangles", "Pythagorean theorem", "Area and perimeter", "Volume"],
        quiz: [
          {
            question: "In a right triangle with legs 3 and 4, the hypotenuse is:",
            options: ["5", "7", "12", "25"],
            correctIndex: 0,
            explanation: "3² + 4² = 9 + 16 = 25, so c = 5.",
          },
        ],
      },
      {
        id: "calculus",
        title: "Calculus",
        description: "Derivatives, integrals, and limits",
        content:
          "Calculus analyzes change. Limits describe approaching values; derivatives measure instantaneous rate of change; integrals accumulate quantities such as area under a curve. These tools model motion, growth, and optimization problems.",
        keyConcepts: ["Limits", "Derivatives as rates of change", "Integrals as accumulation", "Applications"],
        quiz: [
          {
            question: "The derivative of position with respect to time gives:",
            options: ["Velocity", "Mass", "Area", "Temperature"],
            correctIndex: 0,
            explanation: "Velocity is the rate of change of position.",
          },
        ],
      },
      {
        id: "statistics",
        title: "Statistics",
        description: "Data analysis and probability",
        content:
          "Statistics summarizes data using mean, median, and standard deviation. Probability quantifies likelihood from 0 to 1. Graphs reveal distributions and outliers. Statistical thinking helps interpret surveys, experiments, and everyday claims.",
        keyConcepts: ["Mean, median, mode", "Probability basics", "Data displays", "Interpreting variability"],
        quiz: [
          {
            question: "Probability values always lie between:",
            options: ["0 and 1", "−1 and 1", "0 and 100 only", "1 and 10"],
            correctIndex: 0,
            explanation: "Standard probability is measured from 0 (impossible) to 1 (certain).",
          },
        ],
      },
    ],
  },
  English: {
    progressKey: "English",
    displayName: "English",
    icon: "📚",
    topics: [
      {
        id: "grammar",
        title: "Grammar",
        description: "Sentence structure and parts of speech",
        content:
          "Grammar provides shared rules for clear communication. Nouns name people, places, or things; verbs show action or state; adjectives modify nouns. Sentences need subjects and predicates. Punctuation clarifies meaning and pacing for readers.",
        keyConcepts: ["Parts of speech", "Subjects and predicates", "Clauses", "Punctuation"],
        quiz: [
          {
            question: "In 'The cat sleeps', the verb is:",
            options: ["sleeps", "The", "cat", "none"],
            correctIndex: 0,
            explanation: "'Sleeps' shows the action or state.",
          },
        ],
      },
      {
        id: "reading",
        title: "Reading Comprehension",
        description: "Main ideas, inference, and vocabulary",
        content:
          "Strong readers identify main ideas, supporting details, and author purpose. Inference uses evidence plus background knowledge. Context clues help learn new vocabulary. Summarizing in your own words checks understanding without copying.",
        keyConcepts: ["Main idea vs details", "Inference", "Context clues", "Summarizing"],
        quiz: [
          {
            question: "The main idea of a paragraph is:",
            options: [
              "The central point the author conveys",
              "Always the first word",
              "Only statistics",
              "The longest sentence always",
            ],
            correctIndex: 0,
            explanation: "The main idea is what the paragraph is mostly about.",
          },
        ],
      },
      {
        id: "writing",
        title: "Writing Skills",
        description: "Essays, paragraphs, and revision",
        content:
          "Effective writing starts with planning: thesis, outline, and audience. Body paragraphs use evidence and transitions. Revision improves clarity, word choice, and organization. Accessible writing uses plain language and logical structure.",
        keyConcepts: ["Thesis statements", "Paragraph structure", "Revision strategies", "Audience and purpose"],
        quiz: [
          {
            question: "A thesis statement usually appears:",
            options: [
              "Near the beginning of an essay",
              "Only in the footer",
              "Randomly in any paragraph with no purpose",
              "Only in citations",
            ],
            correctIndex: 0,
            explanation: "Readers expect the thesis early to understand the essay's focus.",
          },
        ],
      },
      {
        id: "literature",
        title: "Literature",
        description: "Themes, characters, and literary devices",
        content:
          "Literature explores human experience through story, poetry, and drama. Themes are big ideas such as identity or justice. Metaphor and simile create vivid comparisons. Analyzing character motivation deepens interpretation.",
        keyConcepts: ["Theme", "Character motivation", "Metaphor and simile", "Plot structure"],
        quiz: [
          {
            question: "A simile compares two things using:",
            options: ["like or as", "only punctuation", "chapter numbers", "a bibliography"],
            correctIndex: 0,
            explanation: "Similes explicitly use 'like' or 'as'.",
          },
        ],
      },
    ],
  },
  History: {
    progressKey: "History",
    displayName: "History",
    icon: "🏛️",
    topics: [
      {
        id: "ancient",
        title: "Ancient History",
        description: "Early civilizations and foundations",
        content:
          "Ancient civilizations such as Mesopotamia, Egypt, Indus Valley, and China developed writing, law, and trade. Geography influenced agriculture and city growth. Primary sources—artifacts and texts—help historians reconstruct daily life and governance.",
        keyConcepts: ["River valley civilizations", "Writing systems", "Primary sources", "Geography and settlement"],
        quiz: [
          {
            question: "Primary sources are:",
            options: [
              "Artifacts or documents from the time studied",
              "Always modern textbooks only",
              "Fictional stories only",
              "Maps drawn last year about any topic",
            ],
            correctIndex: 0,
            explanation: "Primary sources come directly from the period or event.",
          },
        ],
      },
      {
        id: "medieval",
        title: "Medieval Period",
        description: "Feudalism, trade, and cultural exchange",
        content:
          "Medieval societies in Europe, Africa, Asia, and the Americas varied widely. Feudalism structured land and loyalty in parts of Europe; elsewhere empires and city-states flourished. Trade routes spread goods, ideas, and technologies.",
        keyConcepts: ["Feudalism (where applicable)", "Trade routes", "Cultural exchange", "Regional diversity"],
        quiz: [
          {
            question: "Trade routes often spread:",
            options: ["Goods, ideas, and technology", "Only one language globally instantly", "No cultural change", "Only weapons"],
            correctIndex: 0,
            explanation: "Exchange along routes moved material and cultural items.",
          },
        ],
      },
      {
        id: "modern",
        title: "Modern History",
        description: "Revolutions, industry, and global change",
        content:
          "Industrialization transformed work, cities, and the environment. Political revolutions reshaped ideas about rights and citizenship. Imperialism and world wars redrew maps and economies. The 20th century saw rapid technological and social change.",
        keyConcepts: ["Industrial Revolution", "Revolutions and rights", "World wars", "Decolonization trends"],
        quiz: [
          {
            question: "Industrialization most directly changed:",
            options: [
              "How goods were produced and where people worked",
              "Earth's orbit",
              "The number of moons",
              "Ocean salinity permanently in one day",
            ],
            correctIndex: 0,
            explanation: "Factories and mechanization changed production and labor patterns.",
          },
        ],
      },
      {
        id: "contemporary",
        title: "Contemporary World",
        description: "Globalization and current issues",
        content:
          "Today's world is interconnected through technology, migration, and economics. Global institutions address climate, health, and trade. Historians connect past patterns—such as inequality or conflict—to present challenges while avoiding simple cause-and-effect claims.",
        keyConcepts: ["Globalization", "Human rights frameworks", "Climate and sustainability", "Historical thinking skills"],
        quiz: [
          {
            question: "Historical thinking includes:",
            options: [
              "Using evidence and context to interpret the past",
              "Ignoring sources that disagree with you",
              "Assuming one cause for every event",
              "Avoiding dates entirely always",
            ],
            correctIndex: 0,
            explanation: "Evidence-based interpretation with context is core to history.",
          },
        ],
      },
    ],
  },
};

export function getSubjectDefinition(subjectKey: string): SubjectDefinition | undefined {
  return SUBJECT_DEFINITIONS[subjectKey];
}
