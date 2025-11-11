import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { CheckCircle, AlertCircle } from "lucide-react";
import { ProgressBar, NavigationButtons } from "./Instructions";
import { mockAssessmentData } from "../utils/assessmentData";

const TaskVisualTracking = () => {
  const { responses, updateResponses, goToNextPage } = useApp();
  const { settings, speakText } = useSettings();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [answered, setAnswered] = useState(false);

  const tasks = mockAssessmentData.visualTrackingTasks;
  const currentTask = tasks[currentTaskIndex];
  const totalTasks = tasks.length;
  const taskProgress = Math.round(((currentTaskIndex + 1) / totalTasks) * 100);

  useEffect(() => {
    const text = `Visual Tracking Task ${
      currentTaskIndex + 1
    } of ${totalTasks}. ${currentTask.question}`;
    speakText(text);
  }, [currentTaskIndex, currentTask, totalTasks, speakText]);

  const handleSelect = (index) => {
    if (answered) return;

    const option = currentTask.options[index];
    setSelected(index);
    setAnswered(true);

    const isCorrect = option.correct === true;
    setFeedback({
      isCorrect,
      explanation: currentTask.explanation,
    });

    // Provide audio feedback
    if (isCorrect) {
      speakText("Correct! You have good visual tracking skills.");
    } else {
      speakText("Not quite. Let's try the next one.");
    }

    updateResponses("visualTracking", {
      taskIndex: currentTaskIndex,
      selected: index,
      isCorrect,
      answer: option.label || option.count,
    });

    setTimeout(() => {
      if (currentTaskIndex < totalTasks - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
        setSelected(null);
        setFeedback(null);
        setAnswered(false);
      }
    }, 2500);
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
      <ProgressBar progress={taskProgress} label="Visual Tracking Task" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full">
        {/* Task Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 text-center w-full"
        >
          <h2
            className="font-bold mb-4"
            style={{
              fontSize: `${settings.fontSize + 6}px`,
              color: "#333333",
            }}
          >
            Visual Tracking Test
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
            className="w-full mb-12"
          >
            <h3
              className="font-semibold mb-8 text-center"
              style={{
                fontSize: `${settings.fontSize + 2}px`,
                color: "#333333",
              }}
            >
              {currentTask.question}
            </h3>

            {/* Stimulus Display */}
            {currentTask.sequence && (
              <div
                className="p-8 rounded-lg mb-8 bg-gray-100 text-center"
                style={{
                  fontSize: `${settings.fontSize + 4}px`,
                  fontFamily: "monospace",
                  letterSpacing: "0.5em",
                  lineHeight: "2",
                }}
              >
                {currentTask.sequence.split(" ").map((letter, idx) => (
                  <span
                    key={idx}
                    style={{
                      marginRight: "0.5em",
                      fontWeight: "bold",
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            )}

            {currentTask.text && (
              <div
                className="p-8 rounded-lg mb-8 bg-gray-100"
                style={{
                  fontSize: `${settings.fontSize}px`,
                }}
              >
                <p style={{ color: "#333333", textAlign: "center" }}>
                  {currentTask.text}
                </p>
              </div>
            )}

            {/* Answer Options */}
            <div className="space-y-4 mb-8">
              {currentTask.options.map((option, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={answered}
                  whileHover={!answered ? { scale: 1.02 } : {}}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left font-semibold focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 ${
                    selected === idx
                      ? option.correct
                        ? "border-green-500 bg-green-50"
                        : "border-red-500 bg-red-50"
                      : "border-gray-300 hover:border-blue-400"
                  }`}
                  style={{
                    fontSize: `${settings.fontSize}px`,
                    cursor: answered ? "default" : "pointer",
                    opacity: answered && selected !== idx ? 0.5 : 1,
                  }}
                >
                  <span style={{ color: "#333333" }}>
                    {option.label || option.count}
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
                  className={`p-4 rounded-lg flex items-center gap-3 ${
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

export default TaskVisualTracking;
