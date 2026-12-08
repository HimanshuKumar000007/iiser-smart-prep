import React, { useMemo, useState } from 'react';
import { ThermometerSun, Activity, Scale } from 'lucide-react';
import {
  computeWaterVapourPressure,
  computeHenrysLawMoleFraction,
  computeDynamicReversibleTrajectory,
  computeKpFromKc,
  manipulateEquilibriumConstant,
  solveIceExtent,
  computeGasDissociationAlpha,
  evaluatePressureShiftQ,
  computeVantHoffK2,
  computeReactionQuotient,
  computeDeltaG0FromK,
  computeReactionGibbsFromQK,
} from '../../../chemEqEngine';
import { useCh8LabStyles } from './labTheme';

// 1. Physical Vapour Pressure & Henry Gas Dissolution Lab
export const PhysicalVapourHenryLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [tempC, setTempC] = useState<number>(25);
  const [pressBar, setPressBar] = useState<number>(2.0);
  const [gasIdx, setGasIdx] = useState<number>(0);

  const gases = [
    { name: 'CO₂ (298 K soda)', KH: 1670 },
    { name: 'O₂ (298 K)', KH: 44000 },
    { name: 'N₂ (298 K)', KH: 86800 },
    { name: 'He (298 K deep sea)', KH: 145000 },
  ];

  const vp = useMemo(() => computeWaterVapourPressure(tempC), [tempC]);
  const gas = gases[gasIdx];
  const xGas = useMemo(() => computeHenrysLawMoleFraction(pressBar, gas.KH), [pressBar, gas.KH]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <ThermometerSun className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Physical Equilibria Lab: H₂O Vapour Pressure &amp; Henry’s Gas Solubility
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-bold">
          {vp.boilsAt1Atm ? 'Boiling P ≥ 1 atm!' : 'Below Boiling Point'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-3 space-y-2`}>
          <div className="flex justify-between font-semibold">
            <span>Water Temperature T</span>
            <span className="font-mono text-amber-500">{tempC} °C ({(tempC + 273.15).toFixed(1)} K)</span>
          </div>
          <input
            type="range"
            min={0}
            max={110}
            step={1}
            value={tempC}
            onChange={(e) => setTempC(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
          <div className="grid grid-cols-2 gap-2 font-mono">
            <div>P_vap: <strong>{vp.P_mmHg.toFixed(1)} mmHg</strong></div>
            <div>P_vap: <strong>{vp.P_bar.toFixed(3)} bar</strong></div>
          </div>
        </div>

        <div className={`${s.inset} p-3 space-y-2`}>
          <div className="flex flex-wrap gap-1">
            {gases.map((g, i) => (
              <button
                key={g.name}
                type="button"
                onClick={() => setGasIdx(i)}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  i === gasIdx ? 'bg-emerald-500 text-slate-950 font-bold' : s.btnNeutral
                }`}
              >
                {g.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <div className="flex justify-between font-semibold">
            <span>Gas Pressure P ({gas.name.split(' ')[0]})</span>
            <span className="font-mono text-emerald-500">{pressBar.toFixed(1)} bar</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={10}
            step={0.5}
            value={pressBar}
            onChange={(e) => setPressBar(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
          <div className="font-mono text-[11px]">
            K_H = {gas.KH} bar → x_dissolved = <strong>{xGas.toExponential(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Dynamic Reversible Kinetics + Kc/Kp & Algebra Explorer
export const DynamicKcKpAlgebraLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [kf, setKf] = useState<number>(0.8);
  const [kr, setKr] = useState<number>(0.2);
  const [deltaN, setDeltaN] = useState<number>(-2);
  const [tempK, setTempK] = useState<number>(500);

  const traj = useMemo(() => computeDynamicReversibleTrajectory(1.0, 0.0, kf, kr, 6, 30), [kf, kr]);
  const kp = useMemo(() => computeKpFromKc(traj.K_eq, deltaN, tempK), [traj.K_eq, deltaN, tempK]);
  const kRev = manipulateEquilibriumConstant(traj.K_eq, 'reverse');
  const kDouble = manipulateEquilibriumConstant(traj.K_eq, 'scale', 2);

  const ptsA = traj.points.map((pt) => `${(24 + (pt.t / 6) * 272).toFixed(1)},${(86 - pt.A * 70).toFixed(1)}`).join(' ');
  const ptsB = traj.points.map((pt) => `${(24 + (pt.t / 6) * 272).toFixed(1)},${(86 - pt.B * 70).toFixed(1)}`).join(' ');

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Dynamic Rate Balance (A ⇌ B) &amp; K_c / K_p Algebra Studio
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold">
          K_c = k_f/k_r = {traj.K_eq.toFixed(2)}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-2.5 space-y-2`}>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1 block">
              <span className="font-semibold">k_f = {kf.toFixed(1)} s⁻¹</span>
              <input type="range" min={0.2} max={1.6} step={0.1} value={kf} onChange={(e) => setKf(Number(e.target.value))} className="w-full accent-cyan-500" />
            </label>
            <label className="space-y-1 block">
              <span className="font-semibold">k_r = {kr.toFixed(1)} s⁻¹</span>
              <input type="range" min={0.1} max={1.2} step={0.1} value={kr} onChange={(e) => setKr(Number(e.target.value))} className="w-full accent-rose-500" />
            </label>
          </div>
          <svg viewBox="0 0 320 98" className="w-full h-auto block" role="img" aria-label="Dynamic trajectory plot">
            <rect x="0" y="0" width="320" height="98" rx="8" fill={s.svgBg} />
            <line x1="24" y1="86" x2="296" y2="86" stroke={s.textMuted} strokeOpacity="0.4" />
            <polyline points={ptsA} fill="none" stroke="#f97316" strokeWidth="2.2" />
            <polyline points={ptsB} fill="none" stroke="#10b981" strokeWidth="2.2" />
            <text x="32" y="16" fontSize="9.5" fill="#f97316">[A]_eq = {traj.A_eq.toFixed(2)} M</text>
            <text x="170" y="16" fontSize="9.5" fill="#10b981">[B]_eq = {traj.B_eq.toFixed(2)} M</text>
          </svg>
        </div>

        <div className={`${s.inset} p-3 space-y-2 font-mono`}>
          <div className="flex flex-wrap gap-1.5 items-center">
            <span>Δn_g:</span>
            {[-2, -1, 0, 1, 2].map((dn) => (
              <button
                key={dn}
                type="button"
                onClick={() => setDeltaN(dn)}
                className={`px-2 py-0.5 rounded text-xs font-bold ${
                  deltaN === dn ? 'bg-amber-500 text-slate-950' : s.btnNeutral
                }`}
              >
                {dn >= 0 ? `+${dn}` : dn}
              </button>
            ))}
          </div>
          <label className="block space-y-1">
            <span>T = {tempK} K</span>
            <input type="range" min={300} max={900} step={50} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full accent-amber-500" />
          </label>
          <div className="space-y-1 text-[11.5px]">
            <div>K_p = K_c(0.08314·T)^Δn_g = <strong className="text-cyan-500">{kp.toExponential(3)}</strong></div>
            <div>Reversed (B ⇌ A) K = <strong>{kRev.toFixed(3)}</strong></div>
            <div>Doubled (2A ⇌ 2B) K = <strong>{kDouble.toFixed(2)}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. ICE Extent, ΔG = RT ln(Q/K) & Le Chatelier Stress Simulator
export const IceGibbsLeChatelierLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [kRef, setKRef] = useState<number>(4.0);
  const [deltaH, setDeltaH] = useState<number>(57); // +57 kJ N2O4 -> 2NO2 (endothermic)
  const [tempK, setTempK] = useState<number>(298);
  const [compFactor, setCompFactor] = useState<number>(1.0);
  const [inertMode, setInertMode] = useState<'none' | 'constV' | 'constP'>('none');

  const vh = useMemo(() => computeVantHoffK2(kRef, deltaH, 298, tempK), [kRef, deltaH, tempK]);
  const effectiveK = vh.K2 ?? kRef;

  const ice = useMemo(
    () =>
      solveIceExtent(
        [
          { formula: 'N2O4', phase: 'g', stoichSigned: -1, initialConc: 1.0 },
          { formula: 'NO2', phase: 'g', stoichSigned: 2, initialConc: 0.0 },
        ],
        effectiveK
      ),
    [effectiveK]
  );

  // Instantaneous perturbation effect on N2O4(g) <=> 2NO2(g), deltaN_g = +1
  const effComp = inertMode === 'constP' ? 0.5 : compFactor;
  const shift = useMemo(() => evaluatePressureShiftQ(effectiveK, effComp, 1), [effectiveK, effComp]);
  const qFinal = inertMode === 'constV' ? effectiveK : shift.Q_new;
  const deltaG0 = useMemo(() => computeDeltaG0FromK(effectiveK, tempK), [effectiveK, tempK]);
  const gibbs = useMemo(() => computeReactionGibbsFromQK(deltaG0, qFinal, tempK), [deltaG0, qFinal, tempK]);
  const alpha = useMemo(() => computeGasDissociationAlpha(effectiveK, effComp), [effectiveK, effComp]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            ICE Extent, Q vs K (ΔG) &amp; Le Chatelier Simulator (N₂O₄(g) ⇌ 2 NO₂(g), Δn_g = +1)
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 font-bold">
          α_eq ≈ {(alpha * 100).toFixed(1)}%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-3 space-y-2`}>
          <label className="block space-y-1">
            <span>Temperature T = <strong>{tempK} K</strong> (ΔH = +{deltaH} kJ/mol)</span>
            <input type="range" min={250} max={420} step={5} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full accent-amber-500" />
          </label>
          <div className="flex gap-1.5 flex-wrap">
            <button type="button" onClick={() => setDeltaH(57)} className={`px-2 py-1 rounded font-semibold ${deltaH > 0 ? 'bg-amber-500 text-slate-950' : s.btnNeutral}`}>
              Endo (+57 kJ)
            </button>
            <button type="button" onClick={() => setDeltaH(-57)} className={`px-2 py-1 rounded font-semibold ${deltaH < 0 ? 'bg-cyan-500 text-slate-950' : s.btnNeutral}`}>
              Exo (−57 kJ)
            </button>
            <button type="button" onClick={() => setKRef((v) => (v === 4.0 ? 0.25 : 4.0))} className={`px-2 py-1 rounded font-semibold ${s.btnNeutral}`}>
              K_298 = {kRef}
            </button>
          </div>
          <div className="font-mono text-[11px]">
            K(T) = <strong>{effectiveK.toExponential(2)}</strong> · [N₂O₄]_eq = <strong>{ice.equilibriumConc.N2O4.toFixed(3)}</strong> · [NO₂]_eq = <strong>{ice.equilibriumConc.NO2.toFixed(3)}</strong>
          </div>
        </div>

        <div className={`${s.inset} p-3 space-y-2`}>
          <div className="flex flex-wrap gap-1.5">
            {[
              { l: 'Compress 2× (P↑)', fn: () => { setInertMode('none'); setCompFactor(2.0); }, active: inertMode === 'none' && compFactor === 2.0 },
              { l: 'Dilute 0.5× (V↑)', fn: () => { setInertMode('none'); setCompFactor(0.5); }, active: inertMode === 'none' && compFactor === 0.5 },
              { l: 'Inert @ Const V', fn: () => { setInertMode('constV'); setCompFactor(1.0); }, active: inertMode === 'constV' },
              { l: 'Inert @ Const P', fn: () => { setInertMode('constP'); setCompFactor(1.0); }, active: inertMode === 'constP' },
            ].map((b) => (
              <button
                key={b.l}
                type="button"
                onClick={b.fn}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${b.active ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral}`}
              >
                {b.l}
              </button>
            ))}
          </div>
          <div className="font-mono space-y-1 text-[11.5px]">
            <div>Q_new = <strong>{qFinal.toExponential(2)}</strong> vs K = <strong>{effectiveK.toExponential(2)}</strong></div>
            <div>Δ_r G_inst = <strong>{gibbs.deltaG_kJ_mol.toFixed(2)} kJ/mol</strong></div>
            <div className="text-emerald-500 font-bold">
              Response: {inertMode === 'constV' ? 'ZERO SHIFT (Constant V inert gas)' : Math.abs(qFinal - effectiveK) < 1e-6 ? 'At Equilibrium (Q = K)' : qFinal < effectiveK ? 'Shifts FORWARD → (forms NO₂)' : 'Shifts REVERSE ← (forms N₂O₄)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Re-export computeReactionQuotient usage verification placeholder for tree-shaking cleanliness if needed
void computeReactionQuotient;
