import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  ParabolaOrientation,
  Point2D,
  fmtNum,
  parabolaProperties,
  pointDistance,
  pointLineDistanceInfo,
  sampleParabola,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const ParabolaFocusDirectrixLab: React.FC = () => {
  const [orientation, setOrientation] = useState<ParabolaOrientation>('right');
  const [a, setA] = useState(1.5);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [tParam, setTParam] = useState(1.2);

  const info = parabolaProperties(a, orientation, h, k)!;
  const curve = sampleParabola(info, 2.8, 90);

  let ptP: Point2D;
  if (orientation === 'right') ptP = { x: h + a * tParam * tParam, y: k + 2 * a * tParam };
  else if (orientation === 'left') ptP = { x: h - a * tParam * tParam, y: k + 2 * a * tParam };
  else if (orientation === 'up') ptP = { x: h + 2 * a * tParam, y: k + a * tParam * tParam };
  else ptP = { x: h + 2 * a * tParam, y: k - a * tParam * tParam };

  const pf = pointDistance(ptP, info.focus);
  const pdInfo = pointLineDistanceInfo(ptP, info.directrix)!;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 09 · Parabola Focus-Directrix Equal-Distance Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Slide parameter t along any of the 4 parabola orientations and watch |PF| = |PD| hold identically.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOrientation('right'); setA(1.5); setH(0); setK(0); setTParam(1.2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {([
          { id: 'right', label: 'Opens Right (y² = 4ax)' },
          { id: 'left', label: 'Opens Left (y² = -4ax)' },
          { id: 'up', label: 'Opens Up (x² = 4ay)' },
          { id: 'down', label: 'Opens Down (x² = -4ay)' },
        ] as { id: ParabolaOrientation; label: string }[]).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setOrientation(o.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              orientation === o.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={8}
            lines={[{ line: info.directrix, color: '#f59e0b', dashed: true, strokeWidth: 2, label: 'Directrix' }]}
            curves={[{ points: curve, color: '#22d3ee', strokeWidth: 2.5 }]}
            segments={[
              { from: info.latusEndpoints[0], to: info.latusEndpoints[1], color: '#a855f7', dashed: true, strokeWidth: 1.5, label: 'Latus Rectum' },
              { from: ptP, to: info.focus, color: '#34d399', strokeWidth: 2, label: `PF=${fmtNum(pf, 2)}` },
              { from: ptP, to: pdInfo.foot, color: '#f59e0b', strokeWidth: 2, label: `PD=${fmtNum(pdInfo.distance, 2)}` },
            ]}
            points={[
              { id: 'V', point: { x: h, y: k }, color: '#38bdf8', label: `V(${h},${k})`, radius: 4.5 },
              { id: 'F', point: info.focus, color: '#34d399', label: `F(${fmtNum(info.focus.x, 1)},${fmtNum(info.focus.y, 1)})`, radius: 5.5 },
              { id: 'P', point: ptP, color: '#e879f9', label: `P(t=${fmtNum(tParam, 1)})`, radius: 5.5 },
              { id: 'D', point: pdInfo.foot, color: '#f59e0b', label: 'D', radius: 4 },
            ]}
            ariaLabel="Interactive parabola showing focus F, directrix, latus rectum, and PF equals PD verification"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Focal Parameter a = {fmtNum(a, 2)}
              <input type="range" min={0.5} max={3.5} step={0.25} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-slate-300">
                Vertex h = {h}
                <input type="range" min={-3} max={3} step={0.5} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-sky-400" />
              </label>
              <label className="text-slate-300">
                Vertex k = {k}
                <input type="range" min={-3} max={3} step={0.5} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-sky-400" />
              </label>
            </div>
            <label className="block text-slate-300">
              Move Point P along Curve (t = {fmtNum(tParam, 2)})
              <input type="range" min={-2.2} max={2.2} step={0.1} value={tParam} onChange={(e) => setTParam(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5">
            <div className="uppercase tracking-wider font-semibold text-emerald-300">
              Live Focus-Directrix Check (e = 1)
            </div>
            <div className="font-mono text-sm text-white">
              PF = {fmtNum(pf, 4)} &nbsp;|&nbsp; PD = {fmtNum(pdInfo.distance, 4)}
            </div>
            <div className="text-slate-300">
              Ratio <InlineMath math={`\\frac{PF}{PD} = ${fmtNum(pf / Math.max(pdInfo.distance, 1e-6), 4)} = 1`} />
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5 text-slate-300">
            <div className="font-semibold text-cyan-300 uppercase tracking-wider text-[11px]">Parabola Properties</div>
            <div>Focus: ({fmtNum(info.focus.x)}, {fmtNum(info.focus.y)})</div>
            <div>Directrix: {info.directrixText}</div>
            <div>Axis of symmetry: {info.axisText}</div>
            <div>Latus Rectum Length: <InlineMath math={`4a = ${fmtNum(info.latusRectum)}`} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};
