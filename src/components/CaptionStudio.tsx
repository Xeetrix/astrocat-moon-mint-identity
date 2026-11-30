import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Copy, LoaderCircle, Sparkles } from "lucide-react";
import { generateCaptions, type Caption } from "@/lib/captions.functions";
import { useCopy } from "@/hooks/use-copy";
import { InteractiveCard } from "@/components/InteractiveCard";
import { Button } from "@/components/ui/button";

function CaptionCard({ caption }: { caption: Caption }) {
  const { copied, error, copy } = useCopy();

  return (
    <InteractiveCard
      as="article"
      reveal
      maxTilt={2.5}
      className="flex min-w-0 flex-col justify-between gap-4 rounded-xl border border-border bg-card p-6"
    >
      <div>
        <p className="text-xs font-medium text-gold">{caption.platform}</p>
        <p className="mt-2.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">
          {caption.text}
        </p>
      </div>
      <div>
        <Button
          variant="outline"
          size="sm"
          className="h-9 rounded-lg border-border bg-background px-3.5 text-xs hover:border-gold/50 hover:bg-accent"
          onClick={() => void copy(caption.text)}
        >
          {copied ? <Check className="h-3.5 w-3.5 text-pump" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy caption"}
        </Button>
        {error && (
          <p role="alert" className="mt-2 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    </InteractiveCard>
  );
}

export function CaptionStudio() {
  const gen = useServerFn(generateCaptions);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [platformFilter, setPlatformFilter] = useState<string>("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const run = async () => {
    setLoading(true);
    setError(undefined);
    const r = await gen().catch(() => ({
      captions: [],
      error: "Could not reach the caption generator. Try again.",
    }));
    setLoading(false);
    if (r.error) setError(r.error);
    else if (!r.captions.length) setError("No captions were returned. Try again.");
    else {
      setCaptions(r.captions);
      setPlatformFilter("All");
    }
  };

  const platforms = useMemo(() => {
    const unique = Array.from(new Set(captions.map((c) => c.platform))).filter(Boolean);
    return ["All", ...unique];
  }, [captions]);

  const visibleCaptions = useMemo(() => {
    if (platformFilter === "All") return captions;
    return captions.filter((c) => c.platform === platformFilter);
  }, [captions, platformFilter]);

  return (
    <section id="captions" className="cv-section mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div
        data-reveal=""
        className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 md:flex-row md:items-center md:p-8"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-gold">Creator studio · 03</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            Social Caption Studio
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            Generate fresh, copy-ready ASTROCAT captions for X, Telegram, Instagram, and community
            threads — zero price promises, pure cosmic humor.
          </p>
        </div>

        <Button
          onClick={() => void run()}
          disabled={loading}
          className="btn-shimmer h-11 w-fit shrink-0 whitespace-nowrap rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
        >
          {loading ? (
            <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          {loading
            ? "Generating captions…"
            : captions.length
              ? "Generate new batch"
              : "Generate captions"}
        </Button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}

      {captions.length > 0 && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-1.5">
            {platforms.map((platform) => {
              const active = platformFilter === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setPlatformFilter(platform)}
                  className={`h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-gold text-gold-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {visibleCaptions.map((c, i) => (
              <CaptionCard key={`${i}-${c.platform}-${c.text.slice(0, 16)}`} caption={c} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
