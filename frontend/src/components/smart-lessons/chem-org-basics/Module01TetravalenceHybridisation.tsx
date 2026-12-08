import React, { useState } from 'react';
import { Atom, Sparkles } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { CARBON_HYBRIDISATIONS, countSigmaPiBonds } from './chemOrgBasicsEngine';

export const Module01TetravalenceHybridisation: React.FC = () => {
  const [selectedHyb, setSelectedHyb] = useState<'sp3' | 'sp2' | 'sp'>('sp2');
  const [singleB, setSingleB] = useState<number>(6);
  const [doubleB, setDoubleB] = useState<number>(1);
  const [tripleB, setTripleB] = useState<number>(0);

  const spec = CARBON_HYBRIDISATIONS.find((h) => h.id === selectedHyb) || CARBON_HYBRIDISATIONS[0];
  const bondCounts = countSigmaPiBonds({
    singleBonds: singleB,
    doubleBonds: doubleB,
    tripleBonds: tripleB,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          1.1 General Introduction, Catenation &amp; Hybridisation Shapes of Carbon
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          After Friedrich Wöhler synthesised urea (<InlineMath math={String.raw`\text{NH}_2\text{CONH}_2`} />) from inorganic ammonium cyanate in 1828, the Vital Force myth collapsed. Carbon dominates molecular chemistry due to two unmatched traits: <strong className="text-white">tetravalence</strong> (four valence electrons forming strong covalent bonds) and <strong className="text-amber-300">catenation</strong> (forming stable chains, rings, and multiple bonds with C, H, N, O, S, halogens).
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\%s\text{-character: } sp\ (50\%) > sp^2\ (33.3\%) > sp^3\ (25\%)`} />
          <p className="text-xs text-slate-300 text-center">
            Because <InlineMath math="s" />-orbitals lie closer to the nucleus than <InlineMath math="p" />-orbitals, higher <InlineMath math={String.raw`\%s`} />-character pulls bonding electrons tighter: <strong className="text-cyan-300">electronegativity rises</strong> while <strong className="text-emerald-300">bond length shrinks</strong> and bond strength grows!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">σ vs π Bonds</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Every single covalent bond is a head-on <InlineMath math={String.raw`\sigma`} /> bond (free rotation allowed). Each double bond contains <InlineMath math={String.raw`1\sigma + 1\pi`} /> (sideways overlap locks planar rotation), and each triple bond contains <InlineMath math={String.raw`1\sigma + 2\pi`} />.
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">Hybridisation Identification Rule</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Count <InlineMath math={String.raw`\sigma`} /> bonds around neutral tetravalent carbon: <InlineMath math={String.raw`4\sigma \to sp^3`} />, <InlineMath math={String.raw`3\sigma + 1\pi \to sp^2`} />, <InlineMath math={String.raw`2\sigma + 2\pi \to sp`} /> (including cumulative double bonds as in <InlineMath math={String.raw`\text{CH}_2=\text{C}=\text{CH}_2`} /> central <InlineMath math="sp" /> carbon!).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Atom className="w-5 h-5 text-amber-400" />
            Carbon Hybridisation, % s-Character &amp; σ/π Counter
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {CARBON_HYBRIDISATIONS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedHyb(h.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                selectedHyb === h.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-[#050916] text-slate-300 border-white/10 hover:bg-white/5'
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">Geometry &amp; Angle</span>
            <div className="text-sm font-bold text-white mt-1">{spec.geometry}</div>
            <div className="font-mono text-amber-300">{spec.bondAngleDeg}°</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">% s-Character</span>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-1">{spec.sCharacterPct}%</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">Electronegativity</span>
            <div className="text-lg font-bold font-mono text-emerald-300 mt-1">
              {spec.relativeElectronegativity.toFixed(2)}
            </div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">C–C / C–H Length</span>
            <div className="text-sm font-bold font-mono text-white mt-1">
              {spec.ccBondLengthPm} pm / {spec.chBondLengthPm} pm
            </div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-3.5">
            <span className="text-amber-300 font-mono">Carbon σ / π</span>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {spec.sigmaCount}σ, {spec.piCount}π
            </div>
          </div>
        </div>

        {/* Molecule σ & π Bond Counter */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            Molecule Total σ and π Bond Calculator
          </div>
          <div className="grid grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">Single Bonds (–)</span>
              <input type="number" min={0} value={singleB} onChange={(e) => setSingleB(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Double Bonds (=)</span>
              <input type="number" min={0} value={doubleB} onChange={(e) => setDoubleB(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Triple Bonds (≡)</span>
              <input type="number" min={0} value={tripleB} onChange={(e) => setTripleB(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
          </div>
          <div className="font-mono text-slate-200 pt-1">
            Total = <strong className="text-amber-300">{bondCounts.totalSigma} σ bonds</strong> and{' '}
            <strong className="text-cyan-300">{bondCounts.totalPi} π bonds</strong>{' '}
            <span className="text-slate-400">(Try tetracyanoethylene C₂(CN)₄: 5 single + 1 double + 4 triple = 9σ, 9π!)</span>
          </div>
        </div>
      </section>
    </div>
  );
};
