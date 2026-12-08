import React, { useMemo, useState } from 'react';
import { FunctionGraphSVG, CurveSpec, GuideLineSpec, MarkerSpec } from '../../FunctionGraphSVG';
import {
  classifyContinuity,
  fmtNum,
  solveLinearJoiningParam,
  LimitClassification,
} from '../../limitsEngine';
import { InlineMath } from '../../MathView';

type ScenarioId = 'linear_quad' | 'sinx_hole' | 'custom_piecewise';

function finiteLimit(val: number): LimitClassification {
  return {
    kind: 'finite',
    value: val,
    lhl: val,
    rhl: val,
    label: fmtNum(val, 4),
    reason: `Finite one-sided limit = ${fmtNum(val, 4)}.`,
  };
}

export const PiecewiseBuilderLab: React.FC = () => {
  const [scenario, setScenario] = useState<ScenarioId>('linear_quad');

  // Linear joining controls for: f(x) = kx + b (x <= a), x^2 + c (x > a)
  const [joinA, setJoinA] = useState<number>(2);
  const [linB, setLinB] = useState<number>(1);
  const [quadC, setQuadC] = useState<number>(3);
  const [kValue, setKValue] = useState<number>(3);

  // Hole repair control for sin(x)/x vs k at x=0
  const [sinRepairK, setSinRepairK] = useState<number>(0);

  // Custom piecewise explorer: left m1*x + q1, center point y0, right m2*x + q2 at x=1
  const [leftVal, setLeftVal] = useState<number>(2);
  const [centerVal, setCenterVal] = useState<number>(2);
  const [rightVal, setRightVal] = useState<number>(2);

  const solvedK = useMemo(() => {
    const rhlTarget = joinA * joinA + quadC;
    return solveLinearJoiningParam(joinA, linB, rhlTarget);
  }, [joinA, linB, quadC]);

  const { curves, markers, guides, status, headerFormula } = useMemo(() => {
    if (scenario === 'linear_quad') {
      const lhlVal = kValue * joinA + linB;
      const rhlVal = joinA * joinA + quadC;
      const fn = (x: number) => (x <= joinA ? kValue * x + linB : x * x + quadC);
      const check = classifyContinuity(finiteLimit(lhlVal), finiteLimit(rhlVal), lhlVal, true);

      return {
        curves: [
          {
            fn: (x: number) => (x <= joinA ? fn(x) : null),
            color: '#38BDF8',
            breaks: [joinA],
            width: 2.6,
            label: 'kx + b',
          },
          {
            fn: (x: number) => (x > joinA ? fn(x) : null),
            color: '#FBBF24',
            breaks: [joinA],
            width: 2.6,
            label: 'x² + c',
          },
        ] as CurveSpec[],
        markers: [
          { x: joinA, y: lhlVal, kind: 'filled', color: '#38BDF8' },
          {
            x: joinA,
            y: rhlVal,
            kind: Math.abs(lhlVal - rhlVal) < 1e-6 ? 'filled' : 'open',
            color: '#FBBF24',
          },
        ] as MarkerSpec[],
        guides: [
          { orientation: 'vertical', value: joinA, color: '#94A3B8', dashed: true },
        ] as GuideLineSpec[],
        status: check,
        headerFormula: String.raw`f(x)=\begin{cases} ${fmtNum(kValue, 2)}x + (${fmtNum(linB, 1)}), & x \le ${fmtNum(joinA, 1)} \\ x^2 + (${fmtNum(quadC, 1)}), & x > ${fmtNum(joinA, 1)} \end{cases}`,
      };
    }

    if (scenario === 'sinx_hole') {
      const fn = (x: number) => (Math.abs(x) < 1e-6 ? sinRepairK : Math.sin(x) / x);
      const check = classifyContinuity(finiteLimit(1), finiteLimit(1), sinRepairK, true);
      return {
        curves: [
          {
            fn: (x: number) => (Math.abs(x) < 1e-5 ? null : fn(x)),
            color: '#38BDF8',
            breaks: [0],
            width: 2.6,
            label: 'sin(x)/x',
          },
        ] as CurveSpec[],
        markers: [
          { x: 0, y: 1, kind: Math.abs(sinRepairK - 1) < 1e-6 ? 'filled' : 'open', color: '#38BDF8' },
          { x: 0, y: sinRepairK, kind: 'filled', color: '#34D399' },
        ] as MarkerSpec[],
        guides: [
          { orientation: 'vertical', value: 0, color: '#94A3B8', dashed: true },
          { orientation: 'horizontal', value: 1, color: '#34D399', dashed: true },
        ] as GuideLineSpec[],
        status: check,
        headerFormula: String.raw`f(x)=\begin{cases} \dfrac{\sin x}{x}, & x \neq 0 \\[6pt] ${fmtNum(sinRepairK, 2)}, & x = 0 \end{cases}`,
      };
    }

    // custom_piecewise at x = 1: left = x - 1 + leftVal, x=1 -> centerVal, right = -0.5*(x-1) + rightVal
    const fnLeft = (x: number) => (x < 1 ? 0.6 * (x - 1) + leftVal : null);
    const fnRight = (x: number) => (x > 1 ? -0.6 * (x - 1) + rightVal : null);
    const check = classifyContinuity(finiteLimit(leftVal), finiteLimit(rightVal), centerVal, true);

    return {
      curves: [
        { fn: fnLeft, color: '#38BDF8', breaks: [1], width: 2.6, label: 'Left branch' },
        { fn: fnRight, color: '#FBBF24', breaks: [1], width: 2.6, label: 'Right branch' },
      ] as CurveSpec[],
      markers: [
        { x: 1, y: leftVal, kind: 'open', color: '#38BDF8' },
        { x: 1, y: rightVal, kind: 'open', color: '#FBBF24' },
        { x: 1, y: centerVal, kind: 'filled', color: '#34D399' },
      ] as MarkerSpec[],
      guides: [{ orientation: 'vertical', value: 1, color: '#94A3B8', dashed: true }] as GuideLineSpec[],
      status: check,
      headerFormula: String.raw`\text{At } x=1:\; \text{LHL}=${fmtNum(leftVal, 2)},\; f(1)=${fmtNum(centerVal, 2)},\; \text{RHL}=${fmtNum(rightVal, 2)}`,
    };
  }, [scenario, joinA, linB, quadC, kValue, sinRepairK, leftVal, centerVal, rightVal]);

  const badgeTone =
    status.classification === 'continuous'
      ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
      : status.classification === 'removable'
      ? 'bg-amber-500/20 text-amber-200 border-amber-400/40'
      : 'bg-rose-500/20 text-rose-200 border-rose-400/40';

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory · Module 10
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5">
            Piecewise Discontinuity Classifier &amp; Parameter Solver
          </h4>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${badgeTone}`}>
          {status.classification === 'continuous'
            ? 'Continuous'
            : `${status.classification} Discontinuity`}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['linear_quad', 'Parameter Joining: kx + b vs x² + c'],
            ['sinx_hole', 'Hole Repair: sin(x)/x at x = 0'],
            ['custom_piecewise', 'Custom LHL / f(1) / RHL Builder'],
          ] as [ScenarioId, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setScenario(id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              scenario === id
                ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <FunctionGraphSVG
            curves={curves}
            markers={markers}
            guides={guides}
            initialHalfSpan={scenario === 'linear_quad' ? 5 : 4}
            initialCenterX={scenario === 'linear_quad' ? joinA : scenario === 'custom_piecewise' ? 1 : 0}
            initialCenterY={scenario === 'linear_quad' ? 5 : scenario === 'custom_piecewise' ? 2 : 0.5}
            ariaLabel="Piecewise continuity and parameter solver graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-xs text-white overflow-x-auto">
            <InlineMath math={headerFormula} />
          </div>

          {scenario === 'linear_quad' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">Parameter k (slope of left branch)</span>
                  <span className="font-mono font-bold text-cyan-300">k = {fmtNum(kValue, 2)}</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={6}
                  step={0.25}
                  value={kValue}
                  onChange={(e) => setKValue(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Join x = a</label>
                  <input
                    type="number"
                    value={joinA}
                    step={1}
                    min={-3}
                    max={4}
                    onChange={(e) => setJoinA(Number(e.target.value) || 0)}
                    className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Left b</label>
                  <input
                    type="number"
                    value={linB}
                    step={1}
                    onChange={(e) => setLinB(Number(e.target.value) || 0)}
                    className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Right c</label>
                  <input
                    type="number"
                    value={quadC}
                    step={1}
                    onChange={(e) => setQuadC(Number(e.target.value) || 0)}
                    className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-cyan-500/10 border border-cyan-400/25 p-2.5 text-[11.5px] text-cyan-100 flex items-center justify-between gap-2">
                <span>{solvedK.message}</span>
                {solvedK.k !== null && (
                  <button
                    type="button"
                    onClick={() => setKValue(Number(solvedK.k!.toFixed(2)))}
                    className="shrink-0 px-2.5 py-1 rounded-md bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 font-semibold hover:bg-emerald-500/35"
                  >
                    Snap k = {fmtNum(solvedK.k, 2)}
                  </button>
                )}
              </div>
            </div>
          )}

          {scenario === 'sinx_hole' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300">Assigned Value f(0) = k</span>
                <span className="font-mono font-bold text-emerald-300">k = {fmtNum(sinRepairK, 2)}</span>
              </div>
              <input
                type="range"
                min={-1}
                max={2.5}
                step={0.1}
                value={sinRepairK}
                onChange={(e) => setSinRepairK(parseFloat(e.target.value))}
                className="w-full accent-emerald-400"
              />
              <button
                type="button"
                onClick={() => setSinRepairK(1)}
                className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 font-semibold hover:bg-emerald-500/30"
              >
                Repair Hole: Set f(0) = 1
              </button>
            </div>
          )}

          {scenario === 'custom_piecewise' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between">
                  <span className="text-cyan-300">LHL (left branch height)</span>
                  <span className="font-mono">{fmtNum(leftVal, 2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={5}
                  step={0.5}
                  value={leftVal}
                  onChange={(e) => setLeftVal(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Assigned point f(1)</span>
                  <span className="font-mono">{fmtNum(centerVal, 2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={5}
                  step={0.5}
                  value={centerVal}
                  onChange={(e) => setCenterVal(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-amber-300">RHL (right branch height)</span>
                  <span className="font-mono">{fmtNum(rightVal, 2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={5}
                  step={0.5}
                  value={rightVal}
                  onChange={(e) => setRightVal(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>
          )}

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-xs text-slate-200 leading-relaxed space-y-1.5">
            <div className="font-bold uppercase tracking-wider text-cyan-300">
              Classification &amp; Repairability
            </div>
            <p>{status.summary}</p>
            <p className="text-slate-400">
              Repairable by redefining one point?{' '}
              <strong className={status.repairable ? 'text-emerald-300' : 'text-slate-200'}>
                {status.repairable
                  ? `Yes (set f(a) = ${fmtNum(status.repairedValue ?? 0, 2)})`
                  : status.isContinuous
                  ? 'Already continuous'
                  : 'No (non-removable jump/infinite)'}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
