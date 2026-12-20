import { useState } from 'react';
import { CheckCircle2, Circle, Clock, ChevronDown, ChevronUp, MapPin, Layers } from 'lucide-react';
import { CONCEPTS } from './chapter1Data';

interface ChapterRoadmapProps {
  currentConceptIndex: number;
  completedConcepts: boolean[];
  onSelectConcept: (index: number) => void;
  isMobileDrawerOpen?: boolean;
  onToggleMobileDrawer?: () => void;
}

export function ChapterRoadmap({
  currentConceptIndex,
  completedConcepts,
  onSelectConcept,
}: ChapterRoadmapProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Collapsible Header */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="w-full flex items-center justify-between p-3 rounded-xl bg-[#0F1428] border border-white/10 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            <span className="text-[13px] font-semibold text-white">
              All 6 Concepts Roadmap
            </span>
            <span className="text-[11px] text-white/50">
              ({completedConcepts.filter(Boolean).length}/6 Completed)
            </span>
          </div>
          {isMobileOpen ? (
            <ChevronUp className="w-4 h-4 text-white/50" />
          ) : (
            <ChevronDown className="w-4 h-4 text-white/50" />
          )}
        </button>

        {isMobileOpen && (
          <div className="mt-2 p-2 rounded-xl bg-[#0A0E22] border border-white/10 space-y-1.5 animate-in fade-in duration-200">
            {CONCEPTS.map((c, idx) => {
              const isCompleted = completedConcepts[idx];
              const isCurrent = idx === currentConceptIndex;

              return (
                <button
                  key={c.id}
                  onClick={() => {
                    onSelectConcept(idx);
                    setIsMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-[12.5px] transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-violet-600/20 border border-violet-500/40 text-violet-200 font-semibold'
                      : isCompleted
                      ? 'bg-emerald-950/20 text-white/80 border border-emerald-500/20'
                      : 'hover:bg-white/5 text-white/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : isCurrent ? (
                      <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-white/30 shrink-0" />
                    )}
                    <span className="truncate">
                      {idx + 1}. {c.title}
                    </span>
                  </div>
                  <span className="text-[10.5px] text-white/40 shrink-0 ml-2">
                    {c.duration}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop Persistent Sidebar Panel */}
      <div className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-20 rounded-2xl bg-[#0F1428] border border-white/10 p-4 space-y-3.5 shadow-xl">
          <div className="flex items-center justify-between pb-2.5 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-violet-400" />
              <h4 className="text-[13px] font-bold text-white tracking-wide">
                Chapter Syllabus
              </h4>
            </div>
            <span className="text-[10.5px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20 font-semibold">
              {completedConcepts.filter(Boolean).length}/6 Done
            </span>
          </div>

          <div className="space-y-1.5">
            {CONCEPTS.map((c, idx) => {
              const isCompleted = completedConcepts[idx];
              const isCurrent = idx === currentConceptIndex;

              return (
                <button
                  key={c.id}
                  onClick={() => onSelectConcept(idx)}
                  className={`w-full group flex items-start gap-2.5 p-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'bg-violet-600/20 border border-violet-500/40 shadow-sm shadow-violet-500/10'
                      : isCompleted
                      ? 'bg-emerald-950/15 border border-emerald-500/15 hover:bg-emerald-950/25'
                      : 'hover:bg-white/[0.03] border border-transparent'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isCurrent ? (
                      <div className="w-4 h-4 rounded-full bg-violet-500/30 border border-violet-400 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-300 animate-pulse" />
                      </div>
                    ) : (
                      <Circle className="w-4 h-4 text-white/30 group-hover:text-white/50" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isCurrent
                            ? 'text-violet-400'
                            : isCompleted
                            ? 'text-emerald-400/80'
                            : 'text-white/40'
                        }`}
                      >
                        Concept {String(c.id).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] text-white/40 flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {c.duration}
                      </span>
                    </div>

                    <h5
                      className={`text-[12.5px] font-medium leading-snug truncate mt-0.5 ${
                        isCurrent
                          ? 'text-violet-200 font-semibold'
                          : isCompleted
                          ? 'text-white/80'
                          : 'text-white/60 group-hover:text-white/80'
                      }`}
                    >
                      {c.title}
                    </h5>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
