import React, { useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Point2D, fmtNum, sampleFunctionSegments } from '../math-limits/limitsEngine';

export interface DiffCurveSpec {
  fn: (x: number) => number | null;
  color: string;
  breaks?: number[];
  width?: number;
  dashed?: boolean;
  label?: string;
}

export interface ParametricCurveSpec {
  xFn: (t: number) => number | null;
  yFn: (t: number) => number | null;
  tMin: number;
  tMax: number;
  steps?: number;
  color: string;
  width?: number;
  dashed?: boolean;
  label?: string;
}

export interface DiffSegmentSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  dashed?: boolean;
  label?: string;
}

export interface DiffMarkerSpec {
  x: number;
  y: number;
  kind: 'open' | 'filled';
  color: string;
  label?: string;
}

export interface DiffGuideSpec {
  orientation: 'vertical' | 'horizontal';
  value: number;
  color: string;
  dashed?: boolean;
  label?: string;
}

export interface DiffRegionSpec {
  x1: number; // -Infinity allowed
  x2: number; // +Infinity allowed
  color: string;
  label?: string;
}

export interface RightAngleSpec {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  color?: string;
}

export interface DiffGraphSVGProps {
  curves?: DiffCurveSpec[];
  parametricCurves?: ParametricCurveSpec[];
  segments?: DiffSegmentSpec[];
  markers?: DiffMarkerSpec[];
  guides?: DiffGuideSpec[];
  regions?: DiffRegionSpec[];
  rightAngles?: RightAngleSpec[];
  initialHalfSpan?: number;
  initialCenterX?: number;
  initialCenterY?: number;
  viewKey?: string | number;
  allowZoomPan?: boolean;
  heightClass?: string;
  ariaLabel?: string;
}

/**
 * Shared discontinuity-aware 1:1 equal-scale SVG graphing system extending Limits & Continuity's
 * segment splitter with parametric branches, shaded interval labels, exact line clipping, and
 * true metric right-angle indicators for perpendicular tangents and normals.
 */
export const DiffGraphSVG: React.FC<DiffGraphSVGProps> = ({
  curves = [],
  parametricCurves = [],
  segments = [],
  markers = [],
  guides = [],
  regions = [],
  rightAngles = [],
  initialHalfSpan = 4.5,
  initialCenterX = 0,
  initialCenterY = 0,
  viewKey,
  allowZoomPan = true,
  ariaLabel = 'Interactive calculus coordinate graph',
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

  // Equal 1:1 scaling on both axes preserves geometric angles (tangent ⟂ normal 90°)
  const halfSpanY = (halfSpanX * H) / W;
  const xMin = cx - halfSpanX;
  const xMax = cx + halfSpanX;
  const yMin = cy - halfSpanY;
  const yMax = cy + halfSpanY;

  const toSx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const toSy = (y: number) => ((yMax - y) / (yMax - yMin)) * H;

  const gridStep = halfSpanX <= 2 ? 0.5 : halfSpanX <= 5.5 ? 1 : halfSpanX <= 11 ? 2 : 5;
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
      <div className="relative rounded-2xl border border-white/10 bg-[#050814] overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="w-full h-auto block">
          {/* Shaded Sign / Monotonicity Regions */}
          {regions.map((r, idx) => {
            const x1Clamped = Math.max(xMin, r.x1);
            const x2Clamped = Math.min(xMax, r.x2);
            if (x2Clamped <= x1Clamped) return null;
            const px1 = toSx(x1Clamped);
            const px2 = toSx(x2Clamped);
            const midPx = (px1 + px2) / 2;
            return (
              <g key={`reg-${idx}`}>
                <rect x={px1} y={0} width={Math.max(0, px2 - px1)} height={H} fill={r.color} fillOpacity={0.09} />
                {r.label && px2 - px1 > 34 && (
                  <text
                    x={midPx}
                    y={16}
                    textAnchor="middle"
                    fill={r.color}
                    fontSize={10}
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {r.label}
                  </text>
                )}
              </g>
            );
          })}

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
                stroke={Math.abs(gy) < 1e-8 ? 'rgba(148,163,184,0.48)' : 'rgba(148,163,184,0.11)'}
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

          {/* Guides / Asymptotes */}
          {guides.map((g, idx) => {
            if (g.orientation === 'vertical') {
              const px = toSx(g.value);
              return (
                <g key={`vg-${idx}`}>
                  <line
                    x1={px}
                    y1={0}
                    x2={px}
                    y2={H}
                    stroke={g.color}
                    strokeWidth={1.3}
                    strokeDasharray={g.dashed !== false ? '5 4' : undefined}
                  />
                  {g.label && (
                    <text x={px + 5} y={H - 10} fill={g.color} fontSize={10} fontWeight="bold" fontFamily="monospace">
                      {g.label}
                    </text>
                  )}
                </g>
              );
            }
            const py = toSy(g.value);
            return (
              <g key={`hg-${idx}`}>
                <line
                  x1={0}
                  y1={py}
                  x2={W}
                  y2={py}
                  stroke={g.color}
                  strokeWidth={1.3}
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

          {/* Discontinuity-Split Explicit Curve Branches */}
          {curves.map((c, cIdx) => {
            const branches = sampleFunctionSegments(c.fn, xMin, xMax, c.breaks ?? [], Math.max(Math.abs(yMax), Math.abs(yMin)) + 12, 240);
            return (
              <g key={`c-${cIdx}`}>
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

          {/* Parametric Curves */}
          {parametricCurves.map((pc, pIdx) => {
            const nSteps = pc.steps ?? 220;
            const segmentsPts: { x: number; y: number }[][] = [];
            let cur: { x: number; y: number }[] = [];
            for (let i = 0; i <= nSteps; i++) {
              const t = pc.tMin + ((pc.tMax - pc.tMin) * i) / nSteps;
              const xv = pc.xFn(t);
              const yv = pc.yFn(t);
              if (xv === null || yv === null || !Number.isFinite(xv) || !Number.isFinite(yv)) {
                if (cur.length >= 2) segmentsPts.push(cur);
                cur = [];
                continue;
              }
              if (cur.length > 0) {
                const prev = cur[cur.length - 1];
                if (Math.hypot(xv - prev.x, yv - prev.y) > halfSpanX * 1.4) {
                  if (cur.length >= 2) segmentsPts.push(cur);
                  cur = [];
                }
              }
              cur.push({ x: xv, y: yv });
            }
            if (cur.length >= 2) segmentsPts.push(cur);

            return (
              <g key={`pc-${pIdx}`}>
                {segmentsPts.map((pts, bIdx) => (
                  <polyline
                    key={bIdx}
                    fill="none"
                    stroke={pc.color}
                    strokeWidth={pc.width ?? 2.4}
                    strokeDasharray={pc.dashed ? '5 4' : undefined}
                    points={pts.map((p) => `${toSx(p.x).toFixed(1)},${toSy(p.y).toFixed(1)}`).join(' ')}
                  />
                ))}
              </g>
            );
          })}

          {/* Tangents, Normals, Secants, Slope Triangles */}
          {segments.map((s, sIdx) => (
            <g key={`seg-${sIdx}`}>
              <line
                x1={toSx(s.x1)}
                y1={toSy(s.y1)}
                x2={toSx(s.x2)}
                y2={toSy(s.y2)}
                stroke={s.color}
                strokeWidth={s.width ?? 2}
                strokeDasharray={s.dashed ? '5 4' : undefined}
              />
              {s.label && (
                <text
                  x={(toSx(s.x1) + toSx(s.x2)) / 2 + 6}
                  y={(toSy(s.y1) + toSy(s.y2)) / 2 - 6}
                  fill={s.color}
                  fontSize={10}
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {s.label}
                </text>
              )}
            </g>
          ))}

          {/* Right-Angle Corner Boxes (Metric 1:1 Screen Space) */}
          {rightAngles.map((ra, idx) => {
            const p0x = toSx(ra.vx);
            const p0y = toSy(ra.vy);
            const pxu = toSx(ra.vx + ra.ux) - p0x;
            const pyu = toSy(ra.vy + ra.uy) - p0y;
            const pxw = toSx(ra.vx + ra.wx) - p0x;
            const pyw = toSy(ra.vy + ra.wy) - p0y;
            const lenU = Math.hypot(pxu, pyu);
            const lenW = Math.hypot(pxw, pyw);
            if (lenU < 1e-6 || lenW < 1e-6) return null;
            const sz = 11;
            const u1x = (pxu / lenU) * sz;
            const u1y = (pyu / lenU) * sz;
            const w1x = (pxw / lenW) * sz;
            const w1y = (pyw / lenW) * sz;
            const pathD = `M ${(p0x + u1x).toFixed(1)} ${(p0y + u1y).toFixed(1)} L ${(p0x + u1x + w1x).toFixed(1)} ${(p0y + u1y + w1y).toFixed(1)} L ${(p0x + w1x).toFixed(1)} ${(p0y + w1y).toFixed(1)}`;
            return <path key={`ra-${idx}`} d={pathD} fill="none" stroke={ra.color ?? '#fbbf24'} strokeWidth={1.6} />;
          })}

          {/* Open & Filled Markers */}
          {markers.map((m, idx) => {
            const mx = toSx(m.x);
            const my = toSy(m.y);
            if (mx < -20 || mx > W + 20 || my < -20 || my > H + 20) return null;
            return (
              <g key={`mk-${idx}`}>
                <circle
                  cx={mx}
                  cy={my}
                  r={5}
                  fill={m.kind === 'filled' ? m.color : '#050814'}
                  stroke={m.color}
                  strokeWidth={2.2}
                />
                {m.label && (
                  <text
                    x={Math.min(W - 90, Math.max(8, mx + 8))}
                    y={Math.max(16, my - 8)}
                    fill="#f8fafc"
                    fontSize={10.5}
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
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
              className="p-1.5 rounded-lg bg-black/75 hover:bg-slate-800 border border-white/15 text-slate-200"
              aria-label="Zoom in graph"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setHalfSpanX((s) => Math.min(20, s * 1.35))}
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
