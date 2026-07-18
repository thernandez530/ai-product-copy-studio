import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { requireUser } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { generateProductCopy, getAvailableProviders } from "@/ai";
import type { SupportedAIProvider } from "@/ai/types";
import { createProductFromAI } from "@/services/productService";

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "product-images";

/**
 * Convierte un nombre de archivo arbitrario (con tildes, ñ, espacios, etc.)
 * en una key segura para Supabase Storage (solo ASCII, sin espacios).
 */
function sanitizeFileName(name: string): string {
  const normalized = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // quita tildes/acentos (á, ñ -> a, n)

  return normalized
    .replace(/[^a-zA-Z0-9._-]/g, "-") // reemplaza cualquier otro carácter no seguro
    .replace(/-+/g, "-"); // colapsa guiones repetidos
}

export async function POST(request: Request) {
  const user = await requireUser();

  const formData = await request.formData();
  const file = formData.get("image") as File | null;
  const provider = formData.get("provider") as SupportedAIProvider | null;
  const context = (formData.get("context") as string | null) ?? undefined;

  if (!file) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Debes adjuntar una imagen." } },
      { status: 400 }
    );
  }

  const available = getAvailableProviders();
  const chosenProvider = provider && available.includes(provider) ? provider : available[0];

  if (!chosenProvider) {
    return NextResponse.json(
      { error: { code: "AI_PROVIDER_ERROR", message: "No hay ningún proveedor de IA configurado en el servidor." } },
      { status: 500 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const base64 = buffer.toString("base64");

  // 1. Subir imagen a Supabase Storage
  const supabase = createServiceRoleClient();
const fileName = `${user.id}/${randomUUID()}-${sanitizeFileName(file.name)}`;
  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(fileName, buffer, { contentType: file.type, upsert: false });

  if (uploadError) {
    console.error("Error subiendo imagen a Supabase Storage:", uploadError);
    return NextResponse.json(
      { error: { code: "STORAGE_ERROR", message: `No se pudo subir la imagen: ${uploadError.message}` } },
      { status: 500 }
    );
  }

  const { data: publicUrlData } = supabase.storage.from(BUCKET).getPublicUrl(fileName);
  const imageUrl = publicUrlData.publicUrl;

  // 2. Generar el copy con el proveedor de IA seleccionado
  try {
    const copy = await generateProductCopy(chosenProvider, {
      imageBase64: base64,
      mimeType: file.type,
      context,
    });

    // 3. Guardar el producto y su primera versión
    const product = await createProductFromAI({
      imageUrl,
      createdById: user.id,
      provider: chosenProvider,
      copy,
    });

    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    console.error("Error generando copy con IA:", err);
    return NextResponse.json(
      { error: { code: "AI_PROVIDER_ERROR", message: "El proveedor de IA no pudo generar el copy. Intenta con otro proveedor." } },
      { status: 502 }
    );
  }
}

export async function GET() {
  await requireUser();
  return NextResponse.json({ availableProviders: getAvailableProviders() });
}