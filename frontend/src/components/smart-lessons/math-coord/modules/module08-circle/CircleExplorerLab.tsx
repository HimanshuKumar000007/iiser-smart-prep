import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  circleFromGeneral,
  classifyPointCircle,
  fmtNum,
  pointDistance,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const CircleExplorerLab: React.FC = () => {
  const [g, setG] = useState(-3);
  const [f, setF] = useState(2);
  const [c, setC] = useState(-3);
  const [probe, setProbe] = useState<Point2D>({ x: 5, y: 1 });

  const info = circleFromGeneral(g, f, c);
  const center: Point2D = { x: info.h, y: info.k };
  const probeDist = pointDistance(probe, center);
  const positionClass =
    info.r !== null && info.r > 0 ? classifyPointCircle(probe, center, info.r) : null;

  const circleCurve: Point2D[] =
    info.status === 'real' && info.r !== null
      ? Array.from({ length: 97 }).map((_, i) => {
          const th = (i / 96) * 2 * Math.PI;
          return {
            x: info.h + info.r! * Math.cos(th),
            y: info.k + info.r! * Math.sin(th),
          };
        })
      : [];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 08 · Circle Locus, General-to-Standard &amp; Point Test
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Vary g, f, c in x² + y² + 2gx + 2fy + c = 0 to test real, point, and empty circles plus draggable point P.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setG(-3); setF(2); setC(-3); setProbe({ x: 5, y: 1 });
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => { setG(-3); setF(2); setC(-3); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Real Circle (r = 4)
        </button>
        <button
          type="button"
          onClick={() => { setG(-2); setF(-1); setC(5); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Point Circle (g²+f²-c = 0)
        </button>
        <button
          type="button"
          onClick={() => { setG(-2); setF(-1); setC(9); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Empty / Imaginary (g²+f²-c &lt; 0)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={8}
            curves={
              circleCurve.length > 0
                ? [{ points: circleCurve, color: '#22d3ee', strokeWidth: 2.5, closed: true }]
                : []
            }
            segments={
              info.status === 'real'
                ? [{ from: center, to: probe, color: '#f59e0b', dashed: true, strokeWidth: 1.5, label: `d=${fmtNum(probeDist, 2)}` }]
                : []
            }
            points={[
              ...(info.status !== 'empty'
                ? [
                    {
                      id: 'C',
                      point: center,
                      color: info.status === 'point' ? '#f43f5e' : '#22d3ee',
                      label: `C(${fmtNum(center.x, 1)}, ${fmtNum(center.y, 1)})`,
                      radius: 5,
                    },
                  ]
                : []),
              {
                id: 'P',
                point: probe,
                color: '#f59e0b',
                label: `P(${fmtNum(probe.x, 1)}, ${fmtNum(probe.y, 1)})`,
                draggable: true,
                onDrag: setProbe,
                radius: 5.5,
              },
            ]}
            ariaLabel="Interactive circle locus showing real circle, point circle, empty locus, and draggable test point P"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <div className="font-semibold text-cyan-300">
              <InlineMath
                math={String.raw`x^2 + y^2 ${2 * g >= 0 ? '+' : '-'} ${Math.abs(2 * g)}x ${2 * f >= 0 ? '+' : '-'} ${Math.abs(2 * f)}y ${c >= 0 ? '+' : '-'} ${Math.abs(c)} = 0`}
              />
            </div>
            <label className="block text-slate-300">
              g = {g} (Center x = -g = {-g})
              <input type="range" min={-5} max={5} step={0.5} value={g} onChange={(e) => setG(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-slate-300">
              f = {f} (Center y = -f = {-f})
              <input type="range" min={-5} max={5} step={0.5} value={f} onChange={(e) => setF(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-slate-300">
              Constant c = {c}
              <input type="range" min={-16} max={25} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              info.status === 'real'
                ? 'bg-cyan-500/10 border-cyan-400/25'
                : info.status === 'point'
                ? 'bg-amber-500/10 border-amber-400/25'
                : 'bg-rose-500/10 border-rose-400/25'
            }`}
          >
            <div className="uppercase tracking-wider font-semibold text-white">
              {info.status === 'real'
                ? 'Real Circle'
                : info.status === 'point'
                ? 'Degenerate Point Circle'
                : 'Empty Locus (No Real Graph)'}
            </div>
            <div>
              Center <InlineMath math={`(h, k) = (${fmtNum(info.h)}, ${fmtNum(info.k)})`} />
            </div>
            <div>
              <InlineMath math={`r^2 = g^2 + f^2 - c = ${fmtNum(info.rSquared, 2)}`} />
              {info.r !== null && (
                <span>
                  {' '}
                  &nbsp;⇒&nbsp; <InlineMath math={`r = ${fmtNum(info.r, 3)}`} />
                </span>
              )}
            </div>
            {positionClass && (
              <div className="pt-1 border-t border-white/10 text-amber-200">
                Probe P: distance |CP| = {fmtNum(probeDist, 2)} ⇒ P is{' '}
                <strong className="uppercase">{positionClass}</strong> the circle.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
