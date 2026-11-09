import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import suite from "@/assets/suite.jpg";
import { useEffect, useState } from "react";
import { CaptionStudio } from "@/components/CaptionStudio";

const CA = "AxSMh6cRzWATTfHyLwzFqht7j9tP4umzV544nMipCoin";
const X_URL = "https://x.com/AstroCatCoinSol";
const PUMP_URL = `https://pump.fun/coin/${CA}`;

function PumpPill({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="pump.fun">
      <g transform="rotate(-45 32 32)">
        <rect x="6" y="20" width="52" height="24" rx="12" fill="var(--pump)" stroke="var(--background)" strokeWidth="3" />
        <path d="M32 20h14a12 12 0 0 1 0 24H32z" fill="var(--foreground)" />
        <rect x="6" y="20" width="52" height="24" rx="12" fill="none" stroke="var(--background)" strokeWidth="3" />
      </g>
    </svg>
  );
}

function CopyCA() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border-2 border-primary bg-card p-4 sm:flex-row">
      <span className="font-display text-primary">CA</span>
      <code className="flex-1 break-all text-sm">{CA}</code>
      <button
        onClick={() => { navigator.clipboard.writeText(CA); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
        className="rounded-full bg-primary px-5 py-2 font-display text-sm text-primary-foreground"
      >{copied ? "Copied ✓" : "Copy"}</button>
    </div>
  );
}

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

const ticker = ["POWERED BY PUMP.FUN", "JUST LAUNCHED", "$ASTRO", "COMMUNITY RUN", "TO THE MOON", "ONE PAW AT A TIME"];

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

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useScrollReveal();
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="stars pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur">
        <span className="font-display text-xl text-primary">ASTROCAT</span>
        <div className="flex items-center gap-3">
        <a href={X_URL} target="_blank" rel="noreferrer" aria-label="AstroCat on X" className="rounded-full border-2 border-primary px-3 py-1.5 font-display text-primary">𝕏</a>
        <a href={PUMP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 font-display text-sm text-primary-foreground hover:opacity-90">
          <PumpPill className="h-5 w-5" /> <span className="hidden sm:inline">Grab your</span> $ASTRO ↗
        </a>
        </div>
      </header>

      <section className="relative h-[92vh] overflow-hidden">
        <img src={hero} alt="AstroCat waving on a golden coin on the moon" width={1600} height={912} className="kenburns absolute inset-0 h-full w-full object-cover" />
        <div className="vignette absolute inset-0" />
        <div className="grain absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-[8vh] bg-background" />
        <div className="absolute inset-x-0 bottom-0 h-[8vh] bg-background" />
        <div className="absolute inset-x-0 bottom-[14vh] px-6 text-center">
          <p className="reveal font-display text-sm uppercase tracking-[0.5em] text-primary" style={{ animationDelay: "0.4s" }}>A pump.fun original</p>
          <h1 className="reveal mt-4 font-display text-6xl tracking-tight md:text-8xl" style={{ animationDelay: "1s" }}><span className="shine">ASTROCAT</span></h1>
          <p className="reveal mt-3 text-lg text-muted-foreground" style={{ animationDelay: "1.8s" }}>To the moon, one paw at a time.</p>
        </div>
      </section>

      <Marquee />

      <section data-reveal className="mx-auto max-w-5xl px-6 py-16 text-center md:py-24">
        <h2 className="font-display text-5xl leading-tight md:text-7xl">
          Welcome to AstroCat. <em className="text-primary">One paw at a time.</em>
        </h2>
        <p className="mt-6 text-xl text-muted-foreground">Freshly launched on pump.fun. No VCs, no presale — just a cat, a coin and whoever climbs aboard first.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a id="buy" href={PUMP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-display text-primary-foreground"><PumpPill /> Buy on pump.fun ↗</a>
          <a href={X_URL} target="_blank" rel="noreferrer" className="rounded-full border-2 border-primary px-7 py-3 font-display text-primary">Follow on 𝕏 ↗</a>
        </div>
        <CopyCA />
        <a href={PUMP_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <PumpPill className="h-8 w-8" /> Launched on <span className="font-display text-pump">pump.fun</span>
        </a>
        <p className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-primary/40 px-5 py-2 text-sm"><span className="live-dot" /> Just launched — you're early, cadet.</p>
      </section>

      <section data-reveal className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 md:py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl md:text-5xl">Before the moon, <em className="text-primary">there was a cat.</em></h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Every great mission needs a pilot. We gave the cat a helmet, minted a gold coin, and launched it to the stars. Day one of the mission. The crew is forming right now.
          </p>
          <p className="mt-4 text-lg">Welcome aboard, cadet.</p>
        </div>
        <img src={suite} alt="AstroCat Coin artwork" loading="lazy" className="float tilt w-full rounded-2xl border-2 border-primary shadow-[var(--shadow-glow)]" />
      </section>

      <section data-reveal className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <h2 className="text-center font-display text-4xl md:text-5xl">Tokenomics. <em className="text-primary">Simple.</em></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[["1B", "Total supply"], ["0%", "Tax"], ["pump.fun", "Fair launch"]].map(([v, l]) => (
            <div key={l} data-reveal className="lift rounded-2xl border border-border bg-card p-8 text-center">
              <p className="font-display text-5xl text-primary">{v}</p>
              <p className="mt-2 text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <CaptionStudio />

      <Marquee />

      <footer className="px-6 py-12 text-center text-sm text-muted-foreground">
        $ASTRO is a meme coin with no intrinsic value. Not financial advice. © 2026 AstroCat Coin.
        <a href={X_URL} target="_blank" rel="noreferrer" className="mt-3 block text-primary">Follow @AstroCatCoinSol on 𝕏</a>
        <span className="mt-3 flex items-center justify-center gap-2"><PumpPill className="h-5 w-5" /> Powered by pump.fun</span>
      </footer>
      </div>
    </main>
  );
}
