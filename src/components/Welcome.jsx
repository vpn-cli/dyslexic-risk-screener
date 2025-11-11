import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { Volume2, Settings as SettingsIcon } from "lucide-react";

const Welcome = () => {
  const { goToNextPage, setShowSettings } = useApp();
  const { settings, speakText, getFontClass } = useSettings();

  useEffect(() => {
    speakText(
      "Welcome to Reading Style Check. This is an exploratory assessment, not an evaluation."
    );
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen flex flex-col items-center justify-center px-4 md:px-8 ${getFontClass()}`}
      style={{ backgroundColor: settings.backgroundColor }}
    >
      <div className="max-w-2xl w-full text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 md:mb-12"
        >
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              color: "#333333",
              lineHeight: "1.8",
              letterSpacing: "0.3em",
            }}
          >
            Reading Style Check
          </h1>
          <div className="h-1 w-24 bg-dyslexia-primary rounded-full mx-auto mb-8" />
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <p
            className="text-lg md:text-xl mb-6 leading-relaxed"
            style={{
              color: "#333333",
              lineHeight: "1.8",
              letterSpacing: "0.1em",
            }}
          >
            This is not a test to measure your reading ability. Instead, it's an
            exploration of how you prefer to read and process information. Your
            responses help us understand your unique reading style so we can
            suggest tools and settings that work best for you.
          </p>
          <p
            className="text-base md:text-lg"
            style={{
              color: "#666666",
              lineHeight: "1.8",
              letterSpacing: "0.1em",
            }}
          >
            There are no right or wrong answers. We just want to learn about
            you.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={goToNextPage}
            aria-label="Start the assessment"
            className="px-8 py-4 bg-dyslexia-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
            style={{
              lineHeight: "1.8",
              letterSpacing: "0.1em",
            }}
          >
            Start Test
          </button>
          <button
            onClick={() => setShowSettings(true)}
            aria-label="Open accessibility settings"
            className="px-8 py-4 border-2 border-dyslexia-primary text-dyslexia-primary rounded-lg font-semibold hover:bg-dyslexia-primary hover:text-white transition-colors focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 flex items-center gap-2"
            style={{
              lineHeight: "1.8",
              letterSpacing: "0.1em",
            }}
          >
            <SettingsIcon size={20} />
            Settings
          </button>
        </motion.div>

        {/* Audio toggle hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-2"
        >
          <Volume2 size={18} style={{ color: "#666666" }} />
          <span
            className="text-sm"
            style={{
              color: "#666666",
              lineHeight: "1.8",
            }}
          >
            Audio instructions {settings.audioEnabled ? "enabled" : "disabled"}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Welcome;
