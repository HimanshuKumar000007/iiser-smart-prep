import React, { useMemo, useState } from 'react';
import { CheckCircle2, Scale, Zap } from 'lucide-react';
import {
  REDOX_TEMPLATES,
  verifyReactionConservation,
  verifyAtomAndChargeConservation,
  computeRedoxEquivalent,
  computePermanganateFe2Stoichiometry,
  computeSolutionRedoxEquivalence,
  computeStandardCellPotential,
  FARADAY_CONSTANT,
} from '../../../chemRedoxEngine';
import { useCh9LabStyles } from './labTheme';

// 4. Ion-Electron Half-Reaction Conservation & Medium Verifier Lab
export const IonElectronBalancerLab: React.FC = () => {
  const s = useCh9LabStyles();
  const [tplIdx, setTplIdx] = useState<number>(2);
  const [hCoeff, setHCoeff] = useState<number>(8);

  const tpl = REDOX_TEMPLATES[tplIdx] ?? REDOX_TEMPLATES[0];
  const tplCheck = useMemo(() => verifyReactionConservation(tpl), [tpl]);

  // Interactive charge/H balance checker on MnO4- + c H+ + 5 Fe2+ -> Mn2+ + 4 H2O + 5 Fe3+
  const liveCons = useMemo(
    () =>
      verifyAtomAndChargeConservation(
        [
          { atoms: { Mn: 1, O: 4 }, charge: -1, coeff: 1 },
          { atoms: { H: 1 }, charge: 1, coeff: hCoeff },
          { atoms: { Fe: 1 }, charge: 2, coeff: 5 },
        ],
        [
          { atoms: { Mn: 1 }, charge: 2, coeff: 1 },
          { atoms: { H: 2, O: 1 }, charge: 0, coeff: 4 },
          { atoms: { Fe: 1 }, charge: 3, coeff: 5 },
        ]
      ),
    [hCoeff]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Redox Atom &amp; Charge Conservation Verifier (Acidic &amp; Basic Media)
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold">
          {tplCheck.atomConserved && tplCheck.chargeConserved ? 'Conserved (Atoms + Charge)' : 'Imbalanced'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {REDOX_TEMPLATES.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTplIdx(idx)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
              idx === tplIdx ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {t.title.split('(')[0].trim()}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs font-mono`}>
        <div className="font-bold text-cyan-500">
          {tpl.reactants.map((r) => `${r.coeff > 1 ? `${r.coeff} ` : ''}${r.formula}`).join(' + ')} →{' '}
          {tpl.products.map((p) => `${p.coeff > 1 ? `${p.coeff} ` : ''}${p.formula}`).join(' + ')}
        </div>
        <div>{tpl.oxChangeText} · Medium: <strong>{tpl.medium}</strong></div>
        <div>LHS Charge = <strong>{tplCheck.reactantCharge}</strong> · RHS Charge = <strong>{tplCheck.productCharge}</strong></div>
      </div>

      <div className={`${s.inset} p-2.5 text-xs font-mono space-y-1.5`}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span>Interactive Test: MnO₄⁻ + <strong>{hCoeff} H⁺</strong> + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺</span>
          <span className={liveCons.atomConserved && liveCons.chargeConserved ? 'text-emerald-500 font-bold' : 'text-rose-400 font-bold'}>
            {liveCons.atomConserved && liveCons.chargeConserved
              ? 'VALID (Atoms & Charge Match!)'
              : `IMBALANCED (LHS q=${liveCons.reactantCharge} vs RHS q=${liveCons.productCharge})`}
          </span>
        </div>
        <input type="range" min={4} max={10} step={1} value={hCoeff} onChange={(e) => setHCoeff(Number(e.target.value))} className="w-full accent-emerald-500" />
      </div>
    </div>
  );
};

// 5. n-Factor, Equivalent Mass & KMnO4 / Fe2+ Titration Calculator
export const RedoxTitrationNfactorLab: React.FC = () => {
  const s = useCh9LabStyles();
  const [nMnO4, setNMnO4] = useState<number>(0.1);
  const [nFe2, setNFe2] = useState<number>(0.3);
  const [mediumNf, setMediumNf] = useState<number>(5); // 5 acidic, 3 neutral, 1 alkaline

  const eq = useMemo(
    () => computeRedoxEquivalent({ moles: nMnO4, nFactor: mediumNf, molarMass_g_mol: 158 }),
    [nMnO4, mediumNf]
  );
  const stoich = useMemo(
    () => computePermanganateFe2Stoichiometry({ nMnO4_mol: nMnO4, nFe2_mol: nFe2 }),
    [nMnO4, nFe2]
  );
  const oxReq = useMemo(
    () => computeSolutionRedoxEquivalence({ M1: 0.02, V1_L: 0.025, nf1: mediumNf, nf2: 2 }),
    [mediumNf]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            n-Factor, Equivalent Mass &amp; Limiting Redox Stoichiometry Lab
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 font-bold">
          E(KMnO₄) = 158/{mediumNf} = {eq.equivalentMass_g_eq.toFixed(1)} g/eq
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[
          { nf: 5, l: 'Acidic Mn²⁺ (n_f = 5)' },
          { nf: 3, l: 'Neutral MnO₂ (n_f = 3)' },
          { nf: 1, l: 'Strong Base MnO₄²⁻ (n_f = 1)' },
        ].map((m) => (
          <button
            key={m.nf}
            type="button"
            onClick={() => setMediumNf(m.nf)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              mediumNf === m.nf ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {m.l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className={`${s.inset} p-2.5 block space-y-1`}>
          <span>KMnO₄ Moles: <strong>{nMnO4.toFixed(2)} mol</strong> (Equivalents = {eq.electronEquivalents_mol.toFixed(2)})</span>
          <input type="range" min={0.05} max={0.3} step={0.05} value={nMnO4} onChange={(e) => setNMnO4(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 block space-y-1`}>
          <span>Acidic Fe²⁺ Moles (5:1 ratio): <strong>{nFe2.toFixed(2)} mol</strong></span>
          <input type="range" min={0.1} max={1.0} step={0.1} value={nFe2} onChange={(e) => setNFe2(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2.5`}>Limiting Reagent: <strong className="text-emerald-500">{stoich.limitingReactant}</strong></div>
        <div className={`${s.inset} p-2.5`}>Leftover MnO₄⁻ / Fe²⁺: <strong>{stoich.remainingMnO4_mol.toFixed(2)} / {stoich.remainingFe2_mol.toFixed(2)}</strong></div>
        <div className={`${s.inset} p-2.5`}>25 mL 0.02 M MnO₄⁻ needs: <strong>{(oxReq.requiredMolesSpecies2 * 1000).toFixed(2)} mmol H₂C₂O₄</strong></div>
      </div>
    </div>
  );
};

// 6. Standard Electrode Potential, Cell Pairing & Spontaneity Studio
export const DaniellElectrodeEmfLab: React.FC = () => {
  const s = useCh9LabStyles();
  const halfCells = [
    { couple: 'Zn²⁺ / Zn', E0: -0.76, reduced: 'Zn(s)', oxidized: 'Zn²⁺(aq)' },
    { couple: 'Fe²⁺ / Fe', E0: -0.44, reduced: 'Fe(s)', oxidized: 'Fe²⁺(aq)' },
    { couple: 'H⁺ / H₂ (SHE)', E0: 0.0, reduced: 'H₂(g)', oxidized: 'H⁺(aq)' },
    { couple: 'Cu²⁺ / Cu', E0: 0.34, reduced: 'Cu(s)', oxidized: 'Cu²⁺(aq)' },
    { couple: 'Ag⁺ / Ag', E0: 0.80, reduced: 'Ag(s)', oxidized: 'Ag⁺(aq)' },
    { couple: 'MnO₄⁻ / Mn²⁺', E0: 1.51, reduced: 'Mn²⁺(aq)', oxidized: 'MnO₄⁻(aq)' },
  ];

  const [anodeIdx, setAnodeIdx] = useState<number>(0);
  const [cathodeIdx, setCathodeIdx] = useState<number>(3);
  const an = halfCells[anodeIdx];
  const ca = halfCells[cathodeIdx];

  const cell = useMemo(() => computeStandardCellPotential(ca.E0, an.E0, 2), [ca.E0, an.E0]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Galvanic Half-Cell Pairing &amp; Standard EMF Studio (F = {FARADAY_CONSTANT} C/mol)
          </h4>
        </div>
        <span className={`font-mono text-xs px-2 py-0.5 rounded font-bold ${cell.spontaneousStandard ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
          E°_cell = {cell.E0_cell_V >= 0 ? `+${cell.E0_cell_V.toFixed(2)}` : cell.E0_cell_V.toFixed(2)} V
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-2.5 space-y-1.5`}>
          <div className="font-bold text-amber-500">Anode (Oxidation / Lower E°): {an.couple} ({an.E0.toFixed(2)} V)</div>
          <div className="flex flex-wrap gap-1">
            {halfCells.map((hc, i) => (
              <button
                key={`an-${hc.couple}`}
                type="button"
                onClick={() => setAnodeIdx(i)}
                className={`px-2 py-0.5 rounded font-semibold ${i === anodeIdx ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral}`}
              >
                {hc.couple}
              </button>
            ))}
          </div>
        </div>

        <div className={`${s.inset} p-2.5 space-y-1.5`}>
          <div className="font-bold text-cyan-500">Cathode (Reduction / Higher E°): {ca.couple} ({ca.E0.toFixed(2)} V)</div>
          <div className="flex flex-wrap gap-1">
            {halfCells.map((hc, i) => (
              <button
                key={`ca-${hc.couple}`}
                type="button"
                onClick={() => setCathodeIdx(i)}
                className={`px-2 py-0.5 rounded font-semibold ${i === cathodeIdx ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral}`}
              >
                {hc.couple}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`${s.inset} p-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono`}>
        <div>Cell: <strong>{an.reduced} | {an.oxidized} || {ca.oxidized} | {ca.reduced}</strong></div>
        <div>ΔG° (n=2 eq): <strong className="text-violet-400">{cell.deltaG0_kJ_mol.toFixed(1)} kJ/mol</strong></div>
        <div>Status: <strong className={cell.spontaneousStandard ? 'text-emerald-500' : 'text-rose-400'}>
          {cell.spontaneousStandard ? 'SPONTANEOUS (Works as Galvanic!)' : 'NON-SPONTANEOUS (Swap electrodes!)'}
        </strong></div>
      </div>
    </div>
  );
};
