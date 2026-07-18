export type SupportedAIProvider = "OPENAI" | "ANTHROPIC" | "GOOGLE";

export type GeneratedCopy = {
  title: string;
  description: string;
  category: string;
  subcategory: string;
  tags: string[];
};

export type GenerateCopyInput = {
  /** Imagen en base64 (sin el prefijo data:...) */
  imageBase64: string;
  /** Mime type de la imagen, ej. image/jpeg */
  mimeType: string;
  /** Contexto adicional opcional (marca, tono, idioma, etc.) */
  context?: string;
};

export interface AIProviderAdapter {
  generateProductCopy(input: GenerateCopyInput): Promise<GeneratedCopy>;
}
