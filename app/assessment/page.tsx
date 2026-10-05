"use client";

import Link from "next/link";
import { useAccessibility } from "@/contexts/AccessibilityContext";

export default function AssessmentPage() {
  const { settings } = useAccessibility();

  const getButtonSizeClass = () => {
    switch (settings.buttonSize) {
      case "large":
        return "min-h-[52px] px-6 py-3 text-lg";
      case "extra-large":
        return "min-h-[60px] px-8 py-4 text-xl";
      default:
        return "min-h-[44px] px-5 py-2.5";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Reading style check
            </h1>
            <p className="text-sm text-gray-600">
              Dyslexia-friendly screening (WCAG-oriented prototype)
            </p>
          </div>
          <Link
            href="/dashboard"
            className={`text-blue-700 font-medium rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 ${getButtonSizeClass()}`}
          >
            ← Back to dashboard
          </Link>
        </div>
      </header>
      <iframe
        title="Dyslexia reading assessment"
        src="/assessment/index.html"
        className="flex-1 w-full min-h-[70vh] border-0 bg-white"
      />
      <p className="text-center text-xs text-gray-500 py-2 px-4">
        If the assessment does not load, run{" "}
        <code className="bg-gray-200 px-1 rounded">npm run build:assessment</code>{" "}
        to build it into <code className="bg-gray-200 px-1 rounded">public/assessment</code>.
      </p>
    </div>
  );
}
