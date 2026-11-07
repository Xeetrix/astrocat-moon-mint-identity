import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import suite from "@/assets/suite.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AstroCat Coin ($ASTRO) — To the moon, one paw at a time" },
      { name: "description", content: "AstroCat Coin ($ASTRO): the cutest cat astronaut meme coin in the galaxy. Community run." },
      { property: "og:title", content: "AstroCat Coin ($ASTRO)" },
      { property: "og:description", content: "The cutest cat astronaut meme coin in the galaxy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ticker = ["ASTROCAT CTO", "$ASTRO", "COMMUNITY RUN", "TO THE MOON", "ONE PAW AT A TIME"];

function Marquee() {
  const items = [...ticker, ...ticker, ...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-y-2 border-primary bg-primary py-3 text-primary-foreground">
      <div className="marquee flex w-max gap-8 font-display text-lg uppercase">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="whitespace-nowrap">{t} <span className="ml-8">✦</span></span>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur">
        <span className="font-display text-xl text-primary">ASTROCAT</span>
        <a href="#buy" className="rounded-full bg-primary px-5 py-2 font-display text-sm text-primary-foreground hover:opacity-90">
          Grab your $ASTRO ↗
        </a>
      </header>

      <section className="relative">
        <img src={hero} alt="AstroCat waving on a golden coin on the moon" width={1600} height={912} className="h-[70vh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </section>

      <Marquee />

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl leading-tight md:text-7xl">
          Welcome to AstroCat. <em className="text-primary">One paw at a time.</em>
        </h1>
        <p className="mt-6 text-xl text-muted-foreground">The first cat astronaut on the blockchain. A home for space-loving degens.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a id="buy" href="#" className="rounded-full bg-primary px-7 py-3 font-display text-primary-foreground">Buy $ASTRO ↗</a>
          <a href="#" className="rounded-full border-2 border-primary px-7 py-3 font-display text-primary">Join the community ↗</a>
        </div>
        <p className="mt-10 font-display text-4xl text-primary">10,000+ <span className="text-base text-muted-foreground">holders</span></p>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl md:text-5xl">Before the moon, <em className="text-primary">there was a cat.</em></h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Every great mission needs a pilot. We gave the cat a helmet, minted a gold coin, and launched it to the stars. Run by the community, fueled by memes.
          </p>
          <p className="mt-4 text-lg">Welcome aboard, cadet.</p>
        </div>
        <img src={suite} alt="AstroCat Coin artwork" loading="lazy" className="w-full rounded-2xl border-2 border-primary shadow-[var(--shadow-glow)]" />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center font-display text-4xl md:text-5xl">Tokenomics. <em className="text-primary">Simple.</em></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[["1B", "Total supply"], ["0%", "Tax"], ["100%", "Community"]].map(([v, l]) => (
            <div key={l} className="rounded-2xl border border-border bg-card p-8 text-center">
              <p className="font-display text-5xl text-primary">{v}</p>
              <p className="mt-2 text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <Marquee />

      <footer className="px-6 py-12 text-center text-sm text-muted-foreground">
        $ASTRO is a meme coin with no intrinsic value. Not financial advice. © 2026 AstroCat Coin.
      </footer>
    </main>
  );
}
