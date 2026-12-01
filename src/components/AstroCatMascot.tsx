import { useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import astroCoinHero from "@/assets/astrocat-coin-hero.webp";

/**
 * Real AstroCat gold medallion hero showcase (ZERO cartoon SVG).
 * Features smooth cosmic float, 3D mouse-follow tilt, slow orbital ring,
 * and interactive click-to-pulse glow.
 */
export function AstroCatMascot() {
  const [pulseCount, setPulseCount] = useState(0);
  const [showMeow, setShowMeow] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const triggerPulse = () => {
    setPulseCount((c) => c + 1);
    setShowMeow(true);
    window.setTimeout(() => setShowMeow(false), 950);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 [perspective:1000px]"
    >
      {/* Warm gold & ember cosmic aura behind the real AstroCat medallion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-12 rounded-full bg-ember/15 blur-2xl"
      />

      {/* Slowly orbiting gold dashed telemetry ring */}
      <div
        aria-hidden="true"
        className="ambient-spin pointer-events-none absolute h-[96%] w-[96%] rounded-full border border-dashed border-gold/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[86%] w-[86%] rounded-full border border-ivory/10"
      />

      {/* Click MEOW / ORBIT speech bubble */}
      <AnimatePresence>
        {showMeow && (
          <motion.div
            key={pulseCount}
            initial={{ opacity: 0, scale: 0.5, y: 12, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, y: -12, rotate: 4 }}
            exit={{ opacity: 0, scale: 0.7, y: -24 }}
            transition={{ type: "spring", stiffness: 460, damping: 18 }}
            className="pointer-events-none absolute -top-2 right-6 z-30 rounded-full border border-gold/60 bg-obsidian px-4 py-1.5 font-display text-sm font-bold tracking-wider text-gold shadow-[0_10px_28px_rgba(242,185,46,0.4)]"
          >
            $ASTRO • MEOW!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Levitating 3D-tilting REAL AstroCat image medallion */}
      <motion.button
        type="button"
        onClick={triggerPulse}
        aria-label="Real ASTROCAT gold medallion — tap to pulse"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        whileTap={{ scale: 0.96 }}
        className="group relative z-20 w-[86%] overflow-hidden rounded-[2rem] border border-gold/45 bg-obsidian shadow-[0_28px_80px_-20px_rgba(242,185,46,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <img
          src={astroCoinHero}
          alt="ASTROCAT ($ASTRO) official gold medallion featuring a space cat in deep orbit"
          width={512}
          height={512}
          fetchPriority="high"
          className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Subtle golden sheen overlay on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/35 via-transparent to-gold/15 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Bottom medallion stamp */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-gold/30 bg-obsidian/80 px-3.5 py-2 backdrop-blur-md">
          <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-widest text-gold">
            SOLANA • $ASTRO
          </span>
          <span className="font-mono-tabular text-[11px] font-bold text-ivory/80">
            1,000,000,000 CAP
          </span>
        </div>
      </motion.button>
    </div>
  );
}
