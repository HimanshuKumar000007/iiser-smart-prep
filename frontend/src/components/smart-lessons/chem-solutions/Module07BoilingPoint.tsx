import React, { useState } from 'react';
import { Sliders, Flame, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SOLVENT_DATABASE, computeBoilingPointElevation } from './chemSolutionsEngine';

export const Module07BoilingPoint: React.FC = () => {
  const [solventId, setSolventId] = useState<string>('water');
  const [molality, setMolality] = useState<number>(0.5);
  const [iFactor, setIFactor] = useState<number>(1.0);

  const solvent = SOLVENT_DATABASE.find((s) => s.id === solventId) ?? SOLVENT_DATABASE[0];
  const deltaTb = computeBoilingPointElevation(solvent.Kb_K_kg_mol, molality, iFactor);
  const tbSolK = solvent.Tb_K + deltaTb;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Flame className="w-4 h-4" />
          7.1 Thermodynamic Derivation of Boiling Point Elevation (<InlineMath math="\Delta T_b = i K_b m" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Because a nonvolatile solute lowers the solvent vapour pressure at every temperature (<InlineMath math="p_1 < p_1^\circ" />),
          the solution must be heated higher to reach external pressure <InlineMath math="P_{\text{ext}}" />.
          Equating chemical potentials between liquid solution and pure vapour gives for small elevation{' '}
          <InlineMath math="\Delta T_b = T_b - T_b^\circ" />:
        </p>
        <BlockMath math={String.raw`-\ln x_1 \approx \frac{\Delta_{\text{vap}} H}{R}\frac{\Delta T_b}{(T_b^\circ)^2} \implies \Delta T_b = i K_b m,\qquad K_b = \frac{R (T_b^\circ)^2 M_1}{1000\,\Delta_{\text{vap}} H}`} />
      </section>

      {/* Lab 07: Boiling Point Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 07 · Boiling Point Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Visualize Vapour-Pressure Curve Depression &amp; Boiling Elevation
            </h3>
          </div>
          <div className="flex gap-1.5">
            {SOLVENT_DATABASE.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSolventId(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  solventId === s.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <line x1="42" y1="22" x2="42" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="165" x2="322" y2="165" stroke="#64748B" strokeWidth="1.5" />
              {/* External pressure horizontal line */}
              <line x1="42" y1="72" x2="318" y2="72" stroke="#F59E0B" strokeDasharray="4 3" />
              <text x="50" y="64" fill="#FBBF24" fontSize="9" fontFamily="monospace">P_ext = 1 atm</text>
              {/* Pure solvent curve */}
              <path d="M 80 148 Q 160 116 225 46" fill="none" stroke="#38BDF8" strokeWidth="2.8" />
              {/* Solution curve shifted right/lower */}
              <path d="M 105 154 Q 188 124 260 52" fill="none" stroke="#34D399" strokeWidth="2.8" />
              <circle cx="202" cy="72" r="4.5" fill="#38BDF8" />
              <circle cx="239" cy="72" r="4.5" fill="#34D399" />
              <text x="195" y="180" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace">T_b°={solvent.Tb_K.toFixed(1)}K</text>
              <text x="268" y="180" textAnchor="middle" fill="#34D399" fontSize="9" fontFamily="monospace">T_b={tbSolK.toFixed(2)}K</text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 font-mono">
            <div className="grid grid-cols-2 gap-3 font-sans">
              <div>
                <div className="flex justify-between mb-1"><span>Molality m (mol/kg)</span><span className="font-mono text-amber-300 font-bold">{molality.toFixed(2)}</span></div>
                <input type="range" min={0} max={3.0} step={0.1} value={molality} onChange={(e) => setMolality(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>van’t Hoff i</span><span className="font-mono text-cyan-300 font-bold">{iFactor.toFixed(1)}</span></div>
                <input type="range" min={0.5} max={3.0} step={0.5} value={iFactor} onChange={(e) => setIFactor(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#060916] border border-white/10 space-y-1.5">
              <div>Solvent K_b: <strong className="text-cyan-300">{solvent.Kb_K_kg_mol} K·kg/mol</strong></div>
              <div>Elevation ΔT_b = i K_b m: <strong className="text-amber-300 text-base">+{deltaTb.toFixed(3)} K</strong></div>
              <div>Solution Boiling Point: <strong className="text-emerald-300">{tbSolK.toFixed(3)} K ({(tbSolK - 273.15).toFixed(2)} °C)</strong></div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · <InlineMath math="K_b" /> Symbol Context:</strong>{' '}
          In Equilibrium, <InlineMath math="K_b" /> denotes base ionization constant; here in Solutions,{' '}
          <InlineMath math="K_b" /> is the <strong className="text-white">ebullioscopic constant</strong> (<InlineMath math="\text{K kg mol}^{-1}" />),
          which depends purely on the solvent!
        </p>
      </div>
    </div>
  );
};
