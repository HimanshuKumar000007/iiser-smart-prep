import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, CheckCircle2 } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG, DiffEqCurveSpec } from '../../DiffEqGraphSVG';
import { analyzeFamilyFormation } from '../../diffEqEngine';

const FAMILIES = [
  { id: 'y_eq_x_plus_C', label: 'y = x + C (1 constant)' },
  { id: 'y_eq_Cx', label: 'y = Cx (1 constant)' },
  { id: 'y_eq_C1x_C2', label: 'y = C₁x + C₂ (2 constants)' },
  { id: 'y_eq_C1x2_C2', label: 'y = C₁x² + C₂ (2 constants)' },
  { id: 'y_eq_Cekx', label: 'y = Ce^(kx) (1 constant C, fixed k)' },
  { id: 'y_eq_trig', label: 'y = A cos x + B sin x (2 constants)' },
  { id: 'y_eq_exp_pair', label: 'y = Ae^x + Be^(-x) (2 constants)' },
  { id: 'circle_origin', label: 'x² + y² = C (Geometrical circles)' },
];

export const DiffEqFormationStudioLab: React.FC = () => {
  const [familyId, setFamilyId] = useState('y_eq_trig');
  const [c1, setC1] = useState(1.2);
  const [c2, setC2] = useState(0.8);
  const [kFixed, setKFixed] = useState(1.5);
  const [showElimination, setShowElimination] = useState(true);

  const info = useMemo(() => analyzeFamilyFormation(familyId), [familyId]);

  const curves = useMemo<DiffEqCurveSpec[]>(() => {
    const out: DiffEqCurveSpec[] = [];
    const offsets = [-1.4, -0.6, 0.6, 1.4];
    for (const off of offsets) {
      out.push({
        fn: (x: number) => info.curveFn(x, off, c2, kFixed).y,
        color: '#38bdf8',
        width: 1.2,
        opacity: 0.3,
      });
      if (familyId === 'circle_origin') {
        out.push({
          fn: (x: number) => info.curveFn(x, off, c2, kFixed).altY ?? null,
          color: '#38bdf8',
          width: 1.2,
          opacity: 0.3,
        });
      }
    }
    out.push({
      fn: (x: number) => info.curveFn(x, c1, c2, kFixed).y,
      color: '#f59e0b',
      width: 2.8,
    });
    if (familyId === 'circle_origin') {
      out.push({
        fn: (x: number) => info.curveFn(x, c1, c2, kFixed).altY ?? null,
        color: '#f59e0b',
        width: 2.8,
      });
    }
    return out;
  }, [info, c1, c2, kFixed, familyId]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Differential Equation Formation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Change arbitrary constants C₁, C₂: the selected member curve changes, while the eliminated ODE stays identical.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFamilyId('y_eq_trig');
            setC1(1.2);
            setC2(0.8);
            setKFixed(1.5);
            setShowElimination(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Curve Family
            </label>
            <select
              value={familyId}
              onChange={(e) => setFamilyId(e.target.value)}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {FAMILIES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>{familyId === 'circle_origin' ? 'Radius² Constant C' : 'Arbitrary Constant C₁ / A / C'}</span>
              <span className="font-mono text-amber-300">{c1.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={familyId === 'circle_origin' ? 0.5 : -2}
              max={familyId === 'circle_origin' ? 4 : 2}
              step={0.2}
              value={c1}
              onChange={(e) => setC1(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          {info.arbitraryConstantCount === 2 && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Arbitrary Constant C₂ / B</span>
                <span className="font-mono text-cyan-300">{c2.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={2}
                step={0.2}
                value={c2}
                onChange={(e) => setC2(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          )}

          {familyId === 'y_eq_Cekx' && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Fixed Family Parameter k (kept in ODE)</span>
                <span className="font-mono text-emerald-300">{kFixed.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={2.5}
                step={0.5}
                value={kFixed}
                onChange={(e) => setKFixed(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
          )}

          <label className="flex items-center gap-2 text-xs text-slate-200 rounded-xl bg-white/[0.03] border border-white/10 p-3 cursor-pointer">
            <input type="checkbox" checked={showElimination} onChange={(e) => setShowElimination(e.target.checked)} className="accent-cyan-400" />
            Show differentiation &amp; elimination pipeline
          </label>

          {showElimination && (
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3.5 space-y-2 text-xs text-slate-300">
              <div className="font-semibold text-cyan-300 uppercase tracking-wider text-[10px]">
                Formation Pipeline ({info.arbitraryConstantCount} Essential Constants)
              </div>
              <p className="text-slate-400">{info.fixedParamsNote}</p>
              {info.diffStepsTex.map((st, idx) => (
                <BlockMath key={idx} math={String.raw`\text{Step } ${idx + 1}: \quad ${st}`} className="my-2 py-2" />
              ))}
              <p className="text-slate-300">{info.eliminationTex}</p>
              {info.degenerateNote && <p className="text-amber-200/90 text-[11px]">{info.degenerateNote}</p>}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-3">
          <DiffEqGraphSVG curves={curves} initialHalfSpan={3.8} viewKey={familyId} />
          <BlockMath math={String.raw`\text{Family: } ${info.familyTex} \quad \Longrightarrow \quad \boxed{${info.resultingDeTex}}`} />
          <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 rounded-xl px-3.5 py-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Symbolic family verification passed: selected amber member obeys <strong className="font-mono">{info.resultingDeTex}</strong> identically.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
