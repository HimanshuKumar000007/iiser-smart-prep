import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  fmtNum,
  pointDistance,
  translatePoint,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

type Mode = 'point' | 'circle' | 'line';

export const OriginShiftingStudio: React.FC = () => {
  const [originPrime, setOriginPrime] = useState<Point2D>({ x: 3, y: -2 });
  const [fixedPt, setFixedPt] = useState<Point2D>({ x: 5, y: 1 });
  const [mode, setMode] = useState<Mode>('circle');

  const h = originPrime.x;
  const k = originPrime.y;
  const newCoords = translatePoint(fixedPt, originPrime);

  // Fixed circle: (x - 3)^2 + (y + 2)^2 = 16 -> x^2 + y^2 - 6x + 4y - 3 = 0
  const circleCenter: Point2D = { x: 3, y: -2 };
  const circleR = 4;
  const circlePts: Point2D[] = Array.from({ length: 97 }).map((_, idx) => {
    const t = (idx / 96) * 2 * Math.PI;
    return {
      x: circleCenter.x + circleR * Math.cos(t),
      y: circleCenter.y + circleR * Math.sin(t),
    };
  });
  // In X, Y: (X + h - 3)^2 + (Y + k + 2)^2 = 16
  const cxShift = h - 3;
  const cyShift = k + 2;

  // Fixed line: 2x - y - 8 = 0
  const fixedLine = { A: 2, B: -1, C: -8 };
  const shiftedC = 2 * h - k - 8;

  const distOriginToP = pointDistance({ x: 0, y: 0 }, fixedPt);
  const distPrimeToP = pointDistance(originPrime, fixedPt);

  const reset = () => {
    setOriginPrime({ x: 3, y: -2 });
    setFixedPt({ x: 5, y: 1 });
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 02 · Dual-Axes Origin Shifting Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Drag the dashed origin O&apos;(h, k) to see coordinates change while the geometric object stays fixed!
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Snap O&apos;(3, -2)
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {([
          { id: 'circle', label: 'Simplify Circle (Eliminate Linear Terms)' },
          { id: 'line', label: 'Shift Origin onto Line (Drop Constant)' },
          { id: 'point', label: 'Point Coordinate Explorer' },
        ] as { id: Mode; label: string }[]).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setMode(item.id);
              if (item.id === 'circle') setOriginPrime({ x: 3, y: -2 });
              if (item.id === 'line') setOriginPrime({ x: 4, y: 0 });
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === item.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            shiftedOrigin={originPrime}
            initialRange={8}
            curves={
              mode === 'circle'
                ? [{ points: circlePts, color: '#34d399', strokeWidth: 2.5, closed: true }]
                : []
            }
            lines={
              mode === 'line'
                ? [{ line: fixedLine, color: '#34d399', strokeWidth: 2.5 }]
                : []
            }
            segments={[
              {
                from: originPrime,
                to: fixedPt,
                color: '#f59e0b',
                dashed: true,
                strokeWidth: 1.5,
              },
            ]}
            points={[
              {
                id: 'Oprime',
                point: originPrime,
                color: '#f59e0b',
                label: `O'(${fmtNum(h, 1)}, ${fmtNum(k, 1)})`,
                draggable: true,
                onDrag: setOriginPrime,
                radius: 6,
              },
              {
                id: 'P',
                point: fixedPt,
                color: '#38bdf8',
                label: `P(${fmtNum(fixedPt.x, 1)}, ${fmtNum(fixedPt.y, 1)})`,
                draggable: true,
                onDrag: setFixedPt,
                radius: 5.5,
              },
            ]}
            ariaLabel="Dual axes coordinate plane showing fixed origin and draggable shifted origin O prime"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Shifted Origin <InlineMath math={`O'(${fmtNum(h)}, ${fmtNum(k)})`} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-black/30 p-2.5 border border-white/10">
                <div className="text-slate-400">Old (x, y)</div>
                <div className="font-mono text-sky-300 text-sm mt-0.5">
                  ({fmtNum(fixedPt.x)}, {fmtNum(fixedPt.y)})
                </div>
              </div>
              <div className="rounded-lg bg-black/30 p-2.5 border border-amber-400/20">
                <div className="text-slate-400">New (X, Y)</div>
                <div className="font-mono text-amber-300 text-sm mt-0.5">
                  ({fmtNum(newCoords.x)}, {fmtNum(newCoords.y)})
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-400">
              <InlineMath
                math={String.raw`X = x - h = ${fmtNum(fixedPt.x)} - (${fmtNum(h)}) = ${fmtNum(newCoords.x)}`}
              />
            </div>
          </div>

          {mode === 'circle' && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Fixed Circle in Both Frames
              </div>
              <div className="text-xs text-slate-300">
                Old frame: <InlineMath math="x^2 + y^2 - 6x + 4y - 3 = 0" />
              </div>
              <div className="text-xs text-emerald-200">
                New frame:{' '}
                <InlineMath
                  math={String.raw`(X ${cxShift >= 0 ? '+' : '-'} ${fmtNum(Math.abs(cxShift))})^2 + (Y ${cyShift >= 0 ? '+' : '-'} ${fmtNum(Math.abs(cyShift))})^2 = 16`}
                />
              </div>
              {Math.abs(cxShift) < 0.05 && Math.abs(cyShift) < 0.05 && (
                <div className="text-xs font-semibold text-emerald-300">
                  Pure canonical form achieved: X^2 + Y^2 = 16!
                </div>
              )}
            </div>
          )}

          {mode === 'line' && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Fixed Line in Both Frames
              </div>
              <div className="text-xs text-slate-300">
                Old frame: <InlineMath math="2x - y - 8 = 0" /> (slope <InlineMath math="m = 2" />)
              </div>
              <div className="text-xs text-emerald-200">
                New frame:{' '}
                <InlineMath
                  math={String.raw`2X - Y ${shiftedC >= 0 ? '+' : '-'} ${fmtNum(Math.abs(shiftedC))} = 0`}
                />
              </div>
              <div className="text-xs text-slate-400">
                Notice slope m = 2 is strictly invariant under translation!
              </div>
            </div>
          )}

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 text-xs text-slate-300 space-y-1">
            <div className="font-semibold text-cyan-300 uppercase tracking-wider text-[11px]">
              Invariance Check
            </div>
            <div>|OP| in old frame: {fmtNum(distOriginToP, 2)}</div>
            <div>|O&apos;P| in shifted frame: {fmtNum(distPrimeToP, 2)}</div>
            <div className="text-slate-400">
              Segment lengths between fixed points remain identical under any origin shift; only coordinates relative to O&apos; change.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
