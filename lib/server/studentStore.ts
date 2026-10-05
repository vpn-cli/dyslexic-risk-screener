import { promises as fs } from "fs";
import path from "path";
import type { StudentProfile } from "@/contexts/StudentContext";

const DATA_DIR = path.join(process.cwd(), "data", "students");

function profilePath(studentId: string): string {
  const safe = studentId.replace(/[^a-zA-Z0-9_-]/g, "_");
  return path.join(DATA_DIR, `${safe}.json`);
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function loadStudentProfile(
  studentId: string
): Promise<StudentProfile | null> {
  try {
    const raw = await fs.readFile(profilePath(studentId), "utf-8");
    return JSON.parse(raw) as StudentProfile;
  } catch {
    return null;
  }
}

export async function saveStudentProfile(
  profile: StudentProfile
): Promise<StudentProfile> {
  await ensureDataDir();
  const withMeta: StudentProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(
    profilePath(profile.id),
    JSON.stringify(withMeta, null, 2),
    "utf-8"
  );
  return withMeta;
}
