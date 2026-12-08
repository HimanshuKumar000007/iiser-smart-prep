import React, { useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Point2D, BoundingBox, GeneralLine, clipLineToBox } from './coordEngine';

export interface GraphLineSpec {
  line: GeneralLine;
  color: string;
  dashed?: boolean;
  strokeWidth?: number;
  label?: string;
}

export interface GraphCurveSpec {
  points: Point2D[];
  color: string;
  dashed?: boolean;
  strokeWidth?: number;
  closed?: boolean;
}

export interface GraphPointSpec {
  id: string;
  point: Point2D;
  color: string;
  label?: string;
  draggable?: boolean;
  onDrag?: (newPt: Point2D) => void;
  radius?: number;
}

export interface GraphSegmentSpec {
  from: Point2D;
  to: Point2D;
  color: string;
  dashed?: boolean;
  strokeWidth?: number;
  label?: string;
}

interface CoordPlaneSVGProps {
  lines?: GraphLineSpec[];
  curves?: GraphCurveSpec[];
  segments?: GraphSegmentSpec[];
  points?: GraphPointSpec[];
  shiftedOrigin?: Point2D | null; // Optional dashed translated axes O'(h, k)
  showQuadrantLabels?: boolean;
  initialRange?: number;
  allowZoomPan?: boolean;
  ariaLabel?: string;
}

/**
 * Reusable 2D Coordinate Plane with strict 1:1 equal aspect-ratio world scaling
 * so circles appear circular, plus zoom/pan/reset and draggable points.
 */
export function CoordPlaneSVG({
  lines = [],
  curves = [],
  segments = [],
  points = [],
  shiftedOrigin = null,
  showQuadrantLabels = false,
  initialRange = 8,
  allowZoomPan = true,
  ariaLabel = 'Interactive Cartesian Coordinate Plane',
}: CoordPlaneSVGProps) {
  const svgSize = 360; // Square viewBox 0..360 x 0..360 -> 1:1 equal world scaling!
  const svgRef = useRef<SVGSVGElement>(null);

  const [halfSpan, setHalfSpan] = useState(initialRange);
  const [center, setCenter] = useState<Point2D>({ x: 0, y: 0 });
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [panStart, setPanStart] = useState<{ sx: number; sy: number; cx: number; cy: number } | null>(null);

  const box: BoundingBox = {
    xMin: center.x - halfSpan,
    xMax: center.x + halfSpan,
    yMin: center.y - halfSpan,
    yMax: center.y + halfSpan,
  };

  const toScreen = (p: Point2D): { x: number; y: number } => ({
    x: ((p.x - box.xMin) / (2 * halfSpan)) * svgSize,
    y: svgSize - ((p.y - box.yMin) / (2 * halfSpan)) * svgSize,
  });

  const toWorld = (clientX: number, clientY: number): Point2D => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    return {
      x: Number((box.xMin + nx * 2 * halfSpan).toFixed(1)),
      y: Number((box.yMax - ny * 2 * halfSpan).toFixed(1)),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingId) {
      const target = points.find((pt) => pt.id === draggingId);
      if (target?.onDrag) {
        const w = toWorld(e.clientX, e.clientY);
        target.onDrag({
          x: Math.max(box.xMin + 0.5, Math.min(box.xMax - 0.5, Math.round(w.x * 2) / 2)),
          y: Math.max(box.yMin + 0.5, Math.min(box.yMax - 0.5, Math.round(w.y * 2) / 2)),
        });
      }
      return;
    }
    if (panStart && allowZoomPan) {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dxWorld = ((e.clientX - panStart.sx) / rect.width) * (2 * halfSpan);
      const dyWorld = ((e.clientY - panStart.sy) / rect.height) * (2 * halfSpan);
      setCenter({ x: panStart.cx - dxWorld, y: panStart.cy + dyWorld });
    }
  };

  const handlePointerUp = () => {
    setDraggingId(null);
    setPanStart(null);
  };

  const handleResetView = () => {
    setHalfSpan(initialRange);
    setCenter({ x: 0, y: 0 });
  };

  // Grid step adaptation
  const step = halfSpan <= 5 ? 1 : halfSpan <= 12 ? 2 : 5;
  const xTicks: number[] = [];
  for (let gx = Math.ceil(box.xMin / step) * step; gx <= box.xMax; gx += step) {
    xTicks.push(Math.round(gx * 100) / 100);
  }
  const yTicks: number[] = [];
  for (let gy = Math.ceil(box.yMin / step) * step; gy <= box.yMax; gy += step) {
    yTicks.push(Math.round(gy * 100) / 100);
  }

  const originScreen = toScreen({ x: 0, y: 0 });
  const shiftedScreen = shiftedOrigin ? toScreen(shiftedOrigin) : null;

  return (
    <div className="relative w-full max-w-[380px] mx-auto select-none">
      {allowZoomPan && (
        <div className="flex items-center justify-end gap-1 mb-1.5">
          <button
            type="button"
            aria-label="Zoom in coordinate plane"
            onClick={() => setHalfSpan((s) => Math.max(3, s * 0.75))}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Zoom out coordinate plane"
            onClick={() => setHalfSpan((s) => Math.min(24, s * 1.33))}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Reset coordinate view"
            onClick={handleResetView}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <svg
        ref={svgRef}
        role="img"
        aria-label={ariaLabel}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className="w-full h-auto rounded-xl bg-[#050711] border border-white/10 touch-none"
        onPointerDown={(e) => {
          if (allowZoomPan && !draggingId) {
            setPanStart({ sx: e.clientX, sy: e.clientY, cx: center.x, cy: center.y });
          }
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Grid lines */}
        {xTicks.map((x) => {
          const sx = toScreen({ x, y: 0 }).x;
          return (
            <g key={`gx-${x}`}>
              <line x1={sx} y1={0} x2={sx} y2={svgSize} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              {x !== 0 && originScreen.y >= 10 && originScreen.y <= svgSize - 10 && (
                <text x={sx} y={originScreen.y + 12} fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  {x}
                </text>
              )}
            </g>
          );
        })}
        {yTicks.map((y) => {
          const sy = toScreen({ x: 0, y }).y;
          return (
            <g key={`gy-${y}`}>
              <line x1={0} y1={sy} x2={svgSize} y2={sy} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              {y !== 0 && originScreen.x >= 16 && originScreen.x <= svgSize - 10 && (
                <text x={originScreen.x - 6} y={sy + 3} fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="monospace" textAnchor="end">
                  {y}
                </text>
              )}
            </g>
          );
        })}

        {/* Quadrant Labels */}
        {showQuadrantLabels && (
          <g opacity="0.28" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#94a3b8">
            <text x={svgSize * 0.78} y={svgSize * 0.16} textAnchor="middle">I (+,+)</text>
            <text x={svgSize * 0.22} y={svgSize * 0.16} textAnchor="middle">II (-,+)</text>
            <text x={svgSize * 0.22} y={svgSize * 0.86} textAnchor="middle">III (-,-)</text>
            <text x={svgSize * 0.78} y={svgSize * 0.86} textAnchor="middle">IV (+,-)</text>
          </g>
        )}

        {/* Primary Axes */}
        <line x1={0} y1={originScreen.y} x2={svgSize} y2={originScreen.y} stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
        <line x1={originScreen.x} y1={0} x2={originScreen.x} y2={svgSize} stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
        <text x={svgSize - 12} y={Math.min(svgSize - 8, Math.max(14, originScreen.y - 6))} fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="monospace">x</text>
        <text x={Math.min(svgSize - 14, Math.max(8, originScreen.x + 8))} y={14} fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="monospace">y</text>

        {/* Optional Shifted Axes O'(h, k) */}
        {shiftedScreen && (
          <g>
            <line x1={0} y1={shiftedScreen.y} x2={svgSize} y2={shiftedScreen.y} stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="5,4" />
            <line x1={shiftedScreen.x} y1={0} x2={shiftedScreen.x} y2={svgSize} stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="5,4" />
            <text x={svgSize - 14} y={shiftedScreen.y - 6} fill="#22d3ee" fontSize="10" fontFamily="monospace" fontWeight="bold">X</text>
            <text x={shiftedScreen.x + 8} y={14} fill="#22d3ee" fontSize="10" fontFamily="monospace" fontWeight="bold">Y</text>
          </g>
        )}

        {/* Clipped Lines */}
        {lines.map((spec, idx) => {
          const clipped = clipLineToBox(spec.line, box);
          if (!clipped) return null;
          const p1 = toScreen(clipped[0]);
          const p2 = toScreen(clipped[1]);
          return (
            <g key={`line-${idx}`}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={spec.color}
                strokeWidth={spec.strokeWidth ?? 2.2}
                strokeDasharray={spec.dashed ? '5,4' : undefined}
              />
            </g>
          );
        })}

        {/* Curves (circles, parabolas, ellipses, hyperbolas) */}
        {curves.map((c, idx) => {
          if (c.points.length < 2) return null;
          const d =
            c.points
              .map((pt, i) => {
                const s = toScreen(pt);
                return `${i === 0 ? 'M' : 'L'} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
              })
              .join(' ') + (c.closed ? ' Z' : '');
          return (
            <path
              key={`curve-${idx}`}
              d={d}
              fill="none"
              stroke={c.color}
              strokeWidth={c.strokeWidth ?? 2.4}
              strokeDasharray={c.dashed ? '5,4' : undefined}
            />
          );
        })}

        {/* Finite Segments */}
        {segments.map((seg, idx) => {
          const s1 = toScreen(seg.from);
          const s2 = toScreen(seg.to);
          const mx = (s1.x + s2.x) / 2;
          const my = (s1.y + s2.y) / 2;
          return (
            <g key={`seg-${idx}`}>
              <line
                x1={s1.x}
                y1={s1.y}
                x2={s2.x}
                y2={s2.y}
                stroke={seg.color}
                strokeWidth={seg.strokeWidth ?? 2}
                strokeDasharray={seg.dashed ? '4,3' : undefined}
              />
              {seg.label && (
                <text x={mx + 4} y={my - 5} fill={seg.color} fontSize="10" fontFamily="monospace" fontWeight="bold">
                  {seg.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Points */}
        {points.map((ptSpec) => {
          const s = toScreen(ptSpec.point);
          return (
            <g
              key={ptSpec.id}
              className={ptSpec.draggable ? 'cursor-grab active:cursor-grabbing' : ''}
              onPointerDown={(e) => {
                if (ptSpec.draggable) {
                  e.stopPropagation();
                  setDraggingId(ptSpec.id);
                }
              }}
            >
              {ptSpec.draggable && (
                <circle cx={s.x} cy={s.y} r={14} fill="transparent" />
              )}
              <circle
                cx={s.x}
                cy={s.y}
                r={ptSpec.radius ?? (ptSpec.draggable ? 6 : 4.5)}
                fill={ptSpec.color}
                stroke="#050711"
                strokeWidth="1.5"
              />
              {ptSpec.label && (
                <text
                  x={s.x + 8}
                  y={s.y - 6}
                  fill={ptSpec.color}
                  fontSize="10.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {ptSpec.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
