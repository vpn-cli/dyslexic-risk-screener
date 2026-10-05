"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  ReactNode,
} from "react";
import {
  fetchRemoteProfile,
  isRemoteNewer,
  pushRemoteProfile,
} from "@/lib/studentSync";

export interface StudyStats {
  lastStudyDate: string | null;
  currentStreak: number;
  longestStreak: number;
  totalStudySessions: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  studentId: string;
  profilePicture?: string;
  enrolledSubjects: string[];
  studyStats?: StudyStats;
  updatedAt?: string;
  progress: {
    [subject: string]: {
      overallProgress: number;
      completedTopics: string[];
      currentTopic: string;
    };
  };
}

interface StudentContextType {
  profile: StudentProfile | null;
  syncStatus: "idle" | "syncing" | "synced" | "error";
  updateProfile: (profile: Partial<StudentProfile>) => void;
  updateSubjectProgress: (subject: string, progress: Partial<StudentProfile['progress'][string]>) => void;
  recordStudyActivity: () => void;
  syncProfileNow: () => Promise<void>;
}

const defaultStudyStats: StudyStats = {
  lastStudyDate: null,
  currentStreak: 0,
  longestStreak: 0,
  totalStudySessions: 0,
};

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function computeNextStudyStats(prev: StudyStats, todayKey: string): StudyStats {
  const sessions = prev.totalStudySessions + 1;
  if (prev.lastStudyDate === todayKey) {
    return { ...prev, totalStudySessions: sessions };
  }

  let streak = 1;
  if (prev.lastStudyDate) {
    const last = new Date(`${prev.lastStudyDate}T12:00:00`);
    const today = new Date(`${todayKey}T12:00:00`);
    const diffDays = Math.round(
      (today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays === 1) {
      streak = prev.currentStreak + 1;
    }
  }

  return {
    lastStudyDate: todayKey,
    currentStreak: streak,
    longestStreak: Math.max(prev.longestStreak, streak),
    totalStudySessions: sessions,
  };
}

function withStudyStats(profile: StudentProfile): StudentProfile {
  return {
    ...profile,
    studyStats: { ...defaultStudyStats, ...profile.studyStats },
  };
}

function stampProfile(profile: StudentProfile): StudentProfile {
  return {
    ...withStudyStats(profile),
    updatedAt: new Date().toISOString(),
  };
}

function persistProfile(profile: StudentProfile): StudentProfile {
  const stamped = stampProfile(profile);
  if (typeof window !== "undefined") {
    localStorage.setItem("studentProfile", JSON.stringify(stamped));
  }
  return stamped;
}

const defaultProfile: StudentProfile = {
  id: "1",
  name: "Student",
  email: "student@example.com",
  studentId: "STU001",
  enrolledSubjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English", "History"],
  progress: {
    Physics: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Mechanics",
    },
    Chemistry: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Atomic Structure",
    },
    Biology: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Cell Biology",
    },
    Mathematics: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Algebra",
    },
    English: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Grammar",
    },
    History: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Ancient History",
    },
  },
};

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<
    "idle" | "syncing" | "synced" | "error"
  >("idle");
  const profileRef = useRef<StudentProfile | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  const scheduleRemoteSync = useCallback((nextProfile: StudentProfile) => {
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = setTimeout(async () => {
      setSyncStatus("syncing");
      try {
        const saved = await pushRemoteProfile(nextProfile);
        setSyncStatus(saved ? "synced" : "error");
      } catch {
        setSyncStatus("error");
      }
    }, 700);
  }, []);

  const commitProfile = useCallback(
    (updater: (prev: StudentProfile) => StudentProfile) => {
      setProfile((prev) => {
        const base = prev ?? withStudyStats(defaultProfile);
        const updatedProfile = persistProfile(updater(base));
        scheduleRemoteSync(updatedProfile);
        return updatedProfile;
      });
    },
    [scheduleRemoteSync]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const bootstrap = async () => {
      let localProfile: StudentProfile = withStudyStats(defaultProfile);
      const stored = localStorage.getItem("studentProfile");
      if (stored) {
        try {
          localProfile = withStudyStats(JSON.parse(stored) as StudentProfile);
        } catch (e) {
          console.error("Error loading student profile:", e);
        }
      }

      try {
        const remote = await fetchRemoteProfile(localProfile.id);
        if (remote && isRemoteNewer(localProfile, remote)) {
          localProfile = persistProfile(remote);
        } else {
          localProfile = persistProfile(localProfile);
          scheduleRemoteSync(localProfile);
        }
      } catch {
        localProfile = persistProfile(localProfile);
      }

      setProfile(localProfile);
      setIsLoaded(true);
    };

    bootstrap();
  }, [scheduleRemoteSync]);

  const syncProfileNow = useCallback(async () => {
    const current = profileRef.current;
    if (!current) return;
    setSyncStatus("syncing");
    try {
      const remote = await fetchRemoteProfile(current.id);
      if (remote && isRemoteNewer(current, remote)) {
        const merged = persistProfile(remote);
        setProfile(merged);
        setSyncStatus("synced");
        return;
      }
      const saved = await pushRemoteProfile(current);
      setSyncStatus(saved ? "synced" : "error");
    } catch {
      setSyncStatus("error");
    }
  }, []);

  const updateProfile = (updatedProfile: Partial<StudentProfile>) => {
    commitProfile((prev) => ({ ...prev, ...updatedProfile }));
  };

  const updateSubjectProgress = (
    subject: string,
    progressUpdate: Partial<StudentProfile['progress'][string]>
  ) => {
    commitProfile((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        [subject]: {
          ...prev.progress[subject],
          ...progressUpdate,
        },
      },
    }));
  };

  const recordStudyActivity = () => {
    commitProfile((prev) => {
      const todayKey = toLocalDateKey(new Date());
      const studyStats = computeNextStudyStats(
        { ...defaultStudyStats, ...prev.studyStats },
        todayKey
      );
      return { ...prev, studyStats };
    });
  };

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <StudentContext.Provider
      value={{
        profile,
        syncStatus,
        updateProfile,
        updateSubjectProgress,
        recordStudyActivity,
        syncProfileNow,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (context === undefined) {
    throw new Error("useStudent must be used within a StudentProvider");
  }
  return context;
}

