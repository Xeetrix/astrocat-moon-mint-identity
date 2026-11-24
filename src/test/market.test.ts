import { describe, expect, it } from "vitest";
import { formatPct, formatPrice, formatUsd, pickStats } from "@/lib/market";

const pair = (over: Record<string, unknown>) => ({
  priceUsd: "0.0000412",
  marketCap: 41200,
  fdv: 41200,
  volume: { h24: 9800 },
  priceChange: { h1: 1.5, h24: -4.2 },
  liquidity: { usd: 12000 },
  txns: { h24: { buys: 60, sells: 40 } },
  pairCreatedAt: 1750000000000,
  dexId: "pumpswap",
  url: "https://dexscreener.com/solana/abc",
  ...over,
});

describe("pickStats", () => {
  it("reads the token-pairs endpoint's array response", () => {
    const stats = pickStats([pair({ priceUsd: "0.0000412", liquidity: { usd: 12000 } })]);
    expect(stats?.priceUsd).toBe(0.0000412);
    expect(stats?.liquidityUsd).toBe(12000);
  });
  it("returns null when the coin has no pairs yet", () => {
    expect(pickStats({ pairs: null })).toBeNull();
    expect(pickStats({ pairs: [] })).toBeNull();
    expect(pickStats({})).toBeNull();
  });

  it("uses the deepest liquidity pool for the price", () => {
    const s = pickStats({
      pairs: [pair({ liquidity: { usd: 500 }, priceUsd: "0.0000100" }), pair({ liquidity: { usd: 9000 }, priceUsd: "0.0000412" })],
    });
    expect(s?.priceUsd).toBeCloseTo(0.0000412, 10);
    expect(s?.liquidityUsd).toBe(9000);
    expect(s?.change24h).toBe(-4.2);
    expect(s?.buys24h).toBe(60);
    expect(s?.dexId).toBe("pumpswap");
  });

  it("falls back to fdv when a pair has no market cap", () => {
    const s = pickStats({ pairs: [pair({ marketCap: undefined, fdv: 2500000 })] });
    expect(s?.marketCap).toBe(2500000);
  });

  it("ignores pairs with no price instead of showing a blank card", () => {
    expect(pickStats({ pairs: [{ liquidity: { usd: 500 } }] })).toBeNull();
  });
});

describe("number formatting", () => {
  it("shortens big money amounts", () => {
    expect(formatUsd(1_234_567_890)).toBe("$1.23B");
    expect(formatUsd(3_400_000)).toBe("$3.40M");
    expect(formatUsd(12_500)).toBe("$12.5K");
    expect(formatUsd(0)).toBe("$0");
    expect(formatUsd(null)).toBe("—");
  });

  it("keeps tiny coin prices readable", () => {
    expect(formatPrice(0.0000412)).toBe("$0.00004120");
    expect(formatPrice(1.23456)).toBe("$1.2346");
    expect(formatPrice(null)).toBe("—");
  });

  it("marks a gain with a plus sign", () => {
    expect(formatPct(4.2)).toBe("+4.20%");
    expect(formatPct(-4.2)).toBe("-4.20%");
    expect(formatPct(null)).toBe("—");
  });
});
