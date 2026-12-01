import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const RADIUS = 112;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const SEGMENTS = [
  {
    id: "liquidity",
    label: "Liquidity Pool",
    targetPct: 90,
    color: "#F2B92E",
    desc: "Locked into open Solana trading so every wallet enters and exits on the same fair floor.",
  },
  {
    id: "community",
    label: "Community & Listings",
    targetPct: 10,
    color: "#FF5A2A",
    desc: "Dedicated to community memes, tracker listings, and ecosystem momentum as orbit expands.",
  },
] as const;

const FOUR_LAWS = [
  {
    code: "LAW 01",
    title: "Fair Born",
    metric: "100%",
    body: "Launched publicly on pump.fun. No presale, no private rounds, and no insider allocation.",
    accent: "text-gold",
  },
  {
    code: "LAW 02",
    title: "Supply Sealed",
    metric: "1B CAP",
    body: "Mint authority permanently revoked. Fixed at 1,000,000,000 $ASTRO — no more can ever be minted.",
    accent: "text-ivory",
  },
  {
    code: "LAW 03",
    title: "Pool Burned",
    metric: "LOCKED",
    body: "Liquidity stays in open market rails so no single actor holds the keys to the pool.",
    accent: "text-ember",
  },
  {
    code: "LAW 04",
    title: "Nothing Taken",
    metric: "0% TAX",
    body: "0% buy tax and 0% sell tax. Keep 100% of your $ASTRO — only standard Solana network fees apply.",
    accent: "text-gold",
  },
] as const;

export function TokenomicsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [progress, setProgress] = useState(0); // 0 -> 1 driven by GSAP ScrollTrigger

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        val: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
        onUpdate: () => {
          setProgress(counter.val);
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const liqPct = Math.round(90 * progress);
  const commPct = Math.round(10 * progress);
  const totalPct = Math.min(100, liqPct + commPct);
  const supplyCount = Math.round(1_000_000_000 * progress);

  const liqLength = (liqPct / 100) * CIRCUMFERENCE;
  const commLength = (commPct / 100) * CIRCUMFERENCE;

  return (
    <section
      id="laws"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28"
    >
      <SectionHeading
        kicker="LIFE VI & VII • THE LAWS"
        title="Four Laws."
        accentWord="Zero Tricks."
        underlineColor="#F2B92E"
        subtitle="Immutable on-chain rules inspired by cate.meme. Transparent tokenomics you can verify yourself on Solscan."
      />

      <div className="mt-12 grid items-center gap-8 lg:grid-cols-[0.94fr_1.06fr]">
        {/* Animated Obsidian & Gold SVG Donut Chart */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="cate-card-gold relative flex flex-col items-center rounded-3xl p-6 sm:p-8"
        >
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 300 300" className="h-64 w-64 sm:h-72 sm:w-72">
              {/* Outer dark bezel */}
              <circle
                cx="150"
                cy="150"
                r={RADIUS + 23}
                fill="#07060A"
                stroke="rgba(242,185,46,0.3)"
                strokeWidth="2"
              />
              {/* Track */}
              <circle
                cx="150"
                cy="150"
                r={RADIUS}
                fill="none"
                stroke="rgba(244,237,224,0.08)"
                strokeWidth="38"
              />

              {/* Segment 1: 90% Liquidity Pool (Gold) */}
              <circle
                cx="150"
                cy="150"
                r={RADIUS}
                fill="none"
                stroke="#F2B92E"
                strokeWidth={hovered === "liquidity" ? 43 : 38}
                strokeDasharray={`${liqLength} ${CIRCUMFERENCE}`}
                strokeDashoffset={0}
                transform="rotate(-90 150 150)"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHovered("liquidity")}
                onMouseLeave={() => setHovered(null)}
              />

              {/* Segment 2: 10% Community & Listings (Ember) */}
              <circle
                cx="150"
                cy="150"
                r={RADIUS}
                fill="none"
                stroke="#FF5A2A"
                strokeWidth={hovered === "community" ? 43 : 38}
                strokeDasharray={`${commLength} ${CIRCUMFERENCE}`}
                strokeDashoffset={-liqLength}
                transform="rotate(-90 150 150)"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHovered("community")}
                onMouseLeave={() => setHovered(null)}
              />

              {/* Inner obsidian medallion */}
              <circle
                cx="150"
                cy="150"
                r={RADIUS - 22}
                fill="#0D0B12"
                stroke="rgba(242,185,46,0.28)"
                strokeWidth="2.5"
              />
            </svg>

            {/* Center Count-Up Readout */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-ember">
                {hovered === "liquidity"
                  ? "LIQUIDITY"
                  : hovered === "community"
                    ? "COMMUNITY"
                    : "FAIR LAUNCH"}
              </span>
              <span className="font-mono-tabular gold-gradient-text mt-1 font-display text-5xl font-bold">
                {hovered === "liquidity"
                  ? `${liqPct}%`
                  : hovered === "community"
                    ? `${commPct}%`
                    : `${totalPct}%`}
              </span>
              <span className="font-mono-tabular mt-1 text-xs font-semibold text-muted-foreground">
                $ASTRO
              </span>
            </div>
          </div>

          {/* Interactive Segment Legend */}
          <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
            {SEGMENTS.map((seg) => {
              const value = seg.id === "liquidity" ? liqPct : commPct;
              const isActive = hovered === seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onMouseEnter={() => setHovered(seg.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(seg.id)}
                  onBlur={() => setHovered(null)}
                  className={`rounded-2xl border p-3.5 text-left transition-all ${
                    isActive
                      ? "-translate-y-0.5 border-gold/50 bg-gold/10"
                      : "border-ivory/10 bg-obsidian/70 hover:border-ivory/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-ivory">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                      {seg.label}
                    </span>
                    <span className="font-mono-tabular font-display text-lg font-bold text-gold">
                      {value}%
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{seg.desc}</p>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Count-Up Supply Readout + cate.meme's 4 Laws */}
        <div className="grid gap-4">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="cate-card-gold rounded-3xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-gold">
                TOTAL FIXED SUPPLY
              </span>
              <span className="font-mono-tabular rounded-full border border-gold/35 bg-gold/10 px-3 py-0.5 text-[11px] font-bold text-gold">
                90% LP • 10% CREW
              </span>
            </div>
            <p className="font-mono-tabular gold-gradient-text mt-2 font-display text-3xl font-bold sm:text-5xl">
              {supplyCount.toLocaleString("en-US")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              One billion $ASTRO in existence. No hidden minting, no inflation, no backdoors.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {FOUR_LAWS.map((law, i) => (
              <motion.article
                key={law.code}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.06 * i }}
                whileHover={{ y: -4 }}
                className="cate-card rounded-2xl p-5 transition-colors hover:border-gold/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-[11px] font-bold tracking-[0.16em] text-muted-foreground">
                    {law.code}
                  </span>
                  <span
                    className={`font-mono-tabular font-display text-lg font-bold ${law.accent}`}
                  >
                    {law.metric}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-bold text-ivory">{law.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{law.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
