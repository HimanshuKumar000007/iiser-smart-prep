import React, { useState } from 'react';
import {
  CARBON_HYBRIDISATIONS,
  countSigmaPiBonds,
  computeIHD,
  IUPAC_PRIORITY_TABLE,
  resolvePolyfunctionalNameParts,
} from '../../../chemOrgBasicsEngine';
import { useCh13LabStyles } from './labTheme';

export const HybridisationSigmaPiLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [hybId, setHybId] = useState<'sp3' | 'sp2' | 'sp'>('sp2');
  const [singleBonds, setSingleBonds] = useState<number>(6);
  const [doubleBonds, setDoubleBonds] = useState<number>(1);
  const [tripleBonds, setTripleBonds] = useState<number>(1);

  const spec = CARBON_HYBRIDISATIONS.find((h) => h.id === hybId) || CARBON_HYBRIDISATIONS[0];
  const counts = countSigmaPiBonds({ singleBonds, doubleBonds, tripleBonds });

  const presets = [
    { label: 'CH₂=CH–C≡N', s: 6, d: 1, t: 1 },
    { label: 'Benzene (C₆H₆)', s: 9, d: 3, t: 0 },
    { label: 'Propadiene', s: 4, d: 2, t: 0 },
  ];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-amber-500">
          Carbon Hybridisation &amp; σ/π Bond Counter
        </span>
        <div className="flex flex-wrap gap-1.5">
          {CARBON_HYBRIDISATIONS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setHybId(h.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                hybId === h.id
                  ? 'bg-amber-500 text-black font-bold'
                  : s.btnNeutral
              }`}
            >
              {h.id}
            </button>
          ))}
        </div>
      </div>

      <div className={`${s.inset} p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs`}>
        <div>
          <div className="text-[10px] opacity-60">% s-Character</div>
          <div className="font-mono font-bold text-amber-400">{spec.sCharacterPct}%</div>
        </div>
        <div>
          <div className="text-[10px] opacity-60">Geometry &amp; Angle</div>
          <div className="font-mono font-bold text-cyan-400">
            {spec.geometry} ({spec.bondAngleDeg}°)
          </div>
        </div>
        <div>
          <div className="text-[10px] opacity-60">C–C / C–H Length</div>
          <div className="font-mono font-bold">
            {spec.ccBondLengthPm} / {spec.chBondLengthPm} pm
          </div>
        </div>
        <div>
          <div className="text-[10px] opacity-60">Carbon EN (Approx)</div>
          <div className="font-mono font-bold text-emerald-400">
            {spec.relativeElectronegativity}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] opacity-70 mr-1">Bond Counter Presets:</span>
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setSingleBonds(p.s);
              setDoubleBonds(p.d);
              setTripleBonds(p.t);
            }}
            className={`px-2 py-1 rounded-md text-[11px] cursor-pointer ${s.btnNeutral}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className="space-y-1">
          <span className="block opacity-75">Single Bonds: {singleBonds}</span>
          <input
            type="range"
            min={0}
            max={16}
            value={singleBonds}
            onChange={(e) => setSingleBonds(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
        </label>
        <label className="space-y-1">
          <span className="block opacity-75">Double Bonds: {doubleBonds}</span>
          <input
            type="range"
            min={0}
            max={6}
            value={doubleBonds}
            onChange={(e) => setDoubleBonds(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </label>
        <label className="space-y-1">
          <span className="block opacity-75">Triple Bonds: {tripleBonds}</span>
          <input
            type="range"
            min={0}
            max={4}
            value={tripleBonds}
            onChange={(e) => setTripleBonds(Number(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </label>
      </div>

      <div className={`${s.inset} p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs`}>
        <span>
          Total Sigma Bonds: <strong className="text-amber-400 font-mono">{counts.totalSigma} σ</strong>
        </span>
        <span>
          Total Pi Bonds: <strong className="text-cyan-400 font-mono">{counts.totalPi} π</strong>
        </span>
      </div>
    </div>
  );
};

export const IhdStructureCalculatorLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [c, setC] = useState(6);
  const [h, setH] = useState(6);
  const [n, setN] = useState(0);
  const [x, setX] = useState(0);

  const res = computeIHD({ C: c, H: h, N: n, X: x });
  const examples = [
    { name: 'Benzene C₆H₆', C: 6, H: 6, N: 0, X: 0 },
    { name: 'Pyridine C₅H₅N', C: 5, H: 5, N: 1, X: 0 },
    { name: 'Acetone C₃H₆O', C: 3, H: 6, N: 0, X: 0 },
    { name: 'Cubane C₈H₈', C: 8, H: 8, N: 0, X: 0 },
  ];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-cyan-400">
          Degree of Unsaturation (IHD / DBE) Calculator
        </span>
        <div className="flex flex-wrap gap-1.5">
          {examples.map((ex) => (
            <button
              key={ex.name}
              type="button"
              onClick={() => {
                setC(ex.C);
                setH(ex.H);
                setN(ex.N);
                setX(ex.X);
              }}
              className={`px-2 py-1 rounded-md text-[11px] cursor-pointer ${s.btnNeutral}`}
            >
              {ex.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <label className="space-y-1">
          <span>Carbon (C): {c}</span>
          <input type="range" min={1} max={12} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className="space-y-1">
          <span>Hydrogen (H): {h}</span>
          <input type="range" min={0} max={26} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="space-y-1">
          <span>Nitrogen (N): {n}</span>
          <input type="range" min={0} max={4} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-emerald-400" />
        </label>
        <label className="space-y-1">
          <span>Halogens (X): {x}</span>
          <input type="range" min={0} max={6} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-rose-400" />
        </label>
      </div>

      <div className={`${s.inset} p-3 flex flex-wrap items-center justify-between gap-2 text-xs`}>
        <div>
          <div className="opacity-70">IHD = C + 1 − (H + X − N)/2 (Note: divalent O, S contribute 0)</div>
          <div className="mt-1 font-mono font-bold text-sm text-cyan-400">
            IHD = {res.ihd} {res.validEvenParity ? '✓ Valid neutral hydrocarbon' : '⚠ Odd valence (radical/ion)'}
          </div>
        </div>
        <div className="text-[11px] opacity-80">
          Equals (Rings + π Bonds) sum
        </div>
      </div>
    </div>
  );
};

export const IupacPolyfunctionalBuilderLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [groupA, setGroupA] = useState<number>(1);
  const [groupB, setGroupB] = useState<number>(8);

  const gA = IUPAC_PRIORITY_TABLE.find((g) => g.priority === groupA) || IUPAC_PRIORITY_TABLE[0];
  const gB = IUPAC_PRIORITY_TABLE.find((g) => g.priority === groupB) || IUPAC_PRIORITY_TABLE[7];
  const resolved = resolvePolyfunctionalNameParts(groupA, groupB);
  const winner = gA.priority <= gB.priority ? gA : gB;
  const subordinate = gA.priority <= gB.priority ? gB : gA;

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-emerald-400">
        IUPAC Polyfunctional Principal vs Secondary Priority Resolver
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Functional Group A</span>
          <select
            value={groupA}
            onChange={(e) => setGroupA(Number(e.target.value))}
            className={s.input}
          >
            {IUPAC_PRIORITY_TABLE.map((g) => (
              <option key={g.priority} value={g.priority}>
                #{g.priority} {g.groupName} ({g.formula})
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Functional Group B</span>
          <select
            value={groupB}
            onChange={(e) => setGroupB(Number(e.target.value))}
            className={s.input}
          >
            {IUPAC_PRIORITY_TABLE.map((g) => (
              <option key={g.priority} value={g.priority}>
                #{g.priority} {g.groupName} ({g.formula})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div>
          Principal Group (gets lowest locant &amp; suffix):{' '}
          <strong className="text-emerald-400">
            {winner.groupName} ({resolved.principalSuffix})
          </strong>
        </div>
        {groupA !== groupB ? (
          <div>
            Subordinate Group (alphabetical prefix):{' '}
            <strong className="text-amber-400">
              {subordinate.groupName} ({resolved.secondaryPrefix})
            </strong>
          </div>
        ) : (
          <div className="opacity-75">Identical priority: combine with di- prefix &amp; identical suffix!</div>
        )}
      </div>
    </div>
  );
};
