import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { updateProfileRole } from "@/services/userService";
import type { Role } from "@prisma/client";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireRole("ADMIN");
  const { id } = await params;
  const { role } = (await request.json()) as { role: Role };

  if (role !== "ADMIN" && role !== "EDITOR") {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Rol inválido" } }, { status: 400 });
  }

  const updated = await updateProfileRole(id, role);
  return NextResponse.json(updated);
}