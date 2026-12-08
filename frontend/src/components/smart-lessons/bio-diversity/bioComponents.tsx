import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Columns,
  Info,
} from 'lucide-react';

export function ScientificName({
  genus,
  species,
  author,
  className = '',
}: {
  genus: string;
  species?: string;
  author?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-baseline gap-1 ${className}`}>
      <em className="italic font-semibold text-cyan-200">
        {genus}
        {species ? ` ${species}` : ''}
      </em>
      {author && <span className="text-slate-400 text-[0.85em] not-italic">{author}</span>}
    </span>
  );
}

export function ConceptualTrapCard({
  title = 'Common IISER IAT Conceptual Trap',
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/25 flex gap-3 text-[13.5px] sm:text-[14px] text-slate-200 leading-relaxed">
      <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-rose-300">
          {title}
        </div>
        <div className="text-slate-300">{children}</div>
      </div>
    </div>
  );
}

export interface AnatomyHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  role: string;
  diagnosticNote?: string;
}

interface InteractiveAnatomyDiagramProps {
  title: string;
  subtitle?: string;
  notToScale?: boolean;
  hotspots: AnatomyHotspot[];
  renderSvg: (selectedId: string, showLabels: boolean, onSelect: (id: string) => void) => React.ReactNode;
}

export const InteractiveAnatomyDiagram: React.FC<InteractiveAnatomyDiagramProps> = ({
  title,
  subtitle,
  notToScale = true,
  hotspots,
  renderSvg,
}) => {
  const [selectedId, setSelectedId] = useState<string>(hotspots[0]?.id || '');
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [zoomed, setZoomed] = useState<boolean>(false);

  useEffect(() => {
    if (hotspots.length > 0 && !hotspots.some((h) => h.id === selectedId)) {
      setSelectedId(hotspots[0].id);
    }
  }, [hotspots, selectedId]);

  const active = hotspots.find((h) => h.id === selectedId) || hotspots[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#070B1A] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h5 className="text-sm sm:text-base font-bold text-white font-heading">{title}</h5>
            {notToScale && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400">
                Schematic · Not to scale
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 cursor-pointer"
          >
            {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showLabels ? 'Hide Labels' : 'Show Labels'}</span>
          </button>
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <span>{zoomed ? '1×' : 'Zoom'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedId(hotspots[0]?.id || '');
              setZoomed(false);
              setShowLabels(true);
            }}
            aria-label="Reset diagram"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Viewport with optional zoom + touch hotspots */}
      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050814]">
        <div
          className="relative mx-auto transition-transform duration-200 origin-center"
          style={{
            width: zoomed ? '135%' : '100%',
            minWidth: zoomed ? '520px' : '100%',
          }}
        >
          {renderSvg(selectedId, showLabels, setSelectedId)}

          {showLabels &&
            hotspots.map((h) => {
              const isSelected = h.id === selectedId;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSelectedId(h.id)}
                  style={{ left: `${h.xPercent}%`, top: `${h.yPercent}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono transition-all cursor-pointer border shadow-md whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-400 text-black font-bold border-amber-200 scale-105 z-10'
                      : 'bg-[#0C1328]/90 text-cyan-200 border-cyan-500/40 hover:bg-cyan-500/20'
                  }`}
                >
                  {h.label}
                </button>
              );
            })}
        </div>
      </div>

      {/* Accessible Structure Selector Chips + Active Explanation */}
      <div className="flex flex-wrap gap-1.5">
        {hotspots.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => setSelectedId(h.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border transition-all ${
              h.id === selectedId
                ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {h.label}
          </button>
        ))}
      </div>

      {active && (
        <div className="rounded-xl border border-cyan-500/25 bg-[#0A1125] p-3.5 text-xs sm:text-sm space-y-1">
          <div className="flex items-center gap-2 font-bold text-cyan-300">
            <Info className="w-4 h-4 shrink-0" />
            <span>{active.label}</span>
          </div>
          <p className="text-slate-200">{active.role}</p>
          {active.diagnosticNote && (
            <p className="text-[11.5px] text-amber-300/90 font-mono">{active.diagnosticNote}</p>
          )}
        </div>
      )}
    </div>
  );
};

export interface ProcessStage {
  id: string;
  stageName: string;
  structure: string;
  cellularProcess: string;
  ploidy: 'n' | '2n' | 'n + n' | '3n' | 'Acellular / Host';
  explanation: string;
  condition?: string;
}

const PLOIDY_BADGE: Record<ProcessStage['ploidy'], { text: string; cls: string }> = {
  n: {
    text: 'n — Haploid',
    cls: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
  },
  '2n': {
    text: '2n — Diploid',
    cls: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  'n + n': {
    text: 'n + n — Dikaryotic',
    cls: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
  },
  '3n': {
    text: '3n — Triploid Endosperm',
    cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  'Acellular / Host': {
    text: 'Acellular / Host Dependent',
    cls: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
};

export const BiologicalProcessStepper: React.FC<{
  title: string;
  stages: ProcessStage[];
}> = ({ title, stages }) => {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setIdx(0);
    setPlaying(false);
  }, [stages]);

  useEffect(() => {
    if (!playing || stages.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % stages.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [playing, stages]);

  const current = stages[idx] || stages[0];
  const badge = PLOIDY_BADGE[current.ploidy];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1D] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h5 className="text-sm sm:text-base font-bold text-white font-heading">{title}</h5>
        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-amber-300 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Step Auto'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx(0);
            }}
            aria-label="Reset stages"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {stages.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx(i);
            }}
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-mono shrink-0 cursor-pointer border transition-all ${
              i === idx
                ? 'bg-amber-500 text-black font-bold border-amber-300'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {i + 1}. {s.stageName}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2.5 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-white">
            Stage {idx + 1}: {current.stageName}
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${badge.cls}`}>
            {badge.text}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
            <span className="text-slate-400 font-mono block">Biological Structure</span>
            <span className="text-cyan-200 font-semibold">{current.structure}</span>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
            <span className="text-slate-400 font-mono block">Cellular Transition</span>
            <span className="text-amber-200 font-semibold">{current.cellularProcess}</span>
          </div>
        </div>
        <p className="text-slate-300">{current.explanation}</p>
        {current.condition && (
          <p className="text-[11px] font-mono text-emerald-300">Condition: {current.condition}</p>
        )}

        <div className="flex justify-between pt-1">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => {
              setPlaying(false);
              setIdx((p) => Math.max(0, p - 1));
            }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 cursor-pointer text-xs text-slate-200"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev Stage
          </button>
          <button
            type="button"
            disabled={idx === stages.length - 1}
            onClick={() => {
              setPlaying(false);
              setIdx((p) => Math.min(stages.length - 1, p + 1));
            }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 disabled:opacity-30 cursor-pointer text-xs text-cyan-200"
          >
            Next Stage <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const BiologicalComparisonTable: React.FC<{
  title: string;
  headers: string[];
  rows: string[][];
  enablePairCompare?: boolean;
}> = ({ title, headers, rows, enablePairCompare = false }) => {
  const [pairMode, setPairMode] = useState(false);
  const [colA, setColA] = useState(1);
  const [colB, setColB] = useState(Math.min(2, Math.max(1, headers.length - 1)));

  const groupNames = headers.slice(1);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1D] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h5 className="text-sm sm:text-base font-bold text-white font-heading">{title}</h5>
        {enablePairCompare && groupNames.length > 2 && (
          <button
            type="button"
            onClick={() => setPairMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border ${
              pairMode
                ? 'bg-amber-500 text-black font-bold border-amber-300'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>{pairMode ? 'Show Full Table' : 'Compare Two Groups'}</span>
          </button>
        )}
      </div>

      {pairMode && groupNames.length > 2 && (
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <label className="text-slate-400">
            Group A:{' '}
            <select
              value={colA}
              onChange={(e) => setColA(Number(e.target.value))}
              className="bg-[#060916] border border-white/15 rounded-lg px-2 py-1 text-cyan-200"
            >
              {groupNames.map((g, i) => (
                <option key={g} value={i + 1}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <span className="text-slate-500">vs</span>
          <label className="text-slate-400">
            Group B:{' '}
            <select
              value={colB}
              onChange={(e) => setColB(Number(e.target.value))}
              className="bg-[#060916] border border-white/15 rounded-lg px-2 py-1 text-amber-200"
            >
              {groupNames.map((g, i) => (
                <option key={g} value={i + 1}>
                  {g}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-white/10 max-w-full">
        <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
          <thead className="bg-white/5 text-amber-300 font-mono">
            <tr>
              <th className="p-2.5 sticky left-0 bg-[#0F152B] z-10 border-r border-white/10 min-w-[115px]">
                {headers[0]}
              </th>
              {pairMode
                ? [colA, colB].map((ci, k) => (
                    <th key={`${ci}-${k}`} className="p-2.5 min-w-[140px]">
                      {headers[ci]}
                    </th>
                  ))
                : headers.slice(1).map((h) => (
                    <th key={h} className="p-2.5 min-w-[130px]">
                      {h}
                    </th>
                  ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-slate-300">
            {rows.map((r, ri) => (
              <tr key={ri} className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-semibold text-white sticky left-0 bg-[#090E20] z-10 border-r border-white/10">
                  {r[0]}
                </td>
                {pairMode
                  ? [colA, colB].map((ci, k) => (
                      <td key={`${ri}-${ci}-${k}`} className="p-2.5">
                        {r[ci]}
                      </td>
                    ))
                  : r.slice(1).map((cell, ci) => (
                      <td key={ci} className="p-2.5">
                        {cell}
                      </td>
                    ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
