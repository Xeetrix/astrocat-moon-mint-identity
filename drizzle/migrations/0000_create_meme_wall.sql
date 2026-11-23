CREATE TABLE public.memes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  handle text NOT NULL,
  caption text NOT NULL DEFAULT '',
  image_path text NOT NULL UNIQUE,
  hidden boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.memes TO anon;
GRANT INSERT ON public.memes TO anon;
GRANT SELECT, UPDATE ON public.memes TO authenticated;
GRANT ALL ON public.memes TO service_role;

ALTER TABLE public.memes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can see visible memes"
  ON public.memes FOR SELECT TO anon, authenticated
  USING (hidden = false);

CREATE POLICY "Anyone can post a meme"
  ON public.memes FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(btrim(handle)) BETWEEN 1 AND 24
    AND char_length(caption) <= 120
    AND image_path LIKE 'submissions/%'
  );

CREATE POLICY "Meme wall pictures are public"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'meme-wall');

CREATE POLICY "Anyone can upload a meme picture"
  ON storage.objects FOR INSERT TO anon, authenticated
  WITH CHECK (
    bucket_id = 'meme-wall'
    AND (storage.foldername(name))[1] = 'submissions'
  );