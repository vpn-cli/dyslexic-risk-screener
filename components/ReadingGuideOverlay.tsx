"use client";

import { useEffect, useState } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

export default function ReadingGuideOverlay() {
  const { settings } = useAccessibility();
  const [y, setY] = useState(0);

  useEffect(() => {
    if (!settings.readingGuide) return;

    const handleMove = (e: MouseEvent) => {
      setY(e.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [settings.readingGuide]);

  if (!settings.readingGuide) {
    return null;
  }

  const bandHeight = 48;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100]"
      aria-hidden="true"
    >
      <div
        className="absolute left-0 right-0 bg-blue-500/15 border-y-2 border-blue-600"
        style={{
          top: Math.max(0, y - bandHeight / 2),
          height: bandHeight,
        }}
      />
    </div>
  );
}
