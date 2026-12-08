import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface DiazoniumReplacement {
  id: string;
  targetGroup: string;
  reagent: string;
  namedReaction: string;
  equation: string;
  note: string;
}

const DISPLACEMENT_ROUTES: DiazoniumReplacement[] = [
  {
    id: 'sandmeyer',
    targetGroup: '–Cl, –Br, or –CN',
    reagent: 'CuCl/HCl, CuBr/HBr, or CuCN/KCN',
    namedReaction: 'Sandmeyer Reaction (Cu⁺ salts)',
    equation: String.raw`\text{ArN}_2^+\text{Cl}^- \xrightarrow{\text{Cu}_2\text{Cl}_2/\text{HCl or CuCN/KCN}} \text{Ar–Cl (or Ar–CN)} + \text{N}_2\uparrow`,
    note: 'Higher yield than Gattermann; best laboratory route to aryl nitriles (ArCN → ArCOOH)!',
  },
  {
    id: 'gattermann',
    targetGroup: '–Cl or –Br',
    reagent: 'Cu powder + HCl (or HBr)',
    namedReaction: 'Gattermann Reaction (Metallic Cu⁰)',
    equation: String.raw`\text{ArN}_2^+\text{Cl}^- \xrightarrow{\text{Cu/HCl}} \text{Ar–Cl} + \text{N}_2\uparrow + \text{CuCl}`,
    note: 'Uses copper powder + halogen acid instead of Cu(I) halide salts.',
  },
  {
    id: 'iodide',
    targetGroup: '–I (Aryl Iodide)',
    reagent: 'Warm aqueous KI (No Cu⁺ needed!)',
    namedReaction: 'Direct Iodide Displacement',
    equation: String.raw`\text{ArN}_2^+\text{Cl}^- + \text{KI} \xrightarrow{\Delta} \text{Ar–I} + \text{KCl} + \text{N}_2\uparrow`,
    note: 'Direct electrophilic iodination of benzene fails reversibly; ArN₂⁺ + KI gives clean iodobenzene!',
  },
  {
    id: 'balz_schiemann',
    targetGroup: '–F (Fluoroarene)',
    reagent: '1) HBF₄   2) Heat (Δ)',
    namedReaction: 'Balz–Schiemann Reaction',
    equation: String.raw`\text{ArN}_2^+\text{Cl}^- \xrightarrow{\text{HBF}_4} \text{ArN}_2^+\text{BF}_4^- \xrightarrow{\Delta} \text{Ar–F} + \text{BF}_3\uparrow + \text{N}_2\uparrow`,
    note: 'The standard textbook route to fluorobenzene (direct fluorination of benzene is dangerously explosive!).',
  },
  {
    id: 'deamination',
    targetGroup: '–H (Complete Deamination)',
    reagent: 'H₃PO₂ + H₂O (hypophosphorous acid) OR CH₃CH₂OH',
    namedReaction: 'Mild Reduction (NH₂ → H)',
    equation: String.raw`\text{ArN}_2^+\text{Cl}^- + \text{H}_3\text{PO}_2 + \text{H}_2\text{O} \longrightarrow \text{Ar–H} + \text{N}_2\uparrow + \text{H}_3\text{PO}_3 + \text{HCl}`,
    note: 'Crucial trick: use –NH₂ as an o/p directing temporary guide, then erase it completely with H₃PO₂ or EtOH!',
  },
  {
    id: 'phenol_nitro',
    targetGroup: '–OH or –NO₂',
    reagent: 'Warm H₂O (283 K+) for –OH | 1) HBF₄ 2) NaNO₂/Cu, Δ for –NO₂',
    namedReaction: 'Hydrolysis / Nitro Replacement',
    equation: String.raw`\text{ArN}_2^+\text{BF}_4^- \xrightarrow{\text{NaNO}_2/\text{Cu},\,\Delta} \text{Ar–NO}_2 + \text{N}_2\uparrow + \text{NaBF}_4`,
    note: 'Hydrolysis gives clean phenol; NaNO₂/Cu on diazonium fluoroborate inserts –NO₂ anywhere –NH₂ used to be.',
  },
];

export const Module08DiazoniumDisplacement: React.FC = () => {
  const [routeId, setRouteId] = useState<string>('deamination');
  const current =
    DISPLACEMENT_ROUTES.find((d) => d.id === routeId) || DISPLACEMENT_ROUTES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why <InlineMath math={String.raw`\text{–N}_2^+`} /> Is Chemistry’s Ultimate Aromatic Leaving Group
        </h3>
        <p>
          Molecular nitrogen (<InlineMath math={String.raw`\text{N}_2`} />) has a triple bond energy of <InlineMath math={String.raw`945\text{ kJ mol}^{-1}`} /> and escapes as a gas, driving reactions thermodynamically downhill. Because direct halogenation with <InlineMath math={String.raw`\text{F}_2`} /> or <InlineMath math={String.raw`\text{I}_2`} />, or direct hydroxylation/cyanation on benzene fails, converting an arylamine to{' '}
          <InlineMath math={String.raw`\text{ArN}_2^+`} /> unlocks seven clean transformations replacing <InlineMath math={String.raw`\text{–N}_2^+`} /> with{' '}
          <InlineMath math={String.raw`\text{–Cl, –Br, –CN, –I, –F, –H, –OH}`} />, or <InlineMath math={String.raw`\text{–NO}_2`} />.
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 08
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Arenediazonium Functional Group Converter
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {DISPLACEMENT_ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRouteId(r.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                routeId === r.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {r.targetGroup}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2.5 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-cyan-300">{current.namedReaction}</span>
            <span className="text-emerald-300">Reagent: {current.reagent}</span>
          </div>
          <BlockMath math={current.equation} />
          <p className="text-xs text-slate-400">{current.note}</p>
        </div>
      </section>
    </div>
  );
};
