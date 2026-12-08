import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { FunctionGraphSVG } from '../../FunctionGraphSVG';
import { fmtNum } from '../../limitsEngine';

type FuncChoice = 'x_plus_1' | 'x_sq' | 'zero_x' | 'x_minus_1' | 'sgn';
type OpChoice = 'add' | 'sub' | 'mul' | 'div' | 'scale' | 'pow2' | 'abs';

export const LimitLawExplorerLab: React.FC = () => {
  const [fId, setFId] = useState<FuncChoice>('x_plus_1');
  const [gId, setGId] = useState<FuncChoice>('zero_x');
  const [op, setOp] = useState<OpChoice>('div');
  const [cVal, setCVal] = useState(2);
  const targetA = 0;

  const describe = (id: FuncChoice): { label: string; fn: (x: number) => number | null; lim0: number | null; brk: number[] } => {
    if (id === 'x_plus_1') return { label: 'x + 1', fn: (x) => x + 1, lim0: 1, brk: [] };
    if (id === 'x_sq') return { label: 'x²', fn: (x) => x * x, lim0: 0, brk: [] };
    if (id === 'zero_x') return { label: 'x', fn: (x) => x, lim0: 0, brk: [] };
    if (id === 'x_minus_1') return { label: 'x - 1', fn: (x) => x - 1, lim0: -1, brk: [] };
    return { label: 'sgn(x)', fn: (x) => (x === 0 ? 0 : x > 0 ? 1 : -1), lim0: null, brk: [0] };
  };

  const F = describe(fId);
  const G = describe(gId);

  const combinedFn = (x: number): number | null => {
    const fv = F.fn(x);
    const gv = G.fn(x);
    if (fv === null || gv === null) return null;
    if (op === 'add') return fv + gv;
    if (op === 'sub') return fv - gv;
    if (op === 'mul') return fv * gv;
    if (op === 'div') return Math.abs(gv) < 1e-6 ? null : fv / gv;
    if (op === 'scale') return cVal * fv;
    if (op === 'pow2') return fv * fv;
    return Math.abs(fv);
  };

  let lawValid = true;
  let combinedLimText = '';
  if (op === 'scale') {
    lawValid = F.lim0 !== null;
    combinedLimText = lawValid ? fmtNum(cVal * F.lim0!, 2) : 'Law invalid';
  } else if (op === 'pow2') {
    lawValid = F.lim0 !== null;
    combinedLimText = lawValid ? fmtNum(F.lim0! * F.lim0!, 2) : 'Law invalid';
  } else if (op === 'abs') {
    lawValid = F.lim0 !== null;
    combinedLimText = lawValid ? fmtNum(Math.abs(F.lim0!), 2) : 'Further analysis required (notice |sgn(x)| → 1 even though sgn DNE!)';
  } else if (F.lim0 === null || G.lim0 === null) {
    lawValid = false;
    combinedLimText = 'Individual limit DNE';
  } else if (op === 'div' && Math.abs(G.lim0) < 1e-9) {
    lawValid = false;
    combinedLimText = 'M = 0 (Denominator limit vanishes)';
  } else {
    const ans =
      op === 'add'
        ? F.lim0 + G.lim0
        : op === 'sub'
        ? F.lim0 - G.lim0
        : op === 'mul'
        ? F.lim0 * G.lim0
        : F.lim0 / G.lim0;
    combinedLimText = fmtNum(ans, 3);
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 03 · Algebraic Limit Law Explorer (at x → 0)
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Combine f and g and inspect when limit laws apply directly vs. when further analysis is required.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setFId('x_plus_1'); setGId('zero_x'); setOp('div'); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <FunctionGraphSVG
            initialHalfSpan={3.8}
            curves={[
              { fn: F.fn, color: 'rgba(56,189,248,0.45)', breaks: F.brk, dashed: true },
              { fn: G.fn, color: 'rgba(245,158,11,0.45)', breaks: G.brk, dashed: true },
              { fn: combinedFn, color: '#34d399', width: 2.6, breaks: [...new Set([...F.brk, ...G.brk, 0])] },
            ]}
            guides={[{ orientation: 'vertical', value: targetA, color: 'rgba(148,163,184,0.5)', label: 'x=0' }]}
            ariaLabel="Comparison of f(x), g(x), and combined limit law result"
          />
          <div className="flex flex-wrap gap-4 text-[11px] text-slate-400 mt-2 px-1">
            <span className="text-sky-300">Dashed Blue: f(x)</span>
            <span className="text-amber-300">Dashed Orange: g(x)</span>
            <span className="text-emerald-300 font-semibold">Solid Green: Combined Expression</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <label className="text-sky-300">
                Function f(x)
                <select value={fId} onChange={(e) => setFId(e.target.value as FuncChoice)} className="mt-1 w-full bg-black/40 border border-white/15 rounded-lg p-1.5 text-white">
                  <option value="x_plus_1">x + 1 (lim=1)</option>
                  <option value="x_sq">x² (lim=0)</option>
                  <option value="zero_x">x (lim=0)</option>
                  <option value="sgn">sgn(x) (DNE)</option>
                </select>
              </label>
              <label className="text-amber-300">
                Function g(x)
                <select value={gId} onChange={(e) => setGId(e.target.value as FuncChoice)} className="mt-1 w-full bg-black/40 border border-white/15 rounded-lg p-1.5 text-white">
                  <option value="zero_x">x (lim=0)</option>
                  <option value="x_plus_1">x + 1 (lim=1)</option>
                  <option value="x_minus_1">x - 1 (lim=-1)</option>
                  <option value="x_sq">x² (lim=0)</option>
                  <option value="sgn">sgn(x) (DNE)</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'add', label: 'f + g' },
                { id: 'sub', label: 'f - g' },
                { id: 'mul', label: 'f · g' },
                { id: 'div', label: 'f / g' },
                { id: 'scale', label: 'c · f' },
                { id: 'pow2', label: 'f²' },
                { id: 'abs', label: '|f|' },
              ] as { id: OpChoice; label: string }[]).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOp(o.id)}
                  className={`px-2.5 py-1 rounded-lg border ${op === o.id ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}
                >
                  {o.label}
                </button>
              ))}
            </div>

            {op === 'scale' && (
              <label className="block text-slate-300">
                Constant c = {cVal}
                <input type="range" min={-3} max={5} step={1} value={cVal} onChange={(e) => setCVal(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
            )}
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              lawValid ? 'bg-emerald-500/10 border-emerald-400/25' : 'bg-amber-500/10 border-amber-400/30'
            }`}
          >
            <div className="text-slate-300">
              Individual Limits at x → 0: L = {F.lim0 ?? 'DNE'} · M = {G.lim0 ?? 'DNE'}
            </div>
            {lawValid ? (
              <div className="text-base font-mono font-bold text-emerald-200">
                Combined Limit = {combinedLimText}
              </div>
            ) : (
              <div className="space-y-1 text-amber-200">
                <div className="font-bold">Direct application of this limit law is not valid. Further analysis is required.</div>
                <div className="text-slate-300">Reason: {combinedLimText} (e.g., x²/x = x → 0 even though M = 0, and |sgn(x)| → 1 even though sgn DNE!).</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
