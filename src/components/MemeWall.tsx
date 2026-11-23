import { useRef, useState, type CSSProperties } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { validatePost } from "@/lib/wall";

const BUCKET = "meme-wall";

type WallMeme = { id: string; handle: string; caption: string; url: string; createdAt: number };

async function loadWall(): Promise<WallMeme[]> {
  const { data, error } = await supabase
    .from("memes")
    .select("id, handle, caption, image_path, created_at")
    .eq("hidden", false)
    .order("created_at", { ascending: false })
    .limit(24);
  if (error) throw new Error(error.message);
  const rows = data ?? [];
  if (rows.length === 0) return [];

  const paths = rows.map((r) => r.image_path);
  const { data: signed } = await supabase.storage.from(BUCKET).createSignedUrls(paths, 3600);
  const byPath = new Map<string, string>();
  (signed ?? []).forEach((s, i) => {
    const url = s?.signedUrl;
    const path = rows[i]?.image_path;
    if (url && path) byPath.set(path, url);
  });

  return rows
    .filter((r) => byPath.has(r.image_path))
    .map((r) => ({
      id: r.id,
      handle: r.handle,
      caption: r.caption,
      url: byPath.get(r.image_path)!,
      createdAt: new Date(r.created_at).getTime(),
    }));
}

/** Keeps the wall light: every picture is resized down before it is stored. */
async function shrink(file: File, max = 900): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser can't resize this picture.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.85));
  if (!blob) throw new Error("That picture couldn't be prepared. Try another one.");
  return blob;
}

function ago(ms: number): string {
  const mins = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export function MemeWall() {
  const hydrated = useHydrated();
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [handle, setHandle] = useState("");
  const [caption, setCaption] = useState("");
  const [picked, setPicked] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string>();
  const [done, setDone] = useState(false);

  const { data, isPending, isError } = useQuery({
    queryKey: ["meme-wall"],
    queryFn: loadWall,
    enabled: hydrated,
    refetchInterval: 60_000,
  });

  const post = async () => {
    setNote(undefined);
    setDone(false);
    const name = handle.trim();
    if (!picked) return setNote("Pick a picture first.");
    const bad = validatePost({ handle, caption, type: picked.type, size: picked.size });
    if (bad) return setNote(bad);

    setBusy(true);
    try {
      const blob = await shrink(picked);
      const path = `submissions/${crypto.randomUUID()}.webp`;
      const up = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: "image/webp", upsert: false });
      if (up.error) throw new Error(up.error.message);
      const ins = await supabase.from("memes").insert({ handle: name, caption: caption.trim(), image_path: path });
      if (ins.error) throw new Error(ins.error.message);
      await queryClient.invalidateQueries({ queryKey: ["meme-wall"] });
      setPicked(null);
      setCaption("");
      if (fileRef.current) fileRef.current.value = "";
      setDone(true);
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const memes = data ?? [];

  return (
    <section id="wall" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div data-reveal="words" className="text-center">
        <p className="font-display text-lg uppercase tracking-widest text-primary">Crew gallery</p>
        <h2 className="mt-2 font-display text-5xl md:text-7xl">Meme wall of fame</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Made a $ASTRO meme? Put it on the wall. Everyone visiting the site sees it.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <div data-reveal="left" className="ink self-start rounded-3xl bg-card p-6">
          <h3 className="font-display text-2xl">Post yours</h3>
          <label className="mt-4 block font-display text-sm uppercase tracking-widest text-muted-foreground">
            Picture
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setPicked(e.target.files?.[0] ?? null)}
              className="ink-sm mt-2 w-full rounded-xl bg-background p-2 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-sun file:px-3 file:py-1.5 file:font-display"
            />
          </label>
          <label className="mt-4 block font-display text-sm uppercase tracking-widest text-muted-foreground">
            Your name
            <input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              maxLength={24}
              placeholder="@cadet"
              className="ink-sm mt-2 w-full rounded-xl bg-background px-3 py-2"
            />
          </label>
          <label className="mt-4 block font-display text-sm uppercase tracking-widest text-muted-foreground">
            Caption
            <input
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              maxLength={120}
              placeholder="to the moon, one paw at a time"
              className="ink-sm mt-2 w-full rounded-xl bg-background px-3 py-2"
            />
          </label>

          <button
            onClick={post}
            disabled={busy}
            className="ink pop mt-5 w-full rounded-full bg-primary px-6 py-3 font-display text-lg text-primary-foreground disabled:opacity-60"
          >
            {busy ? "Posting…" : "Post to the wall ✦"}
          </button>

          {note && <p className="mt-3 text-sm text-destructive">{note}</p>}
          {done && <p className="mt-3 text-sm text-pump">It's up! Refresh the wall and there it is. 🐾</p>}
          <p className="mt-3 text-xs text-muted-foreground">
            Pictures are resized to 900px and kept under 2MB. Keep it fun — no mean or illegal stuff.
          </p>
        </div>

        <div data-reveal="right" className="min-h-[20rem]">
          {isPending ? (
            <p className="text-center text-muted-foreground">Loading the wall…</p>
          ) : isError ? (
            <div className="ink rounded-2xl bg-card px-5 py-4 text-center">
              The wall is having a moment. Try again in a second.
            </div>
          ) : memes.length === 0 ? (
            <div className="ink flex h-full flex-col items-center justify-center rounded-3xl bg-card px-6 py-12 text-center">
              <p className="font-display text-3xl">Empty wall 🚀</p>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Be the first cadet on it. Make a meme in the maker below, or upload one on the left.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {memes.map((m, i) => (
                <figure
                  key={m.id}
                  className="hero-in ink pop overflow-hidden rounded-2xl bg-card"
                  style={{ ["--d" as string]: `${Math.min(i, 8) * 0.05}s` } as CSSProperties}
                >
                  <img src={m.url} alt={`$ASTRO meme by ${m.handle}`} loading="lazy" className="aspect-square w-full object-cover" />
                  <figcaption className="border-t-[3px] border-foreground px-4 py-3">
                    <p className="font-display text-lg leading-tight">{m.handle}</p>
                    {m.caption && <p className="mt-1 text-sm text-muted-foreground">{m.caption}</p>}
                    <p className="mt-1 text-xs text-muted-foreground">{ago(m.createdAt)}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
