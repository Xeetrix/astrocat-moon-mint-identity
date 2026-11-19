import { createServerFn } from "@tanstack/react-start";
import { pickStats, type MarketStats } from "./market";

const CA = "CiK6YjKq2FEVMJaiiK5EY7kwNug3qcNsA36sPLfnpump";
const FEED = `https://api.dexscreener.com/token-pairs/v1/solana/${CA}`;

export type MarketResult = { stats: MarketStats | null; error?: string };

/**
 * Runs server-side so the browser never has to worry about the feed's CORS rules,
 * and so a slow or failing upstream can't take the page down.
 */
export const getMarketStats = createServerFn({ method: "GET" }).handler(
  async (): Promise<MarketResult> => {
    try {
      const res = await fetch(FEED, {
        signal: AbortSignal.timeout(8000),
        headers: { accept: "application/json" },
        cache: "no-store",
      });
      if (!res.ok) return { stats: null, error: "Price feed is busy right now." };
      const payload: unknown = await res.json();
      return { stats: pickStats(payload) };
    } catch (e) {
      console.error("market feed failed", e);
      return { stats: null, error: "Couldn't reach the price feed." };
    }
  },
);
