/**
 * Utility functions for generating mock assessment data
 */

export const mockAssessmentData = {
  // Task 1: Word Recognition (Spelling)
  wordPairs: [
    {
      id: 1,
      correct: "friend",
      incorrect: "freind",
      question: "Which word looks correct?",
      explanation: 'The correct spelling is "friend" (end of friendship)',
      category: "spelling",
    },
    {
      id: 2,
      correct: "receive",
      incorrect: "recieve",
      question: "Which word looks correct?",
      explanation:
        'Remember: "I before E except after C" - "receive" has E before I after C',
      category: "spelling",
    },
    {
      id: 3,
      correct: "believe",
      incorrect: "beleive",
      question: "Which word looks correct?",
      explanation: 'The correct spelling is "believe" with IE at the end',
      category: "spelling",
    },
    {
      id: 4,
      correct: "accommodate",
      incorrect: "acommodate",
      question: "Which word looks correct?",
      explanation: 'Double C and double M: "accommodate"',
      category: "spelling",
    },
  ],

  // Task 2: Letter Confusion (Visual Discrimination)
  letterConfusionTasks: [
    {
      id: 1,
      question: "Which letter is 'd'?",
      options: [
        { id: "a", letter: "b", label: "b" },
        { id: "b", letter: "d", label: "d", correct: true },
        { id: "c", letter: "p", label: "p" },
      ],
      explanation:
        "The 'd' has a tall stem on the right and a circle on the left. This is a common challenge for dyslexic readers.",
      category: "visual-discrimination",
    },
    {
      id: 2,
      question: "Which letter is 'p'?",
      options: [
        { id: "a", letter: "q", label: "q" },
        { id: "b", letter: "p", label: "p", correct: true },
        { id: "c", letter: "d", label: "d" },
      ],
      explanation:
        "The 'p' has a circle on top and a descender (tail) going down. Mirror-image confusion is common.",
      category: "visual-discrimination",
    },
    {
      id: 3,
      question: "Which letter is 'n'?",
      options: [
        { id: "a", letter: "u", label: "u" },
        { id: "b", letter: "n", label: "n", correct: true },
        { id: "c", letter: "m", label: "m" },
      ],
      explanation:
        "The 'n' has two bumps on top. Dyslexic readers often confuse 'n', 'u', and 'm'.",
      category: "visual-discrimination",
    },
  ],

  // Task 3: Visual Tracking (Sequential Processing)
  visualTrackingTasks: [
    {
      id: 1,
      question: "Read this sequence and count the number of changes:",
      sequence: "a b b a a b b a a b",
      options: [
        { count: 5, label: "5 changes", correct: true },
        { count: 6, label: "6 changes" },
        { count: 7, label: "7 changes" },
      ],
      explanation:
        "Counting the transitions between different letters: a→b(1), b→a(2), a→b(3), b→a(4), a→b(5). Tracking visual changes helps identify visual processing speed. Dyslexic readers may struggle with quick sequential recognition.",
      category: "visual-tracking",
    },
    {
      id: 2,
      question: "How many times does 'e' appear in this sentence?",
      text: "Seven simple sentences suggest specific sequence selection.",
      options: [
        { count: 7, label: "7" },
        { count: 8, label: "8", correct: true },
        { count: 9, label: "9" },
      ],
      explanation:
        "Letter counting measures visual attention and scanning ability. Dyslexic readers may miss repeated letters.",
      category: "visual-tracking",
    },
  ],

  // Task 4: Phonological Awareness (Sound Processing)
  phonologicalTasks: [
    {
      id: 1,
      question: "What sound do these letters make together?",
      letters: "ph",
      options: [
        "F sound (as in 'phone')",
        "P sound (as in 'phone')",
        "PH sound (two sounds)",
      ],
      correct: 0,
      explanation:
        "The 'ph' digraph makes the 'f' sound. Phonological awareness is key to reading fluency.",
      category: "phonological-awareness",
    },
    {
      id: 2,
      question: "If you remove the 'ch' sound from 'church', what's left?",
      options: ["ur", "tch", "rch"],
      correct: 0,
      explanation:
        "Removing 'ch' leaves 'ur'. Phonological manipulation helps identify sound patterns.",
      category: "phonological-awareness",
    },
    {
      id: 3,
      question: "Which set contains words that do NOT rhyme with 'light'?",
      options: [
        ["night", "sight", "fight"],
        ["cat", "dog", "run"],
        ["bright", "right", "might"],
      ],
      correct: 1,
      explanation:
        "The words 'cat', 'dog', and 'run' do NOT rhyme with 'light'. They have different ending sounds. The other options all contain '-ight' words that rhyme with 'light'. Identifying non-rhyming words is important for phonological awareness.",
      category: "phonological-awareness",
    },
  ],

  // Task 5: Rapid Naming (Speed & Fluency)
  rapidNamingTasks: [
    {
      id: 1,
      question: "Name these colors as quickly as possible:",
      items: [
        { type: "color", value: "RED" },
        { type: "color", value: "BLUE" },
        { type: "color", value: "GREEN" },
        { type: "color", value: "YELLOW" },
        { type: "color", value: "RED" },
      ],
      timeLimit: 10,
      explanation:
        "Rapid naming speed indicates processing fluency. Dyslexic readers often have slower RAN (Rapid Automatized Naming) scores.",
      category: "rapid-naming",
    },
    {
      id: 2,
      question: "Say these numbers aloud quickly:",
      items: [
        { type: "number", value: "2" },
        { type: "number", value: "5" },
        { type: "number", value: "8" },
        { type: "number", value: "3" },
        { type: "number", value: "7" },
      ],
      timeLimit: 8,
      explanation:
        "Number naming is another measure of automaticity. Slower speeds may indicate processing challenges.",
      category: "rapid-naming",
    },
  ],

  soundTasks: [
    {
      id: 1,
      sound: "ch",
      soundFile: "You hear the 'ch' sound like in 'choice'",
      options: ["CH", "SH", "TH"],
      correct: "CH",
      feedback:
        'The "ch" sound is found in words like choice, change, and church.',
      category: "sound-matching",
    },
    {
      id: 2,
      sound: "sh",
      soundFile: "You hear the 'sh' sound like in 'share'",
      options: ["CH", "SH", "TH"],
      correct: "SH",
      feedback:
        'The "sh" sound is found in words like share, shade, and shell.',
      category: "sound-matching",
    },
    {
      id: 3,
      sound: "th",
      soundFile: "You hear the 'th' sound like in 'think'",
      options: ["CH", "SH", "TH"],
      correct: "TH",
      feedback:
        'The "th" sound is found in words like think, thing, and thank.',
      category: "sound-matching",
    },
  ],

  surveyQuestions: [
    {
      id: 1,
      text: "I read slower than most people.",
      emoji: "⚡",
      scale: 5,
      category: "reading-speed",
    },
    {
      id: 2,
      text: "I understand better when listening to text being read aloud.",
      emoji: "🎧",
      scale: 5,
      category: "audio-preference",
    },
    {
      id: 3,
      text: "Large text is easier for me to read.",
      emoji: "🔤",
      scale: 5,
      category: "font-preference",
    },
    {
      id: 4,
      text: "I find it hard to distinguish similar letters (like b and d).",
      emoji: "👀",
      scale: 5,
      category: "letter-confusion",
    },
    {
      id: 5,
      text: "I struggle with reading for long periods.",
      emoji: "👁️",
      scale: 5,
      category: "reading-endurance",
    },
  ],

  recommendations: [
    {
      id: 1,
      icon: "🔤",
      title: "Font Size",
      description:
        "Use 18-24px font sizes for comfortable reading. Start with 20px and adjust based on your comfort.",
      priority: "high",
    },
    {
      id: 2,
      icon: "🎧",
      title: "Audio Support",
      description:
        "Enable text-to-speech or audiobook options when available. Listen while reading improves comprehension.",
      priority: "high",
    },
    {
      id: 3,
      icon: "⚡",
      title: "Reading Pace",
      description:
        "Take breaks every 15-20 minutes to avoid fatigue. Dyslexic reading requires more cognitive effort.",
      priority: "medium",
    },
    {
      id: 4,
      icon: "🎨",
      title: "Background Color",
      description:
        "Use cream or sepia backgrounds to reduce eye strain. Avoid pure white backgrounds.",
      priority: "medium",
    },
    {
      id: 5,
      icon: "📖",
      title: "Reading Tools",
      description:
        "Use reading rulers, overlays, or colored filters to isolate lines and reduce visual stress.",
      priority: "medium",
    },
    {
      id: 6,
      icon: "⌨️",
      title: "Dictionary & Tools",
      description:
        "Keep a dictionary or spell-checker nearby. Use predictive text and autocorrect features.",
      priority: "low",
    },
  ],
};

/**
 * Generate a reading profile based on survey responses
 * @param {Object} surveyResponses - User responses from the survey
 * @returns {Object} - Reading profile with recommendations
 */
export const generateReadingProfile = (surveyResponses = {}) => {
  const responses = Object.values(surveyResponses);
  const avgScore =
    responses.length > 0
      ? responses.reduce((a, b) => a + b, 0) / responses.length
      : 2.5;

  let profile = {
    readingStyle: "Balanced Reader",
    stressLevel: "Moderate",
    recommendations: [],
  };

  if (avgScore < 1.5) {
    profile.readingStyle = "Strong Reader";
    profile.stressLevel = "Low";
  } else if (avgScore < 2.5) {
    profile.readingStyle = "Comfortable Reader";
    profile.stressLevel = "Low to Moderate";
  } else if (avgScore < 3.5) {
    profile.readingStyle = "Balanced Reader";
    profile.stressLevel = "Moderate";
  } else {
    profile.readingStyle = "Reader with Challenges";
    profile.stressLevel = "Moderate to High";
  }

  // Prioritize recommendations based on stress level
  if (profile.stressLevel === "Low") {
    profile.recommendations = mockAssessmentData.recommendations.slice(0, 2);
  } else if (profile.stressLevel === "Moderate") {
    profile.recommendations = mockAssessmentData.recommendations.slice(0, 4);
  } else {
    profile.recommendations = mockAssessmentData.recommendations;
  }

  return profile;
};

/**
 * Calculate detailed preference metrics
 * @param {Object} responses - All assessment responses
 * @returns {Object} - Detailed metrics
 */
export const calculatePreferenceMetrics = (responses = {}) => {
  const survey = responses.survey || {};

  return {
    audioPreference: survey[2] || 2.5,
    readingSpeed: survey[1] || 2.5,
    fontSizePreference: survey[3] || 2.5,
    letterPerception: survey[4] || 2.5,
    readingEndurance: survey[5] || 2.5,
  };
};

/**
 * Comprehensive Dyslexia Assessment Scoring System
 * Based on DSM-5 criteria and research from:
 * - Shaywitz, S. E. (2003). Dyslexia
 * - Rello & Baeza-Yates (2013) visual dyslexia patterns
 * - Rose (2009) simple view of reading
 */

/**
 * Calculate comprehensive dyslexia risk indicators
 * @param {Object} responses - All task and survey responses
 * @returns {Object} - Detailed dyslexia assessment with risk factors
 */
export const calculateDyslexiaRiskProfile = (responses = {}) => {
  // Initialize risk factors (0-100 scale, higher = more at risk)
  let riskFactors = {
    phonologicalProcessing: 50, // Sound/phoneme awareness
    visualProcessing: 50, // Letter/sequence visual processing
    letterConfusionRisk: 50, // Mirror letter confusion (b/d/p)
    rapidNamingDeficit: 50, // RAN - speed of recall
    readingSpeed: 50, // Self-reported reading speed
    audioPreference: 50, // Reliance on audio vs visual
    readingEndurance: 50, // Ability to sustain reading
  };

  // Helper: compute accuracy (0-1) from a task response which may be a single
  // object with isCorrect boolean, or an object keyed by taskIndex with multiple
  // response objects. Returns fraction correct between 0 and 1.
  const computeAccuracy = (taskResp) => {
    if (!taskResp) return null;
    // Single response object
    if (typeof taskResp.isCorrect === "boolean") {
      return taskResp.isCorrect ? 1 : 0;
    }
    // Object keyed by taskIndex
    if (typeof taskResp === "object") {
      const entries = Object.values(taskResp).filter(
        (r) => r && typeof r.isCorrect === "boolean"
      );
      if (entries.length === 0) return null;
      const correct = entries.reduce(
        (sum, r) => sum + (r.isCorrect ? 1 : 0),
        0
      );
      return correct / entries.length;
    }
    return null;
  };

  // Task Performance Scores (convert to 0-100 risk scale)
  // 0-50 = low risk, 50-75 = moderate risk, 75-100 = high risk

  // 1. Word Recognition (Spelling/Visual Word Recognition)
  const wordAcc = computeAccuracy(responses.wordRecognition);
  if (wordAcc !== null) {
    // lower accuracy => higher risk
    riskFactors.visualProcessing =
      wordAcc >= 0.8 ? 30 : wordAcc >= 0.5 ? 50 : 75;
  }

  // 2. Letter Confusion (Visual Discrimination - key dyslexia marker)
  const letterAcc = computeAccuracy(responses.letterConfusion);
  if (letterAcc !== null) {
    riskFactors.letterConfusionRisk =
      letterAcc >= 0.8 ? 25 : letterAcc >= 0.5 ? 50 : 85;
  }

  // 3. Visual Tracking (Sequential Processing)
  const visualAcc = computeAccuracy(responses.visualTracking);
  if (visualAcc !== null) {
    riskFactors.visualProcessing =
      visualAcc >= 0.8
        ? Math.min(riskFactors.visualProcessing, 35)
        : visualAcc >= 0.5
        ? Math.max(riskFactors.visualProcessing, 50)
        : Math.max(riskFactors.visualProcessing, 80);
  }

  // 4. Phonological Awareness (Rhyming, sound patterns)
  const phonoAcc = computeAccuracy(responses.phonological);
  if (phonoAcc !== null) {
    riskFactors.phonologicalProcessing =
      phonoAcc >= 0.8 ? 25 : phonoAcc >= 0.5 ? 50 : 80;
  }

  // 5. Sound Matching (Phonological awareness test)
  const soundAcc = computeAccuracy(responses.soundMatching);
  if (soundAcc !== null) {
    const ph = riskFactors.phonologicalProcessing;
    riskFactors.phonologicalProcessing =
      soundAcc >= 0.8
        ? Math.min(ph, 30)
        : soundAcc >= 0.5
        ? Math.min(Math.max(ph, 50), 60)
        : Math.max(ph, 75);
  }

  // Survey Responses (1-5 scale: 1=low risk, 5=high risk)
  const survey = responses.survey || {};

  // Q1: Reading speed (1=fast, 5=slow)
  if (survey[1]) {
    riskFactors.readingSpeed = survey[1] * 20; // Convert to 0-100
  }

  // Q2: Audio preference (1=prefer visual, 5=prefer audio)
  if (survey[2]) {
    riskFactors.audioPreference = survey[2] * 20; // Higher = more audio dependent
  }

  // Q3: Font size preference (1=fine print ok, 5=need large text)
  if (survey[3]) {
    riskFactors.visualProcessing = Math.max(
      riskFactors.visualProcessing,
      survey[3] * 15
    );
  }

  // Q4: Letter confusion (1=can distinguish easily, 5=hard to distinguish)
  if (survey[4]) {
    riskFactors.letterConfusionRisk = Math.max(
      riskFactors.letterConfusionRisk,
      survey[4] * 15
    );
  }

  // Q5: Reading endurance (1=can read long, 5=tire quickly)
  if (survey[5]) {
    riskFactors.readingEndurance = survey[5] * 20; // Higher = less endurance
  }

  // Calculate overall dyslexia risk
  const allRisks = Object.values(riskFactors);
  const overallRisk = Math.round(
    allRisks.reduce((a, b) => a + b) / allRisks.length
  );

  // Determine dyslexia likelihood
  let dyslexiaLikelihood = "Low Risk";
  let likelihood_description =
    "Your responses suggest minimal indicators of dyslexia.";
  let color = "#52C41A"; // Green

  if (overallRisk < 40) {
    dyslexiaLikelihood = "Low Risk";
    likelihood_description =
      "Your responses suggest minimal indicators of dyslexia. Your reading profile is typical.";
    color = "#52C41A"; // Green
  } else if (overallRisk < 55) {
    dyslexiaLikelihood = "Low-Moderate Risk";
    likelihood_description =
      "You show some typical dyslexia patterns but they are mild. Consider monitoring reading development.";
    color = "#FAAD14"; // Yellow
  } else if (overallRisk < 70) {
    dyslexiaLikelihood = "Moderate Risk";
    likelihood_description =
      "You exhibit several dyslexia indicators. Professional evaluation by a dyslexia specialist is recommended.";
    color = "#FF7A45"; // Orange
  } else if (overallRisk < 85) {
    dyslexiaLikelihood = "Moderate-High Risk";
    likelihood_description =
      "Your responses show significant dyslexia characteristics. Strongly consider professional dyslexia assessment.";
    color = "#FA8C16"; // Dark Orange
  } else {
    dyslexiaLikelihood = "High Risk";
    likelihood_description =
      "Your responses indicate strong dyslexia indicators. Professional diagnostic assessment is highly recommended.";
    color = "#F5222D"; // Red
  }

  // Identify strongest risk factors
  const strongestRisks = Object.entries(riskFactors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, score]) => ({
      name: name.replace(/([A-Z])/g, " $1").trim(),
      score: Math.round(score),
    }));

  // Identify strengths (lower scores)
  const strengths = Object.entries(riskFactors)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([name, score]) => ({
      name: name.replace(/([A-Z])/g, " $1").trim(),
      score: Math.round(score),
    }));

  return {
    overallRisk,
    dyslexiaLikelihood,
    likelihood_description,
    color,
    riskFactors: Object.entries(riskFactors).map(([key, value]) => ({
      name: key.replace(/([A-Z])/g, " $1").trim(),
      score: Math.round(value),
    })),
    strongestRisks,
    strengths,
  };
};

/**
 * Generate personalized recommendations based on assessment
 * @param {Object} riskProfile - Dyslexia risk profile
 * @returns {Array} - Personalized recommendations
 */
export const generatePersonalizedRecommendations = (riskProfile = {}) => {
  const recommendations = [];
  const riskFactors = riskProfile.riskFactors || [];

  // Check each risk factor and add relevant recommendations
  riskFactors.forEach((factor) => {
    if (factor.score > 60) {
      switch (factor.name.toLowerCase()) {
        case "phonological processing":
          recommendations.push({
            icon: "🎧",
            title: "Phonological Awareness Training",
            description:
              "Work with rhyming, sound patterns, and syllable segmentation. Apps like 'Graphogame' or 'Earobics' can help.",
            priority: "high",
          });
          break;
        case "visual processing":
          recommendations.push({
            icon: "👀",
            title: "Visual Processing Support",
            description:
              "Use reading rulers, colored overlays, or highlight specific words. Apps like 'ClearType' improve text readability.",
            priority: "high",
          });
          break;
        case "letter confusion risk":
          recommendations.push({
            icon: "🔤",
            title: "Letter Recognition Practice",
            description:
              "Use multi-sensory approaches: trace letters, use tactile materials, or apps like 'Dyslexia Simulator' for letter training.",
            priority: "high",
          });
          break;
        case "reading speed":
          recommendations.push({
            icon: "⚡",
            title: "Slow Reading is Normal",
            description:
              "Don't rush. Use audiobooks, text-to-speech (NVDA, Immersive Reader), and increase font size for comfort.",
            priority: "high",
          });
          break;
        case "audio preference":
          recommendations.push({
            icon: "🎙️",
            title: "Audio-Based Learning",
            description:
              "Use text-to-speech tools (Immersive Reader, JAWS), audiobooks, and podcasts. Listen while reading.",
            priority: "medium",
          });
          break;
        case "reading endurance":
          recommendations.push({
            icon: "😴",
            title: "Manage Reading Fatigue",
            description:
              "Take breaks every 15-20 minutes. Use the Pomodoro technique (25 min work, 5 min break).",
            priority: "medium",
          });
          break;
      }
    }
  });

  // General recommendations for all users
  if (!recommendations.some((r) => r.title.includes("Font Size"))) {
    recommendations.push({
      icon: "🔤",
      title: "Optimize Font Settings",
      description:
        "Use sans-serif fonts (Arial, Verdana, Open Dyslexic), 18-24px size, 1.8 line height, 0.3em letter spacing.",
      priority: "high",
    });
  }

  if (!recommendations.some((r) => r.title.includes("Background"))) {
    recommendations.push({
      icon: "🎨",
      title: "Use Dyslexia-Friendly Colors",
      description:
        "Choose cream, beige, or sepia backgrounds instead of pure white. Reduce glare and eye strain.",
      priority: "medium",
    });
  }

  return recommendations;
};

/**
 * Generate clinical summary
 * @param {Object} riskProfile - Dyslexia risk profile
 * @param {Object} responses - User responses
 * @returns {string} - Clinical summary text
 */
export const generateClinicalSummary = (riskProfile = {}, responses = {}) => {
  const risk = riskProfile.overallRisk || 50;
  const likelihood = riskProfile.dyslexiaLikelihood || "Moderate Risk";

  let summary = `Assessment Summary:\n\n`;
  summary += `Overall Risk Level: ${likelihood} (${risk}/100)\n\n`;
  summary += `This assessment is based on:\n`;
  summary += `• Word recognition and spelling ability\n`;
  summary += `• Letter discrimination (visual processing)\n`;
  summary += `• Visual tracking and sequence processing\n`;
  summary += `• Phonological awareness and rhyming\n`;
  summary += `• Sound-letter matching skills\n`;
  summary += `• Self-reported reading preferences and challenges\n\n`;
  summary += `${riskProfile.likelihood_description}\n\n`;
  summary += `NOTE: This is a screening tool, not a diagnostic test. For definitive dyslexia diagnosis, consult a licensed psychologist or dyslexia specialist.`;

  return summary;
};

export default {
  mockAssessmentData,
  generateReadingProfile,
  calculatePreferenceMetrics,
  // generateSummaryText was renamed to generateClinicalSummary
  calculateDyslexiaRiskProfile,
  generatePersonalizedRecommendations,
  generateClinicalSummary,
};
