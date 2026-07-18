import type { AIProviderAdapter, GenerateCopyInput, GeneratedCopy, SupportedAIProvider } from "./types";
import { OpenAIAdapter } from "./providers/openai";
import { AnthropicAdapter } from "./providers/anthropic";
import { GoogleAdapter } from "./providers/google";

export * from "./types";

const adapters: Record<SupportedAIProvider, () => AIProviderAdapter> = {
  OPENAI: () => new OpenAIAdapter(),
  ANTHROPIC: () => new AnthropicAdapter(),
  GOOGLE: () => new GoogleAdapter(),
};

/** Proveedores que tienen su API key configurada en el entorno actual */
export function getAvailableProviders(): SupportedAIProvider[] {
  const available: SupportedAIProvider[] = [];
  if (process.env.OPENAI_API_KEY) available.push("OPENAI");
  if (process.env.ANTHROPIC_API_KEY) available.push("ANTHROPIC");
  if (process.env.GOOGLE_API_KEY) available.push("GOOGLE");
  return available;
}

/**
 * Genera la ficha de producto (título, descripción, categoría, subcategoría)
 * a partir de una imagen, usando el proveedor de IA indicado.
 */
export async function generateProductCopy(
  provider: SupportedAIProvider,
  input: GenerateCopyInput
): Promise<GeneratedCopy> {
  const factory = adapters[provider];
  if (!factory) {
    throw new Error(`Proveedor de IA no soportado: ${provider}`);
  }
  const adapter = factory();
  return adapter.generateProductCopy(input);
}
