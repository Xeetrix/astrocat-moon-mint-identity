import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDownRight, ArrowUpRight, RefreshCw } from "lucide-react";
import { getMarketStats } from "@/lib/market.functions";
import { formatCount, formatPct, formatPrice, formatUsd } from "@/lib/market";
import { CA, DEXSCREENER_URL } from "@/lib/project";
import { Button } from "@/components/ui/button";

function StatCell({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend?: "up" | "down" | undefined;
}) {
  return (
    <div data-reveal="" className="px-5 py-5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="mt-2 flex items-baseline gap-1.5">
        <p
          className={`font-mono-tabular text-2xl font-semibold tracking-tight md:text-[1.65rem] ${
            trend === "up" ? "text-pump" : trend === "down" ? "text-destructive" : "text-foreground"
          }`}
        >
          {value}
        </p>
        {trend === "up" && <ArrowUpRight className="h-4 w-4 shrink-0 text-pump" aria-label="Up" />}
        {trend === "down" && (
          <ArrowDownRight className="h-4 w-4 shrink-0 text-destructive" aria-label="Down" />
        )}
      </div>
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
    <section id="stats" aria-label="Live market data" className="border-y border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold text-gold">Live market feed</span>
            <span aria-hidden="true">·</span>
            <span>DEX Screener Solana pair</span>
            {s?.buys24h !== null &&
              s?.buys24h !== undefined &&
              s?.sells24h !== null &&
              s?.sells24h !== undefined && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular text-foreground">
                    {formatCount(s.buys24h)} buys / {formatCount(s.sells24h)} sells (24h)
                  </span>
                </>
              )}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              disabled={isFetching}
              onClick={() => void refetch()}
              className="h-9 shrink-0 whitespace-nowrap rounded-lg px-3 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isFetching ? "animate-spin motion-reduce:animate-none" : ""}`}
              />
              {isFetching ? "Refreshing…" : "Refresh"}
            </Button>
            <a
              href={DEXSCREENER_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-gold underline-offset-4 hover:underline"
            >
              DEX Screener <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {isPending ? (
          <div className="grid grid-cols-2 divide-y divide-border rounded-xl border border-border bg-background/60 sm:grid-cols-5 sm:divide-x sm:divide-y-0">
            {["Price", "Market cap", "24h volume", "24h change", "Liquidity"].map((label) => (
              <div key={label} className="px-5 py-5">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <div className="mt-3 h-7 w-24 animate-pulse rounded bg-muted motion-reduce:animate-none" />
              </div>
            ))}
          </div>
        ) : s ? (
          <div className="grid grid-cols-2 divide-y divide-border rounded-xl border border-border bg-background/60 sm:grid-cols-5 sm:divide-x sm:divide-y-0">
            <StatCell label="Price (USD)" value={formatPrice(s.priceUsd)} />
            <StatCell label="Market cap" value={formatUsd(s.marketCap)} />
            <StatCell label="24h volume" value={formatUsd(s.volume24h)} />
            <StatCell
              label="24h change"
              value={formatPct(s.change24h)}
              trend={s.change24h === null ? undefined : s.change24h >= 0 ? "up" : "down"}
            />
            <StatCell label="Liquidity" value={formatUsd(s.liquidityUsd)} />
          </div>
        ) : (
          <div
            data-reveal=""
            className="flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-background/60 px-6 py-5 sm:flex-row"
          >
            <div>
              <p className="font-display text-lg font-semibold text-foreground">
                {isError || data?.error
                  ? "Live price feed temporarily unavailable"
                  : "Awaiting active DEX pair"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isError || data?.error
                  ? "We could not reach DEX Screener right now. No estimated or fabricated prices are displayed."
                  : "No active Solana pair was returned by DEX Screener yet."}
              </p>
            </div>
            <Button
              variant="outline"
              disabled={isFetching}
              onClick={() => void refetch()}
              className="h-10 shrink-0 whitespace-nowrap rounded-lg border-border bg-card px-4 text-sm hover:border-gold/50 hover:bg-accent"
            >
              <RefreshCw
                className={`h-4 w-4 ${isFetching ? "animate-spin motion-reduce:animate-none" : ""}`}
              />
              Retry feed
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
