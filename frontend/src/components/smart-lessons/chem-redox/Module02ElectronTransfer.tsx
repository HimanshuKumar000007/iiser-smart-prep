import React, { useState } from 'react';
import { Sliders, Zap, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { RedoxEquationVisualizer } from './RedoxEquationVisualizer';
import { SpeciesBalanceEntry } from './chemRedoxEngine';

interface ElectronSystem {
  id: string;
  label: string;
  oxHalf: string;
  redHalf: string;
  overall: string;
  oxLabel: string;
  redLabel: string;
  oxAgent: string;
  redAgent: string;
  nElectrons: number;
  reactants: SpeciesBalanceEntry[];
  products: SpeciesBalanceEntry[];
}

const ELECTRON_SYSTEMS: ElectronSystem[] = [
  {
    id: 'zn_cu',
    label: 'Zn + Cu²⁺ → Zn²⁺ + Cu',
    oxHalf: String.raw`\text{Zn}(s) \longrightarrow \text{Zn}^{2+}(aq) + 2e^-`,
    redHalf: String.raw`\text{Cu}^{2+}(aq) + 2e^- \longrightarrow \text{Cu}(s)`,
    overall: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
    oxLabel: 'Zn(0) → Zn(+2) + 2e⁻ (loses 2 e⁻)',
    redLabel: 'Cu²⁺(+2) + 2e⁻ → Cu(0) (gains 2 e⁻)',
    oxAgent: 'Cu²⁺(aq)',
    redAgent: 'Zn(s)',
    nElectrons: 2,
    reactants: [
      { atoms: { Zn: 1 }, charge: 0, coeff: 1 },
      { atoms: { Cu: 1 }, charge: 2, coeff: 1 },
    ],
    products: [
      { atoms: { Zn: 1 }, charge: 2, coeff: 1 },
      { atoms: { Cu: 1 }, charge: 0, coeff: 1 },
    ],
  },
  {
    id: 'cu_ag',
    label: 'Cu + 2Ag⁺ → Cu²⁺ + 2Ag',
    oxHalf: String.raw`\text{Cu}(s) \longrightarrow \text{Cu}^{2+}(aq) + 2e^-`,
    redHalf: String.raw`2\text{Ag}^+(aq) + 2e^- \longrightarrow 2\text{Ag}(s)`,
    overall: 'Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)',
    oxLabel: 'Cu(0) → Cu(+2) + 2e⁻',
    redLabel: '2 Ag⁺(+1) + 2e⁻ → 2 Ag(0)',
    oxAgent: 'Ag⁺(aq)',
    redAgent: 'Cu(s)',
    nElectrons: 2,
    reactants: [
      { atoms: { Cu: 1 }, charge: 0, coeff: 1 },
      { atoms: { Ag: 1 }, charge: 1, coeff: 2 },
    ],
    products: [
      { atoms: { Cu: 1 }, charge: 2, coeff: 1 },
      { atoms: { Ag: 1 }, charge: 0, coeff: 2 },
    ],
  },
  {
    id: 'cl2_i',
    label: 'Cl₂ + 2I⁻ → 2Cl⁻ + I₂',
    oxHalf: String.raw`2\text{I}^-(aq) \longrightarrow \text{I}_2(aq) + 2e^-`,
    redHalf: String.raw`\text{Cl}_2(g) + 2e^- \longrightarrow 2\text{Cl}^-(aq)`,
    overall: 'Cl₂(g) + 2 I⁻(aq) → 2 Cl⁻(aq) + I₂(aq)',
    oxLabel: '2 I⁻(−1) → I₂(0) + 2e⁻',
    redLabel: 'Cl₂(0) + 2e⁻ → 2 Cl⁻(−1)',
    oxAgent: 'Cl₂(g)',
    redAgent: 'I⁻(aq)',
    nElectrons: 2,
    reactants: [
      { atoms: { Cl: 2 }, charge: 0, coeff: 1 },
      { atoms: { I: 1 }, charge: -1, coeff: 2 },
    ],
    products: [
      { atoms: { Cl: 1 }, charge: -1, coeff: 2 },
      { atoms: { I: 2 }, charge: 0, coeff: 1 },
    ],
  },
];

export const Module02ElectronTransfer: React.FC = () => {
  const [sysId, setSysId] = useState<string>('zn_cu');
  const sys = ELECTRON_SYSTEMS.find((s) => s.id === sysId) ?? ELECTRON_SYSTEMS[0];

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Zap className="w-4 h-4" />
          2.1 Electronic Definition (<strong className="text-white">OIL RIG</strong>), Oxidants &amp; Reductants
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Under the electronic model, <strong className="text-amber-300">Oxidation Is Loss</strong> of electrons
          (causing oxidation number to increase), while{' '}
          <strong className="text-cyan-300">Reduction Is Gain</strong> of electrons (causing oxidation number to
          decrease). In any closed overall reaction, electrons generated must equal electrons consumed:
        </p>
        <BlockMath math={String.raw`\sum n_{e,\text{lost}} = \sum n_{e,\text{gained}}`} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-amber-300">Reducing Agent (Reductant)</div>
            <p className="text-slate-300">
              Donates electrons to another species and is <strong className="text-white">itself oxidized</strong>{' '}
              (e.g., <InlineMath math="\text{Zn}(s)" /> in <InlineMath math="\text{Zn} + \text{Cu}^{2+}" />).
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-cyan-300">Oxidizing Agent (Oxidant)</div>
            <p className="text-slate-300">
              Accepts electrons from another species and is <strong className="text-white">itself reduced</strong>{' '}
              (e.g., <InlineMath math="\text{Cu}^{2+}(aq)" />).
            </p>
          </div>
        </div>
      </section>

      {/* Lab 02: Electron Transfer Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 02 · Electron Transfer and Redox Agent Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Inspect Competitive Electron Displacement &amp; Verify Half-Reaction Conservation
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ELECTRON_SYSTEMS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSysId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                sysId === s.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <RedoxEquationVisualizer
          title={sys.label}
          oxHalf={sys.oxHalf}
          redHalf={sys.redHalf}
          overallBalanced={sys.overall}
          oxChangeLabel={sys.oxLabel}
          redChangeLabel={sys.redLabel}
          reactants={sys.reactants}
          products={sys.products}
          medium="Aqueous Displacement"
        />

        <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Reducing Agent</div>
            <div className="text-sm font-bold text-amber-300 mt-0.5">{sys.redAgent}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Oxidizing Agent</div>
            <div className="text-sm font-bold text-cyan-300 mt-0.5">{sys.oxAgent}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">e⁻ Transferred</div>
            <div className="text-sm font-bold text-emerald-300 mt-0.5">{sys.nElectrons} mol e⁻</div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Oxidants Are Reduced; Reductants Are Oxidized:</strong>{' '}
          Never swap the labels! An oxidizing agent accepts electrons and drops in oxidation number, while
          covalent reactions represent formal electron-density shifts rather than literal free electrons floating
          in solution.
        </p>
      </div>
    </div>
  );
};
