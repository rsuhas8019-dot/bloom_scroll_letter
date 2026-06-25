-- Create site_content table
CREATE TABLE IF NOT EXISTS public.site_content (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Allow select for anyone
DROP POLICY IF EXISTS "Anyone can read site_content" ON public.site_content;
CREATE POLICY "Anyone can read site_content" ON public.site_content FOR SELECT USING (true);

-- Populate table
INSERT INTO public.site_content (key, value) VALUES
('letter', '{
  "from": "Zoey",
  "to": "Jim",
  "message": "I hope you continue to grow through every experience and find happiness in both the quiet moments and the exciting ones. Wishing you a future filled with peace, success, and people who truly appreciate you"
}'),
('spotify', '{
  "embed_url": "https://open.spotify.com/embed/track/4xbYApZvp5daagV5PD75m0?utm_source=generator&theme=0"
}'),
('media', '{
  "youtube_url": "https://www.youtube.com/embed/XXYlFuWEuKI",
  "polaroids": [
    {"key": "rooftop", "caption": "rooftop, golden hour", "rotate": -5},
    {"key": "table", "caption": "our usual table", "rotate": 3},
    {"key": "lanterns", "caption": "lanterns by the lake", "rotate": 8}
  ]
}'),
('map', '{
  "center": [13.014664, 77.649369],
  "zoom": 16,
  "title": "Bangalore",
  "locations": [
    {"name": "Vision PU College", "coords": [13.0148473, 77.6480859], "desc": "Where we met"},
    {"name": "The scooty", "coords": [13.014481, 77.650652], "desc": "The scooty"}
  ],
  "path": []
}'),
('voice_note', '{
  "audio_url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "duration": "0:42"
}')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
