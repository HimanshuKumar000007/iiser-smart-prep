import React, { useState } from 'react';
import { Sliders, Droplets, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeHenrysLawMoleFraction } from './chemSolutionsEngine';

export const Module03SolubilityHenry: React.FC = () => {
  const [mode, setMode] = useState<'gas' | 'solid'>('gas');
  const [pBar, setPBar] = useState<number>(2.0);
  const [khBar, setKhBar] = useState<number>(1000);
  const [tempC, setTempC] = useState<number>(25);
  const [soluteAddedG, setSoluteAddedG] = useState<number>(35);

  const xGas = computeHenrysLawMoleFraction(pBar, khBar);
  // Illustrative KNO3 solubility in g / 100 g water: ~13 + 0.025*T^2 approx
  const kno3LimitG = 14 + 0.65 * tempC + 0.012 * tempC * tempC;
  const solidState =
    soluteAddedG < kno3LimitG - 0.5
      ? 'Unsaturated'
      : Math.abs(soluteAddedG - kno3LimitG) <= 0.5
      ? 'Saturated Equilibrium'
      : 'Saturated + Undissolved Excess Solid';

  // Plot Henry's Law linear p vs x up to p=5 bar
  const xMax = 5 / khBar;
  const mapX = (x: number) => 42 + (x / xMax) * 280;
  const mapY = (p: number) => 162 - (p / 5) * 130;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Droplets className="w-4 h-4" />
          3.1 Solid Dissolution &amp; Henry’s Law for Gas Solubility (<InlineMath math="p = K_H x" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          <strong className="text-white">Equilibrium solubility</strong> is the maximum solute concentration in a
          solvent at fixed <InlineMath math="T, P" /> where dissolution and crystallization rates balance. For
          most gases dissolving exothermically in water (<InlineMath math="\Delta_{\text{sol}}H < 0" />), rising
          temperature reduces solubility. At fixed temperature in the dilute linear regime,{' '}
          <strong className="text-cyan-300">Henry’s law</strong> gives:
        </p>
        <BlockMath math={String.raw`p = K_H\,x \implies x = \frac{p}{K_H}`} />
        <p className="text-xs text-slate-300 leading-relaxed">
          Under this IUPAC/NCERT partial-pressure convention (<InlineMath math="K_H" /> in pressure units), a
          larger <InlineMath math="K_H" /> corresponds to <em>lower</em> gas solubility at the same pressure!
        </p>
      </section>

      {/* Lab 03: Solubility & Henry's Law Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 03 · Solubility &amp; Henry’s Law Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Explore Gas Partial-Pressure Solubility vs Temperature-Dependent Solid Saturation
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['gas', 'solid'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {m === 'gas' ? 'Gas (Henry’s Law)' : 'Solid Saturation'}
              </button>
            ))}
          </div>
        </div>

        {mode === 'gas' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
              <div className="text-[11px] font-mono text-slate-300 mb-1">
                Linear Henry’s Law Plot: p (bar) vs Mole Fraction x (Slope = K_H)
              </div>
              <svg viewBox="0 0 340 190" className="w-full h-auto">
                <line x1="42" y1="24" x2="42" y2="162" stroke="#64748B" strokeWidth="1.5" />
                <line x1="42" y1="162" x2="322" y2="162" stroke="#64748B" strokeWidth="1.5" />
                <line x1={mapX(0)} y1={mapY(0)} x2={mapX(xMax)} y2={mapY(5)} stroke="#38BDF8" strokeWidth="3" />
                <circle cx={mapX(xGas)} cy={mapY(pBar)} r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                <text x="200" y="179" fill="#94A3B8" fontSize="9" fontFamily="monospace">Mole fraction x_gas →</text>
              </svg>
            </div>
            <div className="lg:col-span-6 space-y-3 font-mono">
              <div>
                <div className="flex justify-between mb-1 font-sans"><span>Gas Partial Pressure p (bar)</span><span className="font-mono text-amber-300 font-bold">{pBar.toFixed(1)} bar</span></div>
                <input type="range" min={0.5} max={5.0} step={0.5} value={pBar} onChange={(e) => setPBar(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1 font-sans"><span>Henry Constant K_H (bar)</span><span className="font-mono text-cyan-300 font-bold">{khBar} bar</span></div>
                <input type="range" min={500} max={5000} step={500} value={khBar} onChange={(e) => setKhBar(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10 space-y-1">
                <div>x = p / K_H = <strong className="text-emerald-300 text-base">{xGas.toExponential(3)}</strong></div>
                <div className="text-[11px] text-slate-400">Doubling p doubles dissolved x at fixed T.</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-3 font-sans">
              <div>
                <div className="flex justify-between mb-1"><span>Temperature T (°C)</span><span className="font-mono text-amber-300 font-bold">{tempC} °C</span></div>
                <input type="range" min={0} max={80} step={5} value={tempC} onChange={(e) => setTempC(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>KNO₃ Added per 100 g Water</span><span className="font-mono text-cyan-300 font-bold">{soluteAddedG} g</span></div>
                <input type="range" min={10} max={140} step={5} value={soluteAddedG} onChange={(e) => setSoluteAddedG(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-1.5">
              <div>Equilibrium Limit ({tempC} °C): <strong className="text-amber-300">{kno3LimitG.toFixed(1)} g / 100 g H₂O</strong></div>
              <div>Dissolved Amount: <strong className="text-emerald-300">{Math.min(soluteAddedG, kno3LimitG).toFixed(1)} g</strong></div>
              <div>Excess Crystallized: <strong className="text-cyan-300">{Math.max(0, soluteAddedG - kno3LimitG).toFixed(1)} g</strong></div>
              <div className="text-white font-bold pt-1 border-t border-white/10">{solidState}</div>
            </div>
          </div>
        )}
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Reactive Gases Violate Simple Henry’s Law:</strong>{' '}
          Gases such as <InlineMath math="\text{NH}_3(g)" /> or <InlineMath math="\text{HCl}(g)" /> ionize or
          protonate strongly in water, giving far higher apparent solubility than <InlineMath math="p/K_H" /> predicts.
        </p>
      </div>
    </div>
  );
};
