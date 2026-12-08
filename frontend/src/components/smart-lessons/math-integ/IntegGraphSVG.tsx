import React, { useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Point2D, fmtNum, sampleFunctionSegments } from '../math-limits/limitsEngine';

export interface IntegCurveSpec {
  fn: (x: number) => number | null;
  color: string;
  breaks?: number[];
  width?: number;
  dashed?: boolean;
}

export interface RiemannRectSpec {
  x0: number;
  x1: number;
  height: number;
}

export interface IntegFillRegionSpec {
  fnTop: (x: number) => number | null;
  fnBottom: (x: number) => number | null;
  xStart: number;
  xEnd: number;
  posColor?: string;
  negColor?: string;
  splitAtSignFlip?: boolean;
}

export interface HorizFillRegionSpec {
  fnLeft: (y: number) => number | null;
  fnRight: (y: number) => number | null;
  yStart: number;
  yEnd: number;
  color?: string;
}

export interface IntegMarkerSpec {
  x: number;
  y: number;
  kind: 'open' | 'filled';
  color: string;
  label?: string;
}

export interface IntegSegmentSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  dashed?: boolean;
  label?: string;
}

export interface IntegGraphSVGProps {
  curves?: IntegCurveSpec[];
  riemannRects?: RiemannRectSpec[];
  fillRegions?: IntegFillRegionSpec[];
  horizRegions?: HorizFillRegionSpec[];
  segments?: IntegSegmentSpec[];
  markers?: IntegMarkerSpec[];
  initialHalfSpan?: number;
  initialCenterX?: number;
  initialCenterY?: number;
  viewKey?: string | number;
  allowZoomPan?: boolean;
  ariaLabel?: string;
}

/**
 * Shared discontinuity-aware integration and area-shading coordinate grapher.
 * Supports signed Riemann rectangles, boundary-accurate vertical/horizontal region polygons,
 * tangent lines, and open/filled markers without cross-asymptote bridging.
 */
export const IntegGraphSVG: React.FC<IntegGraphSVGProps> = ({
  curves = [],
  riemannRects = [],
  fillRegions = [],
  horizRegions = [],
  segments = [],
  markers = [],
  initialHalfSpan = 3.8,
  initialCenterX = 0,
  initialCenterY = 0,
  viewKey,
  allowZoomPan = true,
  ariaLabel = 'Interactive integral and area graph',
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
          {/* Vertical Area-Between / Area-Under Polygons (Boundary-Accurate!) */}
          {fillRegions.map((reg, rIdx) => {
            const lo = Math.min(reg.xStart, reg.xEnd);
            const hi = Math.max(reg.xStart, reg.xEnd);
            if (hi - lo < 1e-6) return null;
            const steps = 90;
            const posColor = reg.posColor ?? '#34D399';
            const negColor = reg.negColor ?? '#F43F5E';

            const quads: React.ReactNode[] = [];
            for (let i = 0; i < steps; i++) {
              const x0 = lo + ((hi - lo) * i) / steps;
              const x1 = lo + ((hi - lo) * (i + 1)) / steps;
              const t0 = reg.fnTop(x0);
              const t1 = reg.fnTop(x1);
              const b0 = reg.fnBottom(x0);
              const b1 = reg.fnBottom(x1);
              if (t0 === null || t1 === null || b0 === null || b1 === null) continue;
              if (!Number.isFinite(t0) || !Number.isFinite(t1) || !Number.isFinite(b0) || !Number.isFinite(b1)) continue;
              const avgDiff = ((t0 - b0) + (t1 - b1)) / 2;
              const col = avgDiff >= 0 ? posColor : negColor;
              const pts = `${toSx(x0).toFixed(1)},${toSy(b0).toFixed(1)} ${toSx(x0).toFixed(1)},${toSy(t0).toFixed(1)} ${toSx(x1).toFixed(1)},${toSy(t1).toFixed(1)} ${toSx(x1).toFixed(1)},${toSy(b1).toFixed(1)}`;
              quads.push(<polygon key={`q-${rIdx}-${i}`} points={pts} fill={col} fillOpacity={0.26} />);
            }
            return <g key={`fr-${rIdx}`}>{quads}</g>;
          })}

          {/* Horizontal Strip Area Polygons */}
          {horizRegions.map((reg, hIdx) => {
            const lo = Math.min(reg.yStart, reg.yEnd);
            const hi = Math.max(reg.yStart, reg.yEnd);
            if (hi - lo < 1e-6) return null;
            const steps = 80;
            const col = reg.color ?? '#38BDF8';
            const quads: React.ReactNode[] = [];
            for (let i = 0; i < steps; i++) {
              const y0 = lo + ((hi - lo) * i) / steps;
              const y1 = lo + ((hi - lo) * (i + 1)) / steps;
              const l0 = reg.fnLeft(y0);
              const l1 = reg.fnLeft(y1);
              const r0 = reg.fnRight(y0);
              const r1 = reg.fnRight(y1);
              if (l0 === null || l1 === null || r0 === null || r1 === null) continue;
              const pts = `${toSx(l0).toFixed(1)},${toSy(y0).toFixed(1)} ${toSx(r0).toFixed(1)},${toSy(y0).toFixed(1)} ${toSx(r1).toFixed(1)},${toSy(y1).toFixed(1)} ${toSx(l1).toFixed(1)},${toSy(y1).toFixed(1)}`;
              quads.push(<polygon key={`hq-${hIdx}-${i}`} points={pts} fill={col} fillOpacity={0.25} />);
            }
            return <g key={`hr-${hIdx}`}>{quads}</g>;
          })}

          {/* Riemann Rectangles */}
          {riemannRects.map((rc, idx) => {
            const px0 = toSx(Math.min(rc.x0, rc.x1));
            const px1 = toSx(Math.max(rc.x0, rc.x1));
            const pyZero = toSy(0);
            const pyTop = toSy(rc.height);
            const rectY = Math.min(pyZero, pyTop);
            const rectH = Math.abs(pyZero - pyTop);
            const isPos = rc.height >= 0;
            return (
              <rect
                key={`rr-${idx}`}
                x={px0}
                y={rectY}
                width={Math.max(1, px1 - px0)}
                height={rectH}
                fill={isPos ? '#34D399' : '#F43F5E'}
                fillOpacity={0.25}
                stroke={isPos ? '#34D399' : '#F43F5E'}
                strokeWidth={1.1}
              />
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

          {/* Curves Split at Discontinuities */}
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

          {/* Segments (Tangents, Integration Strips, Bounds) */}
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
                <text x={(toSx(s.x1) + toSx(s.x2)) / 2 + 6} y={(toSy(s.y1) + toSy(s.y2)) / 2 - 6} fill={s.color} fontSize={10} fontWeight="bold" fontFamily="monospace">
                  {s.label}
                </text>
              )}
            </g>
          ))}

          {/* Markers */}
          {markers.map((m, idx) => {
            const mx = toSx(m.x);
            const my = toSy(m.y);
            if (mx < -20 || mx > W + 20 || my < -20 || my > H + 20) return null;
            return (
              <g key={`mk-${idx}`}>
                <circle cx={mx} cy={my} r={5} fill={m.kind === 'filled' ? m.color : '#050814'} stroke={m.color} strokeWidth={2.2} />
                {m.label && (
                  <text x={Math.min(W - 95, Math.max(8, mx + 8))} y={Math.max(16, my - 8)} fill="#f8fafc" fontSize={10} fontWeight="bold" fontFamily="monospace">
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
