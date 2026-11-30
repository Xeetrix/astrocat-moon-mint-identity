import { useRef, useState, type CSSProperties } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { ImagePlus, RefreshCw, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { validatePost } from "@/lib/wall";
import { Button } from "@/components/ui/button";

const BUCKET = "meme-wall";

type WallMeme = {
  id: string;
  handle: string;
  caption: string;
  url: string;
  createdAt: number;
};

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
  const { data: signed, error: signingError } = await supabase.storage
    .from(BUCKET)
    .createSignedUrls(paths, 3600);
  if (signingError) throw new Error("Pictures could not load. Refresh the gallery.");

  const byPath = new Map<string, string>();
  (signed ?? []).forEach((s, i) => {
    const url = s?.signedUrl;
    const path = rows[i]?.image_path;
    if (url && path) byPath.set(path, url);
  });

  return rows.flatMap((r) => {
    const url = byPath.get(r.image_path);
    if (!url) return [];
    return [
      {
        id: r.id,
        handle: r.handle,
        caption: r.caption,
        url,
        createdAt: new Date(r.created_at).getTime(),
      },
    ];
  });
}

/** Keeps the wall fast: resizes uploads down before saving to private storage. */
async function shrink(file: File, max = 900): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser cannot resize this picture.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.85));
  if (!blob) throw new Error("That picture could not be prepared. Try another file.");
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

  const { data, isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["meme-wall"],
    queryFn: loadWall,
    enabled: hydrated,
    refetchInterval: 60_000,
  });

  const post = async () => {
    setNote(undefined);
    setDone(false);
    const name = handle.trim();
    if (!picked) return setNote("Select an image file first.");
    const bad = validatePost({ handle, caption, type: picked.type, size: picked.size });
    if (bad) return setNote(bad);

    setBusy(true);
    try {
      const blob = await shrink(picked);
      const path = `submissions/${crypto.randomUUID()}.webp`;
      const up = await supabase.storage
        .from(BUCKET)
        .upload(path, blob, { contentType: "image/webp", upsert: false });
      if (up.error) throw new Error(up.error.message);
      const ins = await supabase
        .from("memes")
        .insert({ handle: name, caption: caption.trim(), image_path: path });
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
    <section id="wall" className="cv-section border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div
          data-reveal=""
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold">Creator studio · 02</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-5xl">
              Community Meme Wall
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Original artwork and memes submitted by the ASTROCAT crew. Every upload is stored
              safely and served via short-lived signed links.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={isFetching}
            onClick={() => void refetch()}
            className="h-10 w-fit shrink-0 whitespace-nowrap rounded-lg border-border bg-card px-4 text-sm hover:border-gold/50 hover:bg-accent"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin motion-reduce:animate-none" : ""}`}
            />
            Refresh gallery
          </Button>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Upload card */}
          <div
            data-reveal=""
            className="min-w-0 rounded-xl border border-border bg-card p-6 md:p-7"
          >
            <h3 className="font-display text-xl font-bold text-foreground">Submit to the wall</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              PNG, JPG, or WebP up to 8MB. Keep submissions friendly and original.
            </p>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-foreground">Image file</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => setPicked(e.target.files?.[0] ?? null)}
                  className="mt-2 block w-full rounded-lg border border-input bg-background p-2 text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-gold file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-gold-foreground hover:file:bg-gold/90"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-foreground">Handle or name</span>
                <input
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  maxLength={24}
                  placeholder="@cadet"
                  className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-foreground">Caption</span>
                <input
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  maxLength={120}
                  placeholder="To the moon, one paw at a time"
                  className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>

              <Button
                onClick={() => void post()}
                disabled={busy}
                className="btn-shimmer h-11 w-full rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground hover:bg-gold/90"
              >
                <Upload className="h-4 w-4" />
                {busy ? "Uploading…" : "Publish meme"}
              </Button>

              {note && (
                <p role="alert" className="text-sm text-destructive">
                  {note}
                </p>
              )}
              {done && (
                <p role="status" className="text-sm font-medium text-pump">
                  Published. Your meme is now live on the wall.
                </p>
              )}
            </div>
          </div>

          {/* Gallery display */}
          <div data-reveal="" className="min-h-[20rem]">
            {isPending ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {[0, 1].map((slot) => (
                  <div
                    key={slot}
                    className="overflow-hidden rounded-xl border border-border bg-card"
                  >
                    <div className="aspect-square animate-pulse bg-muted motion-reduce:animate-none" />
                    <div className="space-y-2 p-4">
                      <div className="h-4 w-24 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                      <div className="h-3 w-40 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                    </div>
                  </div>
                ))}
              </div>
            ) : isError ? (
              <div className="rounded-xl border border-border bg-card p-8 text-center">
                <p className="font-display text-lg font-semibold text-foreground">
                  Gallery temporarily unavailable
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  The community wall could not load right now. Try refreshing in a moment.
                </p>
                <Button
                  variant="outline"
                  disabled={isFetching}
                  onClick={() => void refetch()}
                  className="mt-4 h-10 rounded-lg border-border bg-background px-4 text-sm hover:bg-accent"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry gallery
                </Button>
              </div>
            ) : memes.length === 0 ? (
              <div className="flex h-full min-h-[20rem] flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center">
                <ImagePlus className="h-9 w-9 text-gold" />
                <p className="mt-4 font-display text-2xl font-bold text-foreground">
                  Be the first on the wall
                </p>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Create a frame in the Meme Maker above and upload it to kick off the gallery.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-5 h-10 rounded-lg border-border bg-background px-4 text-sm hover:border-gold/50 hover:bg-accent"
                >
                  <a href="#memes">Open Meme Maker</a>
                </Button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {memes.map((m, i) => (
                  <figure
                    key={m.id}
                    data-reveal=""
                    className="overflow-hidden rounded-xl border border-border bg-card transition-transform duration-200 hover:-translate-y-0.5"
                    style={{ ["--d" as string]: `${Math.min(i, 6) * 0.05}s` } as CSSProperties}
                  >
                    <img
                      src={m.url}
                      alt={`$ASTRO community meme by ${m.handle}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-square w-full bg-space object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                    <figcaption className="border-t border-border px-4 py-3.5">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="truncate font-semibold text-foreground">{m.handle}</span>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0">{ago(m.createdAt)}</span>
                      </div>
                      {m.caption && (
                        <p className="mt-1.5 break-words text-sm text-muted-foreground">
                          {m.caption}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
