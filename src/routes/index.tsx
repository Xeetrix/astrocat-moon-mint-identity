import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy, ShieldAlert, ShieldCheck } from "lucide-react";
import spaceScene from "@/assets/astrocat-space-wide.png";
import moon from "@/assets/astrocat-moon.jpg";
import orbitPortrait from "@/assets/images/astrocat_orbit_portrait_1795968868419.jpg";
import { ConnectWallet } from "@/components/ConnectWallet";
import { Faq } from "@/components/Faq";
import { InteractiveCard } from "@/components/InteractiveCard";
import { LiveChart } from "@/components/LiveChart";
import { LiveStats } from "@/components/LiveStats";
import { Roadmap } from "@/components/Roadmap";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/hooks/use-copy";
import {
  CA,
  CA_END,
  CA_START,
  DEXSCREENER_URL,
  PHANTOM_URL,
  PUMP_URL,
  SOLFLARE_URL,
  SOLSCAN_URL,
  X_URL,
} from "@/lib/project";

// Code-split heavy below-the-fold interactive suites for instant First Paint
const AstroCatAcademy = lazy(() =>
  import("@/components/AstroCatAcademy").then((m) => ({ default: m.AstroCatAcademy })),
);
const MemeMaker = lazy(() =>
  import("@/components/MemeMaker").then((m) => ({ default: m.MemeMaker })),
);
const MemeWall = lazy(() => import("@/components/MemeWall").then((m) => ({ default: m.MemeWall })));
const CaptionStudio = lazy(() =>
  import("@/components/CaptionStudio").then((m) => ({ default: m.CaptionStudio })),
);

const delay = (s: number) => ({ ["--d" as string]: `${s}s` }) as CSSProperties;

function SectionFallback({ id, label }: { id: string; label: string }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20">
      <div className="rounded-xl border border-border bg-card/70 p-8">
        <p className="text-xs font-medium text-gold">{label}</p>
        <div className="mt-4 h-7 w-64 animate-pulse rounded bg-muted motion-reduce:animate-none" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="h-44 animate-pulse rounded-lg bg-muted/70 motion-reduce:animate-none" />
          <div className="h-44 animate-pulse rounded-lg bg-muted/70 motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  );
}

const TICKER_ITEMS = [
  "$ASTRO ON SOLANA",
  "FAIR LAUNCH ON PUMP.FUN",
  `VERIFY CA: ${CA_START}…${CA_END}`,
  "0% BUY & SELL TAX",
  "1,000,000,000 FIXED SUPPLY",
  "NINE LIVES IN ORBIT",
  "ASTROCAT ACADEMY · ZERO WALLET NEEDED",
] as const;

function CosmicTicker() {
  return (
    <div aria-label="ASTROCAT highlights" className="border-y border-border bg-space/95 py-3">
      <div className="cosmic-ticker-mask overflow-hidden">
        <div className="cosmic-ticker-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-8 pr-8 font-mono-tabular text-xs font-medium text-muted-foreground"
            >
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8 whitespace-nowrap"
                >
                  <span
                    className={
                      item.startsWith("$ASTRO") || item.startsWith("VERIFY") ? "text-gold" : ""
                    }
                  >
                    {item}
                  </span>
                  <span aria-hidden="true" className="text-gold/50">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VerifiedContractBar() {
  const { copied, error, copy } = useCopy();

  return (
    <div
      className="hero-enter mt-8 rounded-xl border border-gold/25 bg-card/85 p-4 backdrop-blur-md md:p-5"
      style={delay(0.14)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
          <ShieldCheck className="h-4 w-4" />
          Verified Solana Contract Address (CA)
        </span>
        <a
          href={SOLSCAN_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Inspect on Solscan <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <code className="font-mono-tabular min-w-0 flex-1 break-all rounded-lg border border-border bg-background/90 px-3.5 py-2.5 text-xs text-foreground sm:text-sm">
          {CA}
        </code>
        <Button
          onClick={() => void copy(CA)}
          variant="outline"
          className="h-10 shrink-0 whitespace-nowrap rounded-lg border-gold/40 bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-gold hover:text-gold-foreground"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "CA Copied" : "Copy CA"}
        </Button>
      </div>

      <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
        <p>
          Anti-scam check: verify{" "}
          <span className="font-mono-tabular text-foreground">{CA_START}</span> at the start and{" "}
          <span className="font-mono-tabular text-foreground">{CA_END}</span> at the end before
          swapping. Admins will never DM you first.
        </p>
      </div>

      <p role="status" className="mt-1 min-h-4 text-xs text-pump">
        {error ? (
          <span className="text-destructive">{error}</span>
        ) : copied ? (
          "Official contract copied to your clipboard."
        ) : null}
      </p>
    </div>
  );
}

function StepCopyButton() {
  const { copied, error, copy } = useCopy();

  return (
    <div className="mt-5">
      <Button
        variant="outline"
        size="sm"
        onClick={() => void copy(CA)}
        className="h-10 rounded-lg border-border bg-background px-4 text-sm hover:border-gold/50 hover:bg-accent"
      >
        {copied ? <Check className="h-4 w-4 text-pump" /> : <Copy className="h-4 w-4" />}
        {copied ? "CA Copied" : "Copy verified CA"}
      </Button>
      {error && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function MobileBuyBar() {
  const { copied, error, copy } = useCopy();

  return (
    <div className="mobile-buy-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-2.5 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <Button
          variant="outline"
          onClick={() => void copy(CA)}
          className="h-11 flex-none whitespace-nowrap rounded-lg border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-accent"
        >
          {copied ? <Check className="h-4 w-4 text-pump" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy CA"}
        </Button>
        <Button
          asChild
          className="btn-shimmer h-11 flex-1 whitespace-nowrap rounded-lg bg-gold text-sm font-semibold text-gold-foreground hover:bg-gold/90"
        >
          <a href={PUMP_URL} target="_blank" rel="noreferrer">
            Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function useScrollFx(heroParallaxRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" },
    );

    const observe = () =>
      document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    observe();

    // Observe dynamically inserted elements (delayed stats, lazy suites, meme wall uploads, captions)
    const mutations = new MutationObserver(observe);
    mutations.observe(document.body, { childList: true, subtree: true });

    let raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? Math.min(1, y / max) : 0));

      if (!reduced && heroParallaxRef.current && y < 900) {
        heroParallaxRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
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
  }, [heroParallaxRef]);
}

const BUY_STEPS = [
  {
    num: "01",
    title: "Install a Solana wallet",
    body: "Download Phantom or Solflare from their official domains on mobile or browser. Store your recovery phrase offline on paper.",
    links: [
      { href: PHANTOM_URL, label: "Phantom" },
      { href: SOLFLARE_URL, label: "Solflare" },
    ],
  },
  {
    num: "02",
    title: "Load your wallet with SOL",
    body: "Purchase SOL directly inside your wallet or transfer SOL from an exchange. Leave at least 0.02 SOL for Solana network fees.",
  },
  {
    num: "03",
    title: "Verify the official CA",
    body: `Never search by ticker name alone. Copy the verified $ASTRO contract address below and confirm ${CA_START}…${CA_END} before trading.`,
    copy: true,
  },
  {
    num: "04",
    title: "Swap safely on pump.fun",
    body: "Open the verified $ASTRO pair on pump.fun, review the quoted token amount and simulation in your wallet, and confirm your swap.",
    links: [{ href: PUMP_URL, label: "Open $ASTRO on pump.fun" }],
  },
] as const;

const TOKENOMICS = [
  { label: "Total fixed supply", value: "1,000,000,000", note: "1B $ASTRO · No inflation" },
  { label: "Buy & sell tax", value: "0%", note: "Zero contract transfer tax" },
  { label: "Launch structure", value: "Fair Launch", note: "Public pump.fun bonding curve" },
  { label: "Network", value: "Solana", note: "Fast, low-fee SPL token" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ASTROCAT ($ASTRO) — Nine Lives in Orbit" },
      {
        name: "description",
        content:
          "Official portal for ASTROCAT ($ASTRO) on Solana. Verify the contract, explore live market data, learn Web3 safety in AstroCat Academy, and build memes.",
      },
      { property: "og:title", content: "ASTROCAT ($ASTRO) — Nine Lives in Orbit" },
      {
        property: "og:description",
        content:
          "The dark-space gold astronaut cat of Solana. Verified CA, live DEX Screener chart, AstroCat Academy, and creator tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@AstroCatCoinSol" },
    ],
  }),
  component: Index,
});

function Index() {
  const heroParallaxRef = useRef<HTMLDivElement | null>(null);
  useScrollFx(heroParallaxRef);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div className="progress pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-gold" />

      <SiteHeader />

      {/* HERO: Instant First Paint + 60fps Starfield & Orbit Parallax */}
      <section id="top" className="relative isolate overflow-hidden bg-space text-space-foreground">
        {/* Multi-layer GPU drifting starfield */}
        <div
          aria-hidden="true"
          className="starfield-layer-a pointer-events-none absolute -inset-24 -z-30 opacity-85"
        />
        <div
          aria-hidden="true"
          className="starfield-layer-b pointer-events-none absolute -inset-24 -z-30 opacity-65"
        />

        {/* Parallax + gentle orbit float hero artwork */}
        <div
          ref={heroParallaxRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 will-change-transform"
        >
          <img
            src={spaceScene}
            alt="Polished gold AstroCat astronaut coin floating in deep space"
            width={1672}
            height={941}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="hero-orbit h-full w-full object-cover object-[75%_center] opacity-85"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-space via-space/88 to-space/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-space/50"
        />

        <div className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="max-w-2xl">
            <p className="hero-enter flex flex-wrap items-center gap-2 text-xs font-medium text-gold">
              <span>Solana Memecoin</span>
              <span aria-hidden="true" className="text-space-muted">
                ·
              </span>
              <span className="text-space-muted">Fair Launched on pump.fun</span>
              <span aria-hidden="true" className="text-space-muted">
                ·
              </span>
              <span className="text-space-muted">0% Tax</span>
            </p>

            <h1
              className="hero-enter mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.06] text-space-foreground"
              style={delay(0.04)}
            >
              ASTROCAT. <span className="text-gold">Nine Lives in Orbit.</span>
            </h1>

            <p
              className="hero-enter mt-5 max-w-xl text-base leading-relaxed text-space-muted md:text-lg"
              style={delay(0.08)}
            >
              A community-owned golden astronaut cat exploring Solana one paw at a time. Verify the
              official contract below, track live liquidity, learn safe Web3 habits in AstroCat
              Academy, and create memes with the crew.
            </p>

            <div className="hero-enter mt-7 flex flex-wrap items-center gap-3" style={delay(0.11)}>
              <Button
                asChild
                className="btn-shimmer h-11 shrink-0 whitespace-nowrap rounded-lg bg-gold px-6 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
              >
                <a href={PUMP_URL} target="_blank" rel="noreferrer">
                  Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <ConnectWallet />
              <Button
                asChild
                variant="outline"
                className="h-11 shrink-0 whitespace-nowrap rounded-lg border-border bg-card/70 px-4 text-sm font-medium text-foreground transition-colors hover:border-gold/50 hover:bg-accent"
              >
                <a href={X_URL} target="_blank" rel="noreferrer">
                  Follow on X <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <VerifiedContractBar />
          </div>
        </div>
      </section>

      {/* SEAMLESS COSMIC TICKER */}
      <CosmicTicker />

      {/* ADJACENT PROOF: Live DEX Screener Market Telemetry */}
      <LiveStats />

      {/* ORIGIN LORE & FAIR TOKENOMICS */}
      <section
        id="story"
        className="cv-section starfield-grid mx-auto max-w-6xl px-6 py-20 md:py-28"
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div data-reveal="" className="overflow-hidden rounded-xl border border-border bg-card">
            <img
              src={orbitPortrait}
              alt="Mackerel tabby AstroCat inside a brushed gold and carbon astronaut helmet in deep space"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="aspect-square h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          <div
            data-reveal=""
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 md:p-9"
          >
            <div>
              <p className="text-sm font-medium text-gold">The origin story</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
                Eight lives on Earth. The ninth belongs to the crew.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Every classic internet mascot starts with a simple spark. ASTROCAT pairs the
                stripped-back transparency of Solana&apos;s best cat lore with a gold helmet, an
                open fair launch on pump.fun, and zero hidden allocations.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                No vague utility promises, no private insider unlocks, and no gatekeeping. Just a
                verifiable contract, real on-chain market data, newcomer safety education, and open
                creative tools anyone can use.
              </p>
            </div>

            <div
              id="tokenomics"
              className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6"
            >
              {TOKENOMICS.map((spec) => (
                <InteractiveCard
                  key={spec.label}
                  maxTilt={3}
                  className="rounded-lg border border-border bg-background/60 p-4"
                >
                  <p className="text-xs text-muted-foreground">{spec.label}</p>
                  <p className="font-mono-tabular mt-1.5 text-lg font-semibold text-gold md:text-xl">
                    {spec.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{spec.note}</p>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO BUY: 4-Step Editorial Guide with 3D Spotlight Cards */}
      <section
        id="how-to-buy"
        className="cv-section border-y border-border bg-card/40 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal="" className="max-w-2xl">
            <p className="text-sm font-medium text-gold">Onboarding briefing</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
              How to buy $ASTRO safely
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Four straightforward steps from a fresh Solana wallet to verified on-chain ownership.
            </p>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUY_STEPS.map((step, i) => (
              <InteractiveCard
                key={step.num}
                as="li"
                reveal
                style={delay(i * 0.045)}
                className="flex flex-col rounded-xl border border-border bg-card p-6"
              >
                <span className="font-mono-tabular text-sm font-semibold text-gold">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>

                {"links" in step && step.links && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {step.links.map((link) => (
                      <Button
                        key={link.label}
                        asChild
                        variant="outline"
                        size="sm"
                        className="h-9 rounded-lg border-border bg-background px-3.5 text-xs hover:border-gold/50 hover:bg-accent"
                      >
                        <a href={link.href} target="_blank" rel="noreferrer">
                          {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    ))}
                  </div>
                )}

                {"copy" in step && step.copy && <StepCopyButton />}
              </InteractiveCard>
            ))}
          </ol>
        </div>
      </section>

      {/* LIVE DARK CHART (Viewport-Gated Lazy Embed) */}
      <LiveChart />

      {/* CODE-SPLIT INTERACTIVE SUITES (Streamed with instant anchor fallbacks) */}
      <Suspense fallback={<SectionFallback id="academy" label="Loading AstroCat Academy…" />}>
        <AstroCatAcademy />
      </Suspense>

      <Suspense fallback={<SectionFallback id="memes" label="Loading Meme Maker…" />}>
        <MemeMaker />
      </Suspense>

      <Suspense fallback={<SectionFallback id="wall" label="Loading Community Meme Wall…" />}>
        <MemeWall />
      </Suspense>

      <Suspense fallback={<SectionFallback id="captions" label="Loading Caption Studio…" />}>
        <CaptionStudio />
      </Suspense>

      {/* ROADMAP & FAQ */}
      <Roadmap />
      <Faq />

      {/* FINAL CTA */}
      <section className="cv-section mx-auto max-w-6xl px-6 pb-24">
        <div
          data-reveal=""
          className="grid items-stretch gap-8 overflow-hidden rounded-xl border border-gold/25 bg-card p-6 md:grid-cols-[0.85fr_1.15fr] md:p-10"
        >
          <div className="overflow-hidden rounded-lg border border-border bg-space">
            <img
              src={moon}
              alt="Gold AstroCat planting a golden coin flag on the moon"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="aspect-square h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium text-gold">Join the crew</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
              Ready for liftoff?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Verify the contract, double-check the safety checklist in AstroCat Academy, and build
              something memorable with the Solana crew.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                className="btn-shimmer h-11 whitespace-nowrap rounded-lg bg-gold px-6 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
              >
                <a href={PUMP_URL} target="_blank" rel="noreferrer">
                  Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 whitespace-nowrap rounded-lg border-border bg-background px-5 text-sm hover:border-gold/50 hover:bg-accent"
              >
                <a href="#academy">Explore Academy</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="border-t border-border bg-space px-6 pb-24 pt-12 text-sm text-muted-foreground md:pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-center">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-foreground"
            >
              <img
                src="/favicon.png?v=astrocoin"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 rounded-full border border-gold/40"
              />
              <span>ASTROCAT</span>
            </a>

            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a
                href={X_URL}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold"
              >
                @AstroCatCoinSol
              </a>
              <a
                href={PUMP_URL}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold"
              >
                pump.fun
              </a>
              <a
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold"
              >
                DEX Screener
              </a>
              <a
                href={SOLSCAN_URL}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold"
              >
                Solscan
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 text-xs leading-relaxed text-muted-foreground md:flex-row md:items-center">
            <p className="max-w-2xl">
              $ASTRO is a community-driven meme coin on Solana with no intrinsic value and no
              expectation of financial return. Nothing on this site is financial or investment
              advice.
            </p>
            <p className="shrink-0">© 2026 ASTROCAT Community</p>
          </div>
        </div>
      </footer>

      <MobileBuyBar />
    </main>
  );
}
