import { NextResponse } from "next/server";
import type { StudentProfile } from "@/contexts/StudentContext";
import {
  loadStudentProfile,
  saveStudentProfile,
} from "@/lib/server/studentStore";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const profile = await loadStudentProfile(params.id);
  if (!profile) {
    return NextResponse.json({ profile: null }, { status: 200 });
  }
  return NextResponse.json({ profile });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  let body: StudentProfile;
  try {
    body = (await request.json()) as StudentProfile;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || body.id !== params.id) {
    return NextResponse.json(
      { error: "Profile id must match URL parameter" },
      { status: 400 }
    );
  }

  const saved = await saveStudentProfile(body);
  return NextResponse.json({ profile: saved });
}
