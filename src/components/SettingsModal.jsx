import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "../context/SettingsContext";
import { X } from "lucide-react";

const SettingsModal = ({ isOpen, onClose }) => {
  const { settings, updateSettings, getFontClass } = useSettings();
  const [localSettings, setLocalSettings] = useState(settings);

  const fontOptions = [
    { id: "lexend", name: "Lexend Deca", className: "font-lexend" },
    {
      id: "opendyslexic",
      name: "OpenDyslexic",
      className: "font-opendyslexic",
    },
    { id: "verdana", name: "Verdana", className: "font-verdana" },
  ];

  const backgroundColors = [
    { id: "offwhite", label: "Off-white", color: "#FAFAFA" },
    { id: "cream", label: "Cream", color: "#FAF8F2" },
    { id: "sepia", label: "Sepia", color: "#FDF6E3" },
  ];

  const handleFontChange = (fontId) => {
    setLocalSettings({ ...localSettings, font: fontId });
    updateSettings({ font: fontId });
  };

  const handleFontSizeChange = (e) => {
    const size = parseInt(e.target.value);
    setLocalSettings({ ...localSettings, fontSize: size });
    updateSettings({ fontSize: size });
  };

  const handleBackgroundChange = (color) => {
    setLocalSettings({ ...localSettings, backgroundColor: color });
    updateSettings({ backgroundColor: color });
  };

  const handleAudioToggle = () => {
    const newAudio = !localSettings.audioEnabled;
    setLocalSettings({ ...localSettings, audioEnabled: newAudio });
    updateSettings({ audioEnabled: newAudio });
  };

  const handleContrastToggle = () => {
    const newContrast = !localSettings.contrastMode;
    setLocalSettings({ ...localSettings, contrastMode: newContrast });
    updateSettings({ contrastMode: newContrast });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${getFontClass()}`}
          >
            <div
              className="w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
              style={{ backgroundColor: localSettings.backgroundColor }}
            >
              {/* Header */}
              <div
                className="sticky top-0 flex items-center justify-between p-6 border-b"
                style={{
                  borderColor: "#E0E0E0",
                  backgroundColor: localSettings.backgroundColor,
                }}
              >
                <h2
                  className="text-2xl font-bold"
                  style={{
                    color: "#333333",
                    lineHeight: "1.8",
                    fontSize: `${localSettings.fontSize + 4}px`,
                  }}
                >
                  Accessibility Settings
                </h2>
                <button
                  onClick={onClose}
                  aria-label="Close settings"
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
                >
                  <X size={24} style={{ color: "#333333" }} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8">
                {/* Font Selection */}
                <div>
                  <h3
                    className="font-semibold mb-4"
                    style={{
                      color: "#333333",
                      lineHeight: "1.8",
                      fontSize: `${localSettings.fontSize}px`,
                      letterSpacing: "0.1em",
                    }}
                  >
                    Font Style
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {fontOptions.map((font) => (
                      <button
                        key={font.id}
                        onClick={() => handleFontChange(font.id)}
                        className={`p-4 rounded-lg border-2 transition-all focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 ${
                          localSettings.font === font.id
                            ? "border-dyslexia-primary bg-blue-50"
                            : "border-gray-200 hover:border-dyslexia-primary"
                        }`}
                        style={{
                          fontSize: `${localSettings.fontSize}px`,
                          lineHeight: "1.8",
                        }}
                      >
                        <span className={font.className}>{font.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Size */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3
                      className="font-semibold"
                      style={{
                        color: "#333333",
                        lineHeight: "1.8",
                        fontSize: `${localSettings.fontSize}px`,
                        letterSpacing: "0.1em",
                      }}
                    >
                      Font Size
                    </h3>
                    <span
                      style={{
                        color: "#4A90E2",
                        fontSize: `${localSettings.fontSize}px`,
                        fontWeight: "bold",
                      }}
                    >
                      {localSettings.fontSize}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min="14"
                    max="28"
                    value={localSettings.fontSize}
                    onChange={handleFontSizeChange}
                    aria-label="Font size slider"
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
                    style={{
                      accentColor: "#4A90E2",
                    }}
                  />
                  <div
                    className="text-sm text-gray-500 mt-2"
                    style={{
                      fontSize: `${localSettings.fontSize - 4}px`,
                    }}
                  >
                    Small (14px) — Large (28px)
                  </div>
                </div>

                {/* Background Colors */}
                <div>
                  <h3
                    className="font-semibold mb-4"
                    style={{
                      color: "#333333",
                      lineHeight: "1.8",
                      fontSize: `${localSettings.fontSize}px`,
                      letterSpacing: "0.1em",
                    }}
                  >
                    Background Theme
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {backgroundColors.map((bg) => (
                      <button
                        key={bg.id}
                        onClick={() => handleBackgroundChange(bg.color)}
                        aria-label={`Select ${bg.label} background`}
                        className={`p-6 rounded-lg border-3 transition-all focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 ${
                          localSettings.backgroundColor === bg.color
                            ? "border-dyslexia-primary"
                            : "border-gray-300"
                        }`}
                        style={{ backgroundColor: bg.color }}
                      >
                        <span
                          style={{
                            color: "#333333",
                            fontSize: `${localSettings.fontSize - 2}px`,
                            fontWeight:
                              localSettings.backgroundColor === bg.color
                                ? "bold"
                                : "normal",
                            lineHeight: "1.8",
                          }}
                        >
                          {bg.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Audio Toggle */}
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: "#F9F9F9" }}
                >
                  <label
                    className="flex items-center gap-4 cursor-pointer"
                    style={{
                      fontSize: `${localSettings.fontSize}px`,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={localSettings.audioEnabled}
                      onChange={handleAudioToggle}
                      aria-label="Toggle audio instructions"
                      className="w-6 h-6 rounded accent-dyslexia-primary cursor-pointer"
                      style={{
                        accentColor: "#4A90E2",
                      }}
                    />
                    <span
                      style={{
                        color: "#333333",
                        lineHeight: "1.8",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Enable audio instructions and narration
                    </span>
                  </label>
                </div>

                {/* Contrast Mode */}
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: "#F9F9F9" }}
                >
                  <label
                    className="flex items-center gap-4 cursor-pointer"
                    style={{
                      fontSize: `${localSettings.fontSize}px`,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={localSettings.contrastMode}
                      onChange={handleContrastToggle}
                      aria-label="Toggle high contrast mode"
                      className="w-6 h-6 rounded accent-dyslexia-primary cursor-pointer"
                      style={{
                        accentColor: "#4A90E2",
                      }}
                    />
                    <span
                      style={{
                        color: "#333333",
                        lineHeight: "1.8",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Enable high contrast mode (9:1 contrast ratio)
                    </span>
                  </label>
                </div>

                {/* Info */}
                <div
                  className="p-4 rounded-lg"
                  style={{
                    backgroundColor: "#F0F5FF",
                    border: "1px solid #4A90E2",
                  }}
                >
                  <p
                    style={{
                      color: "#333333",
                      lineHeight: "1.8",
                      fontSize: `${localSettings.fontSize - 2}px`,
                      letterSpacing: "0.05em",
                    }}
                  >
                    ℹ️ All settings are saved locally and will persist when you
                    return.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div
                className="p-6 border-t flex justify-end gap-4"
                style={{
                  borderColor: "#E0E0E0",
                  backgroundColor: localSettings.backgroundColor,
                }}
              >
                <button
                  onClick={onClose}
                  aria-label="Close settings modal"
                  className="px-6 py-3 bg-dyslexia-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
                  style={{
                    lineHeight: "1.8",
                    fontSize: `${localSettings.fontSize - 2}px`,
                  }}
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
