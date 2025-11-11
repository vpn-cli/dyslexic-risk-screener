import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { ProgressBar, NavigationButtons } from "./Instructions";
import { Coffee, Heart } from "lucide-react";

const BreakScreen = ({ breakNumber }) => {
  const { goToNextPage, goToPreviousPage, progress } = useApp();
  const { settings, getFontClass, speakText } = useSettings();

  useEffect(() => {
    speakText(
      "Take a moment to rest your eyes. When you are ready, continue to the next task."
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
      <ProgressBar progress={progress} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
        <div className="max-w-2xl w-full text-center">
          {/* Animated Icons */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mb-8 text-6xl"
          >
            <span>☕</span>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                letterSpacing: "0.2em",
                fontSize: `${settings.fontSize + 6}px`,
              }}
            >
              Take a Break
            </h2>
            <div className="h-1 w-24 bg-dyslexia-primary rounded-full mx-auto" />
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-12 space-y-4"
          >
            <p
              className="text-xl"
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
                letterSpacing: "0.05em",
              }}
            >
              Great job! You've completed {breakNumber} task
              {breakNumber > 1 ? "s" : ""}.
            </p>
            <p
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
                letterSpacing: "0.05em",
              }}
            >
              Rest your eyes for a moment. You can:
            </p>
            <ul
              className="space-y-2 text-lg"
              style={{
                color: "#555555",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize - 2}px`,
              }}
            >
              <li>💧 Take a sip of water</li>
              <li>👁️ Look away from the screen</li>
              <li>🌬️ Stretch and breathe</li>
              <li>😊 You're doing great!</li>
            </ul>
          </motion.div>

          {/* Heart Icon */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-8 text-5xl"
          >
            <Heart size={48} style={{ color: "#E91E63", margin: "0 auto" }} />
          </motion.div>

          {/* Continue Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{
              color: "#4A90E2",
              lineHeight: "1.8",
              fontSize: `${settings.fontSize}px`,
              fontWeight: 500,
            }}
          >
            When ready, click Continue below.
          </motion.p>
        </div>
      </div>

      <NavigationButtons onNext={goToNextPage} onPrev={goToPreviousPage} />
    </motion.div>
  );
};

export default BreakScreen;
