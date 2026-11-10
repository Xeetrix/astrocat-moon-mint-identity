import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateCaptions, type Caption } from "@/lib/captions.functions";

const chip = ["bg-primary text-primary-foreground", "bg-accent text-accent-foreground", "bg-sun text-foreground"];

export function CaptionStudio() {
  const gen = useServerFn(generateCaptions);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [copied, setCopied] = useState<number | null>(null);

  const run = async () => {
    setLoading(true);
    setError(undefined);
    const r = await gen().catch(() => ({ captions: [], error: "Something went wrong. Try again." }));
    setLoading(false);
    if (r.error) setError(r.error);
    else setCaptions(r.captions);
  };

  return (
    <section id="captions" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="" className="text-center">
        <h2 className="font-display text-4xl md:text-6xl">
          Spread the word. <span className="text-primary">Copy & post.</span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">Fresh AstroCat captions for X, Telegram, Instagram and more.</p>
        <button onClick={run} disabled={loading} className="ink pop mt-8 rounded-full bg-primary px-8 py-3 font-display text-lg text-primary-foreground disabled:opacity-60">
          {loading ? "Writing captions…" : captions.length ? "Write new captions ✦" : "Write captions ✦"}
        </button>
      </div>
      {error && <p className="mt-4 text-center text-destructive">{error}</p>}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {captions.map((c, i) => (
          <div key={i} className="ink hero-in flex flex-col gap-4 rounded-2xl bg-card p-6" style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <span className={`ink-sm w-fit rounded-full px-3 py-1 text-xs font-bold uppercase ${chip[i % 3]}`}>{c.platform}</span>
            <p className="flex-1 whitespace-pre-wrap">{c.text}</p>
            <button
              onClick={() => { navigator.clipboard.writeText(c.text); setCopied(i); setTimeout(() => setCopied(null), 1500); }}
              className="ink-sm pop w-fit rounded-full bg-background px-4 py-1.5 font-display text-sm"
            >{copied === i ? "Copied ✓" : "Copy"}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
