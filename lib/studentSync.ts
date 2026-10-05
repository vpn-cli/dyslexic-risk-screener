import type { StudentProfile } from "@/contexts/StudentContext";

export type SyncStatus = "idle" | "syncing" | "synced" | "error";

export async function fetchRemoteProfile(
  studentId: string
): Promise<StudentProfile | null> {
  const res = await fetch(`/api/student/${encodeURIComponent(studentId)}`, {
    method: "GET",
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { profile: StudentProfile | null };
  return data.profile;
}

export async function pushRemoteProfile(
  profile: StudentProfile
): Promise<StudentProfile | null> {
  const res = await fetch(
    `/api/student/${encodeURIComponent(profile.id)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    }
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { profile: StudentProfile };
  return data.profile;
}

export function isRemoteNewer(
  local: StudentProfile | null,
  remote: StudentProfile | null
): boolean {
  if (!remote?.updatedAt) return false;
  if (!local?.updatedAt) return true;
  return new Date(remote.updatedAt).getTime() > new Date(local.updatedAt).getTime();
}
