const phases = [
  {
    tag: "Done",
    title: "Liftoff",
    body: "Fair launch on pump.fun. Contract live, website up, mission logo and coin art in the wild.",
    state: "done" as const,
    c: "bg-pump text-foreground",
  },
  {
    tag: "Now",
    title: "Crew building",
    body: "X account active, daily posts and meme contests, DEX Screener page claimed, GeckoTerminal and CoinGecko listings filed.",
    state: "now" as const,
    c: "bg-primary text-primary-foreground",
  },
  {
    tag: "Next",
    title: "Tools & toys",
    body: "Meme wall of fame, live holder stats, referral invites, a community-run treasury vote for the first big spend.",
    state: "next" as const,
    c: "bg-sun text-foreground",
  },
  {
    tag: "Someday",
    title: "Bigger orbit",
    body: "Bigger exchanges, real partnerships, and a cat on every dashboard in crypto. No promises — just a heading.",
    state: "next" as const,
    c: "bg-accent text-accent-foreground",
  },
];

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Roadmap() {
  return (
    <section id="roadmap" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="words" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Flight plan</p>
        <h2 className="mt-2 font-display text-5xl md:text-7xl">Roadmap</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Four stages from launch pad to orbit. No dates, no fake deadlines — just the order we're rowing in.
        </p>
      </div>

      <div className="relative mt-14">
        <div data-reveal="" className="pointer-events-none absolute left-[10%] right-[10%] top-8 hidden lg:block">
          <div className="draw border-t-[3px] border-dashed border-foreground" />
        </div>
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p, i) => (
            <li
              key={p.title}
              data-reveal="pop"
              style={{ ["--d" as string]: `${i * 0.12}s` }}
              className="ink pop flex flex-col rounded-3xl bg-card p-6"
            >
              <span className={`ink-sm flex h-12 w-12 items-center justify-center rounded-full font-display ${p.c}`}>
                {p.state === "done" ? <Check /> : p.state === "now" ? <span className="live-dot" /> : i + 1}
              </span>
              <span className="mt-4 w-fit rounded-full bg-background px-3 py-1 font-display text-xs uppercase tracking-widest">
                {p.tag}
              </span>
              <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
