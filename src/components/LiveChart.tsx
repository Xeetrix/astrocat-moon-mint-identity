import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BarChart3, LoaderCircle } from "lucide-react";
import { CA, DEXSCREENER_URL, PUMP_URL, SOLSCAN_URL } from "@/lib/project";
import { Button } from "@/components/ui/button";

export function LiveChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px", threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <section id="chart" className="cv-section mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div data-reveal="" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-gold">On-chain market view</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
            Live $ASTRO price &amp; order flow
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Direct real-time candlestick chart streamed from DEX Screener for the verified Solana
            contract — lazy-mounted on scroll for instant initial page speed.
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

      <div
        ref={containerRef}
        data-reveal=""
        className="relative mt-8 h-[480px] overflow-hidden rounded-xl border border-border bg-card md:h-[580px]"
      >
        {!iframeLoaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-space/95 px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-card text-gold">
              {shouldLoad ? (
                <LoaderCircle className="h-5 w-5 animate-spin motion-reduce:animate-none" />
              ) : (
                <BarChart3 className="h-5 w-5" />
              )}
            </div>
            <p className="mt-4 font-display text-lg font-semibold text-foreground">
              {shouldLoad ? "Connecting to DEX Screener…" : "Live chart ready on demand"}
            </p>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              Deferred until you reach this section so the top of the page loads instantaneously.
            </p>
            {!shouldLoad && (
              <Button
                onClick={() => setShouldLoad(true)}
                className="btn-shimmer mt-5 h-10 rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
              >
                Load live chart now
              </Button>
            )}
          </div>
        )}

        {shouldLoad && (
          <iframe
            title="$ASTRO live chart on DEX Screener"
            src={`https://dexscreener.com/solana/${CA}?embed=1&loadChartSettings=0&theme=dark&info=0&chartTheme=dark&chartStyle=1&chartType=usd&interval=15`}
            onLoad={() => setIframeLoaded(true)}
            className={`block h-full w-full bg-space transition-opacity duration-300 ${
              iframeLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </section>
  );
}
