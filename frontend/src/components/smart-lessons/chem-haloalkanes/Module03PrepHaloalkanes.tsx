import React, { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { BlockMath, InlineMath } from './MathView';

const HALOALKANE_ROUTES = [
  {
    id: 'darzens',
    name: 'Darzens Method (ROH + SOCl₂)',
    eq: String.raw`\text{R–OH} + \text{SOCl}_2 \longrightarrow \text{R–Cl} + \text{SO}_2\uparrow + \text{HCl}\uparrow`,
    highlight: 'Preferred industrial & lab method because both side-products (SO₂ and HCl) escape cleanly as gases!',
  },
  {
    id: 'groove',
    name: 'Alcohol + HX (ZnCl₂ Catalyst)',
    eq: String.raw`\text{R–OH} + \text{HCl} \xrightarrow{\text{anhyd. ZnCl}_2} \text{R–Cl} + \text{H}_2\text{O}`,
    highlight: 'Reactivity: 3° > 2° > 1° (Lucas reagent test); 3° alcohols react even at room temperature without ZnCl₂.',
  },
  {
    id: 'finkelstein',
    name: 'Finkelstein Halogen Exchange',
    eq: String.raw`\text{R–Cl/Br} + \text{NaI} \xrightarrow{\text{dry acetone}} \text{R–I} + \text{NaCl/NaBr}\downarrow`,
    highlight: 'NaCl/NaBr precipitate in dry acetone, shifting equilibrium cleanly toward alkyl iodide (Le Chatelier!).',
  },
  {
    id: 'swarts',
    name: 'Swarts Fluorination',
    eq: String.raw`\text{CH}_3\text{–Br} + \text{AgF} \longrightarrow \text{CH}_3\text{–F} + \text{AgBr}\downarrow`,
    highlight: 'Best mild synthesis of alkyl fluorides using heavy metal fluorides (AgF, Hg₂F₂, CoF₂, SbF₃).',
  },
];

export const Module03PrepHaloalkanes: React.FC = () => {
  const [routeId, setRouteId] = useState<string>('darzens');
  const active = HALOALKANE_ROUTES.find((r) => r.id === routeId) || HALOALKANE_ROUTES[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Preparations of Haloalkanes: From Alcohols, Hydrocarbons &amp; Halogen Exchange
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Alcohols convert smoothly to alkyl halides via <InlineMath math={String.raw`\text{HX}`} />, <InlineMath math={String.raw`\text{PX}_3`} /> (including in-situ <InlineMath math={String.raw`\text{Red P}/\text{Br}_2`} /> or <InlineMath math={String.raw`\text{I}_2`} />), <InlineMath math={String.raw`\text{PCl}_5`} />, or thionyl chloride (<InlineMath math={String.raw`\text{SOCl}_2`} />). Note that phenols (<InlineMath math={String.raw`\text{Ar–OH}`} />) <strong className="text-rose-300">cannot</strong> be converted to aryl halides by HX because the C–O bond carries partial double-bond resonance strength!
        </p>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Haloalkane Synthetic Route Selector
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {HALOALKANE_ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRouteId(r.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                routeId === r.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <BlockMath math={active.eq} />
          <p className="text-slate-300">{active.highlight}</p>
        </div>
      </section>

      {/* Worked Example #1 (1 of 3 in Chapter 15) */}
      <SolvedExampleCard
        title="Worked Example 1: Why Thionyl Chloride (SOCl₂) & Dry Acetone Drive Reactions to Completion"
        principle="Gas Evolution & Precipitation Le Chatelier Shifts"
        problem="Explain why (a) SOCl₂ is preferred over PCl₅ for converting R–OH to R–Cl, and (b) Finkelstein synthesis requires dry acetone rather than water."
        steps={[
          {
            label: '(a) Darzens Gas-Phase Cleanup',
            content: String.raw`\text{R–OH} + \text{SOCl}_2 \to \text{R–Cl} + \text{SO}_2(g)\uparrow + \text{HCl}(g)\uparrow \text{ (unlike liquid POCl}_3 \text{ byproduct from PCl}_5\text{).}`,
          },
          {
            label: '(b) Selective NaCl / NaBr Precipitation in Dry Acetone',
            content: String.raw`\text{NaI dissolves in acetone whereas NaCl and NaBr do not, precipitating out and pulling equilibrium forward to } \text{R–I}.`,
          },
        ]}
        answer="(a) SO₂ and HCl escape as gases leaving pure R–Cl; (b) NaCl/NaBr precipitate in dry acetone."
        insight="In water, NaCl stays dissolved AND H₂O hydrolyses R–I back, whereas dry acetone selectively precipitates NaCl/NaBr while dissolving NaI."
      />
    </div>
  );
};
