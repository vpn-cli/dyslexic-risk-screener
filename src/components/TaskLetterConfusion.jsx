import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { CheckCircle, AlertCircle } from "lucide-react";
import { ProgressBar, NavigationButtons } from "./Instructions";
import { mockAssessmentData } from "../utils/assessmentData";

const TaskLetterConfusion = () => {
  const { responses, updateResponses, goToNextPage } = useApp();
  const { settings, speakText } = useSettings();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [answered, setAnswered] = useState(false);

  const tasks = mockAssessmentData.letterConfusionTasks;
  const currentTask = tasks[currentTaskIndex];
  const totalTasks = tasks.length;
  const taskProgress = Math.round(((currentTaskIndex + 1) / totalTasks) * 100);

  useEffect(() => {
    const text = `Letter Confusion Task ${
      currentTaskIndex + 1
    } of ${totalTasks}. ${currentTask.question}`;
    speakText(text);
  }, [currentTaskIndex, currentTask, totalTasks, speakText]);

  const handleSelect = (option) => {
    if (answered) return;

    setSelected(option.id);
    setAnswered(true);

    const isCorrect = option.correct === true;
    setFeedback({
      isCorrect,
      explanation: currentTask.explanation,
    });

    // Provide audio feedback
    if (isCorrect) {
      speakText("Correct! Well done.");
    } else {
      speakText("Incorrect. Try again next time.");
    }

    // Record response
    const response = {
      taskIndex: currentTaskIndex,
      selected: option.id,
      isCorrect,
      letter: option.letter,
    };
    updateResponses("letterConfusion", response);

    // Auto-advance after 2 seconds
    setTimeout(() => {
      if (currentTaskIndex < totalTasks - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
        setSelected(null);
        setFeedback(null);
        setAnswered(false);
      }
    }, 2000);
  };

  const handleNext = () => {
    if (currentTaskIndex === totalTasks - 1) {
      goToNextPage();
    } else {
      setCurrentTaskIndex(currentTaskIndex + 1);
      setSelected(null);
      setFeedback(null);
      setAnswered(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen p-6 flex flex-col"
      style={{
        backgroundColor: settings.backgroundColor,
        fontSize: `${settings.fontSize}px`,
        lineHeight: "1.8",
        letterSpacing: "0.05em",
      }}
    >
      {/* Progress */}
      <ProgressBar progress={taskProgress} label="Letter Confusion Task" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
        {/* Task Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 text-center"
        >
          <h2
            className="font-bold mb-4"
            style={{
              fontSize: `${settings.fontSize + 6}px`,
              color: "#333333",
            }}
          >
            Letter Recognition Test
          </h2>
          <p
            style={{
              color: "#666666",
              fontSize: `${settings.fontSize - 2}px`,
            }}
          >
            Task {currentTaskIndex + 1} of {totalTasks}
          </p>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTaskIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full mb-12 text-center"
          >
            <h3
              className="font-semibold mb-8"
              style={{
                fontSize: `${settings.fontSize + 2}px`,
                color: "#333333",
              }}
            >
              {currentTask.question}
            </h3>

            {/* Letter Options */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {currentTask.options.map((option, idx) => (
                <motion.button
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  disabled={answered}
                  whileHover={!answered ? { scale: 1.05 } : {}}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                  className={`p-8 rounded-lg border-3 transition-all font-bold focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 ${
                    selected === option.id
                      ? feedback?.isCorrect
                        ? "border-green-500 bg-green-50"
                        : "border-red-500 bg-red-50"
                      : "border-gray-300 hover:border-blue-400"
                  }`}
                  style={{
                    fontSize: `${settings.fontSize + 12}px`,
                    cursor: answered ? "default" : "pointer",
                    opacity: answered && selected !== option.id ? 0.5 : 1,
                  }}
                >
                  <span
                    className="font-serif"
                    style={{
                      letterSpacing: "0.1em",
                    }}
                  >
                    {option.letter}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`p-4 rounded-lg mb-8 flex items-center gap-3 ${
                    feedback.isCorrect ? "bg-green-50" : "bg-red-50"
                  }`}
                  style={{
                    borderLeft: `4px solid ${
                      feedback.isCorrect ? "#52C41A" : "#F5222D"
                    }`,
                  }}
                >
                  {feedback.isCorrect ? (
                    <CheckCircle color="#52C41A" size={24} />
                  ) : (
                    <AlertCircle color="#F5222D" size={24} />
                  )}
                  <p
                    style={{
                      color: "#333333",
                      fontSize: `${settings.fontSize - 2}px`,
                      textAlign: "left",
                    }}
                  >
                    {feedback.isCorrect ? "Correct! " : "Not quite. "}
                    {feedback.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <NavigationButtons
        onNext={handleNext}
        onPrevious={() => {}}
        nextDisabled={!answered}
        showPrevious={false}
        nextLabel={currentTaskIndex === totalTasks - 1 ? "Continue" : "Next"}
      />
    </motion.div>
  );
};

export default TaskLetterConfusion;
