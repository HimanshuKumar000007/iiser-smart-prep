import React, { useState } from 'react';
import { Sliders, Gauge, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeRelativeVapourPressureLowering } from './chemSolutionsEngine';

export const Module06Rlvp: React.FC = () => {
  const [p1Deg, setP1Deg] = useState<number>(100);
  const [nSolvent, setNSolvent] = useState<number>(10);
  const [nSolute, setNSolute] = useState<number>(1);
  const [iFactor, setIFactor] = useState<number>(1);

  const res = computeRelativeVapourPressureLowering({
    p1Deg,
    n1_mol: nSolvent,
    n2_mol: nSolute,
    i: iFactor,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Gauge className="w-4 h-4" />
          6.1 Colligative Properties &amp; Relative Lowering of Vapour Pressure
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          <strong className="text-white">Colligative properties</strong> depend strictly on the{' '}
          <em>number ratio</em> of dissolved solute particles to solvent molecules in ideal dilute solutions,
          not on the chemical identity of a nonvolatile solute. Because dissolving a nonvolatile solute lowers
          solvent chemical potential (<InlineMath math="x_1 < 1" />):
        </p>
        <BlockMath math={String.raw`\frac{\Delta p}{p_1^\circ} = \frac{p_1^\circ - p_1}{p_1^\circ} = x_2 = \frac{n_2}{n_1 + n_2} \xrightarrow{n_2 \ll n_1} \frac{n_2}{n_1} = \frac{w_2 M_1}{w_1 M_2}`} />
      </section>

      {/* Lab 06: Vapour Pressure Lowering Laboratory */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 06 · Vapour Pressure Lowering Laboratory
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Compare Exact Ideal Mole Fraction <InlineMath math="i n_2/(n_1 + i n_2)" /> vs Dilute Approximation <InlineMath math="i n_2/n_1" />
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="flex justify-between mb-1"><span>Pure Solvent p₁°</span><span className="font-mono text-amber-300">{p1Deg} kPa</span></div>
            <input type="range" min={20} max={200} step={10} value={p1Deg} onChange={(e) => setP1Deg(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Solvent n₁ (mol)</span><span className="font-mono text-cyan-300">{nSolvent}</span></div>
            <input type="range" min={5} max={50} step={5} value={nSolvent} onChange={(e) => setNSolvent(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>Solute n₂ (mol)</span><span className="font-mono text-emerald-300">{nSolute.toFixed(1)}</span></div>
            <input type="range" min={0.1} max={3.0} step={0.1} value={nSolute} onChange={(e) => setNSolute(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1"><span>van’t Hoff i</span><span className="font-mono text-rose-300">{iFactor.toFixed(1)}</span></div>
            <input type="range" min={0.5} max={3.0} step={0.5} value={iFactor} onChange={(e) => setIFactor(parseFloat(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Exact Relative Lowering</div>
            <div className="text-lg font-extrabold text-emerald-300 mt-0.5">{res.r_exact.toFixed(5)}</div>
            <div className="text-[11px] text-slate-400">Dilute approx: {res.r_dilute.toFixed(5)}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Absolute Lowering Δp</div>
            <div className="text-lg font-extrabold text-amber-300 mt-0.5">{res.deltaP_exact.toFixed(2)} kPa</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Solution Pressure p₁</div>
            <div className="text-lg font-extrabold text-cyan-300 mt-0.5">{res.pSolution_exact.toFixed(2)} kPa</div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Absolute vs Relative Lowering:</strong>{' '}
          <InlineMath math="\Delta p = p_1^\circ - p_1" /> has pressure units and depends on solvent identity,
          whereas relative lowering <InlineMath math="\Delta p / p_1^\circ = x_2" /> is dimensionless and depends
          strictly on solute mole fraction!
        </p>
      </div>
    </div>
  );
};
