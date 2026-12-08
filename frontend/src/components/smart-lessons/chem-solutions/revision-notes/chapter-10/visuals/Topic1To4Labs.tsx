import React, { useState } from 'react';
import {
  convertFromMassPercent,
  computeHenrysLawMoleFraction,
  computeIdealBinaryVLE,
  computeIdealDewPressure,
} from '../../../chemSolutionsEngine';
import { useCh10LabStyles } from './labTheme';

interface ConcentrationPreset {
  id: string;
  label: string;
  massPct: number;
  density: number;
  mSolute: number;
  mSolvent: number;
  note: string;
}

const CONC_PRESETS: ConcentrationPreset[] = [
  { id: 'ki_20', label: '20% KI (aq)', massPct: 20, density: 1.202, mSolute: 166, mSolvent: 18, note: 'NCERT benchmark solution' },
  { id: 'h2so4_98', label: '98% H₂SO₄ (Conc.)', massPct: 98, density: 1.84, mSolute: 98, mSolvent: 18, note: 'Classic ~18.4 M lab acid' },
  { id: 'glucose_10', label: '10% Glucose (aq)', massPct: 10, density: 1.04, mSolute: 180, mSolvent: 18, note: 'NCERT glucose aqueous check' },
  { id: 'naoh_10', label: '10% NaOH (aq)', massPct: 10, density: 1.11, mSolute: 40, mSolvent: 18, note: 'Standard volumetric base' },
];

export const ConcentrationConverterLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [massPct, setMassPct] = useState<number>(20);
  const [density, setDensity] = useState<number>(1.202);
  const [mSolute, setMSolute] = useState<number>(166);
  const [mSolvent, setMSolvent] = useState<number>(18);

  const safePct = Math.max(0.1, Math.min(99.9, massPct));
  const safeD = Math.max(0.5, Math.min(3.5, density));
  const safeM2 = Math.max(2, Math.min(500, mSolute));
  const safeM1 = Math.max(2, Math.min(200, mSolvent));

  const res = convertFromMassPercent({
    massPct: safePct,
    density_g_mL: safeD,
    M_solute_g_mol: safeM2,
    M_solvent_g_mol: safeM1,
  });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 1 · Topic 2</span>
          <h4 className="text-sm sm:text-base font-bold">Universal Concentration Interconversion Engine</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CONC_PRESETS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() => {
                setMassPct(pr.massPct);
                setDensity(pr.density);
                setMSolute(pr.mSolute);
                setMSolvent(pr.mSolvent);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                Math.abs(massPct - pr.massPct) < 0.05 && Math.abs(mSolute - pr.mSolute) < 0.1
                  ? 'bg-amber-500 text-black font-bold'
                  : s.btnNeutral
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="block font-semibold text-amber-400">Mass % (w/w): {safePct.toFixed(1)}%</span>
          <input
            type="range"
            min={1}
            max={99}
            step={0.5}
            value={safePct}
            onChange={(e) => setMassPct(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="block font-semibold text-cyan-400">Density d: {safeD.toFixed(3)} g/mL</span>
          <input
            type="range"
            min={0.7}
            max={2.0}
            step={0.01}
            value={safeD}
            onChange={(e) => setDensity(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="block font-semibold">Solute M₂ (g/mol)</span>
          <input
            type="number"
            min={2}
            max={500}
            step={0.5}
            value={mSolute}
            onChange={(e) => setMSolute(Number(e.target.value) || 18)}
            className={s.input}
          />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="block font-semibold">Solvent M₁ (g/mol)</span>
          <input
            type="number"
            min={2}
            max={200}
            step={0.5}
            value={mSolvent}
            onChange={(e) => setMSolvent(Number(e.target.value) || 18)}
            className={s.input}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Molarity M (T-dependent)</div>
          <div className="text-base sm:text-lg font-bold text-rose-400 font-mono">{res.molarity.toFixed(3)} mol/L</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Molality m (T-independent)</div>
          <div className="text-base sm:text-lg font-bold text-emerald-400 font-mono">{res.molality.toFixed(3)} mol/kg</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Solute Mole Fraction x₂</div>
          <div className="text-base sm:text-lg font-bold text-cyan-400 font-mono">{res.xSolute.toFixed(4)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Trace Scale (ppm w/w)</div>
          <div className="text-base sm:text-lg font-bold text-amber-400 font-mono">{Math.round(res.ppm).toLocaleString('en-IN')}</div>
        </div>
      </div>
    </div>
  );
};

interface HenryGasPreset {
  id: string;
  label: string;
  kh_kbar: number;
  p_bar: number;
  temp_K: number;
  note: string;
}

const HENRY_GASES: HenryGasPreset[] = [
  { id: 'n2_293', label: 'N₂ (293 K)', kh_kbar: 76.48, p_bar: 0.987, temp_K: 293, note: 'Sparks "bends" at high depth' },
  { id: 'n2_303', label: 'N₂ (303 K)', kh_kbar: 88.84, p_bar: 0.987, temp_K: 303, note: 'Higher T ⟹ higher K_H ⟹ lower solubility' },
  { id: 'o2_293', label: 'O₂ (293 K)', kh_kbar: 34.86, p_bar: 0.21, temp_K: 293, note: 'Dissolved aquatic respiration supply' },
  { id: 'he_293', label: 'He (293 K)', kh_kbar: 144.97, p_bar: 0.5, temp_K: 293, note: 'Highest K_H ⟹ lowest solubility (scuba mix)' },
  { id: 'co2_298', label: 'CO₂ (298 K)', kh_kbar: 1.67, p_bar: 2.5, temp_K: 298, note: 'Carbonated beverage bottling pressure' },
];

export const HenrysLawSolubilityLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [selectedGas, setSelectedGas] = useState<string>('co2_298');
  const [khKbar, setKhKbar] = useState<number>(1.67);
  const [pBar, setPBar] = useState<number>(2.5);

  const xGas = computeHenrysLawMoleFraction(pBar, khKbar * 1000);
  const mmolIn500mL = xGas * (500 / 18) * 1000;

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-500">Interactive Lab 2 · Topic 3</span>
          <h4 className="text-sm sm:text-base font-bold">Henry’s Law Gas Solubility &amp; Scuba / Soda Simulator</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {HENRY_GASES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setSelectedGas(g.id);
                setKhKbar(g.kh_kbar);
                setPBar(g.p_bar);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedGas === g.id ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className={`${s.inset} p-3 space-y-1`}>
          <span className="block font-semibold text-amber-400">Gas Partial Pressure p = {pBar.toFixed(2)} bar</span>
          <input
            type="range"
            min={0.1}
            max={6.0}
            step={0.05}
            value={pBar}
            onChange={(e) => setPBar(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
        </label>
        <label className={`${s.inset} p-3 space-y-1`}>
          <span className="block font-semibold text-cyan-400">Henry Constant K_H = {khKbar.toFixed(2)} kbar</span>
          <input
            type="range"
            min={0.5}
            max={150}
            step={0.2}
            value={khKbar}
            onChange={(e) => setKhKbar(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Mole Fraction x_gas = p / K_H</div>
          <div className="text-base sm:text-lg font-bold text-cyan-400 font-mono">{xGas.toExponential(3)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Dissolved Millimoles / 500 mL H₂O</div>
          <div className="text-base sm:text-lg font-bold text-emerald-400 font-mono">{mmolIn500mL.toFixed(2)} mmol</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Solubility Regime</div>
          <div className="text-sm font-bold text-amber-400">
            {khKbar < 5 ? 'High Solubility (Pressurized Soda)' : khKbar > 100 ? 'Ultra-Low (He Inert Cushion)' : 'Low Biological Aqueous Gas'}
          </div>
        </div>
      </div>
    </div>
  );
};

interface RaoultPair {
  id: string;
  label: string;
  p1Deg: number;
  p2Deg: number;
}

const RAOULT_PAIRS: RaoultPair[] = [
  { id: 'c6h6_tol', label: 'Toluene (1) + Benzene (2)', p1Deg: 32, p2Deg: 95 },
  { id: 'ch2cl2_chcl3', label: 'CHCl₃ (1) + CH₂Cl₂ (2)', p1Deg: 200, p2Deg: 415 },
  { id: 'hex_hep', label: 'n-Heptane (1) + n-Hexane (2)', p1Deg: 45, p2Deg: 152 },
];

export const RaoultVleStudioLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [p1Deg, setP1Deg] = useState<number>(200);
  const [p2Deg, setP2Deg] = useState<number>(415);
  const [x2, setX2] = useState<number>(0.4);

  const vle = computeIdealBinaryVLE(p1Deg, p2Deg, x2);
  const pDewCheck = computeIdealDewPressure(p1Deg, p2Deg, vle.y2);
  const maxP = Math.max(p1Deg, p2Deg, 50) * 1.1;

  const mapX = (val: number) => 46 + val * 260;
  const mapY = (p: number) => 144 - (p / maxP) * 116;

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 3 · Topic 4</span>
          <h4 className="text-sm sm:text-base font-bold">Ideal Binary Raoult’s Law &amp; Dalton Vapour Enrichment Lab</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {RAOULT_PAIRS.map((pair) => (
            <button
              key={pair.id}
              type="button"
              onClick={() => {
                setP1Deg(pair.p1Deg);
                setP2Deg(pair.p2Deg);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                p1Deg === pair.p1Deg && p2Deg === pair.p2Deg ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {pair.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div className={`lg:col-span-6 ${s.inset} p-3`}>
          <svg viewBox="0 0 340 166" className="w-full h-auto block" role="img" aria-label="Interactive Raoult P vs x diagram">
            <rect width="340" height="166" rx="8" fill={s.svgBg} />
            <line x1="46" y1="20" x2="46" y2="144" stroke={s.textMuted} strokeWidth="1.2" />
            <line x1="306" y1="20" x2="306" y2="144" stroke={s.textMuted} strokeWidth="1.2" />
            <line x1="46" y1="144" x2="306" y2="144" stroke={s.textMuted} strokeWidth="1.2" />
            <line x1={mapX(0)} y1={mapY(p1Deg)} x2={mapX(1)} y2={mapY(p2Deg)} stroke="#f59e0b" strokeWidth="2.5" />
            <line x1={mapX(0)} y1={mapY(p1Deg)} x2={mapX(1)} y2={mapY(0)} stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1={mapX(0)} y1={mapY(0)} x2={mapX(1)} y2={mapY(p2Deg)} stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1={mapX(x2)} y1="22" x2={mapX(x2)} y2="144" stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx={mapX(x2)} cy={mapY(vle.P_total)} r="4.5" fill="#f59e0b" />
            <circle cx={mapX(x2)} cy={mapY(vle.p1)} r="3.5" fill="#38bdf8" />
            <circle cx={mapX(x2)} cy={mapY(vle.p2)} r="3.5" fill="#34d399" />
            <text x="16" y={mapY(p1Deg) + 4} fill="#38bdf8" fontSize="10" fontWeight="700">{p1Deg}</text>
            <text x="311" y={mapY(p2Deg) + 4} fill="#34d399" fontSize="10" fontWeight="700">{p2Deg}</text>
            <text x="148" y="158" fill={s.textMuted} fontSize="10">x₂ = {x2.toFixed(2)}</text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-2.5">
          <label className={`${s.inset} block p-2.5 space-y-1`}>
            <span className="font-semibold text-amber-400">Liquid Mole Fraction x₂: {x2.toFixed(2)} (x₁ = {vle.x1.toFixed(2)})</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={x2}
              onChange={(e) => setX2(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className={`${s.inset} p-2.5 space-y-1`}>
              <span className="font-semibold text-cyan-400">p₁° = {p1Deg} mmHg</span>
              <input type="range" min={20} max={500} step={5} value={p1Deg} onChange={(e) => setP1Deg(Number(e.target.value))} className="w-full accent-cyan-500" />
            </label>
            <label className={`${s.inset} p-2.5 space-y-1`}>
              <span className="font-semibold text-emerald-400">p₂° = {p2Deg} mmHg</span>
              <input type="range" min={20} max={500} step={5} value={p2Deg} onChange={(e) => setP2Deg(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
          </div>
          <div className={`${s.inset} p-3 grid grid-cols-2 gap-2 font-mono`}>
            <div>
              <div className="text-[11px] opacity-70">Total P_bubble = P_dew</div>
              <div className="text-sm font-bold text-amber-400">{vle.P_total.toFixed(1)} mmHg</div>
            </div>
            <div>
              <div className="text-[11px] opacity-70">Vapour Mole Fraction y₂</div>
              <div className="text-sm font-bold text-emerald-400">{vle.y2.toFixed(3)} ({p2Deg > p1Deg ? 'enriched ↑' : 'depleted ↓'})</div>
            </div>
            <div className="col-span-2 text-[11px] opacity-80">
              p₁ = {vle.p1.toFixed(1)}, p₂ = {vle.p2.toFixed(1)} · Dew Check 1/P = {pDewCheck.toFixed(1)} mmHg
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
