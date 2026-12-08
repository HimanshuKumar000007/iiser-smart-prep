import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { computeWaterSplitting } from './bioPlantPhysioEngine';

export const Module03LightReaction: React.FC = () => {
  const [activeSystem, setActiveSystem] = useState<'ps2' | 'ps1'>('ps2');
  const [h2oMolecules, setH2oMolecules] = useState(2);
  const split = computeWaterSplitting(h2oMolecules);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Antenna Complexes, Reaction Centres (P680 vs P700) &amp; Water Splitting
        </h3>
        <p>
          Inside thylakoid membranes, pigments organize into hundreds of antenna molecules forming <strong>Light-Harvesting Complexes (LHC)</strong> funnelling excitation energy (resonance energy transfer—NOT electron movement!) into a single special pair of <strong>Chlorophyll a reaction-centre</strong> molecules. Only at the reaction centre does true <strong>charge separation</strong> eject a high-energy electron to a primary electron acceptor.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>Photosystem II (PSII — Reaction Centre <span className="font-mono text-emerald-300">P680</span>):</strong> Named second historically, yet operates <strong>FIRST</strong> in linear electron flow! Oxidized P680⁺ is an extraordinarily strong oxidant capable of pulling electrons from water via the lumen-side <strong>Oxygen-Evolving Complex (Mn₄CaO₅ cluster)</strong>.</li>
          <li><strong>Photosystem I (PSI — Reaction Centre <span className="font-mono text-sky-300">P700</span>):</strong> Discovered first; absorbs up to ~700 nm, receiving electrons downstream via plastocyanin and reducing ferredoxin → NADP⁺.</li>
        </ul>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`2\mathrm{H_2O} \xrightarrow{\text{PSII (OEC, light)}} \mathrm{O_2}\uparrow + 4\mathrm{H^+_{\text{lumen}}} + 4e^-`} />
          <p className="text-[11px] text-slate-400">
            Theoretical Idealized Quantum Accounting: moving 4 e⁻ through both PSII (4 excitations) and PSI (4 excitations) requires a theoretical minimum of <strong>8 photochemical excitations per O₂ evolved</strong> (real quantum requirements are slightly higher due to physiological losses).
          </p>
        </div>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 03
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Photosystem Excitation &amp; Water-Splitting Studio
            </h4>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveSystem('ps2')}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                activeSystem === 'ps2' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              PSII (P680 — 1st in Flow)
            </button>
            <button
              type="button"
              onClick={() => setActiveSystem('ps1')}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                activeSystem === 'ps1' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              PSI (P700 — 2nd in Flow)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <svg viewBox="0 0 320 185" className="w-full h-auto block" role="img" aria-label={activeSystem === 'ps2' ? 'Photosystem II reaction centre and water splitting' : 'Photosystem I reaction centre and NADP+ reduction'}>
            <rect width="320" height="185" rx="10" fill="#050814" />
            <ellipse cx="160" cy="92" rx="105" ry="58" fill="#065f46" fillOpacity="0.4" stroke="#22c55e" strokeWidth="2.5" />
            <circle cx="160" cy="92" r="24" fill={activeSystem === 'ps2' ? '#10b981' : '#0ea5e9'} stroke="#fde047" strokeWidth="2.5" />
            <text x="160" y="96" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
              {activeSystem === 'ps2' ? 'P680' : 'P700'}
            </text>
            {/* Photon arrow */}
            <path d="M55 24 L132 76" stroke="#fde047" strokeWidth="2.5" strokeDasharray="4 2" />
            <text x="48" y="20" fill="#fde047" fontSize="9.5">hν photon → LHC excitation</text>
            {/* Primary acceptor */}
            <rect x="215" y="34" width="76" height="24" rx="6" fill="#1e293b" stroke="#38bdf8" />
            <text x="253" y="49" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="bold">
              {activeSystem === 'ps2' ? 'Pheophytin / PQ' : 'Fe–S / Fd → NADP⁺'}
            </text>
            <line x1="178" y1="74" x2="215" y2="48" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="160" y="168" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="bold">
              {activeSystem === 'ps2'
                ? 'Lumen Mn₄Ca OEC: 2H₂O → O₂ + 4H⁺ + 4e⁻ restores P680⁺'
                : 'Plastocyanin donates e⁻ from Cyt b₆f to restore P700⁺'}
            </text>
          </svg>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1 font-mono">
              <div className="flex justify-between">
                <span className="text-sky-300">Water Molecules Split at PSII OEC</span>
                <span className="text-amber-300 font-bold">{h2oMolecules} H₂O</span>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                step={2}
                value={h2oMolecules}
                onChange={(e) => setH2oMolecules(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>

            <div className="grid grid-cols-3 gap-2 font-mono text-center">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">O₂ Released</div>
                <strong className="text-emerald-300">{split.o2}</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Lumen H⁺</div>
                <strong className="text-rose-300">{split.protons}</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Electrons e⁻</div>
                <strong className="text-sky-300">{split.electrons}</strong>
              </div>
            </div>
            <p className="text-slate-300">
              Both PSII and PSI contain reaction-centre Chlorophyll a; they differ in protein environment shifting peak red absorption from 680 nm to 700 nm.
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Photosystem II (PSII) vs Photosystem I (PSI)"
        headers={['Property', 'Photosystem II (PSII)', 'Photosystem I (PSI)']}
        rows={[
          ['Reaction-Centre Chlorophyll a', 'P680', 'P700'],
          ['Operational Sequence in Linear Flow', 'Operates FIRST', 'Operates SECOND'],
          ['Thylakoid Localization', 'Concentrated in appressed GRANA thylakoids', 'Grana margins & unstacked STROMA LAMELLAE'],
          ['Immediate Electron Donor', 'Water via lumen Oxygen-Evolving Complex (2H₂O → O₂ + 4H⁺ + 4e⁻)', 'Plastocyanin (copper protein from Cyt b₆f)'],
          ['Cyclic Photophosphorylation Role', 'Not involved directly', 'Sole photosystem in cyclic ATP-only loop'],
        ]}
      />

      <ConceptualTrapCard title="Photosystem II Operates BEFORE Photosystem I">
        <strong>Common Trap:</strong> Thinking PSI operates before PSII because of their Roman numerals, or assuming antennae pass electrons rather than excitation energy.
        <br />
        <strong>Correction:</strong> Numerals reflect historical discovery order. In linear photosynthesis, PSII oxidizes water first, passes electrons down Cyt b₆f to PSI, and only the reaction centre ejects electrons.
      </ConceptualTrapCard>
    </div>
  );
};
