import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateCaptions, type Caption } from "@/lib/captions.functions";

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
    <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <h2 className="text-center font-display text-4xl md:text-5xl">
        Spread the word. <em className="text-primary">Copy & post.</em>
      </h2>
      <p className="mt-4 text-center text-lg text-muted-foreground">Fresh AstroCat captions for X, Telegram, Instagram and more.</p>
      <div className="mt-8 flex justify-center">
        <button onClick={run} disabled={loading} className="rounded-full bg-primary px-7 py-3 font-display text-primary-foreground disabled:opacity-60">
          {loading ? "Writing captions…" : captions.length ? "Write new captions ✦" : "Write captions ✦"}
        </button>
      </div>
      {error && <p className="mt-4 text-center text-destructive">{error}</p>}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {captions.map((c, i) => (
          <div key={i} data-reveal="" className="in flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
            <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase text-primary">{c.platform}</span>
            <p className="flex-1 whitespace-pre-wrap">{c.text}</p>
            <button
              onClick={() => { navigator.clipboard.writeText(c.text); setCopied(i); setTimeout(() => setCopied(null), 1500); }}
              className="w-fit rounded-full border-2 border-primary px-4 py-1.5 font-display text-sm text-primary"
            >{copied === i ? "Copied ✓" : "Copy"}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
