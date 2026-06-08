import OpenAI from "openai";

export type GeminiExtractionInput = {
  noticeText: string;
  caseId: string;
  operatorId: string;
};

export type GeminiExtractionResult = {
  productFamily: string;
  lotRange: string;
  riskType: string;
  toolPlan: string[];
};

export function createGeminiOpenAICompatibleClient() {
  const apiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? process.env.OPENAI_API_KEY;
  const baseURL = process.env.OPENAI_BASE_URL ?? "https://generativelanguage.googleapis.com/v1beta/openai/";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY or GOOGLE_API_KEY is required for reviewer-visible Gemini extraction.");
  }

  return new OpenAI({
    apiKey,
    baseURL
  });
}

export async function generateObjectWithGemini(input: GeminiExtractionInput): Promise<GeminiExtractionResult> {
  const client = createGeminiOpenAICompatibleClient();
  const model = process.env.OPENAI_DEFAULT_MODEL ?? "gemini-2.5-flash";
  const response = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content: "Extract recall risk fields and produce a bounded Elastic evidence tool plan. Return compact JSON."
      },
      {
        role: "user",
        content: JSON.stringify(input)
      }
    ],
    response_format: { type: "json_object" }
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Gemini extraction returned no structured content.");
  }

  return JSON.parse(content) as GeminiExtractionResult;
}
