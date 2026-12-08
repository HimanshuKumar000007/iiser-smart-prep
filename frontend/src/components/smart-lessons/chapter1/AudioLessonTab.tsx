import React, { useState, useEffect } from 'react';
import {
  Headphones,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  FastForward,
  Sparkles,
  Clock,
  CheckCircle2,
  ListFilter,
  FileText
} from 'lucide-react';

interface AudioTimestamp {
  time: string;
  seconds: number;
  title: string;
  conceptIndex: number;
}

const TIMESTAMPS: AudioTimestamp[] = [
  { time: '00:00', seconds: 0, title: 'Introduction: The Language of Physics', conceptIndex: 0 },
  { time: '02:15', seconds: 135, title: 'SI Standards & Supplementary Units (rad, sr)', conceptIndex: 1 },
  { time: '05:40', seconds: 340, title: 'Dimensional Homogeneity & Hidden Equivalences', conceptIndex: 2 },
  { time: '08:30', seconds: 510, title: 'Significant Figures & The Zero Traps', conceptIndex: 3 },
  { time: '11:10', seconds: 670, title: 'Error Propagation: Why Errors Never Subtract', conceptIndex: 4 },
  { time: '13:05', seconds: 785, title: 'Vernier Calipers, Screw Gauge & Zero Error Fixes', conceptIndex: 5 },
];

export function AudioLessonTab({ onSelectConcept }: { onSelectConcept?: (idx: number) => void }) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentSeconds, setCurrentSeconds] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const totalSeconds = 920; // ~15:20 min

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSeconds((prev) => {
          if (prev >= totalSeconds) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentProgress = (currentSeconds / totalSeconds) * 100;

  const activeTimestamp = [...TIMESTAMPS].reverse().find(t => currentSeconds >= t.seconds) || TIMESTAMPS[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ── Audio Hero Player Card ───────────────────────────────────────── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121632] via-[#0B0E22] to-[#070918] border border-violet-500/30 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30 font-heading flex items-center gap-1.5 w-fit">
              <Headphones className="w-3.5 h-3.5 text-violet-400" />
              AUDIO WALKTHROUGH & PODCAST
            </span>
            <h1 className="text-[23.3px] sm:text-[29.1px] font-black text-white tracking-tight font-heading">
              Listen & Revise — Units & Measurements
            </h1>
            <p className="text-[13px] text-white/70 max-w-xl">
              Narrated concept walkthrough engineered for high recall while commuting or reviewing before sleep.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[12px] font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/30">
              15:20 Mins Master Audio
            </span>
          </div>
        </div>

        {/* Audio Visualizer & Controls */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5">
          {/* Animated wave bars */}
          <div className="flex items-center justify-center gap-1.5 h-16 py-2">
            {Array.from({ length: 36 }).map((_, i) => {
              const height = isPlaying ? Math.max(15, (Math.sin(i * 0.4 + currentSeconds) * 35 + 40)) : 16;
              return (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-violet-600 via-indigo-500 to-cyan-400 rounded-full transition-all duration-150"
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>

          {/* Current playing chapter */}
          <div className="flex items-center justify-between text-xs text-white/60">
            <div className="flex items-center gap-2 truncate">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-bold text-white truncate">{activeTimestamp.title}</span>
            </div>
            <span className="font-mono text-cyan-400 shrink-0">
              {formatTime(currentSeconds)} / {formatTime(totalSeconds)}
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer relative"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pos = (e.clientX - rect.left) / rect.width;
              setCurrentSeconds(Math.floor(pos * totalSeconds));
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 rounded-full transition-all"
              style={{ width: `${currentProgress}%` }}
            />
          </div>

          {/* Playback Control Bar */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentSeconds(0)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
                title="Restart"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
                title="Mute"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Main Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-violet-600 text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
            </button>

            {/* Speed Toggle */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              {[1, 1.25, 1.5].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                    playbackSpeed === spd
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Timestamps & Chapters Navigation ─────────────────────────────── */}
      <div className="p-6 rounded-3xl bg-[#090C1B] border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ListFilter className="w-4 h-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white font-heading">
              Audio Chapters & Topic Timestamps
            </h3>
          </div>
          <span className="text-[12px] text-white/40">6 Topics</span>
        </div>

        <div className="space-y-2">
          {TIMESTAMPS.map((ts, idx) => {
            const isCurrent = activeTimestamp.title === ts.title;
            return (
              <div
                key={idx}
                onClick={() => {
                  setCurrentSeconds(ts.seconds);
                  setIsPlaying(true);
                  onSelectConcept?.(ts.conceptIndex);
                }}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                  isCurrent
                    ? 'bg-violet-950/40 border-violet-500/40 text-white'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] text-white/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-white/5 px-2 py-0.5 rounded">
                    {ts.time}
                  </span>
                  <span className="text-xs font-semibold">{ts.title}</span>
                </div>
                {isCurrent && (
                  <span className="text-[10px] font-bold uppercase text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    Now Playing
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
