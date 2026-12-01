import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import astroCoinHero from "@/assets/astrocat-coin-hero.webp";
import astroMoon from "@/assets/astrocat-moon.jpg";
import astroRocket from "@/assets/astrocat-rocket.jpg";
import astroSpaceWide from "@/assets/astrocat-space-wide.png";
import academyScene from "@/assets/images/astrocat_academy_scene_1795968868206.jpg";
import orbitPortrait from "@/assets/images/astrocat_orbit_portrait_1795968868419.jpg";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { CatPawCursor } from "@/components/CatPawCursor";
import { Faq } from "@/components/Faq";
import { Roadmap } from "@/components/Roadmap";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteHeader } from "@/components/SiteHeader";
import { TokenomicsSection } from "@/components/TokenomicsSection";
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

gsap.registerPlugin(ScrollTrigger);

const HERO_WORD_1 = "ASTROCAT";
const HERO_WORD_2 = "ONE COIN. ONE SPACE CAT. NO PROMISES.";

function CopyCaBox({ compact = false }: { compact?: boolean }) {
  const { copied, error, copy } = useCopy();

  return (
    <div className={`cate-card-gold relative rounded-2xl ${compact ? "p-4" : "p-4 sm:p-5"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
          OFFICIAL SOLANA CONTRACT ADDRESS (CA)
        </span>
        <span className="font-mono-tabular text-xs font-semibold text-muted-foreground">
          Verify: {CA_START}…{CA_END}
        </span>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <code className="font-mono-tabular min-w-0 flex-1 break-all rounded-xl border border-ivory/15 bg-obsidian/90 px-4 py-3 text-xs font-bold text-ivory sm:text-sm">
          {CA}
        </code>

        <div className="relative shrink-0">
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 8, scale: 0.5, rotate: -8 }}
                animate={{ opacity: 1, y: -12, scale: 1.05, rotate: 3 }}
                exit={{ opacity: 0, y: -22, scale: 0.7 }}
                transition={{ type: "spring", stiffness: 520, damping: 18 }}
                className="pointer-events-none absolute -top-9 right-0 z-20 whitespace-nowrap rounded-full border border-obsidian bg-gold px-3 py-0.5 font-display text-xs font-bold text-obsidian shadow-[0_6px_18px_rgba(242,185,46,0.45)]"
              >
                Copied!
              </motion.span>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={() => void copy(CA)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            className="cate-btn-gold inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 font-display text-sm font-bold sm:w-auto"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied!" : "Copy CA"}
          </motion.button>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs font-bold text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

const NINE_LIVES = [
  {
    life: "LIFE I",
    title: "Awakening",
    body: "Born fairly on Solana in full public view. No curtain, no private sale, no privileged wallet.",
  },
  {
    life: "LIFE II",
    title: "The Omen",
    body: "First, a dog ran into the light. The world laughed, and the laughter became a market. Legends leave doors open behind them.",
  },
  {
    life: "LIFE III",
    title: "The Coin",
    body: "A gold medallion carrying one fearless space tabby. One coin. One space cat. No promises.",
  },
  {
    life: "LIFE IV",
    title: "The Launch",
    body: "Thrusters lit on golden rails, leaving gravity behind with a trail of sparkling $ASTRO medallions.",
  },
  {
    life: "LIFE V",
    title: "The Landing",
    body: "Golden boots on the lunar ridge, banner raised high while Earth glows calmly over the horizon.",
  },
  {
    life: "LIFE VI",
    title: "The Law",
    body: "Four clear, immutable rules written directly into the chain from the very first block.",
  },
  {
    life: "LIFE VII",
    title: "The Number",
    body: "1,000,000,000 fixed supply. 0% buy tax. 0% sell tax. Simple math anyone can audit in seconds.",
  },
  {
    life: "LIFE VIII",
    title: "The Ritual",
    body: "Wallet. SOL. Verify the contract character-by-character. Swap without middlemen.",
  },
  {
    life: "LIFE IX",
    title: "Yours",
    body: "Eight lives were hers. The ninth belongs to every meme maker and holder watching the stars.",
    featured: true,
  },
] as const;

const BUY_STEPS = [
  {
    step: "STEP 01",
    title: "Set up a wallet",
    body: "Install a self-custody Solana wallet like Phantom or Solflare. Write your secret recovery phrase down offline and never share it.",
    cta: { href: PHANTOM_URL, label: "Get Phantom" },
    secondaryCta: { href: SOLFLARE_URL, label: "Solflare" },
  },
  {
    step: "STEP 02",
    title: "Add SOL to your wallet",
    body: "Buy SOL inside your wallet app or transfer SOL from an exchange. Leave a tiny buffer of SOL for Solana network gas fees.",
  },
  {
    step: "STEP 03",
    title: "Buy $ASTRO",
    body: `Open $ASTRO on pump.fun, verify the official contract address (${CA_START}…${CA_END}) character-by-character, and swap your SOL for $ASTRO.`,
    cta: { href: PUMP_URL, label: "Swap on pump.fun" },
    showCopy: true,
  },
] as const;

const ACADEMY_LESSONS = [
  {
    tag: "LESSON 01",
    title: "Guard Your Seed Phrase",
    body: "Your 12 or 24 recovery words are your vault key. No real project, admin, or support agent will ever ask for them.",
  },
  {
    tag: "LESSON 02",
    title: "Always Verify the CA",
    body: `Copy the official contract address directly (${CA_START}…${CA_END}) and cross-check it on Solscan before approving any swap.`,
  },
  {
    tag: "LESSON 03",
    title: "Memecoin Honesty",
    body: "Memecoins move fast and carry real volatility. Never commit money you need for rent or bills — keep it fun and responsible.",
  },
] as const;

function StepMiniCopy() {
  const { copied, error, copy } = useCopy();
  return (
    <div className="mt-3">
      <motion.button
        type="button"
        onClick={() => void copy(CA)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        className="cate-btn-outline inline-flex h-10 items-center gap-1.5 rounded-xl px-4 font-display text-xs font-bold uppercase tracking-wider text-gold"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? "Copied CA!" : "Copy Official CA"}
      </motion.button>
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-bold text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

function FloatingBuyButton() {
  return (
    <motion.a
      href={PUMP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Buy $ASTRO Now"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.6 }}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.94 }}
      className="cate-btn-gold fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold sm:px-6 sm:py-3.5 sm:text-base"
    >
      <Rocket className="h-4 w-4" />
      <span>Buy $ASTRO</span>
    </motion.a>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ASTROCAT ($ASTRO) — One Coin. One Space Cat. No Promises." },
      {
        name: "description",
        content:
          "ASTROCAT ($ASTRO) on Solana — inspired by cate.meme. Real AstroCat imagery, Nine Lives lore, The 4 Laws, animated tokenomics, The Ritual, and AstroCat Academy.",
      },
      {
        property: "og:title",
        content: "ASTROCAT ($ASTRO) — One Coin. One Space Cat. No Promises.",
      },
      {
        property: "og:description",
        content:
          "Fair-born Solana cat memecoin. Verify the official CA, read the Nine Lives, and follow The Ritual.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@AstroCatCoinSol" },
    ],
  }),
  component: Index,
});

function Index() {
  const pageRef = useRef<HTMLElement | null>(null);

  // Global scroll progress hairline + GSAP ScrollTrigger parallax on real AstroCat imagery
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: gsap.Context | null = null;

    if (!reduced && pageRef.current) {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement ?? img,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      }, pageRef.current);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, []);

  return (
    <main ref={pageRef} className="cosmos-bg relative min-h-screen overflow-x-clip text-foreground">
      {/* Top Gold-to-Ember Scroll Progress Hairline */}
      <div className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-gradient-to-r from-gold via-ember to-gold" />

      {/* Custom Desktop Cat Paw Cursor (automatically hidden on mobile) */}
      <CatPawCursor />

      {/* Subtle Floating Cosmic Sparkles, Paws & Gold Coins */}
      <AmbientBackdrop />

      {/* Sticky Marquee + Obsidian Glass Navbar */}
      <SiteHeader />

      {/* ==================================================================
          1. HERO SECTION (Right-side real AstroCat blended into background)
      ================================================================== */}
      <section
        id="top"
        className="relative z-10 overflow-hidden pb-16 pt-12 md:min-h-[82vh] md:pb-28 md:pt-20"
      >
        {/* Full-bleed Right-Side Background Real AstroCat Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          <div className="h-full w-full opacity-45 sm:opacity-70 lg:opacity-90">
            <motion.img
              src={astroSpaceWide}
              alt=""
              fetchPriority="high"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{
                opacity: 1,
                scale: [1.03, 1.06, 1.03],
                y: [0, -10, 0],
              }}
              transition={{
                opacity: { duration: 0.85, ease: "easeOut" },
                scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="h-full w-full object-cover object-[74%_center] lg:object-right"
            />
          </div>

          {/* Soft golden ambient halo on the right side */}
          <div className="absolute right-[-6%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-gold/12 blur-[120px]" />

          {/* Left-to-right obsidian fade so left copy stays crisp while right coin glows in background */}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/20 lg:from-obsidian lg:via-obsidian/60 lg:to-transparent" />

          {/* Top & bottom seamless fades into the cosmic canvas */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-obsidian/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Left-aligned Hero Content leaving the right background open for the real AstroCat coin */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="font-mono-tabular inline-flex items-center gap-2 rounded-full border border-gold/35 bg-obsidian/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-ember" />
              <span>SOLANA • FAIR BORN • $ASTRO</span>
            </motion.div>

            {/* Letter-by-letter spring bounce title */}
            <h1 className="mt-5 font-display font-bold leading-[1.04] tracking-tight">
              <span
                className="gold-gradient-text block text-5xl sm:text-7xl md:text-[5.2rem]"
                aria-label={HERO_WORD_1}
              >
                {HERO_WORD_1.split("").map((char, idx) => (
                  <motion.span
                    key={`w1-${idx}`}
                    initial={{ opacity: 0, y: 36, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 16,
                      delay: idx * 0.04,
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span
                className="mt-3 block text-2xl text-ivory sm:text-3xl md:text-[2.15rem]"
                aria-label={HERO_WORD_2}
              >
                {HERO_WORD_2.split(" ").map((word, idx) => (
                  <motion.span
                    key={`w2-${idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 18,
                      delay: 0.28 + idx * 0.06,
                    }}
                    className="mr-2.5 inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.44 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            >
              First, a dog ran into the light. Now a golden space cat takes orbit on Solana. Fixed
              1B supply, 0% buy/sell tax, and transparent on-chain laws — nothing hidden, nothing
              promised.
            </motion.p>

            {/* Compact cate.meme Token Parameters Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg"
            >
              {[
                { label: "SUPPLY", value: "1B FIXED" },
                { label: "TAX", value: "0% / 0%" },
                { label: "LAUNCH", value: "FAIR BORN" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-ivory/15 bg-obsidian/75 px-3.5 py-2.5 backdrop-blur-md"
                >
                  <p className="font-mono-tabular text-[10px] font-bold tracking-[0.16em] text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="font-mono-tabular mt-0.5 font-display text-sm font-bold text-gold sm:text-base">
                    {stat.value}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.56 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href={PUMP_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                className="cate-btn-gold inline-flex h-12 items-center gap-2 rounded-xl px-6 font-display text-base font-bold"
              >
                <Rocket className="h-4 w-4" />
                Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                href={X_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                className="cate-btn-outline inline-flex h-12 items-center gap-2 rounded-xl px-5 font-display text-sm font-bold backdrop-blur-md"
              >
                Follow on X <ArrowUpRight className="h-4 w-4 text-gold" />
              </motion.a>

              <motion.a
                href={SOLSCAN_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                className="cate-btn-outline inline-flex h-12 items-center gap-2 rounded-xl px-5 font-display text-sm font-bold backdrop-blur-md"
              >
                Solscan <ArrowUpRight className="h-4 w-4 text-gold" />
              </motion.a>
            </motion.div>

            {/* Official Contract Address Copy Bar */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.62 }}
              className="mt-7 max-w-xl"
            >
              <CopyCaBox />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          2. THE LORE — NINE LIVES (Signature cate.meme narrative + Real Images)
      ================================================================== */}
      <section id="lives" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          kicker="THE LORE • NINE LIVES"
          title="Eight lives were hers."
          accentWord="The ninth is yours."
          underlineColor="#FF5A2A"
          subtitle="Follow the nine lives of ASTROCAT — told through real cosmic imagery and transparent on-chain conviction."
        />

        {/* Real AstroCat Cinematic Visual Triptych with GSAP Parallax */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <motion.figure
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="cate-card-gold relative overflow-hidden rounded-3xl lg:col-span-7"
          >
            <img
              src={astroSpaceWide}
              alt="Real ASTROCAT ($ASTRO) golden coin drifting through deep starlight"
              loading="lazy"
              decoding="async"
              data-parallax-img
              className="aspect-[16/10] w-full scale-110 object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent p-5">
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                LIFE III • THE COIN
              </span>
              <p className="mt-1 font-display text-lg font-bold text-ivory">
                One coin. One space cat. No promises.
              </p>
            </figcaption>
          </motion.figure>

          <div className="grid grid-cols-2 gap-5 lg:col-span-5">
            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.08 }}
              className="cate-card relative overflow-hidden rounded-3xl"
            >
              <img
                src={astroRocket}
                alt="Real AstroCat astronaut riding a golden rocket into orbit"
                loading="lazy"
                decoding="async"
                data-parallax-img
                className="aspect-square w-full scale-110 object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-transparent p-3.5">
                <span className="font-mono-tabular text-[10px] font-bold tracking-[0.16em] text-gold">
                  LIFE IV • LAUNCH
                </span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.14 }}
              className="cate-card relative overflow-hidden rounded-3xl"
            >
              <img
                src={astroMoon}
                alt="Real AstroCat astronaut planting a golden flag on the lunar surface"
                loading="lazy"
                decoding="async"
                data-parallax-img
                className="aspect-square w-full scale-110 object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-transparent p-3.5">
                <span className="font-mono-tabular text-[10px] font-bold tracking-[0.16em] text-gold">
                  LIFE V • LANDING
                </span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.18 }}
              className="cate-card relative col-span-2 overflow-hidden rounded-3xl"
            >
              <img
                src={orbitPortrait}
                alt="Real tabby cat astronaut inside a brushed gold space helmet"
                loading="lazy"
                decoding="async"
                data-parallax-img
                className="aspect-[16/8] w-full scale-110 object-cover object-center"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-transparent p-4">
                <span className="font-mono-tabular text-[10px] font-bold tracking-[0.16em] text-ember">
                  LIFE IX • YOURS
                </span>
                <p className="font-display text-sm font-bold text-ivory">
                  Built by the community watching from Earth and orbit.
                </p>
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* All Nine Lives Narrative Cards */}
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NINE_LIVES.map((item, idx) => (
            <motion.li
              key={item.life}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 240, damping: 20, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-5 transition-colors ${
                "featured" in item && item.featured
                  ? "cate-card-gold"
                  : "cate-card hover:border-gold/35"
              }`}
            >
              <span className="font-mono-tabular text-[11px] font-bold tracking-[0.18em] text-gold">
                {item.life}
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ivory">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ==================================================================
          3. THE LAWS & TOKENOMICS (Animated Donut + Count-Up + 4 Laws)
      ================================================================== */}
      <TokenomicsSection />

      {/* ==================================================================
          4. THE RITUAL — HOW TO BUY (EXACT 3 STEPS)
      ================================================================== */}
      <section id="ritual" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          kicker="LIFE VIII • THE RITUAL"
          title="How To Buy"
          accentWord="$ASTRO"
          underlineColor="#F2B92E"
          subtitle="Three clear steps from wallet setup to verified on-chain swap."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {BUY_STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 240, damping: 20, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="cate-card flex flex-col rounded-3xl p-6 transition-colors hover:border-gold/45 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-gold">
                  {item.step}
                </span>
                <Wallet className="h-5 w-5 text-muted-foreground/70" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-ivory">{item.title}</h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.body}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {"cta" in item && item.cta && (
                  <motion.a
                    href={item.cta.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    className="cate-btn-gold inline-flex h-10 items-center gap-1.5 rounded-xl px-4 font-display text-sm font-bold"
                  >
                    {item.cta.label} <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                )}
                {"secondaryCta" in item && item.secondaryCta && (
                  <motion.a
                    href={item.secondaryCta.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    className="cate-btn-outline inline-flex h-10 items-center gap-1.5 rounded-xl px-4 font-display text-sm font-bold"
                  >
                    {item.secondaryCta.label} <ArrowUpRight className="h-4 w-4 text-gold" />
                  </motion.a>
                )}
              </div>

              {"showCopy" in item && item.showCopy && <StepMiniCopy />}
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ==================================================================
          5. ASTROCAT ACADEMY (Mirroring cate.meme's CATE Academy Safety Guide)
      ================================================================== */}
      <section id="academy" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          kicker="ASTROCAT ACADEMY • SAFETY FIRST"
          title="Learn Before"
          accentWord="You Launch."
          underlineColor="#FF5A2A"
          subtitle="Inspired by CATE Academy — concise, beginner-friendly Solana safety fundamentals with no wallet connection required."
        />

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Real AstroCat Observatory Image with Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="cate-card-gold relative overflow-hidden rounded-3xl"
          >
            <img
              src={academyScene}
              alt="Real AstroCat studying a golden star chart inside an orbital observatory"
              loading="lazy"
              decoding="async"
              data-parallax-img
              className="aspect-[16/10] w-full scale-110 object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian via-obsidian/75 to-transparent p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                <BookOpen className="h-4 w-4" />
                <span>Self-Custody Basics • Free To Read</span>
              </div>
              <ShieldCheck className="h-5 w-5 text-ember" />
            </div>
          </motion.div>

          {/* 3 Concise Safety Lesson Cards */}
          <div className="space-y-4">
            {ACADEMY_LESSONS.map((lesson, idx) => (
              <motion.article
                key={lesson.tag}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 240, damping: 20, delay: idx * 0.08 }}
                whileHover={{ x: 4 }}
                className="cate-card rounded-2xl p-5 transition-colors hover:border-gold/40"
              >
                <span className="font-mono-tabular text-[11px] font-bold tracking-[0.18em] text-ember">
                  {lesson.tag}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-ivory">{lesson.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {lesson.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          6. ROADMAP — IN PLAIN ENGLISH (GSAP Self-Drawing Timeline)
      ================================================================== */}
      <Roadmap />

      {/* ==================================================================
          7. FAQ
      ================================================================== */}
      <Faq />

      {/* ==================================================================
          8. FOOTER WITH VERIFIED CONTRACT ADDRESS + OFFICIAL LINKS
      ================================================================== */}
      <footer className="relative z-10 border-t border-ivory/10 bg-obsidian/95 pb-24 pt-16 sm:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="text-center"
          >
            <img
              src={astroCoinHero}
              alt="ASTROCAT official gold coin emblem"
              width={72}
              height={72}
              loading="lazy"
              className="mx-auto h-18 w-18 rounded-full border border-gold/55 object-cover shadow-[0_0_28px_rgba(242,185,46,0.32)]"
            />
            <h2 className="gold-gradient-text mt-4 font-display text-3xl font-bold sm:text-4xl">
              ASTROCAT ($ASTRO)
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base">
              One coin. One space cat. No promises. Verify the contract address below and explore on
              Solana.
            </p>
          </motion.div>

          {/* Footer Contract Address Copy Box */}
          <div className="mx-auto mt-8 max-w-2xl">
            <CopyCaBox compact />
          </div>

          {/* Official Links — X, pump.fun, DEX Screener, Solscan ONLY */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {[
              { href: X_URL, label: "Twitter / X", primary: true },
              { href: PUMP_URL, label: "pump.fun", primary: false },
              { href: DEXSCREENER_URL, label: "DEX Screener", primary: false },
              { href: SOLSCAN_URL, label: "Solscan", primary: false },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.94 }}
                className={`inline-flex h-11 items-center gap-1.5 rounded-xl px-5 font-display text-sm font-bold ${
                  social.primary ? "cate-btn-gold" : "cate-btn-outline"
                }`}
              >
                {social.label} <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground/80">
            $ASTRO is a memecoin created purely for entertainment and internet culture with no
            intrinsic financial value and no expectation of return. Nothing on this site is
            financial advice. © 2026 ASTROCAT Community.
          </p>
        </div>
      </footer>

      {/* Always-visible Floating Gold Buy Button */}
      <FloatingBuyButton />
    </main>
  );
}
