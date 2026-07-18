import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIProviderAdapter, GenerateCopyInput, GeneratedCopy } from "../types";
import { buildProductCopyPrompt, parseCopyResponse } from "../prompts";

export class GoogleAdapter implements AIProviderAdapter {
  private client: GoogleGenerativeAI;

  constructor(apiKey: string = process.env.GOOGLE_API_KEY!) {
    this.client = new GoogleGenerativeAI(apiKey);
  }

  async generateProductCopy(input: GenerateCopyInput): Promise<GeneratedCopy> {
    const model = this.client.getGenerativeModel({ model: "gemini-3.5-flash" });

    const result = await model.generateContent([
      buildProductCopyPrompt(input.context),
      {
        inlineData: {
          data: input.imageBase64,
          mimeType: input.mimeType,
        },
      },
    ]);

    const raw = result.response.text();
    return parseCopyResponse(raw) as GeneratedCopy;
  }
}
