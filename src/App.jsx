import React from "react";
import { useApp } from "./context/AppContext";
import { useSettings } from "./context/SettingsContext";
import { AnimatePresence } from "framer-motion";

import Welcome from "./components/Welcome";
import Instructions from "./components/Instructions";
import TaskWordRecognition from "./components/TaskWordRecognition";
import TaskLetterConfusion from "./components/TaskLetterConfusion";
import TaskVisualTracking from "./components/TaskVisualTracking";
import TaskPhonological from "./components/TaskPhonological";
import TaskSoundMatching from "./components/TaskSoundMatching";
import TaskSurvey from "./components/TaskSurvey";
import Results from "./components/Results";
import BreakScreen from "./components/BreakScreen";
import SettingsModal from "./components/SettingsModal";

const App = () => {
  const { currentPage, showSettings, setShowSettings } = useApp();
  const { settings, getFontClass } = useSettings();

  const renderPage = () => {
    switch (currentPage) {
      case "welcome":
        return <Welcome key="welcome" />;
      case "instructions":
        return <Instructions key="instructions" />;
      case "task-word-recognition":
        return <TaskWordRecognition key="task-word-recognition" />;
      case "break-1":
        return <BreakScreen key="break-1" breakNumber={1} />;
      case "task-letter-confusion":
        return <TaskLetterConfusion key="task-letter-confusion" />;
      case "break-2":
        return <BreakScreen key="break-2" breakNumber={2} />;
      case "task-visual-tracking":
        return <TaskVisualTracking key="task-visual-tracking" />;
      case "break-3":
        return <BreakScreen key="break-3" breakNumber={3} />;
      case "task-phonological":
        return <TaskPhonological key="task-phonological" />;
      case "break-4":
        return <BreakScreen key="break-4" breakNumber={4} />;
      case "task-sound-matching":
        return <TaskSoundMatching key="task-sound-matching" />;
      case "break-5":
        return <BreakScreen key="break-5" breakNumber={5} />;
      case "task-survey":
        return <TaskSurvey key="task-survey" />;
      case "results":
        return <Results key="results" />;
      default:
        return <Welcome key="welcome" />;
    }
  };

  return (
    <div
      className={`min-h-screen ${getFontClass()}`}
      style={{
        backgroundColor: settings.backgroundColor,
        color: "#333333",
        lineHeight: "1.8",
        letterSpacing: "0.05em",
      }}
    >
      {/* Debug overlay (temporary) to help with blank-screen debugging */}
      <div
        style={{
          position: "fixed",
          top: 12,
          left: 12,
          zIndex: 9999,
          background: "rgba(0,0,0,0.6)",
          color: "white",
          padding: "6px 10px",
          borderRadius: 6,
          fontSize: 12,
          pointerEvents: "none",
        }}
        aria-hidden
      >
        {`page: ${currentPage} | bg: ${settings.backgroundColor}`}
      </div>
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend+Deca:wght@400;500;600;700&family=OpenDyslexic:wght@400;700&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          font-family: inherit;
        }

        /* Prevent text selection for cleaner interaction */
        button, input[type="range"] {
          cursor: pointer;
          font-family: inherit;
          font-size: inherit;
        }

        /* Custom range slider styling */
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 0.75rem;
          border-radius: 0.5rem;
          background: #E0E0E0;
          outline: none;
          -webkit-slider-thumb-appearance: none;
          appearance: none;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 50%;
          background: #4A90E2;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        input[type="range"]::-moz-range-thumb {
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 50%;
          background: #4A90E2;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        /* Focus states */
        button:focus-visible,
        input:focus-visible {
          outline: 2px solid #4A90E2;
          outline-offset: 2px;
        }

        /* Text selection */
        ::selection {
          background-color: #4A90E2;
          color: white;
        }
      `}</style>

      {/* Main content */}
      <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
};

export default App;
