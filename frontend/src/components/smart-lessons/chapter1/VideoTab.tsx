import { useState } from 'react';
import { Play, Pause, CheckCircle2, ChevronRight, Clock, Award, Volume2, Maximize, RotateCcw } from 'lucide-react';
import { ConceptData } from './chapter1Data';

interface VideoTabProps {
  concept: ConceptData;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept: () => void;
  hasNextConcept: boolean;
}

export function VideoTab({
  concept,
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept
}: VideoTabProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimestamp, setCurrentTimestamp] = useState('00:00');
  const [videoWatched, setVideoWatched] = useState(false);

  // Concept-specific verified timestamps
  const timestamps = [
    { time: '00:00', title: 'Concept Overview & IISER IAT Context' },
    { time: '02:45', title: 'Core Theoretical Derivations' },
    { time: '06:15', title: 'Dimensional Formulation & Invariance' },
    { time: '11:30', title: 'Solved Numerical Walkthroughs' },
    { time: '16:00', title: 'High-Yield Exam Tips & Traps' }
  ];

  const handleTimestampClick = (time: string) => {
    setCurrentTimestamp(time);
    setIsPlaying(true);
  };

  const handleMarkWatched = () => {
    setVideoWatched(true);
    if (!isCompleted) {
      onToggleComplete();
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300">
      {/* Video Player Card */}
      <div className="rounded-2xl border border-white/10 bg-[#0A0D1E] overflow-hidden shadow-2xl">
        {/* Responsive 16:9 Player Viewport */}
        <div className="relative aspect-video w-full bg-[#050711] flex flex-col items-center justify-center overflow-hidden group">
          {/* Subtle Ambient Glow */}
          <div className="absolute inset-0 bg-radial from-violet-600/10 via-transparent to-transparent pointer-events-none" />

          {/* Educational Video Graphic Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
            <div className="w-16 h-16 rounded-2xl bg-violet-600/30 border border-violet-500/40 flex items-center justify-center text-white shadow-2xl shadow-violet-500/20 group-hover:scale-105 transition-all cursor-pointer">
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-white" />
              ) : (
                <Play className="w-7 h-7 fill-white ml-0.5" />
              )}
            </div>

            <div className="mt-4 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded border border-cyan-500/30">
                IISER IAT Physics Video Lecture
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-wide max-w-lg">
                Concept {concept.id}: {concept.title}
              </h3>
              <p className="text-[12px] text-white/50">
                Time: <span className="font-mono text-cyan-300 font-semibold">{currentTimestamp}</span> / 18:30 · 1080p Full HD
              </p>
            </div>
          </div>

          {/* Bottom Custom Control Bar */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between gap-3 text-white/80 text-[12px]">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1 hover:text-white transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
              <div className="flex items-center gap-1 font-mono text-[11px] text-white/60">
                <span>{currentTimestamp}</span>
                <span>/</span>
                <span>18:30</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded">1.0x</span>
              <Volume2 className="w-4 h-4 text-white/60 hover:text-white cursor-pointer" />
              <Maximize className="w-4 h-4 text-white/60 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Video Metadata Header */}
        <div className="p-4 sm:p-5 border-t border-white/5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {concept.title} — Comprehensive Masterclass
              </h2>
              <div className="flex items-center gap-2.5 text-[12px] text-white/50 mt-1">
                <span className="flex items-center gap-1 text-cyan-400">
                  <Award className="w-3.5 h-3.5" />
                  SmartPrep Senior Physics Faculty
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  18m 30s
                </span>
              </div>
            </div>

            {/* Video Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleMarkWatched}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12.5px] font-semibold transition-all cursor-pointer ${
                  videoWatched || isCompleted
                    ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{videoWatched || isCompleted ? 'Watched' : 'Mark as Watched'}</span>
              </button>

              {hasNextConcept && (
                <button
                  onClick={onNextConcept}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-[12.5px] font-semibold transition-all cursor-pointer shadow-md shadow-violet-600/20"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Concept Timestamps / Sections */}
      <div className="rounded-xl border border-white/10 bg-[#0F1428] p-4.5 space-y-3">
        <h4 className="text-[13px] font-bold uppercase tracking-wider text-white/80">
          Lesson Timestamps & Chapters
        </h4>
        <div className="divide-y divide-white/5">
          {timestamps.map((ts, idx) => (
            <button
              key={idx}
              onClick={() => handleTimestampClick(ts.time)}
              className="w-full flex items-center justify-between py-2.5 text-left hover:bg-white/[0.02] px-2 rounded-lg transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                  {ts.time}
                </span>
                <span className="text-[13px] text-white/80 group-hover:text-white font-medium">
                  {ts.title}
                </span>
              </div>
              <Play className="w-3.5 h-3.5 text-white/30 group-hover:text-cyan-400 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
