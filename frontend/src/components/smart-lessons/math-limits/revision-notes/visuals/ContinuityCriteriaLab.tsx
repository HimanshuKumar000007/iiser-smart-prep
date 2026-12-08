import React, { useState, useMemo } from 'react';
import { InlineMath } from '../../MathView';
import { Check, X, AlertTriangle } from 'lucide-react';

export const ContinuityCriteriaLab: React.FC = () => {
  const [scenario, setScenario] = useState<'continuous' | 'hole-missing' | 'hole-displaced' | 'jump'>('continuous');

  const model = useMemo(() => {
    switch (scenario) {
      case 'continuous':
        return {
          title: 'Fully Continuous: f(x) = x²',
          a: 1.5,
          fn: (x: number) => x * x,
          faDefined: true,
          faVal: 2.25,
          limExists: true,
          limVal: 2.25,
          limEqualsFa: true,
          isContinuous: true,
          description: 'All 3 conditions satisfied: function value is defined, limit exists, and limit equals f(a).',
        };
      case 'hole-missing':
        return {
          title: 'Removable Hole (Missing): f(x) = (x² - 2.25)/(x - 1.5)',
          a: 1.5,
          fn: (x: number) => (Math.abs(x - 1.5) < 1e-12 ? null : x + 1.5),
          faDefined: false,
          faVal: null,
          limExists: true,
          limVal: 3.0,
          limEqualsFa: false,
          isContinuous: false,
          description: 'Condition 1 FAILS: f(1.5) is undefined. Limit exists (3.0), but point is missing.',
        };
      case 'hole-displaced':
        return {
          title: 'Removable Displaced Point: f(x) = { x + 1.5 (x ≠ 1.5); 4.5 (x = 1.5) }',
          a: 1.5,
          fn: (x: number) => (Math.abs(x - 1.5) < 1e-12 ? 4.5 : x + 1.5),
          faDefined: true,
          faVal: 4.5,
          limExists: true,
          limVal: 3.0,
          limEqualsFa: false,
          isContinuous: false,
          description: 'Condition 3 FAILS: f(1.5) = 4.5 is defined and limit = 3.0 exists, but lim f(x) ≠ f(a).',
        };
      case 'jump':
        return {
          title: 'Jump Discontinuity: f(x) = { 1 (x < 1.5); 3 (x ≥ 1.5) }',
          a: 1.5,
          fn: (x: number) => (x < 1.5 ? 1 : 3),
          faDefined: true,
          faVal: 3.0,
          limExists: false,
          limVal: null,
          limEqualsFa: false,
          isContinuous: false,
          description: 'Condition 2 FAILS: LHL = 1 ≠ RHL = 3. Limit does not exist.',
        };
    }
  }, [scenario]);

  // SVG dimensions
  const svgW = 440;
  const svgH = 200;
  const pad = { left: 40, right: 30, top: 20, bottom: 30 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const toX = (x: number) => pad.left + ((x - 0) / (3.5 - 0)) * plotW;
  const toY = (y: number) => pad.top + plotH - ((y - 0) / (5.5 - 0)) * plotH;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 07 Lab: 3-Point Continuity Verifier
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Strict Cauchy Criteria Checklist at x = a
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          {(['continuous', 'hole-missing', 'hole-displaced', 'jump'] as const).map((sc) => (
            <button
              key={sc}
              onClick={() => setScenario(sc)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                scenario === sc
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {sc === 'continuous'
                ? 'Continuous'
                : sc === 'hole-missing'
                ? 'Hole (No point)'
                : sc === 'hole-displaced'
                ? 'Displaced Point'
                : 'Jump Step'}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas and Checklist Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-6 bg-[#090D22] p-2 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none font-mono">
            {/* Axes */}
            <line x1={pad.left} y1={toY(0)} x2={pad.left + plotW} y2={toY(0)} stroke="#334155" strokeWidth={1} />
            <line x1={toX(0)} y1={pad.top} x2={toX(0)} y2={pad.top + plotH} stroke="#334155" strokeWidth={1} />

            {/* Vertical reference line at a = 1.5 */}
            <line
              x1={toX(model.a)}
              y1={pad.top}
              x2={toX(model.a)}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth={1}
              strokeDasharray="4 3"
            />

            {/* Visual plot based on scenario */}
            {scenario === 'continuous' && (
              <>
                <path
                  d={`M ${toX(0)} ${toY(0)} Q ${toX(1.75)} ${toY(1.5)} ${toX(2.3)} ${toY(2.3 * 2.3)}`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={2.5}
                />
                <circle cx={toX(1.5)} cy={toY(2.25)} r={5} fill="#10b981" stroke="#ffffff" strokeWidth={1.5} />
              </>
            )}

            {scenario === 'hole-missing' && (
              <>
                <line x1={toX(0)} y1={toY(1.5)} x2={toX(3)} y2={toY(4.5)} stroke="#38bdf8" strokeWidth={2.5} />
                <circle cx={toX(1.5)} cy={toY(3.0)} r={5} fill="#090D22" stroke="#f59e0b" strokeWidth={2} />
              </>
            )}

            {scenario === 'hole-displaced' && (
              <>
                <line x1={toX(0)} y1={toY(1.5)} x2={toX(3)} y2={toY(4.5)} stroke="#38bdf8" strokeWidth={2.5} />
                <circle cx={toX(1.5)} cy={toY(3.0)} r={5} fill="#090D22" stroke="#f59e0b" strokeWidth={2} />
                <circle cx={toX(1.5)} cy={toY(4.5)} r={5} fill="#ec4899" stroke="#ffffff" strokeWidth={1.5} />
              </>
            )}

            {scenario === 'jump' && (
              <>
                <line x1={toX(0)} y1={toY(1)} x2={toX(1.5)} y2={toY(1)} stroke="#38bdf8" strokeWidth={2.5} />
                <line x1={toX(1.5)} y1={toY(3)} x2={toX(3)} y2={toY(3)} stroke="#10b981" strokeWidth={2.5} />
                <circle cx={toX(1.5)} cy={toY(1)} r={4.5} fill="#090D22" stroke="#38bdf8" strokeWidth={2} />
                <circle cx={toX(1.5)} cy={toY(3)} r={4.5} fill="#10b981" />
              </>
            )}

            <text x={toX(1.5) + 4} y={pad.top + 14} fill="#94a3b8" fontSize="10">
              a = 1.5
            </text>
          </svg>

          <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
            Function behavior and point status at x = {model.a}
          </div>
        </div>

        {/* 3 Criteria Evaluation Checklist */}
        <div className="lg:col-span-6 space-y-2.5 text-xs font-mono">
          <div className="text-white/70 font-sans font-semibold text-[11px]">
            Three Mandatory Conditions for Continuity:
          </div>

          {/* Condition 1: f(a) defined */}
          <div
            className={`p-2.5 rounded-xl border flex items-center justify-between ${
              model.faDefined
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {model.faDefined ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
              <span>1. f(a) is defined:</span>
            </div>
            <span className="font-bold">{model.faDefined ? `f(${model.a}) = ${model.faVal}` : 'UNDEFINED'}</span>
          </div>

          {/* Condition 2: lim f(x) exists */}
          <div
            className={`p-2.5 rounded-xl border flex items-center justify-between ${
              model.limExists
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {model.limExists ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
              <span>2. lim x→a f(x) exists:</span>
            </div>
            <span className="font-bold">{model.limExists ? `L = ${model.limVal}` : 'DNE (Jump)'}</span>
          </div>

          {/* Condition 3: lim f(x) = f(a) */}
          <div
            className={`p-2.5 rounded-xl border flex items-center justify-between ${
              model.limEqualsFa
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {model.limEqualsFa ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
              <span>3. lim x→a f(x) = f(a):</span>
            </div>
            <span className="font-bold">{model.limEqualsFa ? 'MATCHES' : 'DOES NOT MATCH'}</span>
          </div>

          {/* Final Verdict */}
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              model.isContinuous
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
            }`}
          >
            <div className="font-bold flex items-center gap-1.5">
              <span>Continuity Verdict:</span>
              <span>{model.isContinuous ? 'CONTINUOUS AT x = a' : 'DISCONTINUOUS AT x = a'}</span>
            </div>
            <p className="text-[11px] text-white/70 font-sans">{model.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
