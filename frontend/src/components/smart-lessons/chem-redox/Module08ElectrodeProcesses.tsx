import React, { useState } from 'react';
import { Sliders, Zap, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeStandardCellPotential } from './chemRedoxEngine';

interface CellCouple {
  id: string;
  name: string;
  notation: string;
  e0_cathode: number;
  e0_anode: number;
  n: number;
  anodeHalf: string;
  cathodeHalf: string;
  overall: string;
  cellNotation: string;
}

const CELL_PRESETS: CellCouple[] = [
  {
    id: 'daniell',
    name: 'Daniell Cell (Zn–Cu)',
    notation: 'Zn²⁺/Zn & Cu²⁺/Cu',
    e0_cathode: 0.34,
    e0_anode: -0.76,
    n: 2,
    anodeHalf: 'Zn(s) → Zn²⁺(aq) + 2e⁻',
    cathodeHalf: 'Cu²⁺(aq) + 2e⁻ → Cu(s)',
    overall: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
    cellNotation: 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)',
  },
  {
    id: 'cu_ag',
    name: 'Copper–Silver Cell',
    notation: 'Cu²⁺/Cu & Ag⁺/Ag',
    e0_cathode: 0.80,
    e0_anode: 0.34,
    n: 2,
    anodeHalf: 'Cu(s) → Cu²⁺(aq) + 2e⁻',
    cathodeHalf: '2 Ag⁺(aq) + 2e⁻ → 2 Ag(s)',
    overall: 'Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)',
    cellNotation: 'Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s)',
  },
];

export const Module08ElectrodeProcesses: React.FC = () => {
  const [cellId, setCellId] = useState<string>('daniell');
  const [circuitClosed, setCircuitClosed] = useState<boolean>(true);
  const [directMode, setDirectMode] = useState<boolean>(false);

  const cell = CELL_PRESETS.find((c) => c.id === cellId) ?? CELL_PRESETS[0];
  const calc = computeStandardCellPotential(cell.e0_cathode, cell.e0_anode, cell.n);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Zap className="w-4 h-4" />
          8.1 Redox Couples (<InlineMath math="\text{Ox} + ne^- \rightleftharpoons \text{Red}" />), Daniell Cell &amp; Electrode Potentials
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          When oxidation (<strong className="text-amber-300">Anode</strong>) and reduction (
          <strong className="text-cyan-300">Cathode</strong>) are separated into two half-cells linked by an
          external metal wire and an internal ionic <strong className="text-emerald-300">salt bridge</strong>,
          a spontaneous redox reaction performs electrical work. The salt bridge supplies inert ions (e.g.,{' '}
          <InlineMath math="\text{K}^+, \text{NO}_3^-" />) to maintain electroneutrality without letting
          electrons cross through solution!
        </p>
        <BlockMath math={String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}, \qquad \Delta_r G^\circ = -n F E^\circ_{\text{cell}}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Standard reduction potentials are measured against the{' '}
          <strong className="text-white">Standard Hydrogen Electrode (SHE, <InlineMath math="E^\circ = 0.00\text{ V}" />)</strong>{' '}
          and are <strong className="text-white">intensive</strong>—never multiply <InlineMath math="E^\circ" />{' '}
          by stoichiometric coefficients when scaling half-reactions!
        </p>
      </section>

      {/* Lab 08: Interactive Electrochemical Cell Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 08 · Electrochemical Cell Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Toggle Open vs Closed Circuit, Direct vs Separated Cells &amp; Inspect Salt-Bridge Migration
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCircuitClosed((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                circuitClosed
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-400 text-rose-200'
              }`}
            >
              {circuitClosed ? 'Circuit CLOSED (e⁻ Flowing)' : 'Circuit OPEN (Zero Current)'}
            </button>
            <button
              type="button"
              onClick={() => setDirectMode((d) => !d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                directMode
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {directMode ? 'Direct Contact Mode' : 'Separated Galvanic Cell'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CELL_PRESETS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCellId(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                cellId === c.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {c.name} ({c.notation})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          {/* Daniell Cell SVG */}
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            {directMode ? (
              <svg viewBox="0 0 340 190" className="w-full h-auto">
                <rect x="70" y="34" width="200" height="136" rx="12" fill="#0B132B" stroke="#38BDF8" strokeWidth="2" />
                <rect x="73" y="76" width="194" height="92" rx="8" fill="rgba(56,189,248,0.18)" />
                <rect x="155" y="42" width="26" height="106" rx="4" fill="#94A3B8" />
                <text x="170" y="24" textAnchor="middle" fill="#FBBF24" fontSize="10" fontFamily="monospace">
                  Direct Redox (Heat Released, No External Work)
                </text>
                <text x="170" y="160" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">
                  {cell.overall}
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 340 200" className="w-full h-auto">
                {/* Anode Beaker */}
                <rect x="24" y="82" width="110" height="96" rx="8" fill="#0B132B" stroke="#475569" strokeWidth="2" />
                <rect x="26" y="106" width="106" height="70" rx="6" fill="rgba(245,158,11,0.12)" />
                <rect x="52" y="64" width="18" height="96" rx="3" fill="#94A3B8" />
                <text x="61" y="170" textAnchor="middle" fill="#FBBF24" fontSize="9" fontFamily="monospace">ANODE (−)</text>

                {/* Cathode Beaker */}
                <rect x="206" y="82" width="110" height="96" rx="8" fill="#0B132B" stroke="#475569" strokeWidth="2" />
                <rect x="208" y="106" width="106" height="70" rx="6" fill="rgba(56,189,248,0.18)" />
                <rect x="270" y="64" width="18" height="96" rx="3" fill="#D97706" />
                <text x="279" y="170" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace">CATHODE (+)</text>

                {/* Salt Bridge */}
                <path d="M106 122 L106 66 Q170 46 234 66 L234 122" fill="none" stroke="#34D399" strokeWidth="14" strokeLinecap="round" opacity="0.28" />
                <text x="170" y="68" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="monospace">
                  Salt Bridge (Anions ← | → Cations)
                </text>

                {/* External Circuit Wire & Voltmeter */}
                <path d="M61 64 L61 24 L138 24" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
                <circle cx="170" cy="24" r="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <text x="170" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  {calc.E0_cell_V.toFixed(2)}V
                </text>
                {circuitClosed ? (
                  <>
                    <path d="M184 24 L279 24 L279 64" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
                    <polygon points="122,24 114,19 114,29" fill="#FBBF24" />
                    <text x="170" y="10" textAnchor="middle" fill="#FBBF24" fontSize="8.5" fontFamily="monospace">
                      e⁻ flow: Anode → Cathode (External Wire Only)
                    </text>
                  </>
                ) : (
                  <>
                    <path d="M210 24 L279 24 L279 64" fill="none" stroke="#FB7185" strokeWidth="2.5" />
                    <line x1="184" y1="24" x2="206" y2="12" stroke="#FB7185" strokeWidth="2.5" />
                    <text x="170" y="10" textAnchor="middle" fill="#FDA4AF" fontSize="8.5" fontFamily="monospace">
                      Switch OPEN: E° = {calc.E0_cell_V.toFixed(2)} V (Zero Sustained Flow)
                    </text>
                  </>
                )}
              </svg>
            )}
          </div>

          <div className="lg:col-span-6 space-y-3 font-mono">
            <div className="p-3 rounded-xl bg-[#060916] border border-white/10 space-y-1">
              <div className="text-[10px] text-amber-300 uppercase font-bold">Anode (Oxidation Half-Reaction)</div>
              <div className="text-white">{cell.anodeHalf} · E°_red = {cell.e0_anode.toFixed(2)} V</div>
            </div>
            <div className="p-3 rounded-xl bg-[#060916] border border-white/10 space-y-1">
              <div className="text-[10px] text-cyan-300 uppercase font-bold">Cathode (Reduction Half-Reaction)</div>
              <div className="text-white">{cell.cathodeHalf} · E°_red = +{cell.e0_cathode.toFixed(2)} V</div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-1">
              <div className="text-white font-bold">Cell Notation: {cell.cellNotation}</div>
              <div className="text-emerald-300 font-extrabold text-sm">
                E°_cell = {cell.e0_cathode.toFixed(2)} − ({cell.e0_anode.toFixed(2)}) = +{calc.E0_cell_V.toFixed(2)} V
              </div>
              <div className="text-cyan-200">
                Δ_r G° = −{cell.n} × 96485 × {calc.E0_cell_V.toFixed(2)} = {calc.deltaG0_kJ_mol.toFixed(1)} kJ/mol
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Electrons Never Swim Through the Salt Bridge:</strong>{' '}
          Electrons flow exclusively through the external metallic wire (anode <InlineMath math="\to" /> cathode),
          while ions migrate inside the salt bridge (anions toward the anode beaker, cations toward the cathode
          beaker). Anode is ALWAYS oxidation even though its sign flips between galvanic (−) and electrolytic (+)!
        </p>
      </div>
    </div>
  );
};
