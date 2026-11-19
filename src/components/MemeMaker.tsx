import { useEffect, useRef, useState } from "react";
import hero from "@/assets/astrocat-coin-hero.webp";
import rocket from "@/assets/astrocat-rocket.jpg";
import moon from "@/assets/astrocat-moon.jpg";

const pics = [
  { src: hero, label: "Coin" },
  { src: rocket, label: "Rocket" },
  { src: moon, label: "Moon" },
];
const SITE = "https://astrocat-moon-mint-identity.lovable.app";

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

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 1024, 1024);
      drawText(ctx, top, 120, 96);
      drawText(ctx, bottom, 960, 72);
      ctx.font = '28px "Rubik", sans-serif';
      ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.textAlign = "right";
      ctx.fillText("$ASTRO", 1004, 1010);
    };
    img.src = pics[pic]!.src;
  }, [pic, top, bottom]);

  const download = () => {
    const a = document.createElement("a");
    a.download = "astrocat-meme.png";
    a.href = canvas.current!.toDataURL("image/png");
    a.click();
  };
  const tweet = `https://x.com/intent/tweet?text=${encodeURIComponent(`Made my own $ASTRO meme 🐾🚀 @AstroCatCoinSol\n${SITE}/?utm_source=x&utm_medium=social`)}`;

  return (
    <section id="memes" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="" className="text-center">
        <h2 className="font-display text-4xl md:text-6xl">Meme <span className="text-primary">maker</span></h2>
        <p className="mt-4 text-lg text-muted-foreground">Pick a picture, add your words, download and post it.</p>
      </div>
      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        <canvas ref={canvas} width={1024} height={1024} className="ink aspect-square w-full rounded-3xl bg-card" />
        <div className="ink flex flex-col gap-5 rounded-3xl bg-card p-6">
          <div>
            <p className="font-display">Picture</p>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {pics.map((p, i) => (
                <button key={p.label} onClick={() => setPic(i)} aria-label={p.label} className={`ink-sm overflow-hidden rounded-xl ${pic === i ? "ring-4 ring-primary" : ""}`}>
                  <img src={p.src} alt="" className="aspect-square w-full object-cover" />
                </button>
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
            <button onClick={download} className="ink pop rounded-full bg-primary px-6 py-2.5 font-display text-primary-foreground">Download meme</button>
            <a href={tweet} target="_blank" rel="noreferrer" className="ink pop rounded-full bg-background px-6 py-2.5 font-display">Share on 𝕏</a>
          </div>
          <p className="text-sm text-muted-foreground">Tip: download first, then attach the picture to your post.</p>
        </div>
      </div>
    </section>
  );
}
