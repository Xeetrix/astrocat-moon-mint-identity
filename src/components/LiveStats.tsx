import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMarketStats } from "@/lib/market.functions";
import { formatCount, formatPct, formatPrice, formatUsd } from "@/lib/market";

import { CA } from "@/lib/project";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

function Stat({ label, value, tone }: { label: string; value: string; tone?: "up" | "down" }) {
  return (
    <div data-reveal="" className="border-l border-border/20 px-4 py-4 text-center">
      <p className="font-display text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <p
        className={`mt-1 font-display text-2xl md:text-3xl ${
          tone === "up" ? "text-pump" : tone === "down" ? "text-destructive" : "text-foreground"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export function LiveStats() {
  const fetchStats = useServerFn(getMarketStats);
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["market-stats", CA],
    queryFn: () => fetchStats(),
    refetchInterval: 30_000,
    staleTime: 20_000,
  });

  const s = data?.stats;

  return (
    <section id="stats" className="mx-auto max-w-6xl px-6 pb-4 pt-10 md:pt-14">
      <div data-reveal="" className="flex flex-wrap items-center justify-center gap-3 text-center">
        <span className="live-dot" aria-hidden />
        <p className="font-display text-lg uppercase tracking-widest text-primary">Live numbers</p>
      </div>

      {isPending ? (
        <p className="mt-6 text-center text-muted-foreground">Checking the price feed…</p>
      ) : s ? (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
            <Stat label="Price" value={formatPrice(s.priceUsd)} />
            <Stat label="Market cap" value={formatUsd(s.marketCap)} />
            <Stat label="24h volume" value={formatUsd(s.volume24h)} />
            <Stat
              label="24h change"
              value={formatPct(s.change24h)}
              tone={(s.change24h ?? 0) >= 0 ? "up" : "down"}
            />
            <Stat label="Liquidity" value={formatUsd(s.liquidityUsd)} />
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {s.buys24h !== null && s.sells24h !== null
              ? `${formatCount(s.buys24h)} buys / ${formatCount(s.sells24h)} sells in the last 24h · `
              : ""}
            Refreshes every 30s · data from DEX Screener
          </p>
        </>
      ) : (
        <div data-reveal="" className="mx-auto mt-6 max-w-xl border-y border-border/20 px-6 py-5 text-center">
          <p className="font-display text-xl">{isError || data?.error ? "Price feed unavailable" : "Awaiting market data"}</p>
          <p className="mt-2 text-muted-foreground">
            {isError || data?.error ? "We couldn’t reach DEX Screener. No estimated prices are shown." : "No trading pair is available from DEX Screener yet."}
          </p>
          <Button variant="ghost" disabled={isFetching} onClick={() => void refetch()} className="mt-2"><RefreshCw className={isFetching ? "animate-spin" : ""} />Refresh feed</Button>
        </div>
      )}
    </section>
  );
}
