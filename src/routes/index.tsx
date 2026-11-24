import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/astrocat-coin-hero.webp";
import rocket from "@/assets/astrocat-rocket.jpg";
import moon from "@/assets/astrocat-moon.jpg";

import { useEffect, useState, type CSSProperties } from "react";
import { CaptionStudio } from "@/components/CaptionStudio";
import { Faq } from "@/components/Faq";
import { LiveChart } from "@/components/LiveChart";
import { LiveStats } from "@/components/LiveStats";
import { MemeMaker } from "@/components/MemeMaker";
import { MemeWall } from "@/components/MemeWall";
import { Roadmap } from "@/components/Roadmap";
import { ConnectWallet } from "@/components/ConnectWallet";

const CA = "CiK6YjKq2FEVMJaiiK5EY7kwNug3qcNsA36sPLfnpump";
const X_URL = "https://x.com/AstroCatCoinSol";
const PUMP_URL = `https://pump.fun/coin/${CA}`;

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

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (t: string) => { navigator.clipboard.writeText(t); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return { copied, copy };
}

function CopyCA({ className = "" }: { className?: string }) {
  const { copied, copy } = useCopy();
  return (
    <div className={`ink flex flex-col items-center gap-3 rounded-2xl bg-card p-3 sm:flex-row ${className}`}>
      <span className="ink-sm rounded-full bg-sun px-3 py-1 font-display">CA</span>
      <code className="flex-1 break-all text-center text-sm sm:text-left">{CA}</code>
      <button onClick={() => copy(CA)} className="ink-sm pop rounded-full bg-primary px-5 py-2 font-display text-primary-foreground">
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}

function MobileBuyBar() {
  const { copied, copy } = useCopy();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-foreground bg-background/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="flex items-center gap-3">
        <button onClick={() => copy(CA)} className="ink-sm pop flex-none rounded-full bg-card px-4 py-2.5 font-display text-sm">
          {copied ? "CA ✓" : "Copy CA"}
        </button>
        <a
          href={PUMP_URL}
          target="_blank"
          rel="noreferrer"
          className="ink pop flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 font-display text-primary-foreground"
        >
          <PumpPill className="h-5 w-5" /> Buy $ASTRO
        </a>
      </div>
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
      { title: "AstroCat Coin ($ASTRO) — Just launched on pump.fun" },
      { name: "description", content: "AstroCat Coin ($ASTRO): a retro cartoon cat astronaut meme coin, freshly launched on pump.fun. Learn how to buy in 4 steps." },
      { property: "og:title", content: "AstroCat Coin ($ASTRO) — Just launched" },
      { property: "og:description", content: "The cutest cat astronaut meme coin in the galaxy. Fair launch on pump.fun." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@AstroCatCoinSol" },
    ],
  }),
  component: Index,
});

const ticker = ["JUST LAUNCHED", "$ASTRO", "POWERED BY PUMP.FUN", "COMMUNITY RUN", "TO THE MOON", "ONE PAW AT A TIME"];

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
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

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
  const { copied, copy } = useCopy();
  return (
    <button onClick={() => copy(CA)} className="ink-sm pop mt-5 w-fit rounded-full bg-background px-4 py-1.5 font-display text-sm">
      {copied ? "CA copied ✓" : "Copy CA"}
    </button>
  );
}

function HowToBuy() {
  return (
    <section id="how-to-buy" className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="words" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Mission briefing</p>
        <h2 className="mt-2 font-display text-5xl md:text-7xl"><Words text="How to buy $ASTRO" /></h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">Four steps from zero to cadet. Takes about five minutes.</p>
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
                <a href={s.link.href} target="_blank" rel="noreferrer" className="ink-sm pop mt-5 w-fit rounded-full bg-background px-4 py-1.5 font-display text-sm">{s.link.label}</a>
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
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="progress fixed inset-x-0 top-0 z-50 h-1.5 bg-primary" />
      <div className="dots pointer-events-none fixed inset-0 z-0" />
      <div className="paper pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10">
        <header className="sticky top-0 z-40 border-b-[3px] border-foreground bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
            <a href="#top" className="flex items-center gap-2 font-display text-xl text-primary sm:text-2xl [-webkit-text-stroke:1.5px_var(--foreground)]">
              <img src="/favicon.png?v=astrocoin" alt="" width={36} height={36} className="ink-sm h-9 w-9 rounded-full" />
              ASTROCAT
            </a>
            <nav className="order-last hidden w-full flex-wrap items-center justify-center gap-5 pt-2 font-medium xl:flex">
              <a href="#story" className="hover:text-primary">Story</a>
              <a href="#how-to-buy" className="hover:text-primary">How to buy</a>
              <a href="#tokenomics" className="hover:text-primary">Tokenomics</a>
              <a href="#roadmap" className="hover:text-primary">Roadmap</a>
              <a href="#chart" className="hover:text-primary">Chart</a>
              <a href="#memes" className="hover:text-primary">Memes</a>
              <a href="#wall" className="hover:text-primary">Wall</a>
              <a href="#captions" className="hover:text-primary">Captions</a>
              <a href="#faq" className="hover:text-primary">FAQ</a>
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
              <ConnectWallet />
              <a href={X_URL} target="_blank" rel="noreferrer" aria-label="AstroCat on X" className="ink-sm pop hidden rounded-full bg-card px-3 py-1.5 font-display sm:block">𝕏</a>
              <a href={PUMP_URL} target="_blank" rel="noreferrer" className="ink-sm pop flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 font-display text-primary-foreground">
                <PumpPill className="h-5 w-5" /> <span className="hidden sm:inline">Buy</span> $ASTRO
              </a>
            </div>
          </div>
        </header>

        {/* HERO */}
        <section id="top" className="mx-auto grid max-w-6xl items-center gap-20 px-6 pb-20 pt-10 lg:gap-10 md:pt-16 lg:grid-cols-[1.1fr_1fr]">
          <div className="text-center lg:text-left">
            <p className="hero-in ink-sm mx-auto inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm font-medium lg:mx-0" style={d(0.1)}>
              <span className="live-dot" /> Just launched on pump.fun — you're early
            </p>
            <h1 className="hero-in title-pop mt-6 font-display text-7xl leading-[0.95] sm:text-8xl lg:text-[7.5rem]" style={d(0.25)}>
              ASTRO<br />CAT
            </h1>
            <p className="hero-in mt-6 text-xl md:text-2xl" style={d(0.45)}>
              To the moon, <span className="font-display text-accent [-webkit-text-stroke:1px_var(--foreground)]">one paw at a time.</span>
            </p>
            <div className="hero-in mt-8 flex flex-wrap justify-center gap-4 lg:justify-start" style={d(0.6)}>
              <a href={PUMP_URL} target="_blank" rel="noreferrer" className="ink pop flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-display text-lg text-primary-foreground"><PumpPill /> Buy on pump.fun</a>
              <a href={X_URL} target="_blank" rel="noreferrer" className="ink pop rounded-full bg-card px-7 py-3 font-display text-lg">Follow on 𝕏</a>
            </div>
            <CopyCA className="hero-in mt-8" />
          </div>

          <div className="hero-in relative mx-auto w-full max-w-md lg:max-w-none" style={d(0.35)}>
            <div className="sunburst absolute -inset-[18%]" />
            <div data-parallax="0.08" className="relative">
              <img src={hero} alt="Gold AstroCat Coin with a cat astronaut in deep space, $ASTRO" width={512} height={512} className="float ink aspect-square w-full rounded-[2.5rem] object-cover" />
            </div>
            <span className="wobble ink-sm absolute -left-2 top-6 rounded-full bg-sun px-4 py-2 font-display text-lg">$ASTRO</span>
            <span className="wobble ink-sm absolute -right-2 bottom-10 rounded-full bg-accent px-4 py-2 font-display text-lg" style={{ animationDelay: "-2s" }}>1B supply</span>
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
            Freshly launched on pump.fun. No VCs, no presale, no team bags — just a cat, a coin and whoever climbs aboard first.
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
          <div data-reveal="pop" className="ink relative grid items-center gap-10 overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-center md:grid-cols-[1fr_1.2fr] md:px-10 md:text-left">
            <div className="sunburst absolute -inset-[30%] opacity-40" />
            <img src={moon} alt="Gold AstroCat planting a coin flag on a golden moon" loading="lazy" width={1024} height={1024} className="ink relative mx-auto aspect-square w-full max-w-xs -rotate-2 rounded-3xl object-cover md:max-w-none" />
            <div className="relative">
              <h2 className="font-display text-5xl md:text-6xl">Ready for liftoff?</h2>
              <p className="mt-3 max-w-lg text-lg">Grab your $ASTRO before the rocket leaves orbit.</p>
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
