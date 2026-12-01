import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const PHASES = [
  {
    num: "01",
    phase: "Phase 1 — Launch",
    badge: "LIVE",
    body: "We launch the coin, make the website, and build the X community.",
    badgeClass: "border-gold/45 bg-gold/15 text-gold",
    dotColor: "#F2B92E",
  },
  {
    num: "02",
    phase: "Phase 2 — Grow",
    badge: "NEXT",
    body: "More memes, more holders, get listed on CoinGecko / CoinMarketCap.",
    badgeClass: "border-ember/45 bg-ember/15 text-ember",
    dotColor: "#FF5A2A",
  },
  {
    num: "03",
    phase: "Phase 3 — Expand",
    badge: "SOON",
    body: "Merch, stickers, collabs with other meme pages, fun events.",
    badgeClass: "border-ivory/25 bg-ivory/10 text-ivory",
    dotColor: "#F2B92E",
  },
  {
    num: "04",
    phase: "Phase 4 — Moon",
    badge: "ORBIT",
    body: "Bigger community, bigger memes, keep building together.",
    badgeClass: "border-gold/45 bg-gold/15 text-gold",
    dotColor: "#FF5A2A",
  },
] as const;

export function Roadmap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    const line = lineRef.current;
    if (!el || !line) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Self-drawing gold-to-ember timeline spine tied to scroll
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        },
      );

      // Pop milestone nodes
      gsap.utils.toArray<HTMLElement>(".roadmap-dot").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0, rotate: -45 },
          {
            scale: 1,
            rotate: 0,
            duration: 0.55,
            ease: "back.out(2.2)",
            scrollTrigger: {
              trigger: dot,
              start: "top 82%",
              once: true,
            },
          },
        );
      });

      // Slide cards in alternating left / right
      gsap.utils.toArray<HTMLElement>(".roadmap-card").forEach((card, index) => {
        const fromX = index % 2 === 0 ? -56 : 56;
        gsap.fromTo(
          card,
          { opacity: 0, x: fromX },
          {
            opacity: 1,
            x: 0,
            duration: 0.68,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="roadmap" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading
        kicker="MISSION TIMELINE • PLAIN ENGLISH"
        title="Roadmap —"
        accentWord="No Jargon"
        underlineColor="#FF5A2A"
        subtitle="No empty corporate promises. Just four plain-English milestones as the space cat crew grows."
      />

      <div ref={containerRef} className="relative mt-14">
        {/* Background spine track */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-5 top-4 w-1 rounded-full bg-ivory/10 md:left-1/2 md:-translate-x-1/2"
        />

        {/* Animated GSAP self-drawing gold-to-ember timeline spine */}
        <div
          ref={lineRef}
          aria-hidden="true"
          style={{ transformOrigin: "top center" }}
          className="absolute bottom-4 left-5 top-4 w-1 rounded-full bg-gradient-to-b from-gold via-ember to-gold md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="relative space-y-8 md:space-y-12">
          {PHASES.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <li
                key={item.phase}
                className="relative grid grid-cols-1 items-center pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
              >
                {/* Popping milestone dot */}
                <div
                  className="roadmap-dot font-mono-tabular absolute left-1 top-6 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-obsidian text-xs font-bold text-obsidian shadow-[0_0_20px_rgba(242,185,46,0.45)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  style={{ backgroundColor: item.dotColor }}
                >
                  {item.num}
                </div>

                {/* Alternating Left / Right Obsidian Card */}
                <div className={isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"}>
                  <article className="roadmap-card cate-card rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-gold/45 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold text-ivory sm:text-[1.65rem]">
                        {item.phase}
                      </h3>
                      <span
                        className={`font-mono-tabular rounded-full border px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {item.body}
                    </p>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
