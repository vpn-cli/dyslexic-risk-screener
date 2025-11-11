import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { ProgressBar, NavigationButtons } from "./Instructions";
import { mockAssessmentData } from "../utils/assessmentData";

const TaskSurvey = () => {
  const { goToNextPage, goToPreviousPage, progress, updateResponses } =
    useApp();
  const { settings, getFontClass, speakText } = useSettings();
  const [responses, setResponses] = useState({});

  // Use survey questions from assessmentData
  const surveyQuestions = mockAssessmentData.surveyQuestions;

  useEffect(() => {
    speakText(
      "Tell us about your reading preferences by responding to each statement."
    );
  }, []);

  const handleResponse = (questionId, value) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNext = () => {
    updateResponses("survey", responses);
    goToNextPage();
  };

  const emojiLevel = (value) => {
    if (value < 2) return "😄";
    if (value < 4) return "😐";
    return "😟";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen flex flex-col ${getFontClass()}`}
      style={{ backgroundColor: settings.backgroundColor }}
    >
      <ProgressBar progress={progress} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 text-center"
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                letterSpacing: "0.2em",
                fontSize: `${settings.fontSize + 4}px`,
              }}
            >
              Reading Preferences
            </h2>
            <p
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
              }}
            >
              Please respond to each statement by moving the slider.
            </p>
          </motion.div>

          {/* Survey Questions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6 mb-8"
          >
            {surveyQuestions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: "#F9F9F9",
                  border: "2px solid #E0E0E0",
                }}
              >
                {/* Question Text */}
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-2xl">{question.emoji}</span>
                  <p
                    style={{
                      color: "#333333",
                      lineHeight: "1.8",
                      fontSize: `${settings.fontSize}px`,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {question.text}
                  </p>
                </div>

                {/* Slider */}
                <div className="space-y-3">
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={responses[question.id] || 3}
                    onChange={(e) =>
                      handleResponse(question.id, parseInt(e.target.value, 10))
                    }
                    aria-label={question.text}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
                    style={{
                      background: `linear-gradient(to right, #52C41A 0%, #FAAD14 50%, #F5222D 100%)`,
                      accentColor: "#4A90E2",
                    }}
                  />
                  <div className="flex justify-between items-center">
                    <span
                      style={{
                        color: "#999999",
                        fontSize: `${settings.fontSize - 4}px`,
                        lineHeight: "1.8",
                      }}
                    >
                      Strongly Disagree
                    </span>
                    <span
                      style={{
                        color: "#333333",
                        fontSize: `${settings.fontSize + 2}px`,
                        lineHeight: "1.8",
                      }}
                    >
                      {emojiLevel(responses[question.id] || 2.5)}
                    </span>
                    <span
                      style={{
                        color: "#999999",
                        fontSize: `${settings.fontSize - 4}px`,
                        lineHeight: "1.8",
                      }}
                    >
                      Strongly Agree
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div
        className={`px-4 md:px-8 py-6 flex justify-between gap-4 ${getFontClass()}`}
        style={{ backgroundColor: "#FAFAFA", borderTop: "1px solid #E0E0E0" }}
      >
        <button
          onClick={goToPreviousPage}
          aria-label="Go to previous page"
          className="px-6 py-3 border-2 border-dyslexia-primary text-dyslexia-primary rounded-lg font-semibold hover:bg-dyslexia-primary hover:text-white transition-colors focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
          style={{
            lineHeight: "1.8",
            fontSize: `${settings.fontSize - 2}px`,
          }}
        >
          ← Back
        </button>
        <button
          onClick={handleNext}
          aria-label="Complete survey and view results"
          className="px-6 py-3 bg-dyslexia-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
          style={{
            lineHeight: "1.8",
            fontSize: `${settings.fontSize - 2}px`,
          }}
        >
          See Results →
        </button>
      </div>
    </motion.div>
  );
};

export default TaskSurvey;
