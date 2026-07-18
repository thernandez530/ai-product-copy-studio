import OpenAI from "openai";
import type { AIProviderAdapter, GenerateCopyInput, GeneratedCopy } from "../types";
import { buildProductCopyPrompt, parseCopyResponse } from "../prompts";

export class OpenAIAdapter implements AIProviderAdapter {
  private client: OpenAI;

  constructor(apiKey: string = process.env.OPENAI_API_KEY!) {
    this.client = new OpenAI({ apiKey });
  }

  async generateProductCopy(input: GenerateCopyInput): Promise<GeneratedCopy> {
    const response = await this.client.chat.completions.create({
      model: "gpt-4o",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: buildProductCopyPrompt(input.context) },
            {
              type: "image_url",
              image_url: {
                url: `data:${input.mimeType};base64,${input.imageBase64}`,
              },
            },
          ],
        },
      ],
    });

    const raw = response.choices[0]?.message?.content ?? "";
    return parseCopyResponse(raw) as GeneratedCopy;
  }
}
