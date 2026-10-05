"use client";

import type { TopicMediaItem } from "@/lib/subjectTopics";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import TextToSpeechButton from "@/components/TextToSpeechButton";

interface LessonMediaProps {
  items: TopicMediaItem[];
}

export default function LessonMedia({ items }: LessonMediaProps) {
  const { settings } = useAccessibility();

  if (!items.length) return null;

  return (
    <section
      className="bg-white rounded-lg shadow-md p-6 space-y-6"
      aria-labelledby="lesson-media-heading"
    >
      <div className="flex items-start justify-between gap-4">
        <h3
          id="lesson-media-heading"
          className="text-xl font-semibold text-gray-900"
        >
          Visual &amp; media resources
        </h3>
        {settings.textToSpeech && (
          <TextToSpeechButton
            text="Supplementary visual and media resources for this topic."
            label="Read media section introduction"
          />
        )}
      </div>

      <div className="space-y-6">
        {items.map((item) => (
          <article
            key={item.id}
            className="border border-gray-200 rounded-lg overflow-hidden"
            aria-labelledby={`media-title-${item.id}`}
          >
            {item.type === "video" && item.embedUrl && (
              <div className="aspect-video bg-gray-900">
                <iframe
                  title={item.title}
                  src={item.embedUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
            {item.type === "diagram" && (
              <div
                className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 border-b border-gray-200"
                role="img"
                aria-label={item.diagramAlt ?? item.title}
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-sm font-medium text-gray-800">
                  {(item.diagramSteps ?? []).map((step, index) => (
                    <div
                      key={step}
                      className="rounded-lg bg-white/80 border border-blue-100 px-3 py-4 shadow-sm"
                    >
                      <span className="block text-blue-600 text-xs mb-1">
                        Step {index + 1}
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="p-4">
              <h4
                id={`media-title-${item.id}`}
                className="font-semibold text-gray-900 mb-1"
              >
                {item.title}
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                {item.description}
              </p>
              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-blue-700 underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  Open resource in new tab
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
