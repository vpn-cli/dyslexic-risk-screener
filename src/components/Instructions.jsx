import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { Volume2, BookOpen, ArrowRight } from "lucide-react";

const Instructions = () => {
  const { goToNextPage, goToPreviousPage, progress } = useApp();
  const { settings, speakText, getFontClass } = useSettings();

  useEffect(() => {
    speakText(
      "In this comprehensive assessment, you will complete five interactive tasks to identify your reading patterns. " +
        "First, you will match correct word spellings. Then you will identify confusing letters. " +
        "Next, you will test your visual tracking with sequence scanning. " +
        "After that, you will explore phonological awareness through sound patterns. " +
        "Finally, you will match letter sounds. " +
        "Each task takes about one to two minutes. You can take a break between tasks. Let's begin!"
    );
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen flex flex-col ${getFontClass()}`}
      style={{ backgroundColor: settings.backgroundColor }}
    >
      {/* Progress Bar */}
      <ProgressBar progress={progress} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                letterSpacing: "0.2em",
              }}
            >
              How It Works
            </h2>
            <div className="h-1 w-16 bg-dyslexia-primary rounded-full" />
          </motion.div>

          {/* Task Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6 mb-8"
          >
            {/* Task 1 */}
            <div
              className="p-6 rounded-lg flex gap-4"
              style={{
                backgroundColor: "#F0F5FF",
                border: "2px solid #E0E0E0",
              }}
            >
              <div
                className="text-2xl font-bold w-8 flex-shrink-0 text-center"
                style={{ color: "#4A90E2", lineHeight: "1.8" }}
              >
                1
              </div>
              <div>
                <h3
                  className="font-semibold mb-2"
                  style={{
                    color: "#333333",
                    lineHeight: "1.8",
                    letterSpacing: "0.1em",
                    fontSize: `${settings.fontSize}px`,
                  }}
                >
                  Word Recognition
                </h3>
                <p
                  style={{
                    color: "#555555",
                    lineHeight: "1.8",
                    letterSpacing: "0.05em",
                    fontSize: `${settings.fontSize - 2}px`,
                  }}
                >
                  You will see pairs of similar words. Select the one that looks
                  correct to you.
                </p>
              </div>
            </div>

            {/* Task 2 */}
            <div
              className="p-6 rounded-lg flex gap-4"
              style={{
                backgroundColor: "#FFF7E6",
                border: "2px solid #E0E0E0",
              }}
            >
              <div
                className="text-2xl font-bold w-8 flex-shrink-0 text-center"
                style={{ color: "#FF9C00", lineHeight: "1.8" }}
              >
                2
              </div>
              <div>
                <h3
                  className="font-semibold mb-2"
                  style={{
                    color: "#333333",
                    lineHeight: "1.8",
                    letterSpacing: "0.1em",
                    fontSize: `${settings.fontSize}px`,
                  }}
                >
                  Sound to Letter Matching
                </h3>
                <p
                  style={{
                    color: "#555555",
                    lineHeight: "1.8",
                    letterSpacing: "0.05em",
                    fontSize: `${settings.fontSize - 2}px`,
                  }}
                >
                  Listen to a sound and select the matching letter combination.
                </p>
              </div>
            </div>

            {/* Task 3 */}
            <div
              className="p-6 rounded-lg flex gap-4"
              style={{
                backgroundColor: "#F0FFF4",
                border: "2px solid #E0E0E0",
              }}
            >
              <div
                className="text-2xl font-bold w-8 flex-shrink-0 text-center"
                style={{ color: "#52C41A", lineHeight: "1.8" }}
              >
                3
              </div>
              <div>
                <h3
                  className="font-semibold mb-2"
                  style={{
                    color: "#333333",
                    lineHeight: "1.8",
                    letterSpacing: "0.1em",
                    fontSize: `${settings.fontSize}px`,
                  }}
                >
                  Reading Preferences
                </h3>
                <p
                  style={{
                    color: "#555555",
                    lineHeight: "1.8",
                    letterSpacing: "0.05em",
                    fontSize: `${settings.fontSize - 2}px`,
                  }}
                >
                  Tell us about your reading preferences with a few short
                  statements.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="p-6 rounded-lg mb-8"
            style={{ backgroundColor: "#F9F9F9", border: "1px solid #E0E0E0" }}
          >
            <h3
              className="font-semibold mb-3"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
              }}
            >
              💡 Tips:
            </h3>
            <ul
              className="space-y-2 list-none"
              style={{
                color: "#555555",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize - 2}px`,
              }}
            >
              <li>• Take your time with each task</li>
              <li>• There are no right or wrong answers</li>
              <li>• You can rest between tasks</li>
              <li>• All settings are customizable anytime</li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Navigation */}
      <NavigationButtons onNext={goToNextPage} onPrev={goToPreviousPage} />
    </motion.div>
  );
};

const ProgressBar = ({ progress }) => {
  return (
    <div className="w-full h-2 bg-gray-200 relative">
      <motion.div
        className="h-full bg-gradient-to-r from-dyslexia-primary to-blue-400"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};

const NavigationButtons = ({ onNext, onPrev }) => {
  const { getFontClass, settings } = useSettings();

  return (
    <div
      className={`px-4 md:px-8 py-6 flex justify-between gap-4 ${getFontClass()}`}
      style={{ backgroundColor: "#FAFAFA", borderTop: "1px solid #E0E0E0" }}
    >
      <button
        onClick={onPrev}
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
        onClick={onNext}
        aria-label="Go to next page"
        className="px-6 py-3 bg-dyslexia-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 flex items-center gap-2"
        style={{
          lineHeight: "1.8",
          fontSize: `${settings.fontSize - 2}px`,
        }}
      >
        Next <ArrowRight size={18} />
      </button>
    </div>
  );
};

export { ProgressBar, NavigationButtons };
export default Instructions;
