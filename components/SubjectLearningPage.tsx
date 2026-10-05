"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useStudent } from "@/contexts/StudentContext";
import TextToSpeechButton from "@/components/TextToSpeechButton";
import SubjectContentPlaceholder from "@/components/SubjectContentPlaceholder";
import TopicQuiz from "@/components/TopicQuiz";
import {
  getSubjectDefinition,
  type TopicDefinition,
} from "@/lib/subjectTopics";

interface SubjectLearningPageProps {
  subjectKey: string;
}

export default function SubjectLearningPage({
  subjectKey,
}: SubjectLearningPageProps) {
  const router = useRouter();
  const { hasCompletedQuestionnaire, settings } = useAccessibility();
  const { profile, updateSubjectProgress, recordStudyActivity } = useStudent();
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [quizPassed, setQuizPassed] = useState(false);

  const subjectDef = getSubjectDefinition(subjectKey);

  useEffect(() => {
    if (!hasCompletedQuestionnaire) {
      router.push("/");
    }
  }, [hasCompletedQuestionnaire, router]);

  const progressKey = subjectDef?.progressKey ?? subjectKey;
  const subjectProgress = profile?.progress[progressKey];

  const topics = subjectDef?.topics ?? [];

  const activeTopic: TopicDefinition | undefined = useMemo(
    () => topics.find((t) => t.id === activeTopicId),
    [topics, activeTopicId]
  );

  useEffect(() => {
    if (!activeTopic || !subjectProgress) {
      setQuizPassed(false);
      return;
    }
    setQuizPassed(
      subjectProgress.completedTopics.includes(activeTopic.title)
    );
  }, [activeTopicId, activeTopic, subjectProgress]);

  if (!hasCompletedQuestionnaire || !profile || !subjectDef || !subjectProgress) {
    return null;
  }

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

  const getTopicStatus = (topic: TopicDefinition) => {
    if (subjectProgress.completedTopics.includes(topic.title)) {
      return "completed";
    }
    if (subjectProgress.currentTopic === topic.title) {
      return "current";
    }
    return "upcoming";
  };

  const handleCompleteTopic = (topicTitle: string) => {
    const alreadyDone =
      subjectProgress.completedTopics.includes(topicTitle);
    if (alreadyDone) {
      setActiveTopicId(null);
      return;
    }
    const completedTopics = [...subjectProgress.completedTopics, topicTitle];
    const topicIndex = topics.findIndex((t) => t.title === topicTitle);
    const nextTopic =
      topicIndex >= 0 && topicIndex + 1 < topics.length
        ? topics[topicIndex + 1].title
        : "";

    updateSubjectProgress(progressKey, {
      overallProgress: (completedTopics.length / topics.length) * 100,
      completedTopics,
      currentTopic: nextTopic || topicTitle,
    });
    recordStudyActivity();
    setActiveTopicId(null);
    setQuizPassed(false);
  };

  const getTopicCardClasses = (status: string) => {
    const baseClasses = "rounded-lg p-6 shadow-md transition-all";
    if (status === "completed") {
      return `${baseClasses} bg-green-50 border-green-500 border-2`;
    }
    if (status === "current") {
      return `${baseClasses} bg-blue-50 border-blue-500 border-2 ring-2 ring-blue-300`;
    }
    return `${baseClasses} bg-gray-50 border-gray-300 border-2`;
  };

  const openLesson = (topicId: string, status: string) => {
    if (status === "upcoming") return;
    setActiveTopicId(topicId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  if (activeTopicId) {
                    setActiveTopicId(null);
                  } else {
                    router.push("/dashboard");
                  }
                }}
                className={`text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-4 py-2 ${getButtonSizeClass()}`}
                aria-label={
                  activeTopicId ? "Back to topics list" : "Back to dashboard"
                }
              >
                ← {activeTopicId ? "Back to Topics" : "Back to Dashboard"}
              </button>
              <h1 className="text-2xl font-bold text-gray-900">
                {subjectDef.icon} {subjectDef.displayName}
              </h1>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!activeTopic ? (
          <>
            <section className="mb-8" aria-labelledby="progress-heading">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2
                      id="progress-heading"
                      className="text-2xl font-semibold text-gray-900 mb-2"
                    >
                      Your Progress
                    </h2>
                    <p className="text-gray-600">
                      Overall completion:{" "}
                      {Math.round(subjectProgress.overallProgress)}%
                    </p>
                    {subjectProgress.currentTopic && (
                      <p className="text-gray-600 mt-1">
                        Current topic: {subjectProgress.currentTopic}
                      </p>
                    )}
                  </div>
                  {settings.textToSpeech && (
                    <TextToSpeechButton
                      text={`${subjectDef.displayName} progress: ${Math.round(
                        subjectProgress.overallProgress
                      )} percent. Current topic: ${subjectProgress.currentTopic}.`}
                      label="Read progress information"
                    />
                  )}
                </div>
                <div className="w-full bg-gray-300 rounded-full h-4">
                  <div
                    className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${subjectProgress.overallProgress}%` }}
                    role="progressbar"
                    aria-valuenow={Math.round(subjectProgress.overallProgress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${subjectDef.displayName} progress`}
                  />
                </div>
              </div>
            </section>

            <section aria-labelledby="topics-heading">
              <h2
                id="topics-heading"
                className="text-2xl font-semibold text-gray-900 mb-6"
              >
                Topics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topics.map((topic) => {
                  const status = getTopicStatus(topic);
                  return (
                    <article
                      key={topic.id}
                      className={getTopicCardClasses(status)}
                      aria-labelledby={`topic-title-${topic.id}`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <h3
                          id={`topic-title-${topic.id}`}
                          className="text-xl font-semibold text-gray-900"
                        >
                          {topic.title}
                        </h3>
                        {status === "completed" && (
                          <span className="text-2xl" aria-label="Topic completed">
                            ✓
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-4">{topic.description}</p>
                      {status !== "upcoming" && (
                        <button
                          type="button"
                          onClick={() => openLesson(topic.id, status)}
                          className={`bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors w-full ${getButtonSizeClass()}`}
                          aria-label={
                            status === "completed"
                              ? `Review ${topic.title}`
                              : `Start ${topic.title} lesson`
                          }
                        >
                          {status === "completed" ? "Review Lesson" : "Start Lesson"}
                        </button>
                      )}
                      {status === "upcoming" && (
                        <button
                          type="button"
                          disabled
                          className={`bg-gray-300 text-gray-600 rounded-lg font-medium cursor-not-allowed w-full ${getButtonSizeClass()}`}
                          aria-label={`${topic.title} is locked until you finish previous topics`}
                        >
                          Complete previous topics first
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          <div className="space-y-6">
            <SubjectContentPlaceholder
              subject={subjectDef.displayName}
              topic={activeTopic.title}
              content={activeTopic.content}
              keyConcepts={activeTopic.keyConcepts}
              onComplete={() => handleCompleteTopic(activeTopic.title)}
              completeDisabled={!quizPassed}
              completeLabel={
                quizPassed
                  ? "Mark Topic as Complete"
                  : "Pass the quiz to complete this topic"
              }
            />
            <TopicQuiz
              questions={activeTopic.quiz}
              onPass={() => setQuizPassed(true)}
            />
          </div>
        )}
      </main>
    </div>
  );
}
