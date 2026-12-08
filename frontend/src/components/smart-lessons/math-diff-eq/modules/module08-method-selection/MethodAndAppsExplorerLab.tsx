import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { evalGrowthDecay, evalNewtonCooling } from '../../diffEqEngine';

interface RecognitionCase {
  id: string;
  eqTex: string;
  label: string;
  recommended: string;
  alsoValid: string[];
  reason: string;
  restrictions: string;
}

const RECOGNITION_CASES: RecognitionCase[] = [
  {
    id: 'direct_5',
    eqTex: String.raw`\frac{dy}{dx} = 5`,
    label: "y' = 5",
    recommended: 'Direct Integration',
    alsoValid: ['Separation of Variables', 'Linear in y (P = 0)'],
    reason: 'Right-hand side depends purely on constants/x ⇒ y = 5x + C in one antiderivative.',
    restrictions: 'All x ∈ ℝ.',
  },
  {
    id: 'overlap_ky',
    eqTex: String.raw`\frac{dy}{dx} = ky`,
    label: "y' = ky",
    recommended: 'Separation of Variables',
    alsoValid: ['Linear in y (Q = 0)'],
    reason: 'Pure separable product k·y yields y = Ce^{kx}; remembering C = 0 recovers equilibrium y = 0.',
    restrictions: 'All x ∈ ℝ.',
  },
  {
    id: 'overlap_homog',
    eqTex: String.raw`\frac{dy}{dx} = 1 + \frac{y}{x}`,
    label: "y' = 1 + y/x",
    recommended: 'Homogeneous Substitution (y = vx) OR Linear in y',
    alsoValid: ['Linear in y: y′ − (1/x)y = 1'],
    reason: 'Both ratio-homogeneous (v + xv′ = 1 + v) and first-order linear in y (μ = 1/x); both give y = x(ln|x| + C).',
    restrictions: 'Connected intervals (0, ∞) or (−∞, 0); excludes x = 0.',
  },
  {
    id: 'lin_y_x',
    eqTex: String.raw`\frac{dy}{dx} + 2y = 6`,
    label: "y' + 2y = 6",
    recommended: 'Linear in y (μ = e^{2x}) OR Separation',
    alsoValid: ['Separation: dy/(6−2y) = dx'],
    reason: 'Linear constant-coefficient form instantly yields steady equilibrium 3 plus transient Ce^{-2x}.',
    restrictions: 'All x ∈ ℝ.',
  },
  {
    id: 'lin_x_inv',
    eqTex: String.raw`\frac{dy}{dx} = \frac{1}{x + y}`,
    label: 'dy/dx = 1/(x + y)',
    recommended: 'Linear in x : dx/dy − x = y',
    alsoValid: [],
    reason: 'Neither separable nor homogeneous nor linear in y! Reversing to dx/dy = x + y makes it linear in x with μ(y) = e^{-y}.',
    restrictions: 'Requires x + y ≠ 0 and locally invertible branch.',
  },
  {
    id: 'non_elem',
    eqTex: String.raw`\frac{dy}{dx} + y = e^{-x^2}`,
    label: "y' + y = e^(-x²)",
    recommended: 'Linear in y (Non-elementary Integral Solution)',
    alsoValid: [],
    reason: 'μ(x) = e^x works cleanly, leaving an exact integral expression y = e^{-x}[∫ e^{x - x²} dx + C] without elementary antiderivative.',
    restrictions: 'Do NOT fabricate an elementary formula when none exists.',
  },
];

export const MethodAndAppsExplorerLab: React.FC = () => {
  const [mode, setMode] = useState<'recognition' | 'growth_decay' | 'cooling'>('growth_decay');
  const [caseId, setCaseId] = useState('overlap_homog');

  // Growth/Decay controls
  const [gdKind, setGdKind] = useState<'growth' | 'decay'>('decay');
  const [n0, setN0] = useState(100);
  const [kMag, setKMag] = useState(0.2);
  const [tVal, setTVal] = useState(5.0);

  // Cooling controls
  const [t0, setT0] = useState(80);
  const [ts, setTs] = useState(20);
  const [coolK, setCoolK] = useState(0.1);
  const [coolT, setCoolT] = useState(10);

  const recCase = RECOGNITION_CASES.find((r) => r.id === caseId) ?? RECOGNITION_CASES[0];
  const gd = useMemo(() => evalGrowthDecay(gdKind, n0, kMag, tVal), [gdKind, n0, kMag, tVal]);
  const cool = useMemo(() => evalNewtonCooling(t0, ts, coolK, coolT), [t0, ts, coolK, coolT]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Differential Equation Method and Solution Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Practice structural method recognition and inspect exponential growth/decay and Newton cooling curves.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('growth_decay');
            setGdKind('decay');
            setN0(100);
            setKMag(0.2);
            setTVal(5.0);
            setT0(80);
            setTs(20);
            setCoolK(0.1);
            setCoolT(10);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'recognition', label: 'Mode A · Method Recognition' },
          { id: 'growth_decay', label: 'Mode B · Exponential Growth & Decay' },
          { id: 'cooling', label: 'Mode C · Newton Cooling / Warming' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id as 'recognition' | 'growth_decay' | 'cooling')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border ${
              mode === m.id ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'recognition' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Select Equation Structure
            </label>
            {RECOGNITION_CASES.map((rc) => (
              <button
                key={rc.id}
                type="button"
                onClick={() => setCaseId(rc.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-mono cursor-pointer transition-all ${
                  rc.id === caseId ? 'bg-cyan-500/20 border-cyan-400/50 text-white' : 'bg-[#070B18] border-white/10 text-slate-300 hover:bg-white/5'
                }`}
              >
                {rc.label}
              </button>
            ))}
          </div>
          <div className="lg:col-span-7 space-y-3">
            <BlockMath math={recCase.eqTex} />
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Recommended Method
              </div>
              <div className="text-base font-bold text-white font-heading">{recCase.recommended}</div>
              {recCase.alsoValid.length > 0 && (
                <div className="text-xs text-cyan-300">
                  Overlapping valid method(s): {recCase.alsoValid.join(' · ')}
                </div>
              )}
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-4 text-xs text-slate-300 space-y-2">
              <div><strong className="text-white">Why it fits:</strong> {recCase.reason}</div>
              <div><strong className="text-amber-300">Restrictions:</strong> {recCase.restrictions}</div>
            </div>
          </div>
        </div>
      )}

      {mode === 'growth_decay' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex gap-2">
              <button type="button" onClick={() => setGdKind('growth')} className={`flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer border ${gdKind === 'growth' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
                Exponential Growth
              </button>
              <button type="button" onClick={() => setGdKind('decay')} className={`flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer border ${gdKind === 'decay' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
                Exponential Decay
              </button>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Initial N₀ ≥ 0</span><span className="font-mono text-amber-300">{n0}</span></div>
              <input type="range" min={10} max={200} step={10} value={n0} onChange={(e) => setN0(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Rate Constant |k|</span><span className="font-mono text-cyan-300">{kMag.toFixed(2)}</span></div>
              <input type="range" min={0.05} max={0.6} step={0.05} value={kMag} onChange={(e) => setKMag(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Elapsed Time t</span><span className="font-mono text-emerald-300">{tVal.toFixed(1)}</span></div>
              <input type="range" min={0} max={15} step={0.5} value={tVal} onChange={(e) => setTVal(Number(e.target.value))} className="w-full accent-emerald-400" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                <div className="text-[10px] font-mono uppercase text-slate-400">Current N(t)</div>
                <div className="text-lg font-extrabold text-amber-300 font-mono">{gd.currentN.toFixed(2)}</div>
              </div>
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                <div className="text-[10px] font-mono uppercase text-slate-400">Rate dN/dt</div>
                <div className="text-lg font-extrabold text-cyan-300 font-mono">{gd.rate.toFixed(2)}</div>
              </div>
            </div>
            {gd.halfLifeOrDoubling !== null && (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs text-emerald-200">
                {gdKind === 'decay' ? 'Half-life T₁/₂' : 'Doubling time T₂'} = ln(2)/{kMag.toFixed(2)} = <strong className="font-mono">{gd.halfLifeOrDoubling.toFixed(3)} time units</strong>
              </div>
            )}
          </div>
          <div className="lg:col-span-7 space-y-3">
            <BlockMath math={String.raw`\frac{dN}{dt} = ${gd.kSigned.toFixed(2)}N \implies N(t) = ${n0}e^{${gd.kSigned.toFixed(2)}t}`} className="my-1 py-2.5" />
            <DiffEqGraphSVG
              xAxisLabel="t"
              yAxisLabel="N"
              curves={[{ fn: (t) => (t < 0 ? null : n0 * Math.exp(gd.kSigned * t)), color: '#38bdf8', width: 2.6 }]}
              markers={[{ x: tVal, y: gd.currentN, kind: 'filled', color: '#f59e0b', label: `(${tVal.toFixed(1)}, ${gd.currentN.toFixed(1)})` }]}
              initialHalfSpan={10}
              initialCenterX={7}
              initialCenterY={Math.max(40, n0 * 0.6)}
              viewKey={`gd-${gdKind}-${n0}`}
            />
          </div>
        </div>
      )}

      {mode === 'cooling' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Initial T₀ (°C)</span><span className="font-mono text-amber-300">{t0}</span></div>
              <input type="range" min={0} max={100} step={5} value={t0} onChange={(e) => setT0(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Ambient Tₛ (°C)</span><span className="font-mono text-emerald-300">{ts}</span></div>
              <input type="range" min={5} max={45} step={5} value={ts} onChange={(e) => setTs(Number(e.target.value))} className="w-full accent-emerald-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Coefficient k (min⁻¹)</span><span className="font-mono text-cyan-300">{coolK.toFixed(2)}</span></div>
              <input type="range" min={0.05} max={0.3} step={0.05} value={coolK} onChange={(e) => setCoolK(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Time t (min)</span><span className="font-mono text-white">{coolT}</span></div>
              <input type="range" min={0} max={30} step={1} value={coolT} onChange={(e) => setCoolT(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                <div className="text-[10px] font-mono uppercase text-slate-400">T(t)</div>
                <div className="text-base font-bold text-amber-300 font-mono">{cool.currentT.toFixed(2)}°</div>
              </div>
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                <div className="text-[10px] font-mono uppercase text-slate-400">T − Tₛ</div>
                <div className="text-base font-bold text-cyan-300 font-mono">{cool.diff.toFixed(2)}°</div>
              </div>
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                <div className="text-[10px] font-mono uppercase text-slate-400">dT/dt</div>
                <div className="text-base font-bold text-emerald-300 font-mono">{cool.rate.toFixed(2)}</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-3">
            <BlockMath math={String.raw`\frac{dT}{dt} = -${coolK.toFixed(2)}(T - ${ts}) \implies T(t) = ${ts} + (${(t0 - ts).toFixed(0)})e^{-${coolK.toFixed(2)}t}`} className="my-1 py-2.5" />
            <DiffEqGraphSVG
              xAxisLabel="t"
              yAxisLabel="T"
              curves={[
                { fn: (t) => (t < 0 ? null : ts + (t0 - ts) * Math.exp(-coolK * t)), color: '#38bdf8', width: 2.6 },
                { fn: () => ts, color: '#34d399', width: 1.6, dashed: true },
              ]}
              markers={[{ x: coolT, y: cool.currentT, kind: 'filled', color: '#f59e0b', label: `T(${coolT})=${cool.currentT.toFixed(1)}°C` }]}
              initialHalfSpan={18}
              initialCenterX={14}
              initialCenterY={Math.max(20, (t0 + ts) / 2)}
              viewKey={`cool-${t0}-${ts}`}
            />
          </div>
        </div>
      )}
    </div>
  );
};
