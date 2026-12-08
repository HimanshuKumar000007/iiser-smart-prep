import React, { useMemo, useState } from 'react';
import { Droplets, FlaskConical, Layers } from 'lucide-react';
import {
  VALIDATED_KW_TABLE,
  computeStrongAcidPH,
  computeStrongBasePH,
  computeWeakAcidPH,
  computeDiproticFractions,
  computeSaltHydrolysisPH,
  SaltClass,
} from '../../../chemEqEngine';
import { useCh8LabStyles } from './labTheme';

// 4. Water Autoionization Kw(T) & Acid-Base Concept Explorer
export const WaterKwAcidBaseExplorer: React.FC = () => {
  const s = useCh8LabStyles();
  const [rowIdx, setRowIdx] = useState<number>(2); // 25 C default
  const row = VALIDATED_KW_TABLE[rowIdx] ?? VALIDATED_KW_TABLE[2];

  const [probeC, setProbeC] = useState<number>(1e-7);
  const strongH = useMemo(() => computeStrongAcidPH(probeC, row.Kw), [probeC, row.Kw]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Water Autoionization K_w(T) Thermometer: Why Neutral pH ≠ 7 Outside 25 °C
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-bold">
          Neutral pH({row.tempC} °C) = {row.neutralPH.toFixed(2)}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {VALIDATED_KW_TABLE.map((entry, idx) => (
          <button
            key={entry.tempC}
            type="button"
            onClick={() => setRowIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              idx === rowIdx ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {entry.tempC} °C
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2`}>K_w: <strong>{row.Kw.toExponential(2)}</strong></div>
        <div className={`${s.inset} p-2`}>pK_w: <strong>{row.pKw.toFixed(2)}</strong></div>
        <div className={`${s.inset} p-2`}>Neutral [H⁺]: <strong>{Math.sqrt(row.Kw).toExponential(2)} M</strong></div>
        <div className={`${s.inset} p-2`}>Condition: <strong className="text-emerald-500">[H⁺] = [OH⁻]</strong></div>
      </div>

      <div className={`${s.inset} p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono`}>
        <div className="flex flex-wrap items-center gap-1.5">
          <span>Add Strong HCl C =</span>
          {[0, 1e-8, 1e-7, 1e-6].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setProbeC(c)}
              className={`px-2 py-0.5 rounded ${probeC === c ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral}`}
            >
              {c === 0 ? 'Pure H₂O' : `${c.toExponential(0)} M`}
            </button>
          ))}
        </div>
        <span>pH @ {row.tempC} °C = <strong className="text-cyan-500">{strongH.pH.toFixed(3)}</strong> (pOH = {strongH.pOH.toFixed(3)})</span>
      </div>
    </div>
  );
};

// 5. Ultra-Dilute Strong Acid, Weak Acid Quadratic & Diprotic Speciation Lab
export const WeakUltraDilutePHLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [logC, setLogC] = useState<number>(-1); // C = 10^logC
  const [acidIdx, setAcidIdx] = useState<number>(1);
  const [diproticPH, setDiproticPH] = useState<number>(6.0);

  const presets = [
    { name: 'HCl (Strong)', strong: true, Ka: 1e6 },
    { name: 'CH₃COOH (1.8×10⁻⁵)', strong: false, Ka: 1.8e-5 },
    { name: 'HF (6.8×10⁻⁴)', strong: false, Ka: 6.8e-4 },
    { name: 'HCN (4.9×10⁻¹⁰)', strong: false, Ka: 4.9e-10 },
  ];

  const C = Math.pow(10, logC);
  const chosen = presets[acidIdx];
  const strongRes = useMemo(() => computeStrongAcidPH(C), [C]);
  const strongBaseRes = useMemo(() => computeStrongBasePH(C), [C]);
  const weakRes = useMemo(() => computeWeakAcidPH(C, chosen.Ka), [C, chosen.Ka]);
  const frac = useMemo(() => computeDiproticFractions(diproticPH, 6.37, 10.33), [diproticPH]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Ostwald Dilution, 5% Approximation Trap &amp; Exact Charge Balance Lab
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 font-bold">
          C = 10^({logC}) = {C.toExponential(0)} M
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {presets.map((p, idx) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setAcidIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              idx === acidIdx ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <label className="block text-xs space-y-1">
        <span>Log₁₀ Concentration ({logC} → from 0.1 M concentrated to 10⁻⁹ M ultra-dilute)</span>
        <input type="range" min={-9} max={-1} step={1} value={logC} onChange={(e) => setLogC(Number(e.target.value))} className="w-full accent-amber-500" />
      </label>

      {chosen.strong ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
          <div className={`${s.inset} p-2.5`}>Naive −log C: <strong className={-logC >= 7 ? 'text-rose-500' : ''}>{-logC.toFixed(2)}</strong></div>
          <div className={`${s.inset} p-2.5`}>Exact HCl pH (with K_w): <strong className="text-emerald-500">{strongRes.pH.toFixed(3)}</strong></div>
          <div className={`${s.inset} p-2.5`}>Symm NaOH @ C pH: <strong className="text-cyan-500">{strongBaseRes.pH.toFixed(3)}</strong></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
          <div className={`${s.inset} p-2`}>Approx √(Ka·C): <strong>{weakRes.approxPH.toFixed(2)}</strong></div>
          <div className={`${s.inset} p-2`}>Exact Quadratic: <strong>{weakRes.exactQuadPH.toFixed(2)}</strong></div>
          <div className={`${s.inset} p-2`}>Exact w/ Water: <strong className="text-emerald-500">{weakRes.exactWithWaterPH.toFixed(2)}</strong></div>
          <div className={`${s.inset} p-2`}>α = {weakRes.alphaPct.toFixed(1)}% ({weakRes.fivePercentValid ? '≤5% OK' : '>5% Use Quad!'})</div>
        </div>
      )}

      <div className={`${s.inset} p-2.5 space-y-1.5 text-xs font-mono`}>
        <div className="flex justify-between">
          <span>CO₂/H₂CO₃ Speciation (pKₐ₁ = 6.37, pKₐ₂ = 10.33) at pH = {diproticPH.toFixed(1)}</span>
          <span>α₀(H₂CO₃): {(frac.alpha0 * 100).toFixed(0)}% · α₁(HCO₃⁻): {(frac.alpha1 * 100).toFixed(0)}% · α₂(CO₃²⁻): {(frac.alpha2 * 100).toFixed(0)}%</span>
        </div>
        <input type="range" min={2} max={12} step={0.2} value={diproticPH} onChange={(e) => setDiproticPH(Number(e.target.value))} className="w-full accent-cyan-500" />
      </div>
    </div>
  );
};

// 6. Four-Class + Amphiprotic Salt Hydrolysis Studio
export const SaltHydrolysisStudio: React.FC = () => {
  const s = useCh8LabStyles();
  const [saltIdx, setSaltIdx] = useState<number>(3);
  const [concM, setConcM] = useState<number>(0.1);

  const salts: Array<{ label: string; saltClass: SaltClass; Ka?: number; Kb?: number; Ka2?: number; note: string }> = [
    { label: 'NaCl (SASB)', saltClass: 'SASB', note: 'No hydrolysis -> strictly pH 7.00' },
    { label: 'CH₃COONa (WASB)', saltClass: 'WASB', Ka: 1.8e-5, note: 'Acetate hydrolyses water -> BASIC' },
    { label: 'NH₄Cl (SAWB)', saltClass: 'SAWB', Kb: 1.8e-5, note: 'Ammonium donates H⁺ -> ACIDIC' },
    { label: 'CH₃COONH₄ (WAWB)', saltClass: 'WAWB', Ka: 1.8e-5, Kb: 1.8e-5, note: 'Equal Ka = Kb -> C-independent pH 7.00!' },
    { label: 'NH₄CN (WAWB, Kb>Ka)', saltClass: 'WAWB', Ka: 4.9e-10, Kb: 1.8e-5, note: 'pKb(NH₃)=4.74 < pKa(HCN)=9.31 -> BASIC (~9.28)' },
    { label: 'NaHCO₃ (Amphiprotic)', saltClass: 'AMPHIPROTIC', Ka: 4.3e-7, Ka2: 4.7e-11, note: 'pH ≈ ½(pKa1 + pKa2) ≈ 8.35' },
  ];

  const chosen = salts[saltIdx];
  const res = useMemo(
    () =>
      computeSaltHydrolysisPH({
        saltClass: chosen.saltClass,
        C_M: concM,
        Ka: chosen.Ka,
        Kb: chosen.Kb,
        Ka2: chosen.Ka2,
      }),
    [chosen, concM]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Salt Hydrolysis Studio: SASB, WASB, SAWB, WAWB &amp; Amphiprotic pH
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold">
          pH = {res.pH.toFixed(2)} ({res.classification.toUpperCase()})
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {salts.map((st, idx) => (
          <button
            key={st.label}
            type="button"
            onClick={() => setSaltIdx(idx)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
              idx === saltIdx ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2.5 space-y-1`}>
          <div className="flex justify-between">
            <span>Concentration C</span>
            <strong>{concM.toFixed(2)} M</strong>
          </div>
          <input type="range" min={0.01} max={1.0} step={0.05} value={concM} onChange={(e) => setConcM(Number(e.target.value))} className="w-full accent-cyan-500" />
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div>K_h: <strong>{res.Kh ? res.Kh.toExponential(2) : 'N/A (0)'}</strong></div>
          <div>Hydrolysis h_f: <strong>{res.degreeHydrolysisPct !== null ? `${res.degreeHydrolysisPct.toFixed(3)}%` : 'Amphiprotic'}</strong></div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="font-semibold text-amber-500">{res.equation}</div>
          <div className="opacity-80 mt-0.5">{chosen.note}</div>
        </div>
      </div>
    </div>
  );
};
