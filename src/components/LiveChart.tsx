import { ArrowUpRight } from "lucide-react";
import { CA, DEXSCREENER_URL, PUMP_URL, SOLSCAN_URL } from "@/lib/project";

export function LiveChart() {
  return (
    <section id="chart" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div data-reveal="" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-gold">On-chain market view</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
            Live $ASTRO price &amp; order flow
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Direct real-time candlestick chart streamed from DEX Screener for the verified Solana
            contract.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <a
            href={DEXSCREENER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-gold underline-offset-4 hover:underline"
          >
            DEX Screener <ArrowUpRight className="h-4 w-4" />
          </a>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <a
            href={SOLSCAN_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Solscan Explorer <ArrowUpRight className="h-4 w-4" />
          </a>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <a
            href={PUMP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            pump.fun <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div data-reveal="" className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
        <iframe
          title="$ASTRO live chart on DEX Screener"
          src={`https://dexscreener.com/solana/${CA}?embed=1&loadChartSettings=0&theme=dark&info=0&chartTheme=dark&chartStyle=1&chartType=usd&interval=15`}
          className="block h-[480px] w-full bg-space md:h-[580px]"
          loading="lazy"
        />
      </div>
    </section>
  );
}
