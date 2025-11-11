import React, { createContext, useContext, useState, useEffect } from "react";

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("dyslexiaSettings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // migrate older white background to cream to reduce glare
        if (parsed.backgroundColor === "#FAFAFA") {
          parsed.backgroundColor = "#faf8f2"; // cream hex fallback
        }
        return parsed;
      } catch (err) {
        // fallback to defaults if parsing fails
        console.warn("Failed to parse saved settings, using defaults.", err);
        return {
          font: "opendyslexic",
          fontSize: 18,
          backgroundColor: "#faf8f2",
          audioEnabled: true,
          contrastMode: false,
        };
      }
    }

    return {
      // Default to the locally-installed OpenDyslexic font when available
      font: "opendyslexic",
      fontSize: 18,
      // Use a soft cream background by default to reduce glare (not pure white)
      backgroundColor: "#faf8f2",
      audioEnabled: true,
      contrastMode: false,
    };
  });

  useEffect(() => {
    localStorage.setItem("dyslexiaSettings", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const getFontClass = () => {
    const fontMap = {
      lexend: "font-lexend",
      opendyslexic: "font-opendyslexic",
      verdana: "font-verdana",
    };
    return fontMap[settings.font] || "font-lexend";
  };

  const speakText = (text) => {
    if (!settings.audioEnabled || !window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        getFontClass,
        speakText,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
};
