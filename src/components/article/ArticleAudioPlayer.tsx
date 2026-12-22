"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Loader2, Pause, Play } from "lucide-react";

const SPEEDS = [1, 1.25, 1.5, 2] as const;

type ArticleAudioPlayerProps = {
  slug: string;
  type: "christianity" | "blog" | "course" | "help" | "people" | "prayers";
  label?: "answer" | "article" | "lesson" | "guide" | "prayer";
  className?: string;
};

const HEADINGS: Record<NonNullable<ArticleAudioPlayerProps["label"]>, string> = {
  answer: "Listen to this answer",
  article: "Listen to this article",
  lesson: "Listen to this lesson",
  guide: "Listen to this guide",
  prayer: "Listen & Pray Along",
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function ArticleAudioPlayer({
  slug,
  type,
  label = "answer",
  className = "",
}: ArticleAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    audioRef.current = audio;

    const onTime = () => setCurrent(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);
    const onError = () => {
      setError("Audio playback failed. Please try again.");
      setPlaying(false);
      setLoading(false);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = SPEEDS[speedIndex];
  }, [speedIndex]);

  async function ensureUrl() {
    if (url) return url;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/content/audio?type=${encodeURIComponent(type)}&slug=${encodeURIComponent(slug)}`);
      const data = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!response.ok || !data?.url) {
        throw new Error(data?.error || "Audio is temporarily unavailable.");
      }
      setUrl(data.url);
      return data.url;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Audio is temporarily unavailable.";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      return;
    }

    const src = await ensureUrl();
    if (!src) return;

    if (audio.src !== src) {
      audio.src = src;
    }

    try {
      setLoading(true);
      await audio.play();
    } catch {
      setError("Could not start playback. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function skip(delta: number) {
    const audio = audioRef.current;
    if (!audio || !url) return;
    const next = Math.min(Math.max(0, audio.currentTime + delta), duration || audio.duration || 0);
    audio.currentTime = next;
    setCurrent(next);
  }

  function onSeek(value: number) {
    const audio = audioRef.current;
    if (!audio || !url) return;
    audio.currentTime = value;
    setCurrent(value);
  }

  function cycleSpeed() {
    setSpeedIndex((index) => (index + 1) % SPEEDS.length);
  }

  const heading = HEADINGS[label] ?? HEADINGS.answer;
  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <section
      aria-label={heading}
      className={`rounded-3xl border border-[#d5deea] bg-white px-4 py-4 shadow-[0_1px_0_rgba(20,32,51,0.04)] sm:px-5 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-[#1976F3]">
          <Headphones size={18} aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold tracking-tight text-[#142033] sm:text-base">{heading}</p>
          {error ? <p className="mt-0.5 text-xs text-[#b91c1c]">{error}</p> : null}
        </div>

        <div className="flex w-full items-center justify-between gap-2 sm:ml-auto sm:w-auto sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={() => skip(-15)}
            className="h-9 min-w-11 rounded-full px-2 text-xs font-semibold text-[#52627a] transition hover:text-[#1976F3]"
            aria-label="Skip back 15 seconds"
          >
            −15s
          </button>

          <button
            type="button"
            onClick={() => void togglePlay()}
            disabled={loading}
            className="grid h-12 w-12 place-items-center rounded-full bg-[#1976F3] text-white shadow-sm transition hover:bg-[#1565d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1976F3] disabled:opacity-70"
            aria-label={playing ? "Pause" : "Play"}
          >
            {loading ? (
              <Loader2 size={20} className="animate-spin" aria-hidden />
            ) : playing ? (
              <Pause size={20} fill="currentColor" aria-hidden />
            ) : (
              <Play size={20} fill="currentColor" className="translate-x-0.5" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={() => skip(15)}
            className="h-9 min-w-11 rounded-full px-2 text-xs font-semibold text-[#52627a] transition hover:text-[#1976F3]"
            aria-label="Skip forward 15 seconds"
          >
            +15s
          </button>

          <button
            type="button"
            onClick={cycleSpeed}
            className="ml-1 h-9 min-w-12 rounded-full border border-[#d5deea] px-2.5 text-xs font-semibold text-[#142033] transition hover:border-[#1976F3] hover:text-[#1976F3]"
            aria-label={`Playback speed ${SPEEDS[speedIndex]}x. Click to change.`}
          >
            {SPEEDS[speedIndex]}x
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="w-10 shrink-0 text-right text-xs font-medium tabular-nums text-[#52627a]">{formatTime(current)}</span>
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Seek</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={current}
            disabled={!url || duration <= 0}
            onChange={(event) => onSeek(Number(event.target.value))}
            className="rtp-audio-range h-2 w-full cursor-pointer appearance-none rounded-full bg-[#e6ebf2] disabled:cursor-default disabled:opacity-60"
            style={{
              background: `linear-gradient(to right, #1976F3 ${progress}%, #e6ebf2 ${progress}%)`,
            }}
          />
        </label>
        <span className="w-10 shrink-0 text-xs font-medium tabular-nums text-[#52627a]">{formatTime(duration)}</span>
      </div>
    </section>
  );
}
