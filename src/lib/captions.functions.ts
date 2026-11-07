import { createServerFn } from "@tanstack/react-start";
import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";

const CA = "AxSMh6cRzWATTfHyLwzFqht7j9tP4umzV544nMipCoin";

export type Caption = { platform: string; text: string };

export const generateCaptions = createServerFn({ method: "POST" }).handler(
  async (): Promise<{ captions: Caption[]; error?: string }> => {
    const prompt = `Write 8 short, fun promo captions for AstroCat Coin ($ASTRO), a cute cat-astronaut meme coin launched on pump.fun (fair launch, 1B supply, 0% tax, community run). Theme: gold coin, deep space, "to the moon, one paw at a time". Contract address: ${CA}.
Mix: 2 for the website, 3 for X/Twitter (with hashtags like $ASTRO #AstroCat), 2 for Telegram, 1 for Instagram. Each under 220 characters, emojis welcome. No price promises or financial advice.
Return ONLY a JSON array: [{"platform":"X","text":"..."}].`;
    try {
      const res = await generateResponse({ model: "openai/gpt-6-astra", input: prompt });
      let text = "";
      for (const item of (res as { output?: unknown[] }).output ?? []) {
        const content = (item as { content?: { type: string; text?: string }[] }).content ?? [];
        for (const c of content) if (c.type === "output_text" && c.text) text += c.text;
      }
      const match = text.match(/\[[\s\S]*\]/);
      const parsed = match ? (JSON.parse(match[0]) as Caption[]) : [];
      return { captions: parsed.filter((c) => c && typeof c.text === "string") };
    } catch (e) {
      console.error(e);
      if (e instanceof GatewayError && e.code === "payment_required")
        return { captions: [], error: "AI credits ran out. Please top up and try again." };
      return { captions: [], error: "Couldn't write captions right now. Please try again." };
    }
  },
);
