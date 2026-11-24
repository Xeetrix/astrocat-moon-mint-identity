// Pure, browser-safe market-data helpers. No server code, no browser globals here:
// both the server function and the tests import this module.

export type MarketStats = {
  priceUsd: number;
  marketCap: number | null;
  fdv: number | null;
  volume24h: number | null;
  change24h: number | null;
  change1h: number | null;
  liquidityUsd: number | null;
  buys24h: number | null;
  sells24h: number | null;
  pairCreatedAt: number | null;
  dexId: string | null;
  url: string | null;
};

const num = (v: unknown): number | null => {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return Number(v);
  return null;
};

/**
 * DEX Screener returns every pair a token trades in. The deepest liquidity pool is
 * the one whose price the market actually trusts, so that's the pair we show.
 */
export function pickStats(payload: unknown): MarketStats | null {
  const pairs = Array.isArray(payload) ? payload : (payload as { pairs?: unknown })?.pairs;
  if (!Array.isArray(pairs) || pairs.length === 0) return null;

  let best: Record<string, unknown> | null = null;
  let bestLiq = -1;
  for (const raw of pairs) {
    if (!raw || typeof raw !== "object") continue;
    const p = raw as Record<string, unknown>;
    if (num(p["priceUsd"]) === null) continue;
    const liq = num((p["liquidity"] as { usd?: unknown } | undefined)?.usd) ?? 0;
    if (liq > bestLiq) {
      bestLiq = liq;
      best = p;
    }
  }
  if (!best) return null;

  const vol = (best["volume"] ?? {}) as Record<string, unknown>;
  const chg = (best["priceChange"] ?? {}) as Record<string, unknown>;
  const txns = ((best["txns"] ?? {}) as Record<string, unknown>)["h24"] as Record<string, unknown> | undefined;
  const liq = (best["liquidity"] ?? {}) as Record<string, unknown>;
  const priceUsd = num(best["priceUsd"]);
  if (priceUsd === null) return null;

  return {
    priceUsd,
    marketCap: num(best["marketCap"]) ?? num(best["fdv"]),
    fdv: num(best["fdv"]),
    volume24h: num(vol["h24"]),
    change24h: num(chg["h24"]),
    change1h: num(chg["h1"]),
    liquidityUsd: num(liq["usd"]),
    buys24h: num(txns?.["buys"]),
    sells24h: num(txns?.["sells"]),
    pairCreatedAt: num(best["pairCreatedAt"]),
    dexId: typeof best["dexId"] === "string" ? best["dexId"] : null,
    url: typeof best["url"] === "string" ? best["url"] : null,
  };
}

export function formatUsd(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  const a = Math.abs(v);
  if (a >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (a >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
  if (a >= 1e3) return `$${(v / 1e3).toFixed(1)}K`;
  if (a >= 1) return `$${v.toFixed(2)}`;
  if (a > 0) return `$${v.toPrecision(3)}`;
  return "$0";
}

export function formatPrice(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  if (v >= 1) return `$${v.toFixed(4)}`;
  if (v >= 0.01) return `$${v.toFixed(6)}`;
  return `$${v.toPrecision(4)}`;
}

export function formatPct(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  return `${v > 0 ? "+" : ""}${v.toFixed(2)}%`;
}

export function formatCount(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return "—";
  if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return String(Math.round(v));
}
