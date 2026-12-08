import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  angleBetweenLinesDeg,
  classifyLinePair,
  fmtNum,
  getInclinationDeg,
  getSlope,
  lineFromSlopePoint,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

export const SlopeAngleStudio: React.FC = () => {
  const [theta1, setTheta1] = useState(30);
  const [theta2, setTheta2] = useState(90);

  const degToLine = (deg: number, passY: number) => {
    const rad = (deg * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    // General form: dy * x - dx * y + dx * passY = 0
    return { A: dy, B: -dx, C: dx * passY };
  };

  const L1 = degToLine(theta1, 0);
  const L2 = degToLine(theta2, 1);

  const m1 = getSlope(L1);
  const m2 = getSlope(L2);
  const inc1 = getInclinationDeg(L1) ?? theta1;
  const inc2 = getInclinationDeg(L2) ?? theta2;
  const acutePhi = angleBetweenLinesDeg(L1, L2) ?? 0;
  const relation = classifyLinePair(L1, L2).relation;

  const reset = () => {
    setTheta1(30);
    setTheta2(90);
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 03 · Slope, Inclination &amp; Angle Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Sweep inclinations θ₁ and θ₂ (including 90° vertical lines) and test parallel/perpendicular regimes.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => {
            setTheta1(26.57);
            setTheta2(116.57);
          }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Perpendicular (m₁·m₂ = -1)
        </button>
        <button
          type="button"
          onClick={() => {
            setTheta1(45);
            setTheta2(45);
          }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Parallel (m₁ = m₂ = 1)
        </button>
        <button
          type="button"
          onClick={() => {
            setTheta1(45);
            setTheta2(90);
          }}
          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-slate-200 transition-colors"
        >
          Vertical Edge Case (θ₂ = 90°)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={6}
            lines={[
              { line: L1, color: '#38bdf8', strokeWidth: 2.5, label: 'L1' },
              { line: L2, color: '#f59e0b', strokeWidth: 2.5, label: 'L2' },
            ]}
            ariaLabel="Two straight lines L1 and L2 showing inclination and acute angle between them"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <label className="block text-xs text-slate-300">
              <div className="flex justify-between mb-1">
                <span className="text-sky-300 font-semibold">Line L₁ Inclination θ₁</span>
                <span className="font-mono">{fmtNum(theta1, 1)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={179}
                step={0.5}
                value={theta1}
                onChange={(e) => setTheta1(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </label>

            <label className="block text-xs text-slate-300">
              <div className="flex justify-between mb-1">
                <span className="text-amber-300 font-semibold">Line L₂ Inclination θ₂</span>
                <span className="font-mono">{fmtNum(theta2, 1)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={179}
                step={0.5}
                value={theta2}
                onChange={(e) => setTheta2(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-sky-300 font-semibold">Slope m₁ = tan θ₁</div>
              <div className="font-mono text-sm text-white mt-1">
                {m1 === null ? 'Undefined (Vertical)' : fmtNum(m1, 3)}
              </div>
              <div className="text-slate-400 mt-0.5">θ₁ = {fmtNum(inc1, 1)}°</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-amber-300 font-semibold">Slope m₂ = tan θ₂</div>
              <div className="font-mono text-sm text-white mt-1">
                {m2 === null ? 'Undefined (Vertical)' : fmtNum(m2, 3)}
              </div>
              <div className="text-slate-400 mt-0.5">θ₂ = {fmtNum(inc2, 1)}°</div>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="uppercase tracking-wider font-semibold text-cyan-300">
                Acute Angle φ
              </span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 font-medium capitalize">
                {relation}
              </span>
            </div>
            <div className="text-base font-mono text-white">
              φ = {fmtNum(acutePhi, 2)}° &nbsp;|&nbsp; Obtuse: {fmtNum(180 - acutePhi, 2)}°
            </div>
            {m1 !== null && m2 !== null ? (
              <div className="text-slate-300">
                Product <InlineMath math={`m_1 m_2 = ${fmtNum(m1 * m2, 3)}`} />
              </div>
            ) : (
              <div className="text-amber-200">
                Vertical line uses <InlineMath math={String.raw`\phi = |90^\circ - \theta|`} /> instead of division by undefined slope.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
