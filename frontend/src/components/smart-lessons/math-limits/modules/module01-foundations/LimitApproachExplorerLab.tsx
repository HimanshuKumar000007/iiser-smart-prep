import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { FunctionGraphSVG, MarkerSpec } from '../../FunctionGraphSVG';
import { fmtNum, generateApproachTable } from '../../limitsEngine';
import { InlineMath } from '../../MathView';

type PresetId = 'hole' | 'redefined' | 'quadratic' | 'linear' | 'abs' | 'piecewise_jump';

export const LimitApproachExplorerLab: React.FC = () => {
  const [preset, setPreset] = useState<PresetId>('hole');
  const [holeValueMode, setHoleValueMode] = useState<'undefined' | '2' | '3'>('undefined');
  const [dist, setDist] = useState(0.5);
  const [dir, setDir] = useState<'left' | 'right' | 'both'>('both');
  const [epsMode, setEpsMode] = useState(false);
  const [eps, setEps] = useState(0.4);

  const targetA = preset === 'quadratic' ? 2 : preset === 'hole' || preset === 'redefined' ? 1 : 0;

  const evalFn = (x: number): number | null => {
    if (preset === 'hole') {
      if (Math.abs(x - 1) < 1e-7) return holeValueMode === 'undefined' ? null : Number(holeValueMode);
      return (x * x - 1) / (x - 1);
    }
    if (preset === 'redefined') {
      if (Math.abs(x - 1) < 1e-7) return 3;
      return x + 1;
    }
    if (preset === 'quadratic') return x * x;
    if (preset === 'linear') return 2 * x + 1;
    if (preset === 'abs') return Math.abs(x);
    return x < 0 ? x + 1 : x + 3;
  };

  const trueLimit =
    preset === 'hole' || preset === 'redefined'
      ? 2
      : preset === 'quadratic'
      ? 4
      : preset === 'linear'
      ? 1
      : preset === 'abs'
      ? 0
      : null;

  const xL = targetA - dist;
  const xR = targetA + dist;
  const yL = evalFn(xL);
  const yR = evalFn(xR);
  const fAtTarget = evalFn(targetA);

  const markers: MarkerSpec[] = [];
  if (preset === 'hole') {
    markers.push({ x: 1, y: 2, kind: 'open', color: '#38bdf8', label: 'Hole (1,2)' });
    if (holeValueMode !== 'undefined') {
      markers.push({ x: 1, y: Number(holeValueMode), kind: 'filled', color: '#f59e0b', label: `f(1)=${holeValueMode}` });
    }
  } else if (preset === 'redefined') {
    markers.push({ x: 1, y: 2, kind: 'open', color: '#38bdf8' });
    markers.push({ x: 1, y: 3, kind: 'filled', color: '#f59e0b', label: 'f(1)=3' });
  } else if (preset === 'piecewise_jump') {
    markers.push({ x: 0, y: 1, kind: 'open', color: '#38bdf8', label: 'LHL=1' });
    markers.push({ x: 0, y: 3, kind: 'filled', color: '#34d399', label: 'RHL=f(0)=3' });
  }

  if ((dir === 'left' || dir === 'both') && yL !== null) {
    markers.push({ x: xL, y: yL, kind: 'filled', color: '#e879f9', label: 'x_L' });
  }
  if ((dir === 'right' || dir === 'both') && yR !== null) {
    markers.push({ x: xR, y: yR, kind: 'filled', color: '#34d399', label: 'x_R' });
  }

  const leftTable = generateApproachTable(evalFn, targetA, 'left', [0.5, 0.1, 0.01, 0.001]);
  const rightTable = generateApproachTable(evalFn, targetA, 'right', [0.5, 0.1, 0.01, 0.001]);

  // Analytical delta for supported epsilon-delta showcase on f(x) = x + 1 (or 2x + 1)
  const deltaAnalytic = preset === 'linear' ? eps / 2 : eps;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 01 · Limit Approach &amp; Removable Hole Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Approach x → a from left or right and verify why changing f(a) never alters the limiting value.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setPreset('hole'); setHoleValueMode('undefined'); setDist(0.5); setDir('both'); setEpsMode(false); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'hole', label: 'Hole (x²-1)/(x-1)' },
          { id: 'redefined', label: 'Point ≠ Limit' },
          { id: 'quadratic', label: 'Quadratic x² at a=2' },
          { id: 'linear', label: 'Linear 2x+1 at a=0' },
          { id: 'abs', label: 'Corner |x| at a=0' },
          { id: 'piecewise_jump', label: 'Jump Discontinuity' },
        ] as { id: PresetId; label: string }[]).map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPreset(p.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
              preset === p.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <FunctionGraphSVG
            initialHalfSpan={3.8}
            initialCenterX={targetA}
            initialCenterY={trueLimit ?? 2}
            curves={[
              {
                fn: evalFn,
                color: '#38bdf8',
                breaks: preset === 'hole' || preset === 'redefined' ? [1] : preset === 'piecewise_jump' ? [0] : [],
              },
            ]}
            markers={markers}
            guides={[
              { orientation: 'vertical', value: targetA, color: 'rgba(148,163,184,0.5)', label: `a=${targetA}` },
              ...(trueLimit !== null
                ? [{ orientation: 'horizontal' as const, value: trueLimit, color: '#34d399', label: `L=${trueLimit}` }]
                : []),
              ...(epsMode && trueLimit !== null
                ? [
                    { orientation: 'horizontal' as const, value: trueLimit + eps, color: 'rgba(245,158,11,0.55)', label: `L+ε` },
                    { orientation: 'horizontal' as const, value: trueLimit - eps, color: 'rgba(245,158,11,0.55)', label: `L-ε` },
                  ]
                : []),
            ]}
            ariaLabel="Interactive limit approach graph with open circle and approaching points"
          />

          <div className="grid grid-cols-2 gap-3 text-[11px] font-mono">
            <div className="rounded-xl border border-white/10 bg-black/25 p-2.5">
              <div className="text-fuchsia-300 font-sans font-semibold mb-1">Left Approach (x → {targetA}⁻)</div>
              {leftTable.map((row, idx) => (
                <div key={idx} className="flex justify-between text-slate-300">
                  <span>x={fmtNum(row.x, 4)}</span>
                  <span>f(x)={row.fx === null ? 'undef' : fmtNum(row.fx, 5)}</span>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-white/10 bg-black/25 p-2.5">
              <div className="text-emerald-300 font-sans font-semibold mb-1">Right Approach (x → {targetA}⁺)</div>
              {rightTable.map((row, idx) => (
                <div key={idx} className="flex justify-between text-slate-300">
                  <span>x={fmtNum(row.x, 4)}</span>
                  <span>f(x)={row.fx === null ? 'undef' : fmtNum(row.fx, 5)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
            <label className="block text-slate-300">
              Distance from target x = {targetA}: h = {fmtNum(dist, 3)}
              <input type="range" min={0.01} max={1.5} step={0.01} value={dist} onChange={(e) => setDist(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>

            <div className="flex items-center gap-1.5">
              {(['left', 'right', 'both'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDir(d)}
                  className={`flex-1 py-1.5 rounded-lg border capitalize ${dir === d ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}
                >
                  {d}
                </button>
              ))}
            </div>

            {preset === 'hole' && (
              <div className="space-y-1.5 pt-1 border-t border-white/10">
                <div className="text-amber-300 font-semibold">Define point value at x = 1:</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['undefined', '2', '3'] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setHoleValueMode(val)}
                      className={`py-1 rounded-lg border ${holeValueMode === val ? 'bg-amber-500/20 border-amber-400/40 text-amber-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}
                    >
                      {val === 'undefined' ? 'Undefined' : `f(1) = ${val}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {(preset === 'hole' || preset === 'linear') && (
              <div className="pt-1 border-t border-white/10 space-y-2">
                <label className="inline-flex items-center gap-1.5 text-amber-300 cursor-pointer">
                  <input type="checkbox" checked={epsMode} onChange={(e) => setEpsMode(e.target.checked)} className="accent-amber-400" />
                  Analytic ε–δ Tolerance Mode
                </label>
                {epsMode && (
                  <label className="block text-slate-300">
                    Output tolerance ε = {fmtNum(eps, 2)} ⇒ Analytic δ = {fmtNum(deltaAnalytic, 2)}
                    <input type="range" min={0.1} max={1.0} step={0.05} value={eps} onChange={(e) => setEps(Number(e.target.value))} className="w-full accent-amber-400" />
                  </label>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">Live Readings</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-black/30 p-2"><div className="text-fuchsia-300">f(a - h)</div><div className="font-mono text-white text-sm">{yL !== null ? fmtNum(yL, 4) : 'undef'}</div></div>
              <div className="rounded-lg bg-black/30 p-2"><div className="text-emerald-300">f(a + h)</div><div className="font-mono text-white text-sm">{yR !== null ? fmtNum(yR, 4) : 'undef'}</div></div>
            </div>
            <div className="text-white font-mono">
              Limit as x → {targetA}: {trueLimit !== null ? trueLimit : 'Does Not Exist (1 ≠ 3)'}
            </div>
            <div className="text-amber-200 font-mono">
              Function value f({targetA}): {fAtTarget !== null ? fmtNum(fAtTarget, 2) : 'Undefined'}
            </div>
            <div className="text-slate-400 leading-relaxed">
              {preset === 'hole' && holeValueMode === 'undefined'
                ? 'Original function is undefined at x = 1, yet the two-sided limit equals 2 cleanly!'
                : 'Notice that approaching values from the left and right determine the limit — not f(a) itself.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
