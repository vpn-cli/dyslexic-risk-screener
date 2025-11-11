import React, { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useSettings } from "../context/SettingsContext";
import { ProgressBar } from "./Instructions";
import { TrendingUp, Lightbulb, AlertTriangle } from "lucide-react";
import {
  calculateDyslexiaRiskProfile,
  generatePersonalizedRecommendations,
  generateClinicalSummary,
} from "../utils/assessmentData";

const Results = () => {
  const { responses, resetAssessment } = useApp();
  const { settings, getFontClass, speakText } = useSettings();

  // Calculate comprehensive dyslexia risk profile
  const riskProfile = useMemo(() => {
    return calculateDyslexiaRiskProfile(responses);
  }, [responses]);

  // Generate personalized recommendations
  const personalizedRecs = useMemo(() => {
    return generatePersonalizedRecommendations(riskProfile);
  }, [riskProfile]);

  // Generate clinical summary
  const clinicalSummary = useMemo(() => {
    return generateClinicalSummary(riskProfile, responses);
  }, [riskProfile, responses]);

  useEffect(() => {
    const summaryText = `Your dyslexia risk assessment is ${riskProfile.dyslexiaLikelihood}. ${riskProfile.likelihood_description}`;
    speakText(summaryText);
  }, [riskProfile, speakText]);

  const calculatePreferences = () => {
    const surveyData = responses.survey || {};

    // Survey uses question IDs (1, 2, 3, 4, 5)
    // Question 1: Reading speed
    // Question 2: Audio preference
    // Question 3: Font size preference
    // Question 4: Letter confusion
    // Question 5: Reading endurance

    const audioPreference = surveyData[2] || 2.5; // Q2: Listen preference
    const slowReading = surveyData[1] || 2.5; // Q1: Read slower
    const largeTextPref = surveyData[3] || 2.5; // Q3: Large text easier
    const letterConfusion = surveyData[4] || 2.5; // Q4: Letter distinction
    const readingEndurance = surveyData[5] || 2.5; // Q5: Long reading periods

    // Calculate accuracy from task responses
    let wordRecognitionScore = 2.5;
    let letterConfusionScore = 2.5;
    let visualTrackingScore = 2.5;
    let phonologicalScore = 2.5;
    let soundMatchingScore = 2.5;

    // Word Recognition: was task correct?
    if (responses.wordRecognition?.isCorrect) {
      wordRecognitionScore = 4.5; // High score
    } else if (responses.wordRecognition?.isCorrect === false) {
      wordRecognitionScore = 1.5; // Low score
    }

    // Letter Confusion: check all attempts, calculate average
    if (responses.letterConfusion) {
      const isCorrect = responses.letterConfusion.isCorrect;
      letterConfusionScore = isCorrect ? 4.5 : 1.5;
    }

    // Visual Tracking: check if correct
    if (responses.visualTracking) {
      const isCorrect = responses.visualTracking.isCorrect;
      visualTrackingScore = isCorrect ? 4.5 : 1.5;
    }

    // Phonological Awareness: check if correct
    if (responses.phonological) {
      const isCorrect = responses.phonological.isCorrect;
      phonologicalScore = isCorrect ? 4.5 : 1.5;
    }

    // Sound Matching: check if correct
    if (responses.soundMatching?.isCorrect) {
      soundMatchingScore = 4.5;
    } else if (responses.soundMatching?.isCorrect === false) {
      soundMatchingScore = 1.5;
    }

    return {
      audio: audioPreference,
      speed: slowReading,
      fontSize: largeTextPref,
      perception: letterConfusion,
      endurance: readingEndurance,
      wordRecognition: wordRecognitionScore,
      letterConfusion: letterConfusionScore,
      visualTracking: visualTrackingScore,
      phonological: phonologicalScore,
      soundMatching: soundMatchingScore,
    };
  };

  const prefs = calculatePreferences();

  const getStressLevel = (value) => {
    if (value < 1.5)
      return { color: "#52C41A", label: "Low Stress", width: 30 };
    if (value < 3)
      return { color: "#FAAD14", label: "Moderate Stress", width: 60 };
    return { color: "#F5222D", label: "High Stress", width: 90 };
  };

  // Map risk profile to display-friendly format
  const displayRiskLevel = () => {
    const likelihood = riskProfile.overallRisk || 0;
    if (likelihood < 25)
      return { label: "Low Risk", color: "#52C41A", bg: "#F6FFED" };
    if (likelihood < 50)
      return { label: "Mild Risk", color: "#FAAD14", bg: "#FFFBE6" };
    if (likelihood < 75)
      return { label: "Moderate Risk", color: "#FA8C16", bg: "#FFF7E6" };
    return { label: "High Risk", color: "#F5222D", bg: "#FFF1F0" };
  };

  const riskDisplay = displayRiskLevel();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className={`min-h-screen flex flex-col ${getFontClass()}`}
      style={{ backgroundColor: settings.backgroundColor }}
    >
      <ProgressBar progress={100} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
        <div className="max-w-3xl w-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingUp size={32} style={{ color: "#4A90E2" }} />
              <h1
                className="text-3xl md:text-4xl font-bold"
                style={{
                  color: "#333333",
                  lineHeight: "1.8",
                  letterSpacing: "0.2em",
                  fontSize: `${settings.fontSize + 4}px`,
                }}
              >
                Your Results
              </h1>
            </div>
            <div className="h-1 w-24 bg-dyslexia-primary rounded-full mx-auto" />
          </motion.div>

          {/* Dyslexia Risk Assessment Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-xl mb-8"
            style={{
              backgroundColor: riskDisplay.bg,
              border: `3px solid ${riskDisplay.color}`,
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={28} style={{ color: riskDisplay.color }} />
              <h2
                className="font-bold"
                style={{
                  color: riskDisplay.color,
                  lineHeight: "1.8",
                  fontSize: `${settings.fontSize + 3}px`,
                }}
              >
                {riskDisplay.label}
              </h2>
            </div>
            <p
              style={{
                color: "#333333",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize}px`,
                letterSpacing: "0.05em",
                marginBottom: "12px",
              }}
            >
              <strong>Overall Dyslexia Likelihood:</strong>{" "}
              {riskProfile.overallRisk.toFixed(0)}% -{" "}
              {riskProfile.likelihood_description}
            </p>
            <p
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize - 1}px`,
              }}
            >
              <strong>Assessment Note:</strong> This assessment is based on
              research by Shaywitz (2003), DSM-5 criteria, and visual dyslexia
              patterns (Rello & Baeza-Yates, 2013). Results should not replace
              professional diagnosis.
            </p>
          </motion.div>

          {/* Risk Factors Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mb-8"
          >
            <h3
              className="font-semibold mb-4"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 2}px`,
              }}
            >
              📋 Risk Factor Analysis
            </h3>
            <div className="space-y-3">
              {riskProfile.riskFactors &&
                Array.isArray(riskProfile.riskFactors) &&
                riskProfile.riskFactors.map((factor, index) => {
                  const value = factor.score || 50;
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-lg"
                      style={{ backgroundColor: "#F9F9F9" }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span
                          style={{
                            color: "#333333",
                            lineHeight: "1.8",
                            fontSize: `${settings.fontSize}px`,
                            fontWeight: 500,
                          }}
                        >
                          {factor.name || "Unknown Factor"}
                        </span>
                        <span
                          style={{
                            color:
                              value > 70
                                ? "#F5222D"
                                : value > 40
                                ? "#FAAD14"
                                : "#52C41A",
                            fontSize: `${settings.fontSize - 1}px`,
                            fontWeight: "bold",
                          }}
                        >
                          {value}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ duration: 0.6 }}
                          style={{
                            height: "100%",
                            backgroundColor:
                              value > 70
                                ? "#F5222D"
                                : value > 40
                                ? "#FAAD14"
                                : "#52C41A",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </motion.div>

          {/* Preference Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6 mb-8"
          >
            <h3
              className="font-semibold mb-4"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 2}px`,
              }}
            >
              📊 Survey Responses
            </h3>
            {[
              { label: "Audio Preference", value: prefs.audio },
              { label: "Reading Speed", value: prefs.speed },
              { label: "Font Size Preference", value: prefs.fontSize },
              { label: "Letter Perception", value: prefs.perception },
              { label: "Reading Endurance", value: prefs.endurance },
            ].map((metric, index) => (
              <div
                key={index}
                className="p-4 rounded-lg"
                style={{ backgroundColor: "#F9F9F9" }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span
                    style={{
                      color: "#333333",
                      lineHeight: "1.8",
                      fontSize: `${settings.fontSize}px`,
                      fontWeight: 500,
                    }}
                  >
                    {metric.label}
                  </span>
                  <span
                    style={{
                      color: "#999999",
                      fontSize: `${settings.fontSize - 2}px`,
                    }}
                  >
                    {metric.value.toFixed(1)}/5
                  </span>
                </div>
                <div className="h-3 bg-gray-300 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(metric.value / 5) * 100}%` }}
                    transition={{ duration: 0.6 }}
                    style={{
                      height: "100%",
                      backgroundColor: getStressLevel(metric.value).color,
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Task Performance Scores */}
            <h3
              className="font-semibold mt-8 mb-4"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 2}px`,
              }}
            >
              🎯 Task Performance
            </h3>
            {[
              { label: "Word Recognition", value: prefs.wordRecognition },
              { label: "Letter Confusion", value: prefs.letterConfusion },
              { label: "Visual Tracking", value: prefs.visualTracking },
              { label: "Phonological Awareness", value: prefs.phonological },
              { label: "Sound Matching", value: prefs.soundMatching },
            ].map((metric, index) => (
              <div
                key={index}
                className="p-4 rounded-lg"
                style={{ backgroundColor: "#F9F9F9" }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span
                    style={{
                      color: "#333333",
                      lineHeight: "1.8",
                      fontSize: `${settings.fontSize}px`,
                      fontWeight: 500,
                    }}
                  >
                    {metric.label}
                  </span>
                  <span
                    style={{
                      color:
                        metric.value > 3
                          ? "#52C41A"
                          : metric.value < 2.5
                          ? "#F5222D"
                          : "#999999",
                      fontSize: `${settings.fontSize - 2}px`,
                      fontWeight: "bold",
                    }}
                  >
                    {metric.value === 2.5
                      ? "Not Attempted"
                      : metric.value > 3
                      ? "✓ Correct"
                      : "✗ Needs Work"}
                  </span>
                </div>
                <div className="h-3 bg-gray-300 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(metric.value / 5) * 100}%` }}
                    transition={{ duration: 0.6 }}
                    style={{
                      height: "100%",
                      backgroundColor:
                        metric.value > 3
                          ? "#52C41A"
                          : metric.value < 2.5
                          ? "#F5222D"
                          : "#FAAD14",
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Strongest Risk Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mb-8"
          >
            <h3
              className="font-semibold mb-4 flex items-center gap-2"
              style={{
                color: "#F5222D",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 2}px`,
              }}
            >
              <AlertTriangle size={24} style={{ color: "#F5222D" }} />
              Areas of Concern
            </h3>
            <div className="space-y-3">
              {riskProfile.strongestRisks &&
                Array.isArray(riskProfile.strongestRisks) &&
                riskProfile.strongestRisks.slice(0, 3).map((risk, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg"
                    style={{
                      backgroundColor: "#FFF1F0",
                      border: "1px solid #FFCCC7",
                    }}
                  >
                    <p
                      style={{
                        color: "#D9363E",
                        lineHeight: "1.8",
                        fontSize: `${settings.fontSize}px`,
                      }}
                    >
                      <strong>•</strong> {risk.name} ({risk.score}%)
                    </p>
                  </div>
                ))}
            </div>
          </motion.div>

          {/* Strengths / Non-Impacted Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <h3
              className="font-semibold mb-4 flex items-center gap-2"
              style={{
                color: "#52C41A",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 2}px`,
              }}
            >
              <TrendingUp size={24} style={{ color: "#52C41A" }} />
              Strengths & Non-Impacted Areas
            </h3>
            <div className="space-y-3">
              {riskProfile.strengths &&
                Array.isArray(riskProfile.strengths) &&
                riskProfile.strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg"
                    style={{
                      backgroundColor: "#F6FFED",
                      border: "1px solid #B7EB8F",
                    }}
                  >
                    <p
                      style={{
                        color: "#389E0D",
                        lineHeight: "1.8",
                        fontSize: `${settings.fontSize}px`,
                      }}
                    >
                      <strong>✓</strong> {strength.name} ({strength.score}%)
                    </p>
                  </div>
                ))}
            </div>
          </motion.div>

          {/* Personalized Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mb-8"
          >
            <h3
              className="font-semibold mb-4 flex items-center gap-2"
              style={{
                color: "#4A90E2",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 2}px`,
              }}
            >
              <Lightbulb size={24} style={{ color: "#FAAD14" }} />
              Personalized Recommendations
            </h3>
            <div className="space-y-3">
              {personalizedRecs &&
                Array.isArray(personalizedRecs) &&
                personalizedRecs.map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.56 + index * 0.1 }}
                    className="p-4 rounded-lg"
                    style={{
                      backgroundColor: "#F0F5FF",
                      border: "1px solid #D6E4FF",
                    }}
                  >
                    <div
                      className="font-semibold mb-2"
                      style={{
                        color: "#1890FF",
                        lineHeight: "1.8",
                        fontSize: `${settings.fontSize + 1}px`,
                      }}
                    >
                      {rec.icon} {rec.title}
                    </div>
                    <p
                      style={{
                        color: "#0050B3",
                        lineHeight: "1.8",
                        fontSize: `${settings.fontSize - 1}px`,
                      }}
                    >
                      {rec.description}
                    </p>
                  </motion.div>
                ))}
            </div>
          </motion.div>

          {/* Clinical Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="p-6 rounded-xl mb-8"
            style={{
              backgroundColor: "#FAFAFA",
              border: "1px solid #D9D9D9",
            }}
          >
            <h3
              className="font-semibold mb-3"
              style={{
                color: "#333333",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize + 1}px`,
              }}
            >
              📄 Clinical Assessment Summary
            </h3>
            <p
              style={{
                color: "#666666",
                lineHeight: "1.8",
                fontSize: `${settings.fontSize - 1}px`,
                whiteSpace: "pre-wrap",
              }}
            >
              {clinicalSummary}
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col md:flex-row gap-4"
          >
            <button
              onClick={() => {
                const summary = `Dyslexia Risk Assessment Results\n\nRisk Level: ${
                  riskDisplay.label
                } (${riskProfile.overallRisk.toFixed(
                  0
                )}%)\n\n${clinicalSummary}`;
                window.print();
              }}
              aria-label="Print results"
              className="flex-1 px-6 py-3 border-2 border-dyslexia-primary text-dyslexia-primary rounded-lg font-semibold hover:bg-dyslexia-primary hover:text-white transition-colors focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50 flex items-center justify-center gap-2"
              style={{
                lineHeight: "1.8",
                fontSize: `${settings.fontSize - 2}px`,
              }}
            >
              📄 Print Results
            </button>
            <button
              onClick={resetAssessment}
              aria-label="Start assessment again"
              className="flex-1 px-6 py-3 bg-dyslexia-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-dyslexia-primary focus:ring-opacity-50"
              style={{
                lineHeight: "1.8",
                fontSize: `${settings.fontSize - 2}px`,
              }}
            >
              🔄 Start Again
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Results;
