import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { ProgressBar, NavigationButtons } from "./Instructions";
import { Volume2, CheckCircle } from "lucide-react";

const TaskSoundMatching = () => {
  const { goToNextPage, goToPreviousPage, progress, updateResponses } =
    useApp();
  const { settings, getFontClass, speakText } = useSettings();
  const [selectedSound, setSelectedSound] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const soundTasks = [
    {
      id: 1,
      sound: "ch",
      soundFile: "You hear the 'ch' sound like in 'choice'",
      options: ["CH", "SH", "TH"],
      correct: "CH",
    },
    {
      id: 2,
      sound: "sh",
      soundFile: "You hear the 'sh' sound like in 'share'",
      options: ["CH", "SH", "TH"],
      correct: "SH",
    },
    {
      id: 3,
      sound: "th",
      soundFile: "You hear the 'th' sound like in 'think'",
      options: ["CH", "SH", "TH"],
      correct: "TH",
    },
  ];

  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const currentTask = soundTasks[currentTaskIndex];

  useEffect(() => {
    speakText(currentTask.soundFile);
  }, [currentTaskIndex]);

  const playSound = () => {
    setIsPlayingAudio(true);
    if (settings.audioEnabled) {
      speakText(currentTask.soundFile);
    }
    setTimeout(() => setIsPlayingAudio(false), 2000);
  };

  const handleSoundSelection = (option) => {
    setSelectedSound(option);
    setShowFeedback(true);
    const isCorrect = option === currentTask.correct;

    // Merge responses per task index
    updateResponses("soundMatching", {
      taskIndex: currentTaskIndex,
      selected: option,
      correct: currentTask.correct,
      isCorrect,
    });

    if (settings.audioEnabled) {
      speakText(
        isCorrect
          ? "Correct! That matches the sound."
          : "Not quite. The correct answer is " + currentTask.correct
      );
    }

    setTimeout(() => {
      if (currentTaskIndex < soundTasks.length - 1) {
        setCurrentTaskIndex(currentTaskIndex + 1);
        setSelectedSound(null);
        setShowFeedback(false);
      } else {
        goToNextPage();
      }
    }, 1200);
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
              Sound to Letter Matching
            </h2>
            <p
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
              }}
            >
              Listen to the sound and select the matching letters.
            </p>
          </motion.div>

          {/* Audio Button */}
          <motion.button
            onClick={playSound}
            disabled={showFeedback}
            whileHover={!showFeedback ? { scale: 1.1 } : {}}
            whileTap={!showFeedback ? { scale: 0.95 } : {}}
            className="mb-8 px-8 py-4 bg-dyslexia-primary text-white rounded-full flex items-center gap-3 mx-auto hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
            style={{
              lineHeight: "1.8",
              fontSize: `${settings.fontSize}px`,
            }}
            aria-label="Play audio"
          >
            <Volume2 size={24} />
            {isPlayingAudio ? "Playing..." : "Play Sound"}
          </motion.button>

          {/* Sound Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {currentTask.options.map((option, index) => (
              <motion.button
                key={index}
                onClick={() => handleSoundSelection(option)}
                disabled={showFeedback}
                whileHover={!showFeedback ? { scale: 1.08 } : {}}
                whileTap={!showFeedback ? { scale: 0.95 } : {}}
                className={`p-8 rounded-2xl border-3 transition-all focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 ${
                  showFeedback && selectedSound === option
                    ? "border-dyslexia-success bg-opacity-10"
                    : "border-dyslexia-primary hover:border-opacity-70"
                }`}
                style={{
                  backgroundColor:
                    showFeedback && selectedSound === option
                      ? "#F0FFF4"
                      : settings.backgroundColor,
                  borderColor:
                    showFeedback && selectedSound === option
                      ? "#52C41A"
                      : "#4A90E2",
                }}
                aria-label={`Select letter combination: ${option}`}
              >
                <div
                  className="text-5xl md:text-6xl font-bold"
                  style={{
                    color:
                      showFeedback && selectedSound === option
                        ? "#52C41A"
                        : "#4A90E2",
                    lineHeight: "1.8",
                    letterSpacing: "0.3em",
                    fontSize: `${settings.fontSize + 16}px`,
                  }}
                >
                  {option}
                </div>
                {showFeedback && selectedSound === option && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="mt-4"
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

          {/* Feedback */}
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg"
              style={{
                color:
                  selectedSound === currentTask.correct ? "#52C41A" : "#F5222D",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
              }}
            >
              {selectedSound === currentTask.correct
                ? "✓ Great! Moving to the next task..."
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

export default TaskSoundMatching;
