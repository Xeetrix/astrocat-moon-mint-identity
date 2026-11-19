const CA = "CiK6YjKq2FEVMJaiiK5EY7kwNug3qcNsA36sPLfnpump";

export function LiveChart() {
  return (
    <section id="chart" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Mission control</p>
        <h2 className="mt-2 font-display text-4xl md:text-6xl">Live $ASTRO chart</h2>
        <p className="mt-4 text-lg text-muted-foreground">Real-time price and trades, straight from DEX Screener.</p>
      </div>
      <div data-reveal="" className="ink mt-10 overflow-hidden rounded-3xl bg-card">
        <iframe
          title="$ASTRO live chart on DEX Screener"
          src={`https://dexscreener.com/solana/${CA}?embed=1&loadChartSettings=0&theme=light&info=0&chartTheme=light&chartStyle=1&chartType=usd&interval=15`}
          className="block h-[480px] w-full md:h-[560px]"
          loading="lazy"
        />
      </div>
      <p className="mt-4 text-center">
        <a href={`https://dexscreener.com/solana/${CA}`} target="_blank" rel="noreferrer" className="ink-sm pop inline-block rounded-full bg-background px-4 py-1.5 font-display text-sm">Open on DEX Screener ↗</a>
      </p>
    </section>
  );
}
