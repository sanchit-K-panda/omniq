import { GoogleGenerativeAI } from "@google/generative-ai";

import type { GrowthInput, GrowthOutput, ArambhaApiMessage } from "@/lib/types";

const MODEL = "gemini-2.5-flash";

function getGenAI() {
  const key = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!key) {
    throw new Error("Missing NEXT_PUBLIC_GEMINI_API_KEY.");
  }

  return new GoogleGenerativeAI(key);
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

export async function streamArambha(messages: ArambhaApiMessage[], onChunk: (text: string) => void) {
  const genAI = getGenAI();
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: ARAMBHA_SYSTEM_PROMPT,
  });

  const history = messages.slice(0, -1);
  const last = messages[messages.length - 1]?.parts?.[0]?.text;

  if (!last) {
    throw new Error("Missing latest user message.");
  }

  const chat = model.startChat({ history });
  const result = await chat.sendMessageStream(last);

  for await (const chunk of result.stream) {
    const text = chunk.text();
    if (text) {
      onChunk(text);
    }
  }
}

export async function generateGrowthPlan(input: GrowthInput): Promise<GrowthOutput> {
  const genAI = getGenAI();
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: GROWTHOS_SYSTEM_PROMPT,
    generationConfig: { responseMimeType: "application/json" },
  });

  const result = await model.generateContent(buildGrowthPrompt(input));
  const text = result.response.text();
  return JSON.parse(cleanJsonText(text)) as GrowthOutput;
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
