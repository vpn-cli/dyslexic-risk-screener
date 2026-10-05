export interface DyslexiaAssessmentSummary {
  completedAt: string;
  riskLabel: string;
  overallRisk: number;
  dyslexiaLikelihood: string;
  likelihoodDescription?: string;
}

const SUMMARY_KEY = "dyslexiaAssessmentSummary";

export function readAssessmentSummary(): DyslexiaAssessmentSummary | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SUMMARY_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DyslexiaAssessmentSummary;
  } catch {
    return null;
  }
}
