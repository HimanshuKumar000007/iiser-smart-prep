import React, { useState } from 'react';
import { Hexagon, CheckCircle2 } from 'lucide-react';
import { classifyHuckelAromaticity } from './chemHydrocarbonsEngine';
import { InlineMath } from './MathView';

export const Module08AromaticHuckel: React.FC = () => {
  const [piElectrons, setPiElectrons] = useState<number>(6);
  const [isCyclic, setIsCyclic] = useState<boolean>(true);
  const [isPlanar, setIsPlanar] = useState<boolean>(true);
  const [isConjugated, setIsConjugated] = useState<boolean>(true);

  const res = classifyHuckelAromaticity({
    piElectrons,
    isCyclic,
    isPlanar,
    isFullyConjugated: isConjugated,
  });

  const presets = [
    { label: 'Benzene (6π)', pi: 6, cyc: true, pl: true, conj: true },
    { label: 'Cyclopropenyl⁺ (2π)', pi: 2, cyc: true, pl: true, conj: true },
    { label: 'Cyclopentadienyl⁻ (6π)', pi: 6, cyc: true, pl: true, conj: true },
    { label: 'Cyclobutadiene (4π)', pi: 4, cyc: true, pl: true, conj: true },
    { label: 'COT [8]annulene (Tub)', pi: 8, cyc: true, pl: false, conj: true },
    { label: 'Cyclohexa-1,3-diene (sp³ CH₂)', pi: 4, cyc: true, pl: true, conj: false },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          8.1 Structure of Benzene &amp; Hückel’s <InlineMath math={String.raw`(4n + 2)\pi`} /> Aromaticity Rule
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Although Kekulé benzene looks like a triene, X-ray diffraction reveals a perfectly planar hexagon where all six C–C bonds share identical length <InlineMath math={String.raw`139\ \text{pm}`} /> (midway between <InlineMath math={String.raw`154\ \text{pm}`} /> single and <InlineMath math={String.raw`134\ \text{pm}`} /> double bonds), and its heat of hydrogenation sits <InlineMath math={String.raw`150\ \text{kJ mol}^{-1}`} /> below three hypothetical isolated double bonds (resonance energy).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5">
            <div className="font-mono font-bold text-emerald-300 uppercase">Aromatic</div>
            <p className="text-slate-300 mt-1">Cyclic, planar, completely conjugated ring + <InlineMath math={String.raw`(4n+2)\pi`} /> electrons (<InlineMath math={String.raw`2, 6, 10, 14\ldots`} />).</p>
          </div>
          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-3.5">
            <div className="font-mono font-bold text-rose-300 uppercase">Anti-Aromatic</div>
            <p className="text-slate-300 mt-1">Cyclic, planar, completely conjugated ring + <InlineMath math={String.raw`4n\,\pi`} /> electrons (<InlineMath math={String.raw`4, 8\ldots`} />).</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/[0.03] p-3.5">
            <div className="font-mono font-bold text-slate-300 uppercase">Non-Aromatic</div>
            <p className="text-slate-300 mt-1">Breaks cyclic planarity (like tub-shaped cyclooctatetraene) or contains an <InlineMath math="sp^3" /> interruption.</p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Hexagon className="w-5 h-5 text-amber-400" />
            Hückel <InlineMath math={String.raw`(4n+2)\pi`} /> Aromaticity Classifier
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setPiElectrons(p.pi);
                setIsCyclic(p.cyc);
                setIsPlanar(p.pl);
                setIsConjugated(p.conj);
              }}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-300">Delocalised π Electrons</span>
              <span className="font-mono font-bold text-amber-300">{piElectrons} π e⁻</span>
            </div>
            <input
              type="range"
              min={2}
              max={18}
              step={2}
              value={piElectrons}
              onChange={(e) => setPiElectrons(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: 'Cyclic', val: isCyclic, set: setIsCyclic },
                { label: 'Planar', val: isPlanar, set: setIsPlanar },
                { label: 'Continuous p-loop', val: isConjugated, set: setIsConjugated },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => t.set(!t.val)}
                  className={`px-2.5 py-1 rounded border cursor-pointer ${
                    t.val ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200' : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                  }`}
                >
                  {t.label}: {t.val ? 'YES' : 'NO'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-4 flex flex-col justify-between space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-slate-400">Hückel Verdict</span>
              <span
                className={`text-lg font-extrabold font-mono ${
                  res.classification === 'Aromatic'
                    ? 'text-emerald-300'
                    : res.classification === 'Anti-Aromatic'
                    ? 'text-rose-300'
                    : 'text-amber-300'
                }`}
              >
                {res.classification}
              </span>
            </div>
            <p className="text-slate-300 flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <span>{res.reason}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
