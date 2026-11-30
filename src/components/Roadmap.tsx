import type { CSSProperties } from "react";
import { InteractiveCard } from "@/components/InteractiveCard";

const PHASES = [
  {
    step: "01",
    status: "Completed",
    title: "Fair Liftoff",
    body: "Launched openly on pump.fun with a fixed 1B supply, 0% token tax, and verifiable contract metadata on Solana.",
    active: false,
  },
  {
    step: "02",
    status: "Live now",
    title: "Academy & Creator Suite",
    body: "Live DEX Screener chart, AstroCat Academy scam-spotter tools, Canvas Meme Maker, signed-URL Meme Wall, and Caption Studio.",
    active: true,
  },
  {
    step: "03",
    status: "In progress",
    title: "Global Crew Expansion",
    body: "Organic community raids on X, holder-submitted artwork packs, and transparent listings across major token trackers.",
    active: true,
  },
  {
    step: "04",
    status: "Horizon",
    title: "Deeper Orbit",
    body: "Community-driven collaborations, wider liquidity venues, and new open creative tools. Direction, never financial promises.",
    active: false,
  },
] as const;

export function Roadmap() {
  return (
    <section id="roadmap" className="cv-section border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal="" className="max-w-2xl">
          <p className="text-sm font-medium text-gold">Flight plan</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
            Roadmap in plain English
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            What has shipped so far and where the community is heading next. Future milestones are
            shared goals, not guarantees.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase, i) => (
            <InteractiveCard
              key={phase.title}
              as="li"
              reveal
              style={{ ["--d" as string]: `${i * 0.045}s` } as CSSProperties}
              className={`flex flex-col rounded-xl border p-6 ${
                phase.active ? "border-gold/40 bg-card" : "border-border bg-background/60"
              }`}
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono-tabular font-semibold text-gold">{phase.step}</span>
                <span aria-hidden="true" className="text-muted-foreground">
                  ·
                </span>
                <span
                  className={phase.active ? "font-medium text-foreground" : "text-muted-foreground"}
                >
                  {phase.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-foreground">{phase.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {phase.body}
              </p>
            </InteractiveCard>
          ))}
        </ol>
      </div>
    </section>
  );
}
