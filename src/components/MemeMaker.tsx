import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import orbitPortrait from "@/assets/images/astrocat_orbit_portrait_1795968868419.jpg";
import hero from "@/assets/astrocat-coin-hero.webp";
import rocket from "@/assets/astrocat-rocket.jpg";
import moon from "@/assets/astrocat-moon.jpg";
import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/project";

const TEMPLATES = [
  { src: orbitPortrait, label: "Orbit" },
  { src: hero, label: "Gold Coin" },
  { src: rocket, label: "Rocket" },
  { src: moon, label: "Moon Flag" },
] as const;

type CaptionScale = "compact" | "classic" | "bold";

const SCALE_MAP: Record<CaptionScale, { top: number; bottom: number; label: string }> = {
  compact: { top: 72, bottom: 56, label: "Compact" },
  classic: { top: 88, bottom: 68, label: "Classic" },
  bold: { top: 104, bottom: 80, label: "Bold" },
};

function drawMemeText(ctx: CanvasRenderingContext2D, text: string, y: number, size: number) {
  if (!text.trim()) return;
  ctx.font = `800 ${size}px "Bricolage Grotesque", Impact, sans-serif`;
  ctx.textAlign = "center";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(8, size / 6);
  ctx.strokeStyle = "#090b10";
  ctx.fillStyle = "#f5f2eb";
  const upper = text.toUpperCase();
  ctx.strokeText(upper, 512, y, 940);
  ctx.fillText(upper, 512, y, 940);
}

export function MemeMaker() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pic, setPic] = useState(0);
  const [top, setTop] = useState("nine lives in orbit");
  const [bottom, setBottom] = useState("verify the ca · hold your helmet");
  const [scale, setScale] = useState<CaptionScale>("classic");
  const [watermark, setWatermark] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let disposed = false;
    setReady(false);
    setError("");
    const img = new Image();
    img.onload = async () => {
      await document.fonts.ready;
      if (disposed) return;
      ctx.clearRect(0, 0, 1024, 1024);
      ctx.drawImage(img, 0, 0, 1024, 1024);

      const sizes = SCALE_MAP[scale];
      drawMemeText(ctx, top, 126, sizes.top);
      drawMemeText(ctx, bottom, 946, sizes.bottom);

      if (watermark) {
        ctx.font = '600 26px "JetBrains Mono", monospace';
        ctx.fillStyle = "rgba(234, 179, 8, 0.92)";
        ctx.textAlign = "right";
        ctx.fillText("$ASTRO · ASTROCAT", 996, 1002);
      }
      setReady(true);
    };
    img.onerror = () => {
      if (!disposed) setError("This artwork could not load. Choose another template.");
    };
    const chosen = TEMPLATES[pic];
    if (chosen) img.src = chosen.src;
    return () => {
      disposed = true;
    };
  }, [pic, top, bottom, scale, watermark]);

  const download = () => {
    const current = canvas.current;
    if (!current || !ready) return;
    try {
      const a = document.createElement("a");
      a.download = "astrocat-meme.png";
      a.href = current.toDataURL("image/png");
      a.click();
    } catch {
      setError("The meme could not be downloaded. Try again.");
    }
  };

  const tweet = `https://x.com/intent/tweet?text=${encodeURIComponent(
    `Made my own $ASTRO meme @AstroCatCoinSol\n${SITE_URL}/?utm_source=x&utm_medium=social`,
  )}`;

  return (
    <section id="memes" className="cv-section mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div data-reveal="" className="max-w-2xl">
        <p className="text-sm font-medium text-gold">Creator studio · 01</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
          AstroCat Meme Maker
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Pick an official AstroCat frame, write your caption, and export a crisp 1024×1024 PNG
          ready for X, Telegram, or the community wall below.
        </p>
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div data-reveal="" className="overflow-hidden rounded-xl border border-border bg-card p-3">
          <canvas
            ref={canvas}
            width={1024}
            height={1024}
            className="aspect-square w-full rounded-lg bg-space"
          />
        </div>

        <div
          data-reveal=""
          className="flex min-w-0 flex-col gap-6 rounded-xl border border-border bg-card p-6 md:p-8"
        >
          <div>
            <p className="text-sm font-semibold text-foreground">Artwork template</p>
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {TEMPLATES.map((template, i) => (
                <button
                  key={template.label}
                  type="button"
                  onClick={() => setPic(i)}
                  aria-label={template.label}
                  aria-pressed={pic === i}
                  className={`group overflow-hidden rounded-lg border p-1 text-left transition-colors ${
                    pic === i
                      ? "border-gold bg-gold/10"
                      : "border-border bg-background hover:border-foreground/30"
                  }`}
                >
                  <img
                    src={template.src}
                    alt={template.label}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full rounded-md object-cover"
                  />
                  <span className="mt-1.5 block truncate px-1 text-center text-xs font-medium text-muted-foreground group-hover:text-foreground">
                    {template.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-foreground">Top caption</span>
              <input
                value={top}
                onChange={(e) => setTop(e.target.value)}
                maxLength={40}
                placeholder="Top line"
                className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-foreground">Bottom caption</span>
              <input
                value={bottom}
                onChange={(e) => setBottom(e.target.value)}
                maxLength={50}
                placeholder="Bottom line"
                className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Caption size</p>
              <div className="mt-2 flex items-center gap-1.5">
                {(Object.keys(SCALE_MAP) as CaptionScale[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setScale(key)}
                    className={`h-9 shrink-0 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                      scale === key
                        ? "bg-gold text-gold-foreground"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {SCALE_MAP[key].label}
                  </button>
                ))}
              </div>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
              <input
                type="checkbox"
                checked={watermark}
                onChange={(e) => setWatermark(e.target.checked)}
                className="h-4 w-4 rounded border-input accent-gold"
              />
              <span>Show $ASTRO tag</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              disabled={!ready}
              onClick={download}
              className="btn-shimmer h-11 flex-1 whitespace-nowrap rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
            >
              <Download className="h-4 w-4" />
              Download PNG
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 shrink-0 whitespace-nowrap rounded-lg border-border bg-background px-5 text-sm hover:border-gold/50 hover:bg-accent"
            >
              <a href={tweet} target="_blank" rel="noreferrer">
                Post on X <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
