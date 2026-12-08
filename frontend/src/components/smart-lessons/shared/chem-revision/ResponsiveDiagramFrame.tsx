import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCcw, Move } from 'lucide-react';
import { useSafeIsLight } from './ChemMathView';

export interface ResponsiveDiagramFrameProps {
  title?: string;
  caption?: string;
  children: React.ReactNode;
  allowFullscreen?: boolean;
}

/**
 * Full-width mobile-first diagram container with an optional full-screen
 * zoom & pan modal that leaves underlying scroll position untouched.
 */
export const ResponsiveDiagramFrame: React.FC<ResponsiveDiagramFrameProps> = ({
  title,
  caption,
  children,
  allowFullscreen = true,
}) => {
  const isLight = useSafeIsLight();
  const [expanded, setExpanded] = useState(false);
  const [scale, setScale] = useState(1.25);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)));
      if (e.key === '-') setScale((s) => Math.max(0.75, +(s - 0.25).toFixed(2)));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const handleOpen = () => {
    setScale(1.25);
    setOffset({ x: 0, y: 0 });
    setExpanded(true);
  };

  return (
    <>
      <div
        className={`w-full min-w-0 rounded-xl border overflow-hidden ${
          isLight ? 'bg-slate-50/75 border-slate-200' : 'bg-[#050814] border-white/10'
        }`}
      >
        {(title || allowFullscreen) && (
          <div
            className={`flex items-center justify-between gap-2 px-2.5 sm:px-3 py-1.5 border-b text-[12px] sm:text-[13px] ${
              isLight ? 'border-slate-200 bg-white/70 text-slate-700' : 'border-white/10 bg-white/[0.02] text-white/80'
            }`}
          >
            <span className="font-mono font-semibold truncate">{title || 'Scientific Diagram'}</span>
            {allowFullscreen && (
              <button
                type="button"
                onClick={handleOpen}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-semibold shrink-0 cursor-pointer transition min-h-[30px] ${
                  isLight
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                    : 'bg-white/10 hover:bg-white/15 text-cyan-300 border border-white/10'
                }`}
                aria-label={`Expand and zoom ${title || 'diagram'}`}
              >
                <Maximize2 className="w-3 h-3" />
                <span>Zoom</span>
              </button>
            )}
          </div>
        )}

        <div className="w-full min-w-0 p-1.5 sm:p-2.5">{children}</div>

        {caption && (
          <p
            className={`px-2.5 sm:px-3 pb-2 text-[12px] sm:text-[13px] italic leading-relaxed ${
              isLight ? 'text-slate-600' : 'text-white/65'
            }`}
          >
            {caption}
          </p>
        )}
      </div>

      {/* Fixed Zoom & Pan Modal — does not mutate underlying scroll position */}
      {expanded && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Expanded diagram view'}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-white/15 bg-[#070B19] text-white">
            <div className="flex items-center gap-2 min-w-0">
              <Move className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-sm font-bold truncate">{title || 'Diagram Zoom View'}</span>
              <span className="text-xs font-mono text-white/60 shrink-0">{Math.round(scale * 100)}%</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScale((s) => Math.max(0.75, +(s - 0.25).toFixed(2)))}
                className="min-w-[38px] min-h-[38px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)))}
                className="min-w-[38px] min-h-[38px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setScale(1);
                  setOffset({ x: 0, y: 0 });
                }}
                className="min-h-[38px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono flex items-center gap-1 cursor-pointer"
                aria-label="Reset zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="min-h-[38px] px-3 rounded-lg bg-amber-500 text-black font-bold text-xs flex items-center gap-1 cursor-pointer"
                aria-label="Close expanded diagram"
              >
                <Minimize2 className="w-4 h-4" /> Done
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-hidden touch-none flex items-center justify-center p-4 cursor-grab active:cursor-grabbing select-none"
            onPointerDown={(e) => {
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startY: e.clientY,
                origX: offset.x,
                origY: offset.y,
              };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return;
              setOffset({
                x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
                y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
              });
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
            onPointerCancel={() => {
              dragRef.current.active = false;
            }}
          >
            <div
              className="w-full max-w-4xl transition-transform duration-75"
              style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
            >
              {children}
            </div>
          </div>

          <div className="px-3 py-2 text-center text-xs font-mono text-white/60 bg-[#070B19] border-t border-white/10">
            Drag to pan · Use + / − to zoom
          </div>
        </div>
      )}
    </>
  );
};
