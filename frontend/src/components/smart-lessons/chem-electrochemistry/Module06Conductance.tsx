import React, { useState } from 'react';
import { Activity, Cpu } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { computeCellConstant, computeConductivityMetrics } from './chemElectrochemistryEngine';

export const Module06Conductance: React.FC = () => {
  const [lengthCm, setLengthCm] = useState<number>(2.0);
  const [areaCm2, setAreaCm2] = useState<number>(4.0);
  const [resistanceOhm, setResistanceOhm] = useState<number>(500);

  const cellConst = computeCellConstant(lengthCm, areaCm2);
  const metrics = computeConductivityMetrics({
    R_ohm: resistanceOhm,
    cellConstant_cm_inv: cellConst.K_cell_cm_inv,
  });

  return (
    <div className="space-y-6">
      {/* Metallic vs Electrolytic Conduction */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          6.1 Metallic vs Electrolytic Conduction &amp; Fundamental Electrical Quantities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              Electronic (Metallic) Conduction
            </div>
            <ul className="text-[13.5px] text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li>Charge carried by delocalised valence electrons; zero mass transport.</li>
              <li>Resistance <strong className="text-white">increases</strong> with temperature (more lattice kernel scattering).</li>
            </ul>
          </div>

          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.05] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-cyan-300">
              Electrolytic (Ionic) Conduction
            </div>
            <ul className="text-[13.5px] text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li>Charge carried by solvated cations &amp; anions moving through solvent.</li>
              <li>Conductance <strong className="text-white">increases</strong> with temperature (lower solvent viscosity &amp; higher ion dissociation/mobility).</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`R = \rho\frac{l}{A} \implies G = \frac{1}{R} = \kappa\frac{A}{l} \implies \kappa = G\cdot G^* \quad \text{where } G^* = \frac{l}{A}`} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300 pt-1">
            <div className="bg-[#080C1F] rounded-lg p-2.5 border border-white/10">
              <strong className="text-white">Conductance <InlineMath math="G" />:</strong>{' '}
              <InlineMath math={String.raw`G = 1/R`} /> in Siemens (<InlineMath math={String.raw`\text{S} = \Omega^{-1}`} />).
            </div>
            <div className="bg-[#080C1F] rounded-lg p-2.5 border border-white/10">
              <strong className="text-white">Cell Constant <InlineMath math="G^*" />:</strong>{' '}
              <InlineMath math="l/A" /> in <InlineMath math={String.raw`\text{cm}^{-1}`} /> or <InlineMath math={String.raw`\text{m}^{-1}`} /> (<InlineMath math={String.raw`1\ \text{cm}^{-1} = 100\ \text{m}^{-1}`} />).
            </div>
            <div className="bg-[#080C1F] rounded-lg p-2.5 border border-white/10">
              <strong className="text-white">Conductivity <InlineMath math={String.raw`\kappa`} />:</strong>{' '}
              Conductance of <InlineMath math={String.raw`1\ \text{cm}^3`} /> (or <InlineMath math={String.raw`1\ \text{m}^3`} />) solution; <InlineMath math={String.raw`1\ \text{S cm}^{-1} = 100\ \text{S m}^{-1}`} />.
            </div>
          </div>
        </div>
      </section>

      {/* Why AC + Wheatstone Bridge */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-3">
        <div className="flex items-center gap-2 text-base font-bold text-white font-heading">
          <Cpu className="w-5 h-5 text-cyan-400" />
          6.2 Measuring Ionic Resistance: Why High-Frequency AC Is Mandatory
        </div>
        <p className="text-[14px] text-[#CBD5E1] leading-relaxed">
          Passing steady DC through an electrolyte causes <strong className="text-rose-300">electrolysis and concentration polarization</strong> at the electrodes, altering solution composition and introducing a counter-EMF. Instead, a conductivity cell is placed in one arm of a <strong className="text-white">Wheatstone bridge powered by an audio-frequency AC oscillator (550–5000 Hz)</strong> with platinised platinum electrodes, and <InlineMath math="G^*" /> is first calibrated using a reference <InlineMath math={String.raw`\text{KCl}`} /> solution of known <InlineMath math={String.raw`\kappa`} />.
        </p>
      </section>

      {/* Interactive Lab 06: Resistance & Conductivity Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Activity className="w-5 h-5 text-amber-400" />
            Resistance, Cell Constant &amp; Conductivity Lab
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Electrode Separation l</span>
              <span className="font-mono font-bold text-amber-300">{lengthCm.toFixed(2)} cm</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={6.0}
              step={0.1}
              value={lengthCm}
              onChange={(e) => setLengthCm(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Electrode Area A</span>
              <span className="font-mono font-bold text-cyan-300">{areaCm2.toFixed(2)} cm²</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={8.0}
              step={0.1}
              value={areaCm2}
              onChange={(e) => setAreaCm2(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Measured Resistance R</span>
              <span className="font-mono font-bold text-emerald-300">{resistanceOhm} Ω</span>
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={10}
              value={resistanceOhm}
              onChange={(e) => setResistanceOhm(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <div className="text-slate-400 font-mono">Cell Constant G*</div>
            <div className="text-lg font-bold font-mono text-amber-300 mt-1">
              {cellConst.K_cell_cm_inv.toFixed(3)} cm⁻¹
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              = {cellConst.K_cell_m_inv.toFixed(1)} m⁻¹
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <div className="text-slate-400 font-mono">Conductance G = 1/R</div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {metrics.G_S.toFixed(5)} S
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              = {metrics.G_mS.toFixed(2)} mS
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-3.5">
            <div className="text-cyan-300 font-mono">Conductivity κ (cgs)</div>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-1">
              {metrics.kappa_S_cm.toExponential(3)} S/cm
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              = {metrics.kappa_S_cm.toFixed(5)} S cm⁻¹
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5">
            <div className="text-emerald-300 font-mono">Conductivity κ (SI)</div>
            <div className="text-lg font-bold font-mono text-emerald-300 mt-1">
              {metrics.kappa_S_m.toFixed(4)} S m⁻¹
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              1 S/cm = 100 S/m
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
