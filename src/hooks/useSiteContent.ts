import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface LetterContent {
  from: string;
  to: string;
  message: string;
}

export interface SpotifyContent {
  embed_url: string;
}

export interface PolaroidItem {
  key: string;
  caption: string;
  rotate: number;
}

export interface MediaContent {
  youtube_url: string;
  polaroids: PolaroidItem[];
}

export interface MapLocation {
  name: string;
  coords: [number, number];
  desc: string;
}

export interface MapContent {
  center: [number, number];
  zoom: number;
  locations: MapLocation[];
  path: [number, number][];
  title?: string;
}

export interface VoiceNoteContent {
  audio_url: string;
  duration: string;
}

const DEFAULT_CONTENT = {
  letter: {
    from: "Giraffe",
    to: "Kothi🐒",
    message: "From the moment you swung into my life, you've turned it upside down in the best way possible. I know I might look at the world from high up, but my heart is always right down here with you. Thank you for all the laughter, the silly moments, and the quiet comfort of just having you by my side. I love you, and I hope this bond of ours never breaks. ❤️"
  } as LetterContent,
  spotify: {
    embed_url: "https://open.spotify.com/embed/track/4xbYApZvp5daagV5PD75m0?utm_source=generator&theme=0"
  } as SpotifyContent,
  media: {
    youtube_url: "https://www.youtube.com/embed/gJLVTKhTnog", // Embeddable Weeknd video or similar
    polaroids: [
      { key: "rooftop", caption: "rooftop, golden hour", rotate: -5 },
      { key: "table", caption: "our usual table", rotate: 3 },
      { key: "lanterns", caption: "lanterns by the lake", rotate: 8 }
    ]
  } as MediaContent,
  map: {
    center: [13.014664, 77.649369],
    zoom: 16,
    title: "Bangalore",
    locations: [
      { name: "Vision PU College", coords: [13.0148473, 77.6480859], desc: "Where we met" },
      { name: "The scooty", coords: [13.014481, 77.650652], desc: "The scooty" }
    ],
    path: []
  } as MapContent,
  voice_note: {
    audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "0:42"
  } as VoiceNoteContent
};

export type SiteContent = typeof DEFAULT_CONTENT;

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchContent() {
      try {
        // Query the site_content table
        const { data, error } = await supabase
          .from("site_content" as any)
          .select("key, value");

        if (error) {
          console.warn("Supabase site_content fetch error, using fallback defaults:", error.message);
          return;
        }

        if (data && data.length > 0) {
          const fetchedMap = { ...DEFAULT_CONTENT };
          data.forEach((row: any) => {
            if (row.key in fetchedMap) {
              fetchedMap[row.key as keyof SiteContent] = row.value;
            }
          });
          if (active) {
            setContent(fetchedMap);
          }
        }
      } catch (err) {
        console.warn("Failed to fetch dynamic site content, falling back to defaults.", err);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchContent();
    return () => {
      active = false;
    };
  }, []);

  return { content, loading };
}
