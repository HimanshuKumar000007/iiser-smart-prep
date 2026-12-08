import React, { useState } from 'react';
import {
  STANDARD_REDUCTION_POTENTIALS,
  evaluateGalvanicPair,
  evaluateDaniellOpposition,
  computeNernstCell,
  computeElectrolyteConcentrationCell,
  computeHydrogenElectrodePotential,
  computeElectrochemicalThermodynamics,
  computeConductivityMetrics,
  computeKohlrauschFromIons,
  computeWeakElectrolyteParameters,
  computeSparinglySolubleKsp,
} from '../../../chemElectrochemistryEngine';
import { useCh11LabStyles } from './labTheme';

export const GalvanicCellStudioLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [anodeId, setAnodeId] = useState<string>('Zn');
  const [cathodeId, setCathodeId] = useState<string>('Cu');
  const [vExt, setVExt] = useState<number>(0.6);

  const pair = evaluateGalvanicPair(anodeId, cathodeId, false);
  const opp = evaluateDaniellOpposition(vExt, pair.E0_cell_V);
  const metalOptions = STANDARD_REDUCTION_POTENTIALS.filter((e) =>
    ['Mg', 'Al', 'Zn', 'Fe', 'H2', 'Cu', 'Ag'].includes(e.id)
  );

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 1 · Topic 2</span>
          <h4 className="text-sm sm:text-base font-bold">Galvanic Half-Cell Builder &amp; External Potential Tester</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setAnodeId('Zn');
            setCathodeId('Cu');
            setVExt(0.6);
          }}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${s.btnNeutral}`}
        >
          Reset Daniell (Zn || Cu)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-rose-400">Anode (−) Half-Cell</span>
          <select value={anodeId} onChange={(e) => setAnodeId(e.target.value)} className={s.input}>
            {metalOptions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.couple} ({m.E0_V.toFixed(2)} V)
              </option>
            ))}
          </select>
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Cathode (+) Half-Cell</span>
          <select value={cathodeId} onChange={(e) => setCathodeId(e.target.value)} className={s.input}>
            {metalOptions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.couple} ({m.E0_V.toFixed(2)} V)
              </option>
            ))}
          </select>
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Opposing V_ext = {vExt.toFixed(2)} V</span>
          <input type="range" min={0} max={3.5} step={0.05} value={vExt} onChange={(e) => setVExt(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs font-mono`}>
        <div className="text-amber-400 font-bold break-all">IUPAC Cell: {pair.iupacNotation}</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <div>
            <span className="opacity-70 block">Standard E°_cell</span>
            <span className="font-bold text-emerald-400">{pair.E0_cell_V.toFixed(2)} V</span>
          </div>
          <div>
            <span className="opacity-70 block">ΔG° (n = {pair.nLCM})</span>
            <span className="font-bold text-cyan-400">{pair.deltaG0_kJ_mol.toFixed(1)} kJ</span>
          </div>
          <div>
            <span className="opacity-70 block">Opposing Regime</span>
            <span className="font-bold text-rose-400">
              {opp.mode === 'galvanic' ? 'Galvanic (e⁻ L→R)' : opp.mode === 'equilibrium_null' ? 'Null (I = 0)' : 'Reversed Electrolytic'}
            </span>
          </div>
          <div>
            <span className="opacity-70 block">Spontaneous E° &gt; 0?</span>
            <span className="font-bold">{pair.spontaneousForward ? 'YES' : 'NO (Reverse spontaneous)'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const NernstConcentrationCellLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [e0, setE0] = useState<number>(1.1);
  const [nVal, setNVal] = useState<number>(2);
  const [log10Q, setLog10Q] = useState<number>(-2);
  const [tempK, setTempK] = useState<number>(298.15);
  const [phVal, setPhVal] = useState<number>(4);

  const Q = Math.pow(10, log10Q);
  const res = computeNernstCell({ E0_cell_V: e0, n: nVal, Q, T_K: tempK });
  const thermo = computeElectrochemicalThermodynamics(e0, nVal, tempK);
  const concCell = computeElectrolyteConcentrationCell({ z: nVal, a_anode: 0.01, a_cathode: 1.0, T_K: tempK });
  const eH2 = computeHydrogenElectrodePotential({ pH: phVal, T_K: tempK });

  return (
    <div className={s.shell}>
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-500">Interactive Lab 2 · Topic 3</span>
        <h4 className="text-sm sm:text-base font-bold">Nernst Potential, Concentration Cell &amp; Equilibrium K Studio</h4>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">E°_cell = {e0.toFixed(2)} V</span>
          <input type="range" min={0} max={2.5} step={0.05} value={e0} onChange={(e) => setE0(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold">Electrons n = {nVal}</span>
          <input type="range" min={1} max={6} step={1} value={nVal} onChange={(e) => setNVal(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">log₁₀ Q = {log10Q} (Q=10^{log10Q})</span>
          <input type="range" min={-6} max={6} step={1} value={log10Q} onChange={(e) => setLog10Q(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-rose-400">H₂ Sensor pH = {phVal}</span>
          <input type="range" min={0} max={14} step={1} value={phVal} onChange={(e) => setPhVal(Number(e.target.value))} className="w-full accent-rose-500" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Live Cell Potential E_cell</div>
          <div className="text-base font-bold text-amber-400">{res.E_cell_V.toFixed(4)} V</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Equilibrium K (at E°={e0.toFixed(2)})</div>
          <div className="text-sm font-bold text-cyan-400">{thermo.K_display}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">0.01M || 1M Conc. Cell</div>
          <div className="text-sm font-bold text-emerald-400">+{concCell.E_cell_V.toFixed(4)} V</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">SHE Potential @ pH {phVal}</div>
          <div className="text-sm font-bold text-rose-400">{eH2.toFixed(4)} V</div>
        </div>
      </div>

      <div className="text-[11px] opacity-75">
        Adjust temperature ({tempK.toFixed(0)} K):{' '}
        <input type="range" min={273.15} max={373.15} step={5} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="align-middle accent-amber-500" />
      </div>
    </div>
  );
};

export const ConductanceKappaConverterLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [rOhm, setROhm] = useState<number>(520);
  const [gStar, setGStar] = useState<number>(1.29);
  const [conc, setConc] = useState<number>(0.02);

  const metrics = computeConductivityMetrics({
    R_ohm: Math.max(1, rOhm),
    cellConstant_cm_inv: Math.max(0.05, gStar),
    C_mol_L: Math.max(0.0005, conc),
  });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Interactive Lab 3 · Topic 4</span>
          <h4 className="text-sm sm:text-base font-bold">Wheatstone Conductance, κ &amp; Λ_m SI/cgs Converter</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setROhm(520);
            setGStar(1.29);
            setConc(0.02);
          }}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${s.btnNeutral}`}
        >
          NCERT KCl Preset (0.02 M)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Measured R = {rOhm} Ω</span>
          <input type="range" min={20} max={2000} step={10} value={rOhm} onChange={(e) => setROhm(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Cell Constant G* = {gStar.toFixed(2)} cm⁻¹</span>
          <input type="range" min={0.1} max={3.0} step={0.05} value={gStar} onChange={(e) => setGStar(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Molarity C = {conc.toFixed(3)} mol/L</span>
          <input type="range" min={0.002} max={0.2} step={0.002} value={conc} onChange={(e) => setConc(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Conductance G = 1/R</div>
          <div className="text-sm font-bold text-amber-400">{metrics.G_mS.toFixed(2)} mS</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">κ (cgs vs SI)</div>
          <div className="text-sm font-bold text-cyan-400">{metrics.kappa_S_cm.toExponential(2)} S/cm</div>
          <div className="text-[10px] opacity-65">= {metrics.kappa_S_m.toFixed(3)} S/m</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Λ_m (S cm² mol⁻¹)</div>
          <div className="text-sm font-bold text-emerald-400">{metrics.lambdaM_S_cm2_mol?.toFixed(1)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Λ_m SI (S m² mol⁻¹)</div>
          <div className="text-sm font-bold text-rose-400">{metrics.lambdaM_S_m2_mol?.toExponential(2)}</div>
        </div>
      </div>
    </div>
  );
};

export const KohlrauschWeakKspLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [lambdaObs, setLambdaObs] = useState<number>(19.5);
  const [concWeak, setConcWeak] = useState<number>(0.01);
  const [kappaSoln, setKappaSoln] = useState<number>(3.41e-6);

  const lambda0HAc = computeKohlrauschFromIons(1, 349.6, 1, 40.9);
  const weak = computeWeakElectrolyteParameters({
    lambdaM_S_cm2_mol: lambdaObs,
    lambdaM0_S_cm2_mol: lambda0HAc,
    C_mol_L: concWeak,
  });
  const agcl = computeSparinglySolubleKsp({
    kappa_solution_S_cm: kappaSoln,
    kappa_water_S_cm: 1.60e-6,
    lambdaM0_S_cm2_mol: 138.3,
  });

  return (
    <div className={s.shell}>
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 4 · Topic 4</span>
        <h4 className="text-sm sm:text-base font-bold">Kohlrausch’s Law: Weak Acid (α, K_a) &amp; Sparingly Soluble AgCl (K_sp)</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Λ_m(CH₃COOH) = {lambdaObs.toFixed(1)} S cm²/mol</span>
          <input type="range" min={5} max={180} step={1} value={lambdaObs} onChange={(e) => setLambdaObs(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Acid C = {concWeak.toFixed(3)} M</span>
          <input type="range" min={0.001} max={0.1} step={0.002} value={concWeak} onChange={(e) => setConcWeak(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">AgCl κ_soln = {(kappaSoln * 1e6).toFixed(2)}×10⁻⁶ S/cm</span>
          <input type="range" min={2.0e-6} max={8.0e-6} step={0.2e-6} value={kappaSoln} onChange={(e) => setKappaSoln(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Λ°(HAc) via H⁺ + Ac⁻</div>
          <div className="text-base font-bold text-amber-400">{lambda0HAc.toFixed(1)} S cm²/mol</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">α = Λ/Λ° &amp; Ostwald K_a</div>
          <div className="text-sm font-bold text-cyan-400">α = {(weak.alpha * 100).toFixed(1)}% · K_a = {weak.Ka.toExponential(2)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">AgCl Solubility s &amp; K_sp</div>
          <div className="text-sm font-bold text-emerald-400">s = {agcl.solubility_mol_L.toExponential(2)} · K_sp = {agcl.Ksp.toExponential(2)}</div>
        </div>
      </div>
    </div>
  );
};
