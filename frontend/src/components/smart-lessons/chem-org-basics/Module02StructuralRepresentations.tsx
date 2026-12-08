import React, { useState } from 'react';
import { Layers, Calculator } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { computeIHD } from './chemOrgBasicsEngine';

export const Module02StructuralRepresentations: React.FC = () => {
  const [repMode, setRepMode] = useState<'complete' | 'condensed' | 'bondline'>('bondline');
  const [cCount, setCCount] = useState<number>(6);
  const [hCount, setHCount] = useState<number>(6);
  const [xCount, setXCount] = useState<number>(0);
  const [nCount, setNCount] = useState<number>(0);

  const ihdRes = computeIHD({ C: cCount, H: hCount, X: xCount, N: nCount });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Structural Representations, 3D Wedge–Dash &amp; Degree of Unsaturation (IHD)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#050916] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">2D Formula Hierarchy</div>
            <ul className="text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li><strong className="text-white">Complete structural:</strong> draws every bond dash explicitly (e.g. every C–H).</li>
              <li><strong className="text-white">Condensed:</strong> omits C–H dashes (<InlineMath math={String.raw`\text{CH}_3\text{CH}_2\text{CH}(\text{OH})\text{CH}_3`} />).</li>
              <li><strong className="text-white">Bond-line (Skeletal):</strong> zig-zag vertices and termini represent carbons; hydrogens on carbon are implicit while heteroatoms (<InlineMath math={String.raw`\text{O}, \text{N}, \text{Cl}`} />) and H attached to them are drawn explicitly.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#050916] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">3D Wedge–Dash Convention</div>
            <ul className="text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li><strong className="text-white">Normal line:</strong> bonds lying in the plane of the screen/paper.</li>
              <li><strong className="text-white">Solid wedge:</strong> bond projecting towards the observer (out of plane).</li>
              <li><strong className="text-white">Hashed wedge:</strong> bond receding away from the observer (behind plane).</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`\text{IHD (Double Bond Equivalents)} = C + 1 - \frac{H + X - N}{2}`} />
          <p className="text-xs text-slate-400 text-center">
            Each ring OR <InlineMath math={String.raw`\pi`} /> bond adds <InlineMath math="1" /> unit of unsaturation (triple bond = <InlineMath math="2" />; benzene ring = <InlineMath math={String.raw`1\text{ ring} + 3\pi = 4`} />). Divalent O and S drop out!
          </p>
        </div>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Layers className="w-5 h-5 text-amber-400" />
            Structural Notation Switcher &amp; IHD Calculator
          </h3>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'complete' as const, label: 'Complete (3-Methylbutan-2-ol)' },
              { id: 'condensed' as const, label: 'Condensed Formula' },
              { id: 'bondline' as const, label: 'Bond-Line Representation' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRepMode(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  repMode === tab.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg bg-[#090E21] p-4 font-mono text-sm text-cyan-300 text-center">
            {repMode === 'complete' &&
              'H₃C–CH(CH₃)–CH(OH)–CH₃ with all 12 C–H and 1 O–H dashes drawn explicitly'}
            {repMode === 'condensed' && 'CH₃CH(CH₃)CH(OH)CH₃  or  (CH₃)₂CHCH(OH)CH₃'}
            {repMode === 'bondline' &&
              'Zig-zag 4-carbon chain with methyl branch at C-3 and explicit –OH vertex at C-2 (implicit C & C–H)'}
          </div>
        </div>

        {/* IHD Calculator */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="flex items-center gap-2 font-mono uppercase text-emerald-300 font-bold">
            <Calculator className="w-4 h-4" />
            Index of Hydrogen Deficiency (IHD / DBE) Solver
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">Carbons (C)</span>
              <input type="number" min={0} value={cCount} onChange={(e) => setCCount(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Hydrogens (H)</span>
              <input type="number" min={0} value={hCount} onChange={(e) => setHCount(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Halogens (X)</span>
              <input type="number" min={0} value={xCount} onChange={(e) => setXCount(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Nitrogens (N)</span>
              <input type="number" min={0} value={nCount} onChange={(e) => setNCount(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-slate-300">
              {ihdRes.validEvenParity
                ? `Valid neutral closed-shell formula: ${ihdRes.ihd} total rings + π bonds`
                : 'Non-integer or negative IHD: corresponds to a radical, ion, or impossible valence formula'}
            </span>
            <span className="font-mono font-extrabold text-lg text-amber-300">
              IHD = {ihdRes.ihd.toFixed(1)}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
