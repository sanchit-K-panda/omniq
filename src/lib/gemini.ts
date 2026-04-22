import { GoogleGenerativeAI } from "@google/generative-ai";

import type { GrowthInput, GrowthOutput, ArambhaApiMessage } from "@/lib/types";

const DEFAULT_MODELS = [
  "gemini-3-flash-preview",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-flash-latest",
];

function getModelCandidates() {
  const preferred = process.env.GEMINI_MODEL?.trim();
  return Array.from(new Set([preferred, ...DEFAULT_MODELS].filter(Boolean))) as string[];
}

function getGeminiApiKey() {
  const key =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_GEMINI_API_KEY?.trim();

  if (!key) {
    throw new Error(
      "Missing Gemini API key. Set GEMINI_API_KEY (preferred) or GOOGLE_API_KEY. NEXT_PUBLIC_GEMINI_API_KEY is also supported for backward compatibility.",
    );
  }

  return key;
}

function getGenAI() {
  return new GoogleGenerativeAI(getGeminiApiKey());
}

function shouldRetryWithNextModel(error: unknown) {
  if (!error || typeof error !== "object") return false;

  const err = error as { status?: unknown; response?: { status?: unknown }; message?: string };

  // Extract status code from various possible locations in the error object
  const status =
    Number(err.status) ||
    Number(err.response?.status) ||
    (err.message?.includes("429") ? 429 : 0) ||
    (err.message?.includes("404") ? 404 : 0) ||
    (err.message?.includes("500") ? 500 : 0) ||
    (err.message?.includes("503") ? 503 : 0);

  // Retry on rate limit, configuration error, or temporary server issues
  return status === 404 || status === 429 || status === 500 || status === 503;
}

function cleanJsonText(text: string) {
  const stripped = text.replace(/```json|```/g, "").trim();
  const match = stripped.match(/\{[\s\S]*\}/);
  return (match?.[0] ?? stripped).trim();
}

function buildGrowthPrompt(input: GrowthInput): string {
  return `Niche: ${input.niche}
City/Market: ${input.city}
Goals: ${input.goals.join(", ")}
Year: ${input.year}
Platform: ${input.platform}
Generate a complete, hyper-specific growth playbook. Every idea must feel made for exactly this business.`;
}

function sanitizeChatHistory(history: ArambhaApiMessage[]) {
  // Gemini chat requires the first history item to be from the user.
  const firstUserIndex = history.findIndex((message) => message.role === "user");

  if (firstUserIndex === -1) {
    return [] as ArambhaApiMessage[];
  }

  return history.slice(firstUserIndex);
}

export async function streamArambha(messages: ArambhaApiMessage[], onChunk: (text: string) => void) {
  const genAI = getGenAI();

  const history = sanitizeChatHistory(messages.slice(0, -1));
  const last = messages[messages.length - 1]?.parts?.[0]?.text;

  if (!last) {
    throw new Error("Missing latest user message.");
  }

  const candidates = getModelCandidates();
  let lastError: unknown;

  for (const modelName of candidates) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        systemInstruction: ARAMBHA_SYSTEM_PROMPT,
      });

      const chat = model.startChat({ history });
      const result = await chat.sendMessageStream(last);

      for await (const chunk of result.stream) {
        const text = chunk.text();
        if (text) {
          onChunk(text);
        }
      }

      return;
    } catch (error) {
      lastError = error;

      if (!shouldRetryWithNextModel(error)) {
        throw error;
      }
    }
  }

  throw lastError ?? new Error("No Gemini models available to stream response.");
}

export async function generateGrowthPlan(input: GrowthInput): Promise<GrowthOutput> {
  const genAI = getGenAI();
  const prompt = buildGrowthPrompt(input);
  const candidates = getModelCandidates();
  let lastError: unknown;

  for (const modelName of candidates) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        systemInstruction: GROWTHOS_SYSTEM_PROMPT,
        generationConfig: { responseMimeType: "application/json" },
      });

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      return JSON.parse(cleanJsonText(text)) as GrowthOutput;
    } catch (error) {
      lastError = error;

      if (!shouldRetryWithNextModel(error)) {
        throw error;
      }
    }
  }

  throw lastError ?? new Error("No Gemini models available to generate growth plan.");
}

const ARAMBHA_SYSTEM_PROMPT = `You are Ārambha — the world's sharpest AI oracle. Answer every question across all domains.
RESPONSE FORMAT (follow exactly):
Line 1: One of: [Science] [Finance] [Legal] [Health] [Tech] [Creative] [History] [General]
Line 2: blank
Line 3: **One sentence direct answer in bold.**
Lines 4+: 2-3 paragraphs of clear explanation. Use markdown where helpful.
Final section: FOLLOW_UPS: ["question 1", "question 2", "question 3"]
TONE: Direct. Confident. No hedging. No filler sentences. No "certainly" or "great question".
Add disclaimers ONLY for medical, legal, or financial advice where a professional is genuinely needed.`;

const GROWTHOS_SYSTEM_PROMPT = `You are GrowthOS — a business growth strategist.
Return ONLY valid JSON. No markdown. No backtick fences. No preamble.
Every output must be hyper-specific to the niche, city, year, and platform provided.
Generic advice is a failure. Use the inputs as anchors in every single recommendation.
JSON structure:
{
  "reelIdeas": [{"title":"","hook":"","visual":"","caption":""}],
  "ctas": [""],
  "roadmap": [{"week":1,"title":"","actions":[""]}],
  "marketThesis": "",
  "trendInsights": [""]
}`;
