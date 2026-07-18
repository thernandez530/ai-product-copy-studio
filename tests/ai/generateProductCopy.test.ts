import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/ai/providers/openai", () => ({
  OpenAIAdapter: vi.fn().mockImplementation(() => ({
    generateProductCopy: vi.fn().mockResolvedValue({
      title: "Zapatilla urbana negra",
      description: "Una zapatilla cómoda y versátil para el día a día.",
      category: "Calzado",
      subcategory: "Zapatillas",
      tags: ["urbano", "negro", "casual"],
    }),
  })),
}));

describe("generateProductCopy", () => {
  beforeEach(() => {
    process.env.OPENAI_API_KEY = "test-key";
  });

  it("delega en el adaptador de OpenAI y retorna un GeneratedCopy válido", async () => {
    const { generateProductCopy } = await import("@/ai");

    const result = await generateProductCopy("OPENAI", {
      imageBase64: "fake-base64",
      mimeType: "image/jpeg",
    });

    expect(result.title).toBe("Zapatilla urbana negra");
    expect(result.category).toBe("Calzado");
    expect(result.tags).toContain("urbano");
  });

  it("lanza un error si el proveedor no está soportado", async () => {
    const { generateProductCopy } = await import("@/ai");

    await expect(
      // @ts-expect-error: proveedor inválido a propósito para probar el error
      generateProductCopy("INVALID_PROVIDER", { imageBase64: "x", mimeType: "image/png" })
    ).rejects.toThrow("Proveedor de IA no soportado");
  });
});
