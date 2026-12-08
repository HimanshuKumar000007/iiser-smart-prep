import React, { useMemo, useState } from 'react';
import { ShieldCheck, LineChart, Filter, Beaker } from 'lucide-react';
import {
  computeBufferState,
  computeStrongAcidPH,
  computeStrongBasePH,
  computePureWaterMolarSolubility,
  computeCommonIonSolubility,
  predictSymmetricABPrecipitation,
  computeHydroxideThresholdPH,
  SPARINGLY_SOLUBLE_SALTS_BENCHMARKS,
  INDICATOR_PH_RANGES,
} from '../../../chemEqEngine';
import { useCh8LabStyles } from './labTheme';

// 7. Buffer Henderson-Hasselbalch, Van Slyke Capacity & Exhaustion Simulator
export const BufferHendersonCapacityLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [mode, setMode] = useState<'acidic' | 'basic'>('acidic');
  const [nWeak, setNWeak] = useState<number>(0.2);
  const [nConj, setNConj] = useState<number>(0.2);
  const [addedOH, setAddedOH] = useState<number>(0.02);

  const pK = 4.74; // CH3COOH pKa or NH3 pKb
  const buf = useMemo(
    () =>
      computeBufferState({
        mode,
        nWeak_mol: nWeak,
        nConj_mol: nConj,
        pK,
        volume_L: 1.0,
        addedStrongBase_mol: Math.max(0, addedOH),
        addedStrongAcid_mol: Math.max(0, -addedOH),
      }),
    [mode, nWeak, nConj, addedOH]
  );

  const pureWaterPH =
    Math.abs(addedOH) < 1e-6
      ? 7.0
      : addedOH > 0
      ? computeStrongBasePH(addedOH).pH
      : computeStrongAcidPH(-addedOH).pH;

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Buffer Action, Capacity β &amp; Exhaustion Lab (1.0 L Solution)
          </h4>
        </div>
        <span className={`font-mono text-xs px-2 py-0.5 rounded font-bold ${buf.exhausted ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
          {buf.exhausted ? 'BUFFER EXHAUSTED!' : `Active Buffer · β = ${buf.bufferCapacityBeta.toFixed(3)}`}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setMode('acidic')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${mode === 'acidic' ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral}`}>
          Acidic: CH₃COOH / CH₃COO⁻ (pKa 4.74)
        </button>
        <button type="button" onClick={() => setMode('basic')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${mode === 'basic' ? 'bg-emerald-500 text-slate-950 font-bold' : s.btnNeutral}`}>
          Basic: NH₃ / NH₄⁺ (pKb 4.74)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <label className={`${s.inset} p-2.5 block space-y-1`}>
          <span>Weak Partner: <strong>{nWeak.toFixed(2)} mol</strong></span>
          <input type="range" min={0.05} max={0.5} step={0.05} value={nWeak} onChange={(e) => setNWeak(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 block space-y-1`}>
          <span>Conjugate Salt: <strong>{nConj.toFixed(2)} mol</strong></span>
          <input type="range" min={0.05} max={0.5} step={0.05} value={nConj} onChange={(e) => setNConj(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2.5 block space-y-1`}>
          <span>Strong Acid/Base Add: <strong>{addedOH >= 0 ? `+${addedOH.toFixed(2)} OH⁻` : `${(-addedOH).toFixed(2)} H⁺`} mol</strong></span>
          <input type="range" min={-0.3} max={0.3} step={0.02} value={addedOH} onChange={(e) => setAddedOH(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2.5`}>Buffer Final pH: <strong className="text-emerald-500">{buf.pH.toFixed(2)}</strong></div>
        <div className={`${s.inset} p-2.5`}>Same Add in Pure Water: <strong className="text-rose-400">{pureWaterPH.toFixed(2)}</strong></div>
        <div className={`${s.inset} p-2.5`}>Remaining Ratio: <strong>{buf.remainingConj_mol.toFixed(2)} / {buf.remainingWeak_mol.toFixed(2)}</strong></div>
      </div>
    </div>
  );
};

// 8. Acid-Base Titration Curve & Indicator Matcher Lab
export const TitrationCurveIndicatorLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [titrationType, setTitrationType] = useState<'SASB' | 'WASB'>('WASB');
  const [fracEquiv, setFracEquiv] = useState<number>(0.5);

  const currentPH = useMemo(() => {
    const V_a = 0.05;
    const C = 0.1;
    const V_b = fracEquiv * V_a;
    const nA = C * V_a;
    const nB = C * V_b;
    const Vtot = V_a + V_b;
    if (titrationType === 'SASB') {
      if (Math.abs(nA - nB) < 1e-8) return 7.0;
      if (nA > nB) return computeStrongAcidPH((nA - nB) / Vtot).pH;
      return computeStrongBasePH((nB - nA) / Vtot).pH;
    }
    if (fracEquiv === 0) return 2.87;
    if (fracEquiv < 0.995) {
      return computeBufferState({ mode: 'acidic', nWeak_mol: nA - nB, nConj_mol: nB, pK: 4.74, volume_L: Vtot }).pH;
    }
    if (Math.abs(fracEquiv - 1.0) <= 0.01) return 8.72;
    return computeStrongBasePH((nB - nA) / Vtot).pH;
  }, [titrationType, fracEquiv]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <LineChart className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Titration Equivalence Curve &amp; Indicator Selection Lab (0.1 M + 0.1 M)
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-bold">
          V_base / V_eq = {fracEquiv.toFixed(2)} → pH = {currentPH.toFixed(2)}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setTitrationType('SASB')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${titrationType === 'SASB' ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral}`}>
          HCl + NaOH (SA–SB, Eq pH 7.0)
        </button>
        <button type="button" onClick={() => setTitrationType('WASB')} className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${titrationType === 'WASB' ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral}`}>
          CH₃COOH + NaOH (WA–SB, Eq pH 8.72)
        </button>
      </div>

      <label className="block text-xs space-y-1">
        <span>Titration Fraction V_base / V_eq (0.50 = Half-Equivalence Buffer Zone, 1.00 = Equivalence Point)</span>
        <input type="range" min={0} max={1.5} step={0.05} value={fracEquiv} onChange={(e) => setFracEquiv(Number(e.target.value))} className="w-full accent-amber-500" />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        {INDICATOR_PH_RANGES.map((ind) => {
          const validForWA = ind.indicator === 'Phenolphthalein';
          const suitable = titrationType === 'SASB' || validForWA;
          return (
            <div key={ind.indicator} className={`${s.inset} p-2.5 space-y-0.5`}>
              <div className="font-bold flex justify-between">
                <span>{ind.indicator}</span>
                <span className={suitable ? 'text-emerald-500' : 'text-rose-400'}>{suitable ? 'SUITABLE' : 'FAILS'}</span>
              </div>
              <div className="font-mono text-[11px]">Range pH {ind.range} ({ind.acidColour} → {ind.baseColour})</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 9. Ksp Stoichiometry & Common-Ion Solubility Suppression Lab
export const KspCommonIonLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [saltIdx, setSaltIdx] = useState<number>(2); // Ag2CrO4 default to showcase Ksp paradox!
  const [commonConc, setCommonConc] = useState<number>(0.01);

  const chosen = SPARINGLY_SOLUBLE_SALTS_BENCHMARKS[saltIdx] ?? SPARINGLY_SOLUBLE_SALTS_BENCHMARKS[0];
  const pure = useMemo(() => computePureWaterMolarSolubility(chosen.Ksp_298, chosen.m, chosen.n), [chosen]);
  const suppressed = useMemo(
    () => computeCommonIonSolubility(chosen.Ksp_298, commonConc, chosen.m, chosen.n),
    [chosen, commonConc]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            K_sp Molar Solubility Comparator &amp; Common-Ion Suppression Solver
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-violet-500/15 text-violet-400 font-bold">
          {chosen.salt} · {chosen.stoichLabel}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SPARINGLY_SOLUBLE_SALTS_BENCHMARKS.map((st, idx) => (
          <button
            key={st.salt}
            type="button"
            onClick={() => setSaltIdx(idx)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
              idx === saltIdx ? 'bg-violet-500 text-white font-bold' : s.btnNeutral
            }`}
          >
            {st.salt} ({st.stoichLabel.split(' ')[0]})
          </button>
        ))}
      </div>

      <label className="block text-xs space-y-1">
        <span>Added Common Anion Concentration: <strong>{commonConc.toFixed(3)} M</strong></span>
        <input type="range" min={0} max={0.1} step={0.005} value={commonConc} onChange={(e) => setCommonConc(Number(e.target.value))} className="w-full accent-violet-500" />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2.5`}>K_sp: <strong>{chosen.Ksp_298.toExponential(1)}</strong></div>
        <div className={`${s.inset} p-2.5`}>Pure H₂O s: <strong className="text-emerald-500">{pure.s_M.toExponential(2)} M</strong></div>
        <div className={`${s.inset} p-2.5`}>With Common Ion s: <strong className="text-cyan-500">{suppressed.s_exact_M.toExponential(2)} M</strong></div>
      </div>
      <p className="text-xs opacity-80">{chosen.note}</p>
    </div>
  );
};

// 10. Mixed Volume Precipitation (Qsp vs Ksp) & Selective Hydroxide Threshold Lab
export const PrecipitationQspSelectiveLab: React.FC = () => {
  const s = useCh8LabStyles();
  const [concAg, setConcAg] = useState<number>(2e-5);
  const [concCl, setConcCl] = useState<number>(2e-5);
  const [cMetal, setCMetal] = useState<number>(0.01);

  const ppt = useMemo(
    () =>
      predictSymmetricABPrecipitation({
        C_A: concAg,
        V_A_L: 0.5,
        C_B: concCl,
        V_B_L: 0.5,
        Ksp: 1.8e-10,
      }),
    [concAg, concCl]
  );

  const feThr = useMemo(() => computeHydroxideThresholdPH(2.8e-39, cMetal, 3), [cMetal]);
  const mgThr = useMemo(() => computeHydroxideThresholdPH(5.6e-12, cMetal, 2), [cMetal]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Beaker className="w-4 h-4 text-rose-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Equal-Volume Mixing Q_sp Test (AgCl, K_sp = 1.8×10⁻¹⁰) &amp; Selective Hydroxide pH
          </h4>
        </div>
        <span className={`font-mono text-xs px-2 py-0.5 rounded font-bold ${ppt.status === 'precipitate_favoured' ? 'bg-rose-500/20 text-rose-400' : 'bg-cyan-500/20 text-cyan-400'}`}>
          {ppt.status === 'precipitate_favoured' ? 'PRECIPITATES (Qsp > Ksp)' : 'NO PPT (Qsp ≤ Ksp)'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-3 space-y-2`}>
          <label className="block">
            Initial [Ag⁺] before mix: <strong>{concAg.toExponential(1)} M</strong> (halved → {ppt.A0_mixed.toExponential(1)} M)
            <input type="range" min={1e-6} max={1e-4} step={5e-6} value={concAg} onChange={(e) => setConcAg(Number(e.target.value))} className="w-full accent-rose-500 mt-1" />
          </label>
          <label className="block">
            Initial [Cl⁻] before mix: <strong>{concCl.toExponential(1)} M</strong> (halved → {ppt.B0_mixed.toExponential(1)} M)
            <input type="range" min={1e-6} max={1e-4} step={5e-6} value={concCl} onChange={(e) => setConcCl(Number(e.target.value))} className="w-full accent-cyan-500 mt-1" />
          </label>
          <div className="font-mono text-[11px]">
            Diluted Q_sp = <strong>{ppt.Qsp.toExponential(2)}</strong> · [AgCl] ppt = <strong>{ppt.precipitatedConc_M.toExponential(2)} M</strong>
          </div>
        </div>

        <div className={`${s.inset} p-3 space-y-2 font-mono`}>
          <label className="block font-sans">
            Metal Ion Conc [Mⁿ⁺] = <strong>{cMetal.toFixed(3)} M</strong>
            <input type="range" min={0.001} max={0.1} step={0.005} value={cMetal} onChange={(e) => setCMetal(Number(e.target.value))} className="w-full accent-emerald-500 mt-1" />
          </label>
          <div>Fe(OH)₃ starts precipitating at pH = <strong className="text-rose-400">{feThr.pH_crit.toFixed(2)}</strong></div>
          <div>Mg(OH)₂ starts precipitating at pH = <strong className="text-emerald-500">{mgThr.pH_crit.toFixed(2)}</strong></div>
          <div className="font-sans text-[11px] opacity-80">Wide ΔpH gap (~7.5 units) lets Group III NH₃+NH₄Cl precipitate Fe³⁺ completely while leaving Mg²⁺ in solution!</div>
        </div>
      </div>
    </div>
  );
};
