import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { generateCaptions, type Caption } from "@/lib/captions.functions";
import { useCopy } from "@/hooks/use-copy";
import { Button } from "@/components/ui/button";
import { Check, Copy, Sparkles, LoaderCircle } from "lucide-react";

const chip = ["bg-primary text-primary-foreground", "bg-accent text-accent-foreground", "bg-sun text-foreground"];

function CaptionCard({ caption, index }: { caption: Caption; index: number }) {
  const { copied, error, copy } = useCopy();
  return <article className="ink hero-in flex min-w-0 flex-col gap-4 rounded-lg bg-card p-6">
    <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${chip[index % 3]}`}>{caption.platform}</span>
    <p className="flex-1 whitespace-pre-wrap break-words">{caption.text}</p>
    <Button variant="outline" className="w-fit" onClick={() => void copy(caption.text)}>{copied ? <Check /> : <Copy />}{copied ? "Copied" : "Copy"}</Button>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </article>;
}

export function CaptionStudio() {
  const gen = useServerFn(generateCaptions);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const run = async () => {
    setLoading(true);
    setError(undefined);
    const r = await gen().catch(() => ({ captions: [], error: "Something went wrong. Try again." }));
    setLoading(false);
    if (r.error) setError(r.error);
    else if (!r.captions.length) setError("No captions were returned. Please try again.");
    else setCaptions(r.captions);
  };

  return (
    <section id="captions" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="" className="text-center">
        <h2 className="font-display text-4xl md:text-6xl">
          Spread the word. <span className="text-primary">Copy & post.</span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">Fresh AstroCat captions for X, Telegram, Instagram and more.</p>
        <Button onClick={() => void run()} disabled={loading} className="mt-8 h-12 rounded-full px-7">
          {loading ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
          {loading ? "Writing captions…" : captions.length ? "Write new captions ✦" : "Write captions ✦"}
        </Button>
      </div>
      {error && <p role="alert" className="mt-4 text-center text-destructive">{error}</p>}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {captions.map((c, i) => (
          <CaptionCard key={`${i}-${c.text}`} caption={c} index={i} />
        ))}
      </div>
    </section>
  );
}
