"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/subjectTopics";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import TextToSpeechButton from "@/components/TextToSpeechButton";

interface TopicQuizProps {
  questions: QuizQuestion[];
  onPass: () => void;
  passThreshold?: number;
}

export default function TopicQuiz({
  questions,
  onPass,
  passThreshold = 1,
}: TopicQuizProps) {
  const { settings } = useAccessibility();
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => questions.map(() => null)
  );
  const [submitted, setSubmitted] = useState(false);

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

  const score = questions.reduce((acc, q, i) => {
    return acc + (answers[i] === q.correctIndex ? 1 : 0);
  }, 0);

  const passed = submitted && score >= passThreshold;

  const handleSubmit = () => {
    if (answers.some((a) => a === null)) return;
    const finalScore = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );
    setSubmitted(true);
    if (finalScore >= passThreshold) {
      onPass();
    }
  };

  const handleRetry = () => {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  };

  return (
    <section
      className="bg-white rounded-lg shadow-md p-6"
      aria-labelledby="topic-quiz-heading"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 id="topic-quiz-heading" className="text-xl font-semibold text-gray-900">
          Quick Check
        </h3>
        {settings.textToSpeech && (
          <TextToSpeechButton
            text="Answer the questions below to check your understanding. You can retry if needed."
            label="Read quiz instructions"
          />
        )}
      </div>

      <ol className="space-y-8 list-none pl-0">
        {questions.map((q, qIndex) => {
          const name = `quiz-q-${qIndex}`;
          const isCorrect = submitted && answers[qIndex] === q.correctIndex;
          const isWrong =
            submitted &&
            answers[qIndex] !== null &&
            answers[qIndex] !== q.correctIndex;

          return (
            <li key={name} className="border-b border-gray-100 pb-6 last:border-0">
              <p className="font-medium text-gray-900 mb-3">
                <span className="text-gray-500 mr-2">{qIndex + 1}.</span>
                {q.question}
              </p>
              <fieldset>
                <legend className="sr-only">{q.question}</legend>
                <div className="space-y-2">
                  {q.options.map((option, oIndex) => {
                    const id = `${name}-opt-${oIndex}`;
                    const checked = answers[qIndex] === oIndex;
                    let ringClass = "border-gray-300";
                    if (submitted && oIndex === q.correctIndex) {
                      ringClass = "border-green-600 bg-green-50";
                    } else if (submitted && checked && isWrong) {
                      ringClass = "border-red-600 bg-red-50";
                    } else if (checked) {
                      ringClass = "border-blue-600 bg-blue-50";
                    }

                    return (
                      <label
                        key={id}
                        htmlFor={id}
                        className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer ${ringClass} ${
                          submitted ? "cursor-default" : "hover:bg-gray-50"
                        }`}
                      >
                        <input
                          id={id}
                          type="radio"
                          name={name}
                          value={oIndex}
                          checked={checked}
                          disabled={submitted}
                          onChange={() => {
                            const next = [...answers];
                            next[qIndex] = oIndex;
                            setAnswers(next);
                          }}
                          className="w-5 h-5 text-blue-600"
                        />
                        <span className="text-gray-800">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {submitted && (
                <p
                  className={`mt-3 text-sm ${isCorrect ? "text-green-800" : "text-amber-900"}`}
                  role="status"
                >
                  {isCorrect ? "Correct. " : "Not quite. "}
                  {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={answers.some((a) => a === null)}
            className={`flex-1 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${getButtonSizeClass()}`}
            aria-label="Submit quiz answers"
          >
            Submit Answers
          </button>
        ) : (
          <>
            <p className="flex-1 flex items-center text-gray-800" role="status">
              Score: {score} of {questions.length}
              {passed ? " — Great work!" : " — Review the lesson and try again."}
            </p>
            {!passed && (
              <button
                type="button"
                onClick={handleRetry}
                className={`bg-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 ${getButtonSizeClass()}`}
                aria-label="Retry quiz"
              >
                Try Again
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
