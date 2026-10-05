"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import {
  readAssessmentSummary,
  type DyslexiaAssessmentSummary,
} from "@/lib/assessmentBridge";

export default function DyslexiaAssessmentPromo() {
  const router = useRouter();
  const { settings } = useAccessibility();
  const [summary, setSummary] = useState<DyslexiaAssessmentSummary | null>(
    null
  );

  useEffect(() => {
    setSummary(readAssessmentSummary());
  }, []);

  const getButtonSizeClass = () => {
    switch (settings.buttonSize) {
      case "large":
        return "min-h-[52px] px-8 py-4 text-lg";
      case "extra-large":
        return "min-h-[60px] px-10 py-5 text-xl";
      default:
        return "min-h-[44px] px-6 py-3";
    }
  };

  return (
    <section
      className="mb-8"
      aria-labelledby="reading-assessment-heading"
    >
      <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 shadow-sm">
        <h2
          id="reading-assessment-heading"
          className="text-2xl font-semibold text-purple-950 mb-2"
        >
          Reading style check
        </h2>
        <p className="text-purple-900 mb-4 max-w-3xl">
          Take the research-backed dyslexia-friendly screening to personalize
          fonts, spacing, and read-aloud options in the LMS. Results stay on
          this device and can update your accessibility profile.
        </p>

        {summary && (
          <div
            className="mb-4 rounded-lg bg-white border border-purple-100 p-4"
            role="status"
          >
            <p className="text-sm text-gray-600">Last completed</p>
            <p className="font-medium text-gray-900">
              {new Date(summary.completedAt).toLocaleDateString(undefined, {
                dateStyle: "medium",
              })}{" "}
              — {summary.riskLabel} ({Math.round(summary.overallRisk)}%)
            </p>
            <p className="text-sm text-gray-700 mt-1">
              {summary.likelihoodDescription ?? summary.dyslexiaLikelihood}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/assessment"
            className={`inline-flex justify-center items-center bg-purple-700 text-white rounded-lg font-medium hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 ${getButtonSizeClass()}`}
          >
            {summary ? "Retake assessment" : "Start assessment"}
          </Link>
          {summary && (
            <button
              type="button"
              onClick={() => router.push("/")}
              className={`inline-flex justify-center items-center bg-white text-purple-900 border border-purple-300 rounded-lg font-medium hover:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${getButtonSizeClass()}`}
              aria-label="Open accessibility questionnaire to review settings"
            >
              Review LMS accessibility settings
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
