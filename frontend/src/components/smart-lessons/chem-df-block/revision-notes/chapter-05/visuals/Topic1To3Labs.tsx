import React, { useMemo, useState } from 'react';
import { Grid, Cpu, TrendingUp, Palette } from 'lucide-react';
import { ELEMENT_BY_SYMBOL, ELEMENT_BY_Z } from '../../../../chem-periodic/elements118Data';
import {
  classifyDOrFElement,
  getTransitionIonConfiguration,
  getSupportedOxStatesForElement,
  computeFormalDCount,
  fillDOrbitals,
  evaluateManualDOrbitalBoxes,
  SpinOccupationModel,
  FIRST_SERIES_PHYSICAL_DATA,
  CONGENERS_4D_5D_COMPARE,
  TRANSITION_COLOUR_CATALOG,
  photonEnergyFromWavelengthNm,
} from '../../../dAndFBlockEngine';
import { useCh5LabStyles } from './labTheme';

// 1. Transition vs Non-Transition Block Classifier Lab
const QUICK_Z_PICKS = [21, 24, 25, 29, 30, 40, 46, 47, 48, 57, 64, 72, 79, 80, 92, 103];

export const DBlockClassifierLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [selectedZ, setSelectedZ] = useState<number>(29);
  const verdict = useMemo(() => classifyDOrFElement(selectedZ), [selectedZ]);
  const el = ELEMENT_BY_Z[selectedZ] ?? ELEMENT_BY_Z[29];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Grid className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Interactive Classifier: d-Block vs IUPAC Transition Element vs f-Block
          </h4>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-500">
          Z = {el.z}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {QUICK_Z_PICKS.map((z) => {
          const item = ELEMENT_BY_Z[z];
          const active = z === selectedZ;
          return (
            <button
              key={z}
              type="button"
              onClick={() => setSelectedZ(z)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${
                active ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
              }`}
            >
              {item.symbol} ({z})
            </button>
          );
        })}
      </div>

      <div className={`${s.inset} p-3 sm:p-4 space-y-2.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-base font-bold font-mono">
              {el.z} · {el.symbol} — {el.name}
            </div>
            <div className="text-xs font-mono text-cyan-500 mt-0.5">Ground State: {el.config}</div>
          </div>
          <span
            className={`px-3 py-1 rounded-xl text-xs font-bold border ${
              verdict.isConventionalTransition
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                : verdict.isFBlock
                  ? 'bg-violet-500/15 border-violet-500/40 text-violet-500'
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-500'
            }`}
          >
            {verdict.isConventionalTransition
              ? 'True Transition Element'
              : verdict.isFBlock
                ? 'f-Block Inner Transition'
                : verdict.isDBlock
                  ? 'd-Block (Non-Transition)'
                  : 'Main-Group Element'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg border border-current/10">
            <span className="font-semibold opacity-75">Series Classification:</span>{' '}
            <span className="font-mono font-semibold">{verdict.seriesLabel}</span>
          </div>
          <div className="p-2.5 rounded-lg border border-current/10">
            <span className="font-semibold opacity-75">IAT Criterion:</span> {verdict.reason}
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. 4s-Before-3d Electronic & Cation Configuration Studio
const ION_LAB_ELEMENTS = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Pd', 'Ag', 'Zr', 'Hf', 'La', 'Ce', 'Eu', 'Gd', 'Yb'];

export const DIonConfigLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [symbol, setSymbol] = useState<string>('Cr');
  const [oxState, setOxState] = useState<number>(0);

  const validOx = useMemo(() => {
    const el = ELEMENT_BY_SYMBOL[symbol];
    if (el && el.z >= 57 && el.z <= 71) {
      const special: Record<string, number[]> = { Ce: [0, 3, 4], Eu: [0, 2, 3], Yb: [0, 2, 3] };
      return special[symbol] ?? [0, 3];
    }
    return getSupportedOxStatesForElement(symbol);
  }, [symbol]);

  const effectiveOx = validOx.includes(oxState) ? oxState : (validOx[0] ?? 0);
  const res = useMemo(() => getTransitionIonConfiguration(symbol, effectiveOx), [symbol, effectiveOx]);
  const dOcc = useMemo(() => (res.valid && res.dElectrons !== null ? fillDOrbitals(res.dElectrons, 'max-spin') : null), [res]);
  const elMeta = ELEMENT_BY_SYMBOL[symbol];
  const formalCheck = useMemo(
    () => (elMeta && elMeta.group >= 3 && elMeta.group <= 12 ? computeFormalDCount(elMeta.group, effectiveOx) : null),
    [elMeta, effectiveOx]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center gap-2">
        <Cpu className="w-4 h-4 text-amber-500" />
        <h4 className="font-bold text-sm sm:text-base">
          4s-First Ionization &amp; Anomalous Configuration Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ION_LAB_ELEMENTS.map((sym) => (
          <button
            key={sym}
            type="button"
            onClick={() => {
              setSymbol(sym);
              setOxState(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
              sym === symbol ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {sym}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold opacity-75">Oxidation State:</span>
        {validOx.map((ox) => (
          <button
            key={ox}
            type="button"
            onClick={() => setOxState(ox)}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
              ox === effectiveOx ? 'bg-cyan-500 text-slate-950' : s.btnNeutral
            }`}
          >
            {ox === 0 ? 'Neutral (0)' : `+${ox}`}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 sm:p-4 space-y-2.5 text-xs sm:text-sm`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono font-bold text-base text-cyan-500">
            {res.ionFormula}: {res.configuration}
          </div>
          {formalCheck?.valid && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-mono text-xs font-semibold">
              Group − Ox = {elMeta.group} − {effectiveOx} = d{formalCheck.formalD}
            </span>
          )}
        </div>
        <p className="opacity-85">{res.assumptionNote}</p>
        {dOcc && (
          <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
            <span className="opacity-75">d-boxes ({dOcc.dElectrons} e⁻):</span>
            {dOcc.boxes.map((b, i) => (
              <span key={i} className="px-2 py-1 rounded border border-current/20">
                {b === 0 ? '—' : b === 1 ? '↑' : '↑↓'}
              </span>
            ))}
            <span className="ml-auto font-bold text-amber-500">
              n = {dOcc.unpaired} · μ_so = {dOcc.muSpinOnlyBM.toFixed(2)} BM ({dOcc.magnetism})
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// 3. 3d Physical Properties, Electrode Potentials (E°) & 4d/5d Twins Lab
type MetricKey = 'atomizationKjMol' | 'meltingPointK' | 'metallicRadiusPm' | 'e0M2ToMV';

export const PhysicalElectrodeTrendLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [metric, setMetric] = useState<MetricKey>('e0M2ToMV');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('Cu');

  const activeRecord =
    FIRST_SERIES_PHYSICAL_DATA.find((d) => d.symbol === selectedSymbol) ?? FIRST_SERIES_PHYSICAL_DATA[8];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            3d Periodic Anomalies &amp; Electrode Potential E°(M²⁺/M) Explorer
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'e0M2ToMV', label: 'E°(M²⁺/M)' },
            { id: 'atomizationKjMol', label: 'ΔₐH°' },
            { id: 'meltingPointK', label: 'Melting Pt' },
            { id: 'metallicRadiusPm', label: 'Radius' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMetric(m.id as MetricKey)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                metric === m.id ? 'bg-emerald-500 text-slate-950 font-bold' : s.btnNeutral
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clickable 10-element bar selector */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {FIRST_SERIES_PHYSICAL_DATA.map((d) => {
          const val = d[metric];
          const isSel = d.symbol === selectedSymbol;
          return (
            <button
              key={d.symbol}
              type="button"
              onClick={() => setSelectedSymbol(d.symbol)}
              className={`p-2 rounded-xl border text-center transition-all ${
                isSel ? 'border-cyan-500 bg-cyan-500/15' : 'border-current/10 hover:border-cyan-500/40'
              }`}
            >
              <div className="font-mono font-bold text-xs">{d.symbol}</div>
              <div
                className={`text-[10.5px] font-mono mt-0.5 ${
                  metric === 'e0M2ToMV' && val !== null && val > 0 ? 'text-rose-500 font-bold' : 'opacity-80'
                }`}
              >
                {val === null ? 'n/a' : metric === 'e0M2ToMV' ? `${val > 0 ? '+' : ''}${val.toFixed(2)}` : val}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Element Thermodynamic Breakdown */}
      <div className={`${s.inset} p-3 sm:p-4 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">
            {activeRecord.name} ({activeRecord.symbol}, Z = {activeRecord.z})
          </span>
          <span className="font-mono text-cyan-500 font-semibold">
            IE₁ + IE₂ = {activeRecord.ie1KjMol} + {activeRecord.ie2KjMol} = {activeRecord.ie1KjMol + activeRecord.ie2KjMol} kJ/mol
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
          <div className="p-2 rounded-lg border border-current/10">r_met: {activeRecord.metallicRadiusPm} pm</div>
          <div className="p-2 rounded-lg border border-current/10">ΔₐH°: {activeRecord.atomizationKjMol} kJ/mol</div>
          <div className="p-2 rounded-lg border border-current/10">mp: {activeRecord.meltingPointK} K</div>
          <div className="p-2 rounded-lg border border-current/10">
            E°: {activeRecord.e0M2ToMV === null ? 'No M²⁺' : `${activeRecord.e0M2ToMV > 0 ? '+' : ''}${activeRecord.e0M2ToMV.toFixed(2)} V`}
          </div>
        </div>
        <p className="text-xs opacity-90 font-medium">{activeRecord.note}</p>
      </div>

      {/* 4d/5d Twins Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        {CONGENERS_4D_5D_COMPARE.map((pair) => (
          <div key={pair.label} className={`${s.inset} p-2.5 space-y-1`}>
            <div className="font-bold text-violet-500">{pair.label}</div>
            <div className="font-mono">
              {pair.el4d} ({pair.r4dPm} pm) ≈ {pair.el5d} ({pair.r5dPm} pm)
            </div>
            <div className="opacity-75 text-[11px]">{pair.ion4d} ≈ {pair.ion5d}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. Spin-Only Magnetic Moment (Interactive Box Clicker) & Colour / LMCT Lab
export const SpinMagnetismColourLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [boxes, setBoxes] = useState<number[]>([1, 1, 1, 1, 1]);
  const [spinModel, setSpinModel] = useState<SpinOccupationModel>('max-spin');
  const [colourId, setColourId] = useState<string>('MnO4_-');

  const occ = useMemo(() => evaluateManualDOrbitalBoxes(boxes, spinModel), [boxes, spinModel]);
  const colourSpec = useMemo(
    () => TRANSITION_COLOUR_CATALOG.find((c) => c.id === colourId) ?? TRANSITION_COLOUR_CATALOG[0],
    [colourId]
  );
  const photon = useMemo(
    () => (colourSpec.lambdaApproxNm ? photonEnergyFromWavelengthNm(colourSpec.lambdaApproxNm) : null),
    [colourSpec]
  );

  const cycleBox = (idx: number) => {
    setBoxes((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 3 : v)));
  };

  const applyAutoFill = (dCount: number, model: SpinOccupationModel) => {
    const filled = fillDOrbitals(dCount, model);
    setSpinModel(model);
    setBoxes(filled.boxes);
  };

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            d-Orbital Spin Simulator (μ_so) &amp; d–d vs LMCT Colour Analyzer
          </h4>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => applyAutoFill(occ.dElectrons, 'max-spin')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              spinModel === 'max-spin' ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            High-Spin (Hund)
          </button>
          <button
            type="button"
            onClick={() => applyAutoFill(occ.dElectrons, 'low-spin-octahedral')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              spinModel === 'low-spin-octahedral' ? 'bg-violet-500 text-white font-bold' : s.btnNeutral
            }`}
          >
            Low-Spin t₂g
          </button>
        </div>
      </div>

      {/* Interactive Orbital Boxes + Quick d-Presets */}
      <div className={`${s.inset} p-3 space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            {boxes.map((val, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => cycleBox(idx)}
                className="w-11 h-11 rounded-xl border border-cyan-500/40 font-mono font-bold text-sm hover:border-cyan-400 transition-colors"
              >
                {val === 0 ? '—' : val === 1 ? '↑' : '↑↓'}
              </button>
            ))}
          </div>
          <div className="text-right font-mono text-xs">
            <div className="text-sm font-bold text-amber-500">
              d{occ.dElectrons} · n = {occ.unpaired} · μ_so = {occ.muSpinOnlyBM.toFixed(2)} BM
            </div>
            <div className="opacity-75">{occ.magnetism} (click boxes to toggle 0 / ↑ / ↑↓)</div>
          </div>
        </div>
        <div className="text-xs opacity-85">{occ.diagnosticNote}</div>
      </div>

      {/* Colour & LMCT Switcher */}
      <div className="space-y-2">
        <div className="text-xs font-semibold opacity-75">Inspect Aquo-Ion vs d⁰ LMCT Colour Mechanism:</div>
        <div className="flex flex-wrap gap-1.5">
          {TRANSITION_COLOUR_CATALOG.filter((c) =>
            ['Sc3+', 'Ti3+', 'Mn2+', 'Fe3+', 'Co2+', 'Cu2+', 'Zn2+', 'CrO4_2-', 'Cr2O7_2-', 'MnO4_-'].includes(c.id)
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setColourId(c.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 ${
                c.id === colourId ? 'bg-violet-600 text-white font-bold' : s.btnNeutral
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full border border-black/20" style={{ backgroundColor: c.swatchHex }} />
              {c.species}
            </button>
          ))}
        </div>
        <div className={`${s.inset} p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs`}>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-4 h-4 rounded-full border border-current/25" style={{ backgroundColor: colourSpec.swatchHex }} />
              <span className="font-bold text-sm">{colourSpec.species} — {colourSpec.representativeColour}</span>
              <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-500 font-semibold">{colourSpec.mechanism}</span>
            </div>
            <p className="opacity-85">{colourSpec.explanation}</p>
          </div>
          {photon?.valid && (
            <div className="font-mono text-right shrink-0 p-2 rounded-lg border border-current/10">
              <div className="font-bold text-cyan-500">λ_max ≈ {colourSpec.lambdaApproxNm} nm</div>
              <div>{photon.energyKjMol.toFixed(0)} kJ/mol ({photon.energyEv.toFixed(2)} eV)</div>
              <div className="opacity-75">{photon.absorbedHueLabel}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
