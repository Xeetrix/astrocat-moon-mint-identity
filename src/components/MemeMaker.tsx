import { useEffect, useRef, useState } from "react";
import hero from "@/assets/astrocat-coin-hero.webp";
import rocket from "@/assets/astrocat-rocket.jpg";
import moon from "@/assets/astrocat-moon.jpg";
import { Button } from "@/components/ui/button";
import { Download, ArrowUpRight } from "lucide-react";
import { SITE_URL } from "@/lib/project";

const pics = [
  { src: hero, label: "Coin" },
  { src: rocket, label: "Rocket" },
  { src: moon, label: "Moon" },
];

function drawText(ctx: CanvasRenderingContext2D, text: string, y: number, size: number) {
  if (!text) return;
  ctx.font = `${size}px "Lilita One", Impact, sans-serif`;
  ctx.textAlign = "center";
  ctx.lineJoin = "round";
  ctx.lineWidth = size / 6;
  ctx.strokeStyle = "#1a1a1a";
  ctx.fillStyle = "#ffffff";
  const t = text.toUpperCase();
  ctx.strokeText(t, 512, y, 960);
  ctx.fillText(t, 512, y, 960);
}

export function MemeMaker() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pic, setPic] = useState(0);
  const [top, setTop] = useState("gm cadets");
  const [bottom, setBottom] = useState("to the moon, one paw at a time");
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
      ctx.drawImage(img, 0, 0, 1024, 1024);
      drawText(ctx, top, 120, 96);
      drawText(ctx, bottom, 960, 72);
      ctx.font = '28px "Rubik", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.textAlign = "right";
      ctx.fillText("$ASTRO", 1004, 1010);
      setReady(true);
    };
    img.onerror = () => { if (!disposed) setError("This picture couldn’t load. Choose another picture."); };
    const chosen = pics[pic];
    if (chosen) img.src = chosen.src;
    return () => { disposed = true; };
  }, [pic, top, bottom]);

  const download = () => {
    const current = canvas.current;
    if (!current || !ready) return;
    try {
    const a = document.createElement("a");
    a.download = "astrocat-meme.png";
    a.href = current.toDataURL("image/png");
    a.click();
    } catch { setError("The meme couldn’t be downloaded. Please try again."); }
  };
  const tweet = `https://x.com/intent/tweet?text=${encodeURIComponent(`Made my own $ASTRO meme 🐾🚀 @AstroCatCoinSol\n${SITE_URL}/?utm_source=x&utm_medium=social`)}`;

  return (
    <section id="memes" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="" className="text-center">
        <h2 className="font-display text-4xl md:text-6xl">Meme <span className="text-primary">maker</span></h2>
        <p className="mt-4 text-lg text-muted-foreground">A little gold. A lot of personality.</p>
      </div>
      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        <canvas ref={canvas} width={1024} height={1024} className="ink aspect-square w-full rounded-3xl bg-card" />
        <div className="flex min-w-0 flex-col gap-5 py-2 md:px-4">
          <div>
            <p className="font-display">Picture</p>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {pics.map((p, i) => (
                <Button variant="outline" key={p.label} onClick={() => setPic(i)} aria-label={p.label} aria-pressed={pic === i} className={`h-auto overflow-hidden rounded-lg p-0 ${pic === i ? "ring-2 ring-primary ring-offset-2" : ""}`}>
                  <img src={p.src} alt="" className="aspect-square w-full object-cover" />
                </Button>
              ))}
            </div>
          </div>
          <label className="font-display">Top text
            <input value={top} onChange={(e) => setTop(e.target.value)} maxLength={40} className="ink-sm mt-2 w-full rounded-xl bg-background px-4 py-2 font-sans" />
          </label>
          <label className="font-display">Bottom text
            <input value={bottom} onChange={(e) => setBottom(e.target.value)} maxLength={50} className="ink-sm mt-2 w-full rounded-xl bg-background px-4 py-2 font-sans" />
          </label>
          <div className="flex flex-wrap gap-3">
            <Button disabled={!ready} onClick={download} className="h-11 rounded-full px-5"><Download />Download meme</Button>
            <Button asChild variant="outline" className="h-11 rounded-full px-5"><a href={tweet} target="_blank" rel="noreferrer">Post on 𝕏 <ArrowUpRight /></a></Button>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
      </div>
    </section>
  );
}
