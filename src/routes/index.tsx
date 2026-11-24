import { createFileRoute } from "@tanstack/react-router";
import spaceScene from "@/assets/astrocat-space-wide.png";
import rocket from "@/assets/astrocat-rocket.jpg";
import moon from "@/assets/astrocat-moon.jpg";

import { useEffect, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/hooks/use-copy";
import { SiteHeader } from "@/components/SiteHeader";
import { CaptionStudio } from "@/components/CaptionStudio";
import { Faq } from "@/components/Faq";
import { LiveChart } from "@/components/LiveChart";
import { LiveStats } from "@/components/LiveStats";
import { MemeMaker } from "@/components/MemeMaker";
import { MemeWall } from "@/components/MemeWall";
import { Roadmap } from "@/components/Roadmap";
import { CA, X_URL, PUMP_URL } from "@/lib/project";

const d = (s: number) => ({ ["--d" as string]: `${s}s` }) as CSSProperties;

function PumpPill({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="pump.fun">
      <g transform="rotate(-45 32 32)">
        <rect x="6" y="20" width="52" height="24" rx="12" fill="var(--pump)" />
        <path d="M32 20h14a12 12 0 0 1 0 24H32z" fill="var(--card)" />
        <rect x="6" y="20" width="52" height="24" rx="12" fill="none" stroke="var(--foreground)" strokeWidth="4" />
        <line x1="32" y1="20" x2="32" y2="44" stroke="var(--foreground)" strokeWidth="4" />
      </g>
    </svg>
  );
}

function CopyCA({ className = "" }: { className?: string }) {
  const { copied, error, copy } = useCopy();
  return (
    <div className={className}>
      <p className="mb-2 text-xs font-medium uppercase text-space-muted">Official contract · Solana</p>
      <div className="flex items-center gap-3 border-y border-space-foreground/20 py-3">
        <code className="min-w-0 flex-1 break-all text-xs leading-5 text-space-foreground sm:text-sm">{CA}</code>
        <Button variant="ghost" size="icon" aria-label="Copy contract address" title="Copy contract address" onClick={() => void copy(CA)} className="shrink-0 text-space-foreground hover:bg-space-foreground/10 hover:text-space-foreground">{copied ? <Check /> : <Copy />}</Button>
      </div>
      <p role="status" className="mt-1 min-h-5 text-xs text-space-muted">{error || (copied ? "Contract address copied" : "")}</p>
    </div>
  );
}

function MobileBuyBar() {
  const { copied, error, copy } = useCopy();
  return (
    <div className="mobile-buy-bar fixed inset-x-0 bottom-0 z-40 border-t border-border/20 bg-card/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={() => void copy(CA)} className="h-11 flex-none rounded-full px-4 text-sm">
          {copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy CA"}
        </Button>
        <Button asChild className="h-11 flex-1 rounded-full"><a
          href={PUMP_URL}
          target="_blank"
          rel="noreferrer"
        >
          <PumpPill className="h-5 w-5" /> Buy $ASTRO
        </a></Button>
      </div>
      {error && <p role="alert" className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Words({ text }: { text: string }) {
  return (
    <span className="words">
      {text.split(" ").map((w, i) => (
        <span key={i} style={{ ["--i" as string]: i } as CSSProperties}>{w}&nbsp;</span>
      ))}
    </span>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AstroCat Coin ($ASTRO) — The Solana Cat Astronaut" },
      { name: "description", content: "Meet AstroCat Coin ($ASTRO) on Solana. Find the official contract, explore market data, create memes and join the AstroCat community." },
      { property: "og:title", content: "AstroCat Coin ($ASTRO) — One Paw at a Time" },
      { property: "og:description", content: "The gold cat astronaut of Solana. Official contract, market chart, meme maker and community gallery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@AstroCatCoinSol" },
    ],
  }),
  component: Index,
});

const ticker = ["$ASTRO", "ON SOLANA", "LAUNCHED ON PUMP.FUN", "TO THE MOON", "ONE PAW AT A TIME"];

function Marquee({ tone = "ink", reverse = false, tilt = "-rotate-2" }: { tone?: "ink" | "primary"; reverse?: boolean; tilt?: string }) {
  const items = [...ticker, ...ticker, ...ticker];
  const cls = tone === "ink" ? "bg-foreground text-sun" : "bg-primary text-primary-foreground";
  return (
    <div className={`relative z-10 -mx-4 overflow-hidden border-y-[3px] border-foreground py-3 ${cls} ${tilt}`}>
      <div className={`${reverse ? "marquee-rev" : "marquee"} flex w-max gap-8 font-display text-xl uppercase md:text-2xl`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="whitespace-nowrap">{t} <span className="ml-8">✦</span></span>
        ))}
      </div>
    </div>
  );
}

function useScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    const observe = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    observe();
    const mutations = new MutationObserver(observe);
    mutations.observe(document.body, { childList: true, subtree: true });

    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const tick = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      if (reduce) return;
      par.forEach((el) => {
        const r = (el.parentElement ?? el).getBoundingClientRect();
        const off = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.transform = `translate3d(0, ${(-off * Number(el.dataset["parallax"])).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

const steps = [
  { t: "Get a wallet", b: "Download Phantom (or any Solana wallet) on your phone or browser.", link: { href: "https://phantom.app", label: "Get Phantom ↗" }, c: "bg-primary text-primary-foreground" },
  { t: "Load up SOL", b: "Buy SOL inside your wallet, or send some from an exchange like Coinbase or Binance.", c: "bg-accent text-accent-foreground" },
  { t: "Open pump.fun", b: "Go to the $ASTRO page on pump.fun and connect your wallet.", link: { href: PUMP_URL, label: "Open $ASTRO ↗" }, c: "bg-sun text-foreground" },
  { t: "Swap for $ASTRO", b: "Choose how much SOL to spend, confirm the swap, and welcome aboard, cadet.", copy: true, c: "bg-foreground text-background" },
];

function StepCopy() {
  const { copied, error, copy } = useCopy();
  return (
    <><Button variant="outline" onClick={() => void copy(CA)} className="mt-5 w-fit rounded-full bg-background text-foreground">
      {copied ? <Check /> : <Copy />}{copied ? "CA copied" : "Copy CA"}
    </Button>{error && <p role="alert" className="mt-2 text-xs text-destructive">{error}</p>}</>
  );
}

function HowToBuy() {
  return (
    <section id="how-to-buy" className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="words" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Mission briefing</p>
        <h2 className="mt-2 font-display text-5xl md:text-7xl"><Words text="How to buy $ASTRO" /></h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">Your first steps into the AstroCat crew.</p>
      </div>
      <div className="relative mt-14">
        <div data-reveal="" className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden lg:block">
          <div className="draw border-t-[3px] border-dashed border-foreground" />
        </div>
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} data-reveal="" style={d(i * 0.12)} className="ink pop flex flex-col rounded-3xl bg-card p-6">
              <span className={`ink-sm flex h-14 w-14 items-center justify-center rounded-full font-display text-3xl ${s.c}`}>{i + 1}</span>
              <h3 className="mt-5 font-display text-2xl">{s.t}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{s.b}</p>
              {s.link && (
                <Button asChild variant="outline" className="mt-5 w-fit rounded-full"><a href={s.link.href} target="_blank" rel="noreferrer">{s.link.label}</a></Button>
              )}
              {s.copy && <StepCopy />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Index() {
  useScrollFx();
  return (
    <main className="site-page relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div className="progress pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-primary" />

      <div className="relative z-10">
        <SiteHeader />

        {/* HERO */}
        <section id="top" className="space-hero relative isolate overflow-hidden bg-space text-space-foreground">
          <img src={spaceScene} alt="Polished gold AstroCat astronaut coin floating in space" width={1672} height={941} fetchPriority="high" className="space-scene absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="hero-content mx-auto flex max-w-6xl items-center px-6">
            <div className="hero-copy max-w-[470px]">
              <p className="hero-in flex items-center gap-2 text-xs font-medium uppercase text-space-muted" style={d(0.1)}><span className="live-dot" /> Launched on pump.fun · Solana</p>
              <h1 className="hero-in mt-5 font-display text-7xl leading-none text-gold sm:text-8xl" style={d(0.2)}>ASTROCAT<span className="mt-1 block text-4xl text-space-foreground sm:text-5xl">COIN.</span></h1>
              <p className="hero-in mt-5 text-lg text-space-muted sm:text-xl" style={d(0.3)}>To the moon, one paw at a time.</p>
              <div className="hero-in mt-7 flex flex-wrap gap-3" style={d(0.4)}>
                <Button asChild className="h-12 rounded-full bg-gold px-6 text-gold-foreground hover:bg-gold/90"><a href={PUMP_URL} target="_blank" rel="noreferrer"><PumpPill /> Buy $ASTRO <ArrowUpRight /></a></Button>
                <Button asChild variant="outline" className="h-12 rounded-full border-space-foreground/30 bg-space/50 px-5 text-space-foreground hover:bg-space-foreground/10 hover:text-space-foreground"><a href={X_URL} target="_blank" rel="noreferrer">Follow on 𝕏 <ArrowUpRight /></a></Button>
              </div>
              <CopyCA className="hero-in mt-6" />
            </div>
          </div>
        </section>

        <Marquee />

        <LiveStats />

        {/* WELCOME */}
        <section className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <div data-reveal="words">
            <h2 className="font-display text-5xl leading-tight md:text-7xl">
              <Words text="Welcome aboard." /> <span className="text-primary"><Words text="Day one of the mission." /></span>
            </h2>
          </div>
          <p data-reveal="" style={d(0.2)} className="mt-6 text-xl text-muted-foreground">
            A cat, a helmet, and a community finding its way through Solana. Meet $ASTRO — our little corner of the galaxy.
          </p>
          <a data-reveal="pop" style={d(0.35)} href={PUMP_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <PumpPill className="h-8 w-8" /> Fair launched on <span className="font-display text-xl text-foreground">pump.fun</span>
          </a>
        </section>

        {/* STORY */}
        <section id="story" className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:py-24">
          <div data-reveal="left">
            <p className="font-display text-lg uppercase tracking-widest text-primary">The origin story</p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl">Before the moon, <span className="text-accent [-webkit-text-stroke:1.5px_var(--foreground)]">there was a cat.</span></h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Every great mission needs a pilot. We gave the cat a helmet, minted a gold coin and lit the rockets. The ship just left the pad — the crew is forming right now.
            </p>
            <p className="mt-4 font-display text-2xl">Welcome aboard, cadet. 🐾</p>
          </div>
          <div data-reveal="right" style={d(0.15)} className="relative">
            <div data-parallax="-0.06">
              <img src={rocket} alt="Gold AstroCat riding a rocket toward a golden moon with a trail of coins" loading="lazy" width={1024} height={1024} className="ink aspect-square w-full rotate-2 rounded-3xl object-cover transition-transform duration-500 hover:rotate-0" />
            </div>
            <span className="ink-sm absolute -bottom-5 -left-3 -rotate-6 rounded-full bg-primary px-4 py-2 font-display text-primary-foreground">Mission log #001</span>
          </div>
        </section>

        <HowToBuy />

        <Marquee tone="primary" reverse tilt="rotate-2" />

        {/* TOKENOMICS */}
        <section id="tokenomics" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div data-reveal="words" className="text-center">
            <h2 className="font-display text-5xl md:text-7xl"><Words text="Tokenomics." /> <span className="text-primary"><Words text="Simple." /></span></h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[["1B", "Total supply", "bg-sun"], ["0%", "Buy & sell tax", "bg-accent"], ["Fair", "Launch on pump.fun", "bg-primary text-primary-foreground"]].map(([v, l, c], i) => (
              <div key={l} data-reveal="pop" style={d(i * 0.12)} className={`ink pop rounded-3xl p-8 text-center ${c}`}>
                <p className="font-display text-6xl">{v}</p>
                <p className="mt-2 font-medium">{l}</p>
              </div>
            ))}
          </div>
        </section>

        <Roadmap />

        <LiveChart />

        <MemeMaker />

        <MemeWall />

        <CaptionStudio />

        <Faq />

        {/* FINAL CTA */}
        <section className="mx-auto max-w-5xl px-6 pb-24">
          <div data-reveal="" className="relative grid items-center gap-10 border-y border-border/20 py-12 text-center md:grid-cols-[1fr_1.2fr] md:text-left">
            <img src={moon} alt="Gold AstroCat planting a coin flag on a golden moon" loading="lazy" width={1024} height={1024} className="ink relative mx-auto aspect-square w-full max-w-xs -rotate-2 rounded-3xl object-cover md:max-w-none" />
            <div className="relative">
              <h2 className="font-display text-5xl md:text-6xl">Ready for liftoff?</h2>
              <p className="mt-3 max-w-lg text-lg text-muted-foreground">Meet the crew, explore the coin, and make the mission your own.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
                <a href={PUMP_URL} target="_blank" rel="noreferrer" className="ink pop flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-display text-lg text-primary-foreground"><PumpPill /> Buy $ASTRO</a>
                <a href="#how-to-buy" className="ink pop rounded-full bg-card px-7 py-3 font-display text-lg">How to buy</a>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t-[3px] border-foreground bg-foreground px-6 pb-28 pt-12 text-center text-sm text-background md:pb-12">
          <img src="/favicon.png?v=astrocoin" alt="AstroCat Coin" width={64} height={64} loading="lazy" className="mx-auto mb-3 h-16 w-16 rounded-full" />
          <p className="font-display text-3xl text-sun">ASTROCAT</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
            <a href={X_URL} target="_blank" rel="noreferrer" className="hover:text-sun">Follow @AstroCatCoinSol on 𝕏</a>
            <a href={PUMP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-sun"><PumpPill className="h-5 w-5" /> Powered by pump.fun</a>
          </div>
          <p className="mx-auto mt-6 max-w-xl opacity-70">$ASTRO is a meme coin with no intrinsic value or expectation of financial return. Not financial advice. © 2026 AstroCat Coin.</p>
        </footer>
      </div>

      <MobileBuyBar />
    </main>
  );
}
