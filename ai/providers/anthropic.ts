import Anthropic from "@anthropic-ai/sdk";
import type { AIProviderAdapter, GenerateCopyInput, GeneratedCopy } from "../types";
import { buildProductCopyPrompt, parseCopyResponse } from "../prompts";

export class AnthropicAdapter implements AIProviderAdapter {
  private client: Anthropic;

  constructor(apiKey: string = process.env.ANTHROPIC_API_KEY!) {
    this.client = new Anthropic({ apiKey });
  }

  async generateProductCopy(input: GenerateCopyInput): Promise<GeneratedCopy> {
    const response = await this.client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: input.mimeType as "image/jpeg" | "image/png" | "image/webp",
                data: input.imageBase64,
              },
            },
            { type: "text", text: buildProductCopyPrompt(input.context) },
          ],
        },
      ],
    });

    const textBlock = response.content.find((block) => block.type === "text");
    const raw = textBlock && "text" in textBlock ? textBlock.text : "";
    return parseCopyResponse(raw) as GeneratedCopy;
  }
}
