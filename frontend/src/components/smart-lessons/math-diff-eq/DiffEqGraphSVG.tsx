import React, { useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Point2D, fmtNum, sampleFunctionSegments } from '../math-limits/limitsEngine';
import { SlopeSegment } from './diffEqEngine';

export interface DiffEqCurveSpec {
  fn: (x: number) => number | null;
  color: string;
  breaks?: number[];
  width?: number;
  dashed?: boolean;
  opacity?: number;
}

export interface DiffEqParametricCurveSpec {
  /** Maps parameter y (or t) -> coordinate (x, y) in data space. Useful for x = g(y) curves! */
  fn: (y: number) => number | null;
  color: string;
  yBreaks?: number[];
  width?: number;
  dashed?: boolean;
  opacity?: number;
}

export interface DiffEqMarkerSpec {
  x: number;
  y: number;
  kind: 'open' | 'filled';
  color: string;
  label?: string;
}

export interface DiffEqLineSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  dashed?: boolean;
  label?: string;
}

export interface DiffEqGraphSVGProps {
  curves?: DiffEqCurveSpec[];
  parametricXYCurves?: DiffEqParametricCurveSpec[];
  slopeSegments?: SlopeSegment[];
  slopeColor?: string;
  lines?: DiffEqLineSpec[];
  markers?: DiffEqMarkerSpec[];
  xAxisLabel?: string;
  yAxisLabel?: string;
  initialHalfSpan?: number;
  initialCenterX?: number;
  initialCenterY?: number;
  viewKey?: string | number;
  allowZoomPan?: boolean;
  ariaLabel?: string;
}

/**
 * Shared domain-aware coordinate grapher for Differential Equations.
 * Supports solution families y = f(x), reverse-variable curves (g(y), y),
 * normalized slope fields (both dy/dx and dx/dy), tangent lines, and initial-condition points.
 */
export const DiffEqGraphSVG: React.FC<DiffEqGraphSVGProps> = ({
  curves = [],
  parametricXYCurves = [],
  slopeSegments = [],
  slopeColor = 'rgba(148, 163, 184, 0.36)',
  lines = [],
  markers = [],
  xAxisLabel = 'x',
  yAxisLabel = 'y',
  initialHalfSpan = 3.8,
  initialCenterX = 0,
  initialCenterY = 0,
  viewKey,
  allowZoomPan = true,
  ariaLabel = 'Interactive differential equation solution and slope-field graph',
}) => {
  const W = 540;
  const H = 310;
  const [halfSpanX, setHalfSpanX] = useState(initialHalfSpan);
  const [cx, setCx] = useState(initialCenterX);
  const [cy, setCy] = useState(initialCenterY);

  useEffect(() => {
    setHalfSpanX(initialHalfSpan);
    setCx(initialCenterX);
    setCy(initialCenterY);
  }, [viewKey, initialHalfSpan, initialCenterX, initialCenterY]);

  const halfSpanY = (halfSpanX * H) / W;
  const xMin = cx - halfSpanX;
  const xMax = cx + halfSpanX;
  const yMin = cy - halfSpanY;
  const yMax = cy + halfSpanY;

  const toSx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const toSy = (y: number) => ((yMax - y) / (yMax - yMin)) * H;

  const gridStep = halfSpanX <= 2 ? 0.5 : halfSpanX <= 5.5 ? 1 : halfSpanX <= 11 ? 2 : halfSpanX <= 28 ? 5 : 15;
  const xTicks: number[] = [];
  for (let gx = Math.ceil(xMin / gridStep) * gridStep; gx <= xMax; gx += gridStep) {
    xTicks.push(Number(gx.toFixed(4)));
  }
  const yTicks: number[] = [];
  for (let gy = Math.ceil(yMin / gridStep) * gridStep; gy <= yMax; gy += gridStep) {
    yTicks.push(Number(gy.toFixed(4)));
  }

  return (
    <div className="space-y-2">
      <div className="relative rounded-2xl border border-white/10 bg-[#050814] overflow-hidden touch-pan-y">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="w-full h-auto block">
          {/* Coordinate Grid & Axes */}
          {xTicks.map((gx) => (
            <g key={`gx-${gx}`}>
              <line
                x1={toSx(gx)}
                y1={0}
                x2={toSx(gx)}
                y2={H}
                stroke={Math.abs(gx) < 1e-8 ? 'rgba(148,163,184,0.48)' : 'rgba(148,163,184,0.11)'}
                strokeWidth={Math.abs(gx) < 1e-8 ? 1.4 : 1}
              />
              {Math.abs(gx) > 1e-8 && (
                <text x={toSx(gx)} y={Math.min(H - 6, Math.max(14, toSy(0) + 12))} textAnchor="middle" fill="#64748b" fontSize={9} fontFamily="monospace">
                  {fmtNum(gx, 1)}
                </text>
              )}
            </g>
          ))}
          {yTicks.map((gy) => (
            <g key={`gy-${gy}`}>
              <line
                x1={0}
                y1={toSy(gy)}
                x2={W}
                y2={toSy(gy)}
                stroke={Math.abs(gy) < 1e-8 ? 'rgba(148,163,184,0.48)' : 'rgba(148,163,184,0.11)'}
                strokeWidth={Math.abs(gy) < 1e-8 ? 1.4 : 1}
              />
              {Math.abs(gy) > 1e-8 && (
                <text x={Math.max(24, Math.min(W - 8, toSx(0) - 6))} y={toSy(gy) + 3} textAnchor="end" fill="#64748b" fontSize={9} fontFamily="monospace">
                  {fmtNum(gy, 1)}
                </text>
              )}
            </g>
          ))}

          {/* Axis Variable Labels */}
          <text x={W - 14} y={Math.min(H - 10, Math.max(14, toSy(0) - 6))} fill="#94a3b8" fontSize={11} fontWeight="bold" fontFamily="monospace">
            {xAxisLabel}
          </text>
          <text x={Math.max(8, Math.min(W - 22, toSx(0) + 8))} y={14} fill="#94a3b8" fontSize={11} fontWeight="bold" fontFamily="monospace">
            {yAxisLabel}
          </text>

          {/* Normalized Slope-Field Segments */}
          {slopeSegments.map((s, idx) => (
            <line
              key={`sf-${idx}`}
              x1={toSx(s.x1)}
              y1={toSy(s.y1)}
              x2={toSx(s.x2)}
              y2={toSy(s.y2)}
              stroke={slopeColor}
              strokeWidth={1.35}
              strokeLinecap="round"
            />
          ))}

          {/* Function Curves y = f(x) */}
          {curves.map((c, cIdx) => {
            const branches = sampleFunctionSegments(
              c.fn,
              xMin,
              xMax,
              c.breaks ?? [],
              Math.max(Math.abs(yMax), Math.abs(yMin)) + 20,
              240
            );
            return (
              <g key={`c-${cIdx}`} opacity={c.opacity ?? 1}>
                {branches.map((pts: Point2D[], bIdx) => (
                  <polyline
                    key={bIdx}
                    fill="none"
                    stroke={c.color}
                    strokeWidth={c.width ?? 2.3}
                    strokeDasharray={c.dashed ? '5 4' : undefined}
                    points={pts.map((p) => `${toSx(p.x).toFixed(1)},${toSy(p.y).toFixed(1)}`).join(' ')}
                  />
                ))}
              </g>
            );
          })}

          {/* Reverse-Variable Curves (x(y), y) for Module 07 */}
          {parametricXYCurves.map((pc, pIdx) => {
            // Re-use sampleFunctionSegments over y domain, then swap (y, x) -> (x, y) on screen!
            const rawBranches = sampleFunctionSegments(
              pc.fn,
              yMin,
              yMax,
              pc.yBreaks ?? [],
              Math.max(Math.abs(xMax), Math.abs(xMin)) + 20,
              240
            );
            return (
              <g key={`pc-${pIdx}`} opacity={pc.opacity ?? 1}>
                {rawBranches.map((pts: Point2D[], bIdx) => (
                  <polyline
                    key={bIdx}
                    fill="none"
                    stroke={pc.color}
                    strokeWidth={pc.width ?? 2.4}
                    strokeDasharray={pc.dashed ? '5 4' : undefined}
                    points={pts.map((pt) => `${toSx(pt.y).toFixed(1)},${toSy(pt.x).toFixed(1)}`).join(' ')}
                  />
                ))}
              </g>
            );
          })}

          {/* Reference Lines & Tangents */}
          {lines.map((ln, lIdx) => (
            <g key={`ln-${lIdx}`}>
              <line
                x1={toSx(ln.x1)}
                y1={toSy(ln.y1)}
                x2={toSx(ln.x2)}
                y2={toSy(ln.y2)}
                stroke={ln.color}
                strokeWidth={ln.width ?? 1.8}
                strokeDasharray={ln.dashed ? '5 4' : undefined}
              />
              {ln.label && (
                <text x={(toSx(ln.x1) + toSx(ln.x2)) / 2 + 6} y={(toSy(ln.y1) + toSy(ln.y2)) / 2 - 6} fill={ln.color} fontSize={10} fontWeight="bold" fontFamily="monospace">
                  {ln.label}
                </text>
              )}
            </g>
          ))}

          {/* Initial-Condition & Key Markers */}
          {markers.map((m, idx) => {
            const mx = toSx(m.x);
            const my = toSy(m.y);
            if (mx < -20 || mx > W + 20 || my < -20 || my > H + 20) return null;
            return (
              <g key={`mk-${idx}`}>
                <circle cx={mx} cy={my} r={5} fill={m.kind === 'filled' ? m.color : '#050814'} stroke={m.color} strokeWidth={2.2} />
                {m.label && (
                  <text x={Math.min(W - 110, Math.max(8, mx + 8))} y={Math.max(16, my - 8)} fill="#f8fafc" fontSize={10} fontWeight="bold" fontFamily="monospace">
                    {m.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {allowZoomPan && (
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setHalfSpanX((s) => Math.max(1, s * 0.72))}
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200 cursor-pointer"
              aria-label="Zoom in graph"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setHalfSpanX((s) => Math.min(35, s * 1.35))}
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200 cursor-pointer"
              aria-label="Zoom out graph"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setHalfSpanX(initialHalfSpan);
                setCx(initialCenterX);
                setCy(initialCenterY);
              }}
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200 cursor-pointer"
              aria-label="Reset graph view"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
