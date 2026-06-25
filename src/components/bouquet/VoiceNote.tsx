import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { useSiteContent } from "@/hooks/useSiteContent";

// Generate 42 wave heights
const rawBars = Array.from({ length: 42 }).map((_, i) => {
  const sinVal = Math.sin(i * 0.45);
  const cosVal = Math.cos(i * 0.2);
  return Math.floor(6 + Math.abs(sinVal * cosVal) * 26 + (i % 3) * 3);
});

export function VoiceNote() {
  const { content } = useSiteContent();
  const { audio_url, duration: initialDuration } = content.voice_note;

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeFormatted, setCurrentTimeFormatted] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [waveAmplitudes, setWaveAmplitudes] = useState(rawBars);

  // Update waveform heights slightly when playing to create a "dancing" visualization
  useEffect(() => {
    let animationId: number;

    const animateWave = () => {
      if (playing) {
        setWaveAmplitudes(
          rawBars.map((h) => {
            const jitter = (Math.random() - 0.5) * 8;
            return Math.max(4, Math.min(36, h + jitter));
          })
        );
      }
      animationId = requestAnimationFrame(animateWave);
    };

    if (playing) {
      animationId = requestAnimationFrame(animateWave);
    } else {
      setWaveAmplitudes(rawBars);
    }

    return () => cancelAnimationFrame(animationId);
  }, [playing]);

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.warn("Audio play blocked:", err));
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const cur = audioRef.current.currentTime;
    const dur = audioRef.current.duration || 42; // Fallback to 42s if loaded metadata is slow
    setProgress(cur / dur);

    // Format current time (e.g. 0:05)
    const mins = Math.floor(cur / 60);
    const secs = Math.floor(cur % 60);
    setCurrentTimeFormatted(`${mins}:${secs < 10 ? "0" : ""}${secs}`);
  };

  const handleAudioEnded = () => {
    setPlaying(false);
    setProgress(0);
    setCurrentTimeFormatted("0:00");
  };

  return (
    <section className="w-full max-w-md mx-auto px-4 py-8">
      <Reveal className="w-full">
        {/* Audio Element */}
        <audio
          ref={audioRef}
          src={audio_url}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleAudioEnded}
          preload="metadata"
        />

        {/* Glassmorphic Audio Deck */}
        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg px-4 py-4 shadow-[0_20px_50px_rgba(4,47,38,0.45)]">
          <div className="flex items-center gap-4">
            
            {/* Play/Pause Button */}
            <button
              onClick={togglePlayback}
              aria-label={playing ? "Pause voice note" : "Play voice note"}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pink-500 text-white shadow-lg shadow-pink-500/20 transition-all hover:scale-105 hover:bg-pink-400 active:scale-95 cursor-pointer z-10"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-1 h-5 w-5" />}
            </button>

            {/* Waveform graphic */}
            <div className="flex min-w-0 flex-1 items-end gap-[3px] h-10 overflow-hidden select-none">
              {waveAmplitudes.map((h, i) => {
                const barProgressThreshold = i / waveAmplitudes.length;
                const isActive = progress >= barProgressThreshold;
                return (
                  <span
                    key={i}
                    className={`w-[3px] shrink-0 rounded-full transition-all duration-200 ${
                      isActive ? "bg-pink-400 opacity-100" : "bg-neutral-600 opacity-40"
                    }`}
                    style={{
                      height: `${h}px`,
                      willChange: "height, background-color",
                    }}
                  />
                );
              })}
            </div>

            {/* Time labels */}
            <div className="flex flex-col items-end shrink-0 pr-1">
              <span className="text-xs font-mono font-medium text-pink-200">
                {currentTimeFormatted}
              </span>
              <span className="text-[9px] text-neutral-400 font-sans tracking-wide">
                / {initialDuration}
              </span>
            </div>
          </div>

          {/* Subtitle banner */}
          <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 px-1 text-neutral-400">
            <span className="text-[10px] font-sans tracking-[0.35em] uppercase font-semibold">
              Voice Note
            </span>
            <div className="flex items-center gap-1.5 text-[10px] tracking-wide italic">
              <Volume2 className="h-3 w-3 text-pink-400" />
              <span>tap to listen</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}