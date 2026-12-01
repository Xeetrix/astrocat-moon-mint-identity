import { motion } from "framer-motion";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  underlineColor?: string;
}

export function SectionHeading({
  kicker,
  title,
  accentWord,
  subtitle,
  underlineColor = "#F2B92E",
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <motion.span
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="font-mono-tabular inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold"
      >
        {kicker}
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.05 }}
        className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-[3.35rem]"
      >
        {title} {accentWord && <span className="gold-gradient-text">{accentWord}</span>}
      </motion.h2>

      {/* Self-drawing gold/ember hairline */}
      <div className="mt-4 h-1.5 w-36 max-w-full overflow-hidden rounded-full bg-ivory/10 sm:w-48">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
          style={{ originX: 0, backgroundColor: underlineColor }}
          className="h-full w-full"
        />
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
