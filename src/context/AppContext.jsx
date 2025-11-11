import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState("welcome");
  const [progress, setProgress] = useState(0);
  const [responses, setResponses] = useState({
    wordRecognition: null,
    soundMatching: null,
    letterConfusion: null,
    visualTracking: null,
    phonological: null,
    survey: [],
  });
  const [showSettings, setShowSettings] = useState(false);

  const pages = [
    "welcome",
    "instructions",
    "task-word-recognition",
    "break-1",
    "task-letter-confusion",
    "break-2",
    "task-visual-tracking",
    "break-3",
    "task-phonological",
    "break-4",
    "task-sound-matching",
    "break-5",
    "task-survey",
    "results",
  ];

  const goToNextPage = () => {
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex < pages.length - 1) {
      const nextPage = pages[currentIndex + 1];
      setCurrentPage(nextPage);
      updateProgress();
    }
  };

  const goToPreviousPage = () => {
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex > 0) {
      setCurrentPage(pages[currentIndex - 1]);
    }
  };

  const updateProgress = () => {
    const currentIndex = pages.indexOf(currentPage);
    const newProgress = Math.round(((currentIndex + 1) / pages.length) * 100);
    setProgress(newProgress);
  };

  const updateResponses = (taskName, data) => {
    setResponses((prev) => {
      // If the incoming data is a bulk replace (e.g., survey sends an object of answers),
      // just replace the stored value for that task.
      if (data && typeof data === "object" && data.taskIndex === undefined) {
        return {
          ...prev,
          [taskName]: data,
        };
      }

      // If data contains a taskIndex, merge into an object keyed by taskIndex so we
      // retain answers for multi-item tasks (phonological, visualTracking, etc.).
      if (data && typeof data === "object" && data.taskIndex !== undefined) {
        const existing = prev[taskName] || {};
        return {
          ...prev,
          [taskName]: {
            ...existing,
            [data.taskIndex]: data,
          },
        };
      }

      // Fallback: replace value
      return {
        ...prev,
        [taskName]: data,
      };
    });
  };

  const resetAssessment = () => {
    setCurrentPage("welcome");
    setProgress(0);
    setResponses({
      wordRecognition: null,
      soundMatching: null,
      letterConfusion: null,
      visualTracking: null,
      phonological: null,
      survey: [],
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        progress,
        responses,
        updateResponses,
        goToNextPage,
        goToPreviousPage,
        showSettings,
        setShowSettings,
        resetAssessment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
