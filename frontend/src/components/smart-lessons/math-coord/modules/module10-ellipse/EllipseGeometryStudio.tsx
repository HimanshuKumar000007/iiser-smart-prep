import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  ellipseProperties,
  fmtNum,
  pointDistance,
  sampleEllipse,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const EllipseGeometryStudio: React.FC = () => {
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [aVal, setAVal] = useState(5);
  const [bVal, setBVal] = useState(3);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [thetaDeg, setThetaDeg] = useState(50);

  const info = ellipseProperties(aVal, Math.min(aVal, bVal), orientation, h, k)!;
  const curve = sampleEllipse(info, 120);

  const rad = (thetaDeg * Math.PI) / 180;
  const rx = orientation === 'horizontal' ? info.a : info.b;
  const ry = orientation === 'horizontal' ? info.b : info.a;
  const ptP: Point2D = { x: h + rx * Math.cos(rad), y: k + ry * Math.sin(rad) };
  const pf1 = pointDistance(ptP, info.foci[0]);
  const pf2 = pointDistance(ptP, info.foci[1]);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 10 · Ellipse Two-Foci Sum &amp; Eccentricity Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Sweep eccentric angle θ to verify PF₁ + PF₂ = 2a, toggle orientation, or collapse a = b to recover a circle.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOrientation('horizontal'); setAVal(5); setBVal(3); setH(0); setK(0); setThetaDeg(50);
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
          onClick={() => setOrientation('horizontal')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            orientation === 'horizontal'
              ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
              : 'bg-white/[0.03] border-white/10 text-slate-300'
          }`}
        >
          Horizontal Major Axis
        </button>
        <button
          type="button"
          onClick={() => setOrientation('vertical')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            orientation === 'vertical'
              ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
              : 'bg-white/[0.03] border-white/10 text-slate-300'
          }`}
        >
          Vertical Major Axis
        </button>
        <button
          type="button"
          onClick={() => { setAVal(4); setBVal(4); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium border border-amber-400/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 transition-colors"
        >
          Circle Limiting Case (a = b = 4)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={9}
            lines={
              info.directrices
                ? [
                    { line: info.directrices[0], color: '#f59e0b', dashed: true, strokeWidth: 1.4 },
                    { line: info.directrices[1], color: '#f59e0b', dashed: true, strokeWidth: 1.4 },
                  ]
                : []
            }
            curves={[{ points: curve, color: '#22d3ee', strokeWidth: 2.5, closed: true }]}
            segments={[
              { from: ptP, to: info.foci[0], color: '#34d399', strokeWidth: 1.8, label: `${fmtNum(pf1, 2)}` },
              { from: ptP, to: info.foci[1], color: '#38bdf8', strokeWidth: 1.8, label: `${fmtNum(pf2, 2)}` },
            ]}
            points={[
              { id: 'F1', point: info.foci[0], color: '#34d399', label: 'F₁', radius: 5 },
              { id: 'F2', point: info.foci[1], color: '#38bdf8', label: 'F₂', radius: 5 },
              { id: 'P', point: ptP, color: '#e879f9', label: 'P(θ)', radius: 5.5 },
            ]}
            ariaLabel="Interactive ellipse showing foci F1 and F2, directrices, and sum PF1 + PF2 = 2a"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Semi-Major Axis a = {fmtNum(info.a, 2)}
              <input
                type="range"
                min={2}
                max={6.5}
                step={0.5}
                value={aVal}
                onChange={(e) => {
                  const nextA = Number(e.target.value);
                  setAVal(nextA);
                  if (bVal > nextA) setBVal(nextA);
                }}
                className="w-full accent-cyan-400"
              />
            </label>
            <label className="block text-slate-300">
              Semi-Minor Axis b = {fmtNum(info.b, 2)} (≤ a)
              <input
                type="range"
                min={1}
                max={aVal}
                step={0.5}
                value={Math.min(aVal, bVal)}
                onChange={(e) => setBVal(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </label>
            <label className="block text-slate-300">
              Eccentric Angle θ = {thetaDeg}°
              <input type="range" min={0} max={355} step={5} value={thetaDeg} onChange={(e) => setThetaDeg(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-slate-300">
                Center h = {h}
                <input type="range" min={-2} max={2} step={0.5} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-slate-400" />
              </label>
              <label className="text-slate-300">
                Center k = {k}
                <input type="range" min={-2} max={2} step={0.5} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-slate-400" />
              </label>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5">
            <div className="uppercase tracking-wider font-semibold text-emerald-300">
              Constant String-Sum Verification
            </div>
            <div className="font-mono text-sm text-white">
              PF₁ + PF₂ = {fmtNum(pf1, 2)} + {fmtNum(pf2, 2)} = {fmtNum(pf1 + pf2, 3)}
            </div>
            <div className="text-slate-300">
              Major Axis Length <InlineMath math={`2a = ${fmtNum(2 * info.a, 3)}`} />
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5 text-slate-300">
            <div className="font-semibold text-cyan-300 uppercase tracking-wider text-[11px]">
              {info.isCircleLimit ? 'Circle Limit (e = 0)' : 'Ellipse Metrics'}
            </div>
            <div>Focal distance <InlineMath math={`c = \\sqrt{a^2 - b^2} = ${fmtNum(info.c, 3)}`} /></div>
            <div>Eccentricity <InlineMath math={`e = \\frac{c}{a} = ${fmtNum(info.e, 3)}`} /></div>
            <div>Latus Rectum <InlineMath math={`\\frac{2b^2}{a} = ${fmtNum(info.latusRectum, 2)}`} /></div>
            <div>Area <InlineMath math={`\\pi ab = ${fmtNum(info.area, 2)}`} /></div>
            {info.isCircleLimit && (
              <div className="text-amber-300">Foci merge at center (h, k) and directrices recede to infinity!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
