import React, { useState } from 'react';
import { Sliders, RotateCcw, Eye } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { classifyDiffEqTemplate } from '../../diffEqEngine';

const TEMPLATES = [
  { id: 'y1_plus_y_eq_x', label: "y' + y = x (Linear 1st Order)" },
  { id: 'y2_plus_3y1_eq_0', label: "y'' + 3y' = 0 (2nd Order Linear)" },
  { id: 'highest_power_trap', label: "(y'')³ + (y')⁵ + y = 0 (Power Trap)" },
  { id: 'third_order_sq', label: "(y''')² + y' = 0 (3rd Order, Deg 2)" },
  { id: 'sin_y1_undefined', label: "sin(y') + y = 0 (Undefined Degree)" },
  { id: 'exp_y1_undefined', label: "e^(y') = x + y (Undefined Degree)" },
  { id: 'y1_4th_power', label: "(y')⁴ + x = 0 (1st Order, Deg 4)" },
  { id: 'radical_sqrt', label: '√(1 + (y′)²) = x (Radical Removal)' },
  { id: 'nonlinear_deg1', label: "y' = y² + x (Deg 1 Nonlinear)" },
  { id: 'linear_in_x_intro', label: 'dx/dy + x = y (y Independent)' },
  { id: 'custom_order_deg', label: 'Custom Order & Exponent Builder' },
];

export const DiffEqClassificationLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState('highest_power_trap');
  const [customOrder, setCustomOrder] = useState(2);
  const [customDegree, setCustomDegree] = useState(3);
  const [radicalRemoved, setRadicalRemoved] = useState(true);
  const [showSteps, setShowSteps] = useState(true);

  const info = classifyDiffEqTemplate(selectedId, {
    customOrder,
    customDegree,
    radicalRemoved,
  });

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Differential Equation Classification Studio
          </h3>
          <p className="text-xs text-slate-400">
            Inspect highest derivative order, polynomial-in-derivatives degree, undefined cases, variable roles, and linearity.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedId('highest_power_trap');
            setCustomOrder(2);
            setCustomDegree(3);
            setRadicalRemoved(true);
            setShowSteps(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Equation Template
            </label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {selectedId === 'custom_order_deg' && (
            <div className="space-y-3 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Highest Derivative Order</span>
                  <span className="font-mono text-amber-300">{customOrder}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={customOrder}
                  onChange={(e) => setCustomOrder(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Highest-Derivative Exponent</span>
                  <span className="font-mono text-cyan-300">{customDegree}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={customDegree}
                  onChange={(e) => setCustomDegree(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          )}

          {selectedId === 'radical_sqrt' && (
            <label className="flex items-center gap-2 text-xs text-slate-200 rounded-xl bg-white/[0.03] border border-white/10 p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={radicalRemoved}
                onChange={(e) => setRadicalRemoved(e.target.checked)}
                className="accent-cyan-400"
              />
              Square both sides (retain real constraint x ≥ 1)
            </label>
          )}

          <button
            type="button"
            onClick={() => setShowSteps((v) => !v)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-xs font-semibold text-cyan-200 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {showSteps ? 'Hide Classification Steps' : 'Show Classification Steps'}
          </button>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3.5 text-xs text-slate-300 space-y-1.5">
            <div className="font-semibold text-amber-300 uppercase tracking-wider text-[10px]">
              Domain / Structural Restriction
            </div>
            <p className="leading-relaxed">{info.restrictions}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <BlockMath math={info.equationTex} />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono uppercase text-slate-400">Independent</div>
              <div className="text-base font-bold text-white font-mono mt-0.5">{info.independentVar}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono uppercase text-slate-400">Dependent</div>
              <div className="text-base font-bold text-white font-mono mt-0.5">{info.dependentVar}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
              <div className="text-[10px] font-mono uppercase text-amber-300">Order</div>
              <div className="text-lg font-extrabold text-amber-300 font-mono mt-0.5">{info.order}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">
              <div className="text-[10px] font-mono uppercase text-cyan-300">Degree</div>
              <div className={`font-extrabold font-mono mt-0.5 ${info.degree === null ? 'text-xs text-rose-300 pt-1' : 'text-lg text-cyan-300'}`}>
                {info.degreeLabel}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={`px-2.5 py-1 rounded-full font-semibold border ${info.isLinear ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300' : 'bg-rose-500/15 border-rose-400/30 text-rose-300'}`}>
              {info.isLinear ? 'Linear ODE' : 'Nonlinear ODE'}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
              Highest Derivative: <InlineMath math={info.highestDerivativeTex} />
            </span>
          </div>

          {showSteps && (
            <div className="rounded-xl bg-white/[0.025] border border-white/10 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Structural Reasoning
              </div>
              <ul className="list-disc pl-5 text-xs sm:text-[13px] text-[#CAD4E5] space-y-1">
                {info.steps.map((st, idx) => (
                  <li key={idx}>{st}</li>
                ))}
              </ul>
              <p className="text-xs text-slate-400 pt-1">{info.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
