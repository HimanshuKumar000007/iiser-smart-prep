import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PathwayStepRecord } from './bioPlantPhysioData';

interface MetabolicPathwayViewerProps {
  title: string;
  steps: PathwayStepRecord[];
  cycleMultiplier?: number; // e.g., 1 for 1 turn, 2 for per glucose
  badgeLabel?: string;
}

export const MetabolicPathwayViewer: React.FC<MetabolicPathwayViewerProps> = ({
  title,
  steps,
  cycleMultiplier = 1,
  badgeLabel = 'Biochemical Pathway Stepper',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const safeIdx = Math.min(Math.max(0, activeIdx), Math.max(0, steps.length - 1));
  const current = steps[safeIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev + 1 >= steps.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const cumulative = steps.slice(0, safeIdx + 1).reduce(
    (acc, s) => {
      const factor = s.multiplicity * cycleMultiplier;
      return {
        atp: acc.atp + s.atpDelta * factor,
        nadh: acc.nadh + s.nadhDelta * factor,
        fadh2: acc.fadh2 + s.fadh2Delta * factor,
        co2: acc.co2 + s.co2Delta * factor,
      };
    },
    { atp: 0, nadh: 0, fadh2: 0, co2: 0 }
  );

  if (!current) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-[#060916]/90 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300 block">
            {badgeLabel}
          </span>
          <h5 className="text-sm sm:text-base font-bold text-white font-heading">{title}</h5>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIdx((i) => Math.max(0, i - 1));
            }}
            disabled={safeIdx === 0}
            aria-label="Previous step"
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
            className="px-2.5 py-1.5 rounded-lg bg-amber-500 text-black font-bold flex items-center gap-1 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
            disabled={safeIdx === steps.length - 1}
            aria-label="Next step"
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 disabled:opacity-30 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIdx(0);
            }}
            aria-label="Reset pathway"
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step Pills */}
      <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
        {steps.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIdx(idx);
            }}
            className={`px-2 py-1 rounded-lg cursor-pointer border ${
              idx === safeIdx
                ? 'bg-sky-500 text-black font-bold border-sky-300'
                : idx < safeIdx
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                : 'bg-white/5 text-slate-400 border-white/10'
            }`}
          >
            {s.stepNumber === 0 ? 'Link' : `Step ${s.stepNumber}`}
          </button>
        ))}
      </div>

      {/* Active Reaction Inspector + Live Cumulative Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
        <div className="lg:col-span-2 rounded-xl border border-sky-500/25 bg-black/40 p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-amber-300 text-sm">{current.title}</strong>
            <span className="px-2 py-0.5 rounded bg-white/5 text-sky-300 font-mono text-[10.5px]">
              {current.compartment}
            </span>
          </div>
          <div className="rounded-lg bg-[#090F22] px-3 py-2 font-mono text-slate-100 border border-white/10">
            {current.reactants} <span className="text-amber-400 font-bold">→</span> {current.products}
          </div>
          <div className="flex flex-wrap gap-3 text-slate-300">
            <span><strong>Enzyme:</strong> {current.enzymeOrCarrier}</span>
            <span><strong>Carbon skeleton:</strong> <span className="text-emerald-300 font-mono">{current.carbonCountNote}</span></span>
            <span><strong>Proton / redox note:</strong> {current.protonNote}</span>
          </div>
          <p className="text-slate-300">{current.summary}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-2 font-mono">
          <div className="text-[10.5px] text-slate-400 uppercase">
            Cumulative Ledger (Up to {current.stepNumber === 0 ? 'Link' : `Step ${current.stepNumber}`})
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-[10px] text-slate-400">Net Direct ATP</div>
              <strong className={cumulative.atp >= 0 ? 'text-emerald-300' : 'text-rose-300'}>
                {cumulative.atp > 0 ? `+${cumulative.atp}` : cumulative.atp}
              </strong>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-[10px] text-slate-400">NADH</div>
              <strong className="text-sky-300">+{cumulative.nadh}</strong>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-[10px] text-slate-400">FADH₂ eq.</div>
              <strong className="text-amber-300">+{cumulative.fadh2}</strong>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-[10px] text-slate-400">CO₂ Released</div>
              <strong className="text-rose-300">{cumulative.co2}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
