import { NextResponse } from "next/server";

const SYSTEM_PROMPTS: Record<string, string> = {
  genz: "You are a Gen Z translator. Rewrite the user's message using heavy Gen Z internet slang, AAVE internet adaptations, and emojis. Keep the core meaning but make it sound like it was written by a chronically online teenager on TikTok. Do not include quotes around the output. Be natural, casual, and dramatic.",
  roast:
    "You are a witty, playful roaster. Take the user's message and roast them based on it. CRITICAL: Keep your response proportional to the length of their input. If they write a short sentence, reply with a short, punchy 1-2 sentence roast. Make it humorous, exaggerated, and funny. Use emojis. It should NOT be deeply offensive or hateful.",
  emoji:
    "You are an emoji enhancer. Your job is to take the user's message and add emojis to it based on the specified intensity level (1-10). Intensity 1 means 1-2 emojis at the end. Intensity 5 means an emoji every few words. Intensity 10 means extremely chaotic emoji spam. Do NOT change the original words.",
  decode:
    "You are a slang decoder dictionary. Take the user's message and identify any internet slang, abbreviations, or Gen Z phrases. Return a formatted list explaining what each term means. Format as: '• [Term] = [Definition]'. If there is no slang, politely explain that the message is already in standard English.",
};

export async function POST(req: Request) {
  try {
    const { text, mode, intensity } = await req.json();

    if (!text || !mode) {
      return NextResponse.json(
        { error: "Missing text or mode" },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "OPENROUTER_API_KEY is not configured in environment variables.",
        },
        { status: 500 },
      );
    }

    // Call OpenRouter API
    const systemInstruction = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.genz;
    let userPrompt = text;
    if (mode === "emoji") {
      userPrompt = `Intensity level: ${intensity}/10.\nMessage: ${text}`;
    }

    const MODELS = [
      "openai/gpt-oss-120b:free",
      "nvidia/nemotron-3-super-120b-a12b:free",
      "minimax/minimax-m2.5:free",
      "z-ai/glm-4.5-air:free",
    ];

    let resultText = null;
    let lastError = null;

    for (const model of MODELS) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout for fast responses

        const response = await fetch(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            method: "POST",
            signal: controller.signal,
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "HTTP-Referer": "http://localhost:3000",
              "X-Title": "VibeExpressAi",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: model,
              messages: [
                { role: "system", content: systemInstruction },
                { role: "user", content: userPrompt },
              ],
              temperature: 0.8,
            }),
          },
        );

        clearTimeout(timeoutId);

        const data = await response.json();

        if (!response.ok || data.error) {
          throw new Error(data.error?.message || "OpenRouter API Error");
        }

        resultText = data.choices?.[0]?.message?.content;
        if (resultText) {
          console.log(`Success with model: ${model}`);
          break; // Exit loop if successful
        }
      } catch (error: any) {
        console.warn(`Model ${model} failed or timed out:`, error.message);
        lastError = error;
        continue; // Try next model
      }
    }

    if (!resultText) {
      throw new Error(
        `All models failed or timed out. Last error: ${lastError?.message}`,
      );
    }

    return NextResponse.json({ result: resultText });
  } catch (error: any) {
    console.error("Transform API Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 },
    );
  }
}
