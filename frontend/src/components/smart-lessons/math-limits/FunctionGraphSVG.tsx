import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Point2D, fmtNum, sampleFunctionSegments } from './limitsEngine';

export interface CurveSpec {
  fn: (x: number) => number | null;
  color: string;
  breaks?: number[];
  width?: number;
  dashed?: boolean;
  label?: string;
}

export interface MarkerSpec {
  x: number;
  y: number;
  kind: 'open' | 'filled';
  color: string;
  label?: string;
}

export interface GuideLineSpec {
  orientation: 'vertical' | 'horizontal';
  value: number;
  color: string;
  dashed?: boolean;
  label?: string;
}

export interface FunctionGraphSVGProps {
  curves: CurveSpec[];
  markers?: MarkerSpec[];
  guides?: GuideLineSpec[];
  initialHalfSpan?: number;
  initialCenterX?: number;
  initialCenterY?: number;
  allowZoomPan?: boolean;
  ariaLabel?: string;
}

/**
 * Reusable discontinuity-aware real-function SVG grapher.
 * Splits curve branches at excluded points/asymptotes, renders open vs filled endpoints,
 * dashed asymptotes/limit lines, and supports zoom/pan/reset without hijacking page scroll.
 */
export const FunctionGraphSVG: React.FC<FunctionGraphSVGProps> = ({
  curves,
  markers = [],
  guides = [],
  initialHalfSpan = 4.5,
  initialCenterX = 0,
  initialCenterY = 0,
  allowZoomPan = true,
  ariaLabel = 'Interactive function limit and continuity graph',
}) => {
  const W = 520;
  const H = 300;
  const [halfSpanX, setHalfSpanX] = useState(initialHalfSpan);
  const [cx, setCx] = useState(initialCenterX);
  const [cy, setCy] = useState(initialCenterY);

  const halfSpanY = (halfSpanX * H) / W;
  const xMin = cx - halfSpanX;
  const xMax = cx + halfSpanX;
  const yMin = cy - halfSpanY;
  const yMax = cy + halfSpanY;

  const toSx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const toSy = (y: number) => ((yMax - y) / (yMax - yMin)) * H;

  const gridStep = halfSpanX <= 2.2 ? 0.5 : halfSpanX <= 5.5 ? 1 : 2;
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
      <div className="relative rounded-2xl border border-white/10 bg-[#060A16] overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="w-full h-auto block">
          {/* Grid Lines */}
          {xTicks.map((gx) => (
            <g key={`gx-${gx}`}>
              <line
                x1={toSx(gx)}
                y1={0}
                x2={toSx(gx)}
                y2={H}
                stroke={Math.abs(gx) < 1e-8 ? 'rgba(148,163,184,0.48)' : 'rgba(148,163,184,0.12)'}
                strokeWidth={Math.abs(gx) < 1e-8 ? 1.4 : 1}
              />
              {Math.abs(gx) > 1e-8 && (
                <text
                  x={toSx(gx)}
                  y={Math.min(H - 6, Math.max(14, toSy(0) + 12))}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize={9}
                  fontFamily="monospace"
                >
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
                stroke={Math.abs(gy) < 1e-8 ? 'rgba(148,163,184,0.48)' : 'rgba(148,163,184,0.12)'}
                strokeWidth={Math.abs(gy) < 1e-8 ? 1.4 : 1}
              />
              {Math.abs(gy) > 1e-8 && (
                <text
                  x={Math.max(24, Math.min(W - 8, toSx(0) - 6))}
                  y={toSy(gy) + 3}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize={9}
                  fontFamily="monospace"
                >
                  {fmtNum(gy, 1)}
                </text>
              )}
            </g>
          ))}

          {/* Guides / Asymptotes / Target Lines */}
          {guides.map((g, idx) => {
            if (g.orientation === 'vertical') {
              const px = toSx(g.value);
              return (
                <g key={idx}>
                  <line
                    x1={px}
                    y1={0}
                    x2={px}
                    y2={H}
                    stroke={g.color}
                    strokeWidth={1.4}
                    strokeDasharray={g.dashed !== false ? '5 4' : undefined}
                  />
                  {g.label && (
                    <text x={px + 5} y={16} fill={g.color} fontSize={10} fontWeight="bold" fontFamily="monospace">
                      {g.label}
                    </text>
                  )}
                </g>
              );
            }
            const py = toSy(g.value);
            return (
              <g key={idx}>
                <line
                  x1={0}
                  y1={py}
                  x2={W}
                  y2={py}
                  stroke={g.color}
                  strokeWidth={1.4}
                  strokeDasharray={g.dashed !== false ? '5 4' : undefined}
                />
                {g.label && (
                  <text x={W - 8} y={Math.max(14, py - 5)} textAnchor="end" fill={g.color} fontSize={10} fontWeight="bold" fontFamily="monospace">
                    {g.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Continuous Discontinuity-Split Curve Branches */}
          {curves.map((c, cIdx) => {
            const branches = sampleFunctionSegments(c.fn, xMin, xMax, c.breaks ?? [], yMax + 8, 220);
            return (
              <g key={cIdx}>
                {branches.map((pts: Point2D[], bIdx) => (
                  <polyline
                    key={bIdx}
                    fill="none"
                    stroke={c.color}
                    strokeWidth={c.width ?? 2.4}
                    strokeDasharray={c.dashed ? '5 4' : undefined}
                    points={pts.map((p) => `${toSx(p.x).toFixed(1)},${toSy(p.y).toFixed(1)}`).join(' ')}
                  />
                ))}
              </g>
            );
          })}

          {/* Open Holes & Filled Points */}
          {markers.map((m, idx) => {
            const mx = toSx(m.x);
            const my = toSy(m.y);
            if (mx < -20 || mx > W + 20 || my < -20 || my > H + 20) return null;
            return (
              <g key={idx}>
                <circle
                  cx={mx}
                  cy={my}
                  r={5.2}
                  fill={m.kind === 'filled' ? m.color : '#060A16'}
                  stroke={m.color}
                  strokeWidth={2.2}
                />
                {m.label && (
                  <text x={mx + 8} y={my - 7} fill="#f8fafc" fontSize={10.5} fontWeight="bold" fontFamily="monospace">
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
              onClick={() => setHalfSpanX((s) => Math.max(1.2, s * 0.72))}
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200"
              aria-label="Zoom in graph"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setHalfSpanX((s) => Math.min(18, s * 1.35))}
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200"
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
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200"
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
