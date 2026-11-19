import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMarketStats } from "@/lib/market.functions";
import { formatCount, formatPct, formatPrice, formatUsd } from "@/lib/market";

const CA = "CiK6YjKq2FEVMJaiiK5EY7kwNug3qcNsA36sPLfnpump";

function Stat({ label, value, tone }: { label: string; value: string; tone?: "up" | "down" }) {
  return (
    <div data-reveal="pop" className="ink pop rounded-2xl bg-card px-4 py-4 text-center">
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
  const { data, isPending } = useQuery({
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
        <div data-reveal="pop" className="ink mx-auto mt-6 max-w-xl rounded-2xl bg-card px-6 py-5 text-center">
          <p className="font-display text-xl">Numbers are warming up 🚀</p>
          <p className="mt-2 text-muted-foreground">
            $ASTRO hasn't been picked up by the price feed yet. The moment trading shows up, your live price,
            market cap and volume appear right here — no site update needed.
          </p>
        </div>
      )}
    </section>
  );
}
