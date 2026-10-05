"use client";

import { useAccessibility } from "@/contexts/AccessibilityContext";
import TextToSpeechButton from "@/components/TextToSpeechButton";

interface SubjectContentPlaceholderProps {
  subject: string;
  topic: string;
  content: string;
  keyConcepts?: string[];
  onComplete: () => void;
  completeDisabled?: boolean;
  completeLabel?: string;
}

export default function SubjectContentPlaceholder({
  subject,
  topic,
  content,
  keyConcepts,
  onComplete,
  completeDisabled = false,
  completeLabel = "Mark Topic as Complete",
}: SubjectContentPlaceholderProps) {
  const { settings } = useAccessibility();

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
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Content Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{topic}</h2>
            <p className="text-gray-600">Subject: {subject}</p>
          </div>
          {settings.textToSpeech && (
            <TextToSpeechButton
              text={`${topic}. ${content}`}
              label={`Read ${topic} lesson`}
            />
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="prose max-w-none">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">{content}</p>

            {/* Placeholder sections */}
            <div className="border-l-4 border-blue-500 pl-4 my-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Key Concepts
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {(keyConcepts ?? [
                  "Fundamental principles and theories",
                  "Practical applications",
                  "Common examples and scenarios",
                ]).map((concept) => (
                  <li key={concept}>{concept}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 my-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Example Exercise
              </h3>
              <p className="text-gray-700">
                Work through practice problems to reinforce your understanding
                of the key concepts. Interactive exercises and step-by-step
                solutions are available to guide your learning.
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Additional Resources
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-1">
                    📖 Reading Materials
                  </h4>
                  <p className="text-sm text-blue-700">
                    Expand your knowledge with recommended readings
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-1">
                    🎥 Video Lessons
                  </h4>
                  <p className="text-sm text-green-700">
                    Watch engaging video content for visual learners
                  </p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-900 mb-1">
                    🧪 Interactive Labs
                  </h4>
                  <p className="text-sm text-purple-700">
                    Hands-on experiments and simulations
                  </p>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <h4 className="font-semibold text-orange-900 mb-1">
                    📝 Assessments
                  </h4>
                  <p className="text-sm text-orange-700">
                    Test your understanding with quizzes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Button */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <button
          onClick={onComplete}
          disabled={completeDisabled}
          className={`w-full bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${getButtonSizeClass()}`}
          aria-label={completeLabel}
        >
          {completeLabel}
        </button>
      </div>
    </div>
  );
}
