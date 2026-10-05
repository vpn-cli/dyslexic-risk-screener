const SUMMARY_KEY = "dyslexiaAssessmentSummary";
const SETTINGS_KEY = "accessibilitySettings";

export function saveAssessmentSummary(riskProfile, riskLabel) {
  if (typeof window === "undefined") return;
  const summary = {
    completedAt: new Date().toISOString(),
    riskLabel,
    overallRisk: riskProfile.overallRisk,
    dyslexiaLikelihood: riskProfile.dyslexiaLikelihood,
    likelihoodDescription: riskProfile.likelihood_description,
  };
  localStorage.setItem(SUMMARY_KEY, JSON.stringify(summary));
}

export function applyAssessmentToLms(riskProfile, prefs, riskLabel) {
  if (typeof window === "undefined") return;

  let existing = {};
  try {
    existing = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
  } catch {
    existing = {};
  }

  const applied = {
    ...existing,
    hasCompletedQuestionnaire: true,
    hasDyslexia: (riskProfile.overallRisk ?? 0) >= 40,
    textToSpeech: prefs.audio >= 3,
    readAloudEnabled: prefs.audio >= 3.5,
    fontType: prefs.fontSize >= 3.5 ? "dyslexic" : existing.fontType || "default",
    textSize:
      prefs.fontSize >= 4
        ? "extra-large"
        : prefs.fontSize >= 3
          ? "large"
          : existing.textSize || "standard",
    lineSpacing: prefs.endurance < 3 ? "wide" : existing.lineSpacing || "normal",
    wordSpacing:
      prefs.perception >= 3.5 ? "wide" : existing.wordSpacing || "normal",
    letterSpacing:
      prefs.perception >= 3 ? "wide" : existing.letterSpacing || "normal",
    readingGuide: prefs.visualTracking < 3,
    useHighContrastText:
      prefs.perception >= 4 || existing.useHighContrastText || false,
  };

  localStorage.setItem(SETTINGS_KEY, JSON.stringify(applied));
  saveAssessmentSummary(riskProfile, riskLabel);
}

export function goToLmsDashboard() {
  if (typeof window === "undefined") return;
  window.location.href = "/dashboard";
}
