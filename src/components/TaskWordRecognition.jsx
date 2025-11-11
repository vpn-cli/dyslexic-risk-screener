import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { ProgressBar, NavigationButtons } from "./Instructions";
import { CheckCircle } from "lucide-react";

const TaskWordRecognition = () => {
  const { goToNextPage, goToPreviousPage, progress, updateResponses } =
    useApp();
  const { settings, getFontClass, speakText } = useSettings();
  const [selectedWord, setSelectedWord] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const wordPairs = [
    {
      id: 1,
      correct: "friend",
      incorrect: "freind",
      question: "Which word looks correct?",
    },
    {
      id: 2,
      correct: "receive",
      incorrect: "recieve",
      question: "Which word looks correct?",
    },
    {
      id: 3,
      correct: "believe",
      incorrect: "beleive",
      question: "Which word looks correct?",
    },
  ];

  const currentPair = wordPairs[0];

  useEffect(() => {
    speakText(
      `Which word looks correct: ${currentPair.correct} or ${currentPair.incorrect}?`
    );
  }, []);

  const handleWordSelection = (word) => {
    setSelectedWord(word);
    setShowFeedback(true);
    const isCorrect = word === currentPair.correct;

    updateResponses("wordRecognition", {
      selected: word,
      correct: currentPair.correct,
      isCorrect,
    });

    if (settings.audioEnabled) {
      speakText(
        isCorrect
          ? "Great! That looks correct."
          : "That does not look quite right. The correct word is " +
              currentPair.correct
      );
    }

    setTimeout(() => {
      goToNextPage();
    }, 2000);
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
        <div className="max-w-2xl w-full text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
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
              Word Recognition
            </h2>
            <p
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
              }}
            >
              {currentPair.question}
            </p>
          </motion.div>

          {/* Word Pairs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          >
            {[currentPair.correct, currentPair.incorrect].map((word, index) => (
              <motion.button
                key={index}
                onClick={() => handleWordSelection(word)}
                disabled={showFeedback}
                whileHover={!showFeedback ? { scale: 1.05 } : {}}
                whileTap={!showFeedback ? { scale: 0.98 } : {}}
                className={`p-8 rounded-xl border-3 transition-all focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 ${
                  showFeedback && selectedWord === word
                    ? "border-dyslexia-success bg-opacity-10"
                    : "border-dyslexia-primary hover:border-opacity-70"
                }`}
                style={{
                  backgroundColor:
                    showFeedback && selectedWord === word
                      ? "#F0FFF4"
                      : settings.backgroundColor,
                  borderColor:
                    showFeedback && selectedWord === word
                      ? "#52C41A"
                      : "#4A90E2",
                }}
                aria-label={`Select word: ${word}`}
              >
                <div
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{
                    color:
                      showFeedback && selectedWord === word
                        ? "#52C41A"
                        : "#333333",
                    lineHeight: "1.8",
                    letterSpacing: "0.2em",
                    fontSize: `${settings.fontSize + 12}px`,
                  }}
                >
                  {word}
                </div>
                {showFeedback && selectedWord === word && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle
                      size={32}
                      style={{ color: "#52C41A", margin: "0 auto" }}
                    />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Feedback Message */}
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg"
              style={{
                color:
                  selectedWord === currentPair.correct ? "#52C41A" : "#F5222D",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
              }}
            >
              {selectedWord === currentPair.correct
                ? "✓ Excellent! Moving to the next task..."
                : "✗ Not quite right. Moving on..."}
            </motion.div>
          )}
        </div>
      </div>

      {!showFeedback && (
        <NavigationButtons onNext={goToNextPage} onPrev={goToPreviousPage} />
      )}
    </motion.div>
  );
};

export default TaskWordRecognition;
