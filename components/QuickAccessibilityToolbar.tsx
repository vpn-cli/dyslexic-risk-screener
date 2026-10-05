"use client";

import { useAccessibility } from "@/contexts/AccessibilityContext";

const TEXT_SIZE_CYCLE = ["standard", "large", "extra-large"] as const;

export default function QuickAccessibilityToolbar() {
  const { settings, updateSettings, hasCompletedQuestionnaire } =
    useAccessibility();

  if (!hasCompletedQuestionnaire) {
    return null;
  }

  const cycleTextSize = () => {
    const idx = TEXT_SIZE_CYCLE.indexOf(settings.textSize);
    const next = TEXT_SIZE_CYCLE[(idx + 1) % TEXT_SIZE_CYCLE.length];
    updateSettings({ textSize: next });
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2"
      role="region"
      aria-label="Quick accessibility controls"
    >
      <button
        type="button"
        onClick={cycleTextSize}
        className="bg-white shadow-lg border border-gray-200 rounded-full px-4 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={`Text size: ${settings.textSize}. Activate to increase text size.`}
      >
        Aa
      </button>
      <button
        type="button"
        onClick={() => updateSettings({ textToSpeech: !settings.textToSpeech })}
        className={`shadow-lg border rounded-full px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          settings.textToSpeech
            ? "bg-blue-600 text-white border-blue-700"
            : "bg-white text-gray-900 border-gray-200 hover:bg-gray-50"
        }`}
        aria-pressed={settings.textToSpeech}
        aria-label="Toggle text to speech"
      >
        🔊
      </button>
      <button
        type="button"
        onClick={() => updateSettings({ readingGuide: !settings.readingGuide })}
        className={`shadow-lg border rounded-full px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          settings.readingGuide
            ? "bg-blue-600 text-white border-blue-700"
            : "bg-white text-gray-900 border-gray-200 hover:bg-gray-50"
        }`}
        aria-pressed={settings.readingGuide}
        aria-label="Toggle reading guide"
      >
        ═
      </button>
      <button
        type="button"
        onClick={() =>
          updateSettings({
            useHighContrastText: !settings.useHighContrastText,
          })
        }
        className={`shadow-lg border rounded-full px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          settings.useHighContrastText
            ? "bg-gray-900 text-white border-gray-900"
            : "bg-white text-gray-900 border-gray-200 hover:bg-gray-50"
        }`}
        aria-pressed={settings.useHighContrastText}
        aria-label="Toggle high contrast text"
      >
        ◐
      </button>
    </div>
  );
}
