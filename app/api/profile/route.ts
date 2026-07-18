import { NextResponse } from "next/server";
import { createProfile, listProfiles } from "@/services/userService";
import { requireRole } from "@/lib/auth";

// Crea el perfil inicial (rol EDITOR) justo después del registro en Supabase Auth.
export async function POST(request: Request) {
  const body = await request.json();
  const { id, email, fullName } = body;

  if (!id || !email) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "id y email son requeridos" } }, { status: 400 });
  }

  try {
    const profile = await createProfile({ id, email, fullName });
    return NextResponse.json(profile, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: { code: "PROFILE_ERROR", message: "No se pudo crear el perfil" } }, { status: 500 });
  }
}

// Lista los perfiles del equipo (solo administradores)
export async function GET() {
  await requireRole("ADMIN");
  const profiles = await listProfiles();
  return NextResponse.json(profiles);
}
