import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sliders, XCircle } from 'lucide-react';
import { FunctionGraphSVG, MarkerSpec } from '../../FunctionGraphSVG';
import { LimitClassification, classifyContinuity, fmtNum } from '../../limitsEngine';

export const ContinuityCheckerLab: React.FC = () => {
  const [lhl, setLhl] = useState(2);
  const [rhl, setRhl] = useState(2);
  const [isDefined, setIsDefined] = useState(false);
  const [fVal, setFVal] = useState(3.5);
  const targetA = 1;

  const evalPiecewise = (x: number): number | null => {
    if (Math.abs(x - targetA) < 1e-6) return isDefined ? fVal : null;
    if (x < targetA) return lhl + 0.6 * (x - targetA);
    return rhl + 0.5 * Math.pow(x - targetA, 2);
  };

  const lClass: LimitClassification = { kind: 'finite', value: lhl, lhl, rhl, label: fmtNum(lhl), reason: '' };
  const rClass: LimitClassification = { kind: 'finite', value: rhl, lhl, rhl, label: fmtNum(rhl), reason: '' };
  const check = classifyContinuity(lClass, rClass, isDefined ? fVal : null, isDefined);

  const markers: MarkerSpec[] = [
    { x: targetA, y: lhl, kind: 'open', color: '#38bdf8', label: `LHL=${fmtNum(lhl, 1)}` },
  ];
  if (Math.abs(rhl - lhl) > 1e-6) {
    markers.push({ x: targetA, y: rhl, kind: 'open', color: '#34d399', label: `RHL=${fmtNum(rhl, 1)}` });
  }
  if (isDefined) {
    markers.push({
      x: targetA,
      y: fVal,
      kind: 'filled',
      color: check.isContinuous ? '#34d399' : '#f59e0b',
      label: `f(${targetA})=${fmtNum(fVal, 1)}`,
    });
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 07 · Continuity Condition Checker (at x = 1)
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Adjust LHL, RHL, and f(1) independently to test all three formal continuity conditions live.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setLhl(2); setRhl(2); setIsDefined(false); setFVal(3.5); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <FunctionGraphSVG
            initialHalfSpan={3.2}
            initialCenterX={targetA}
            initialCenterY={2}
            curves={[{ fn: evalPiecewise, color: '#38bdf8', breaks: [targetA] }]}
            markers={markers}
            guides={[{ orientation: 'vertical', value: targetA, color: 'rgba(148,163,184,0.45)', label: `x=${targetA}` }]}
            ariaLabel="Interactive continuity condition checker graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-sky-300">Left-hand limit (LHL) = {fmtNum(lhl, 1)}<input type="range" min={0} max={4} step={0.5} value={lhl} onChange={(e) => setLhl(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            <label className="block text-emerald-300">Right-hand limit (RHL) = {fmtNum(rhl, 1)}<input type="range" min={0} max={4} step={0.5} value={rhl} onChange={(e) => setRhl(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
            <div className="pt-1 border-t border-white/10 space-y-2">
              <label className="inline-flex items-center gap-2 text-amber-300 cursor-pointer font-semibold">
                <input type="checkbox" checked={isDefined} onChange={(e) => setIsDefined(e.target.checked)} className="accent-amber-400" />
                Function value f(1) is defined
              </label>
              {isDefined && (
                <label className="block text-amber-300">f(1) = {fmtNum(fVal, 1)}<input type="range" min={0} max={4} step={0.5} value={fVal} onChange={(e) => setFVal(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              )}
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              check.isContinuous ? 'bg-emerald-500/10 border-emerald-400/30' : 'bg-amber-500/10 border-amber-400/30'
            }`}
          >
            <div className="font-bold text-sm text-white uppercase tracking-wide">
              Status: {check.isContinuous ? 'Continuous at x = 1' : `${check.classification} Discontinuity`}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {check.isDefined ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                <span>1. Function value f(1) exists</span>
              </div>
              <div className="flex items-center gap-2">
                {check.limitExists ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                <span>2. Two-sided limit exists (LHL = RHL)</span>
              </div>
              <div className="flex items-center gap-2">
                {check.limitEqualsValue ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                <span>3. Limit equals f(1)</span>
              </div>
            </div>
            <div className="text-slate-300 leading-relaxed pt-1">{check.summary}</div>
            {check.repairable && check.repairedValue !== null && (
              <button
                type="button"
                onClick={() => { setIsDefined(true); setFVal(check.repairedValue!); }}
                className="w-full py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 text-emerald-200 font-semibold"
              >
                Repair Continuity (Set f(1) = {fmtNum(check.repairedValue, 1)})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
