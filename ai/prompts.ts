/**
 * Prompt base usado por todos los proveedores de IA para analizar la imagen
 * de un producto y generar su ficha de e-commerce.
 */
export function buildProductCopyPrompt(context?: string): string {
  return `Eres un redactor experto en e-commerce. Analiza la imagen del producto adjunta y genera una ficha de producto lista para publicar en una tienda online.

${context ? `Contexto adicional de la marca/tienda: ${context}\n` : ""}
Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, sin markdown, con exactamente estas claves:

{
  "title": "Título comercial, claro y atractivo (máx. 70 caracteres)",
  "description": "Descripción de venta persuasiva de 2 a 4 párrafos, destacando características visibles y beneficios",
  "category": "Categoría principal del producto (ej. Electrónica, Ropa, Hogar)",
  "subcategory": "Subcategoría específica (ej. Audífonos, Camisetas, Iluminación)",
  "tags": ["lista", "de", "3", "a", "6", "palabras", "clave"]
}`;
}

/** Intenta parsear la respuesta del modelo como JSON, limpiando posibles fences de markdown */
export function parseCopyResponse(raw: string) {
  const cleaned = raw
    .trim()
    .replace(/^```json/i, "")
    .replace(/^```/, "")
    .replace(/```$/, "")
    .trim();

  return JSON.parse(cleaned);
}
