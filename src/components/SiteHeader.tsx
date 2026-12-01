import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import astroCoinHero from "@/assets/astrocat-coin-hero.webp";
import { PRIMARY_NAV, PUMP_URL, X_URL } from "@/lib/project";

const MARQUEE_PHRASES = [
  "ONE COIN • ONE SPACE CAT • NO PROMISES •",
  "ASTROCAT ($ASTRO) ON SOLANA •",
  "1,000,000,000 FIXED SUPPLY • 0% TAX •",
  "FAIR BORN • SUPPLY SEALED • POOL BURNED •",
  "EIGHT LIVES WERE HERS • THE NINTH IS YOURS •",
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {/* Infinite Gold-on-Obsidian Top Marquee */}
      <div
        aria-label="ASTROCAT marquee"
        className="marquee-wrap overflow-hidden border-b border-gold/25 bg-gold py-1.5 text-obsidian"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="font-mono-tabular flex shrink-0 items-center gap-6 pr-6 text-xs font-bold uppercase tracking-[0.14em]"
            >
              {MARQUEE_PHRASES.map((phrase) => (
                <span key={`${dup}-${phrase}`} className="whitespace-nowrap">
                  {phrase}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Obsidian Glass Navigation Bar */}
      <header className="border-b border-ivory/10 bg-obsidian/88 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Real AstroCat Medallion + Wordmark */}
          <motion.a
            href="#top"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-wide text-ivory sm:text-xl"
          >
            <img
              src={astroCoinHero}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border border-gold/60 object-cover shadow-[0_0_16px_rgba(242,185,46,0.35)]"
            />
            <span>ASTROCAT</span>
            <span className="font-mono-tabular hidden rounded-md border border-gold/30 bg-gold/10 px-1.5 py-0.5 text-[11px] font-bold text-gold sm:inline-block">
              $ASTRO
            </span>
          </motion.a>

          {/* Zone 2: Clean cate.meme Chapter Links */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 text-sm font-semibold text-ivory/75 lg:flex"
          >
            {PRIMARY_NAV.map((item) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.96 }}
                className="shrink-0 whitespace-nowrap transition-colors hover:text-gold"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Zone 3: Gold Buy CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <motion.a
              href={PUMP_URL}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="cate-btn-gold hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-4 font-display text-sm font-bold lg:inline-flex"
            >
              Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
            </motion.a>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="cate-btn-outline inline-flex h-10 w-10 items-center justify-center rounded-xl text-gold lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-ivory/10 bg-card lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
                {PRIMARY_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 font-display text-base font-bold text-ivory/90 transition-colors hover:bg-muted hover:text-gold"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-2 flex flex-wrap gap-2.5 border-t border-ivory/10 pt-3">
                  <a
                    href={PUMP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="cate-btn-gold inline-flex items-center gap-1 rounded-xl px-4 py-2 font-display text-sm font-bold"
                  >
                    Buy $ASTRO <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={X_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="cate-btn-outline inline-flex items-center gap-1 rounded-xl px-4 py-2 font-display text-sm font-bold"
                  >
                    Follow on X <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
