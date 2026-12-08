import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  fmtNum,
  hyperbolaProperties,
  pointDistance,
  sampleHyperbolaBranches,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const HyperbolaAsymptoteStudio: React.FC = () => {
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [aVal, setAVal] = useState(3);
  const [bVal, setBVal] = useState(2);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [tParam, setTParam] = useState(0.8);

  const info = hyperbolaProperties(aVal, bVal, orientation, h, k)!;
  const [b1, b2] = sampleHyperbolaBranches(info, 1.9, 80);

  const ch = Math.cosh(tParam);
  const sh = Math.sinh(tParam);
  const ptP: Point2D =
    orientation === 'horizontal'
      ? { x: h + info.a * ch, y: k + info.b * sh }
      : { x: h + info.b * sh, y: k + info.a * ch };
  const pf1 = pointDistance(ptP, info.foci[0]);
  const pf2 = pointDistance(ptP, info.foci[1]);

  // Asymptote rectangle corners (helpful visual aid)
  const rx = orientation === 'horizontal' ? info.a : info.b;
  const ry = orientation === 'horizontal' ? info.b : info.a;
  const rectPts: Point2D[] = [
    { x: h - rx, y: k - ry },
    { x: h + rx, y: k - ry },
    { x: h + rx, y: k + ry },
    { x: h - rx, y: k + ry },
  ];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 11 · Hyperbola Branches, Asymptotes &amp; |PF₁ - PF₂| Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect both disjoint branches, asymptotes passing through the central box, and |PF₁ - PF₂| = 2a live.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOrientation('horizontal'); setAVal(3); setBVal(2); setH(0); setK(0); setTParam(0.8);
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
          Horizontal Transverse Axis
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
          Vertical Transverse Axis
        </button>
        <button
          type="button"
          onClick={() => { setAVal(2.5); setBVal(2.5); }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium border border-amber-400/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 transition-colors"
        >
          Rectangular Hyperbola (a = b, e = √2)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={9}
            lines={[
              { line: info.asymptotes[0], color: '#f59e0b', dashed: true, strokeWidth: 1.5, label: 'Asymptote' },
              { line: info.asymptotes[1], color: '#f59e0b', dashed: true, strokeWidth: 1.5 },
              { line: info.directrices[0], color: '#64748b', dashed: true, strokeWidth: 1.2 },
              { line: info.directrices[1], color: '#64748b', dashed: true, strokeWidth: 1.2 },
            ]}
            curves={[
              { points: rectPts, color: '#475569', dashed: true, strokeWidth: 1, closed: true },
              { points: b1, color: '#22d3ee', strokeWidth: 2.5 },
              { points: b2, color: '#22d3ee', strokeWidth: 2.5 },
            ]}
            segments={[
              { from: ptP, to: info.foci[0], color: '#34d399', strokeWidth: 1.7, label: `${fmtNum(pf1, 2)}` },
              { from: ptP, to: info.foci[1], color: '#38bdf8', strokeWidth: 1.7, label: `${fmtNum(pf2, 2)}` },
            ]}
            points={[
              { id: 'F1', point: info.foci[0], color: '#34d399', label: 'F₁', radius: 5 },
              { id: 'F2', point: info.foci[1], color: '#38bdf8', label: 'F₂', radius: 5 },
              { id: 'V1', point: info.vertices[0], color: '#22d3ee', label: 'V₁', radius: 4 },
              { id: 'V2', point: info.vertices[1], color: '#22d3ee', label: 'V₂', radius: 4 },
              { id: 'P', point: ptP, color: '#e879f9', label: 'P(t)', radius: 5.5 },
            ]}
            ariaLabel="Interactive hyperbola with two branches, asymptotes, central box, and PF1 minus PF2 verification"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Semi-Transverse Axis a = {fmtNum(aVal, 2)}
              <input type="range" min={1} max={5} step={0.5} value={aVal} onChange={(e) => setAVal(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-slate-300">
              Semi-Conjugate Axis b = {fmtNum(bVal, 2)}
              <input type="range" min={1} max={5} step={0.5} value={bVal} onChange={(e) => setBVal(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
            <label className="block text-slate-300">
              Move Point P along Branch (t = {fmtNum(tParam, 2)})
              <input type="range" min={-1.5} max={1.5} step={0.1} value={tParam} onChange={(e) => setTParam(Number(e.target.value))} className="w-full accent-fuchsia-400" />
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
              Constant Focal-Difference Verification
            </div>
            <div className="font-mono text-sm text-white">
              |PF₁ - PF₂| = |{fmtNum(pf1, 2)} - {fmtNum(pf2, 2)}| = {fmtNum(Math.abs(pf1 - pf2), 3)}
            </div>
            <div className="text-slate-300">
              Transverse Axis <InlineMath math={`2a = ${fmtNum(2 * info.a, 3)}`} />
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5 text-slate-300">
            <div className="font-semibold text-cyan-300 uppercase tracking-wider text-[11px]">
              {info.isRectangular ? 'Rectangular Hyperbola (a = b, e = √2)' : 'Hyperbola Metrics'}
            </div>
            <div>Focal distance <InlineMath math={`c = \\sqrt{a^2 + b^2} = ${fmtNum(info.c, 3)}`} /></div>
            <div>Eccentricity <InlineMath math={`e = \\frac{c}{a} = ${fmtNum(info.e, 3)} > 1`} /></div>
            <div>Latus Rectum <InlineMath math={`\\frac{2b^2}{a} = ${fmtNum(info.latusRectum, 2)}`} /></div>
            <div>
              Asymptote slopes:{' '}
              <InlineMath
                math={
                  orientation === 'horizontal'
                    ? `\\pm \\frac{b}{a} = \\pm ${fmtNum(bVal / aVal, 2)}`
                    : `\\pm \\frac{a}{b} = \\pm ${fmtNum(aVal / bVal, 2)}`
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
