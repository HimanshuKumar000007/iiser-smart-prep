import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface AcidPrepRoute {
  id: string;
  label: string;
  startingMaterial: string;
  reagents: string;
  product: string;
  carbonChange: string;
  caveat: string;
}

const ACID_PREP_ROUTES: AcidPrepRoute[] = [
  {
    id: 'jones_oxidation',
    label: '1° Alcohol / Aldehyde',
    startingMaterial: 'R–CH₂OH or R–CHO',
    reagents: 'alkaline KMnO₄/H₃O⁺ OR CrO₃–H₂SO₄ (Jones reagent)',
    product: 'R–COOH (same carbon chain)',
    carbonChange: 'ΔC = 0 (Direct oxidation)',
    caveat: 'Jones reagent cleanly oxidises 1° alcohols without breaking double bonds elsewhere if mild.',
  },
  {
    id: 'alkylbenzene',
    label: 'Alkylbenzene Side-Chain',
    startingMaterial: 'C₆H₅–CH₃, C₆H₅–CH₂CH₃, or C₆H₅–CH(CH₃)₂',
    reagents: '1) KMnO₄–KOH, heat   2) dil. H₂SO₄ (H₃O⁺)',
    product: 'C₆H₅–COOH (Benzoic acid regardless of 1°/2° chain length)',
    carbonChange: 'Side chain stripped to 1 carboxyl C',
    caveat: 'Requires at least ONE benzylic H! tert-Butylbenzene (C₆H₅C(CH₃)₃) fails vigorous KMnO₄ oxidation.',
  },
  {
    id: 'nitrile_hydrolysis',
    label: 'Nitrile (+1 Carbon)',
    startingMaterial: 'R–X → R–C≡N (via KCN)',
    reagents: 'H⁺ or OH⁻ / H₂O, Δ (acidify if alkaline)',
    product: 'R–COOH + NH₄⁺ (or NH₃)',
    carbonChange: 'ΔC = +1 carbon relative to R–X',
    caveat: 'Mild controlled hydrolysis stops at amide (RCONH₂); full boiling hydrolysis reaches carboxylic acid.',
  },
  {
    id: 'grignard_co2',
    label: 'Grignard + Dry Ice (+1 C)',
    startingMaterial: 'R–MgX or Ar–MgX',
    reagents: '1) Solid CO₂ (Dry Ice), dry ether   2) H₃O⁺',
    product: 'R–COOH / Ar–COOH',
    carbonChange: 'ΔC = +1 carbon (works even for Ar–Br & hindered 3° R!)',
    caveat: 'Best when R–X is aryl, vinyl, or 3° where SN2 displacement with KCN fails!',
  },
  {
    id: 'ester_saponification',
    label: 'Ester Hydrolysis',
    startingMaterial: 'R–COOR′',
    reagents: 'dil. H₂SO₄ (reversible) OR NaOH/Δ followed by H₃O⁺ (irreversible)',
    product: 'R–COOH + R′–OH',
    carbonChange: 'Cleaves acyl–oxygen bond cleanly',
    caveat: 'Base hydrolysis gives sodium carboxylate first; mineral acid workup regenerates free acid.',
  },
];

export const Module08CarboxylicPreparations: React.FC = () => {
  const [routeId, setRouteId] = useState<string>('alkylbenzene');
  const route = ACID_PREP_ROUTES.find((r) => r.id === routeId) || ACID_PREP_ROUTES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Oxidation Routes */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Oxidation of <InlineMath math={String.raw`1^\circ`} /> Alcohols, Aldehydes &amp; Alkylbenzenes
        </h3>
        <p>
          Primary alcohols are oxidised directly to carboxylic acids using neutral/acidic/alkaline <InlineMath math={String.raw`\text{KMnO}_4`} />,{' '}
          <InlineMath math={String.raw`\text{K}_2\text{Cr}_2\text{O}_7/\text{H}_2\text{SO}_4`} />, or <strong>Jones reagent</strong> (<InlineMath math={String.raw`\text{CrO}_3\text{–H}_2\text{SO}_4`} />).
          In aromatic chemistry, vigorous alkaline <InlineMath math={String.raw`\text{KMnO}_4`} /> cleaves ANY <InlineMath math={String.raw`1^\circ`} /> or <InlineMath math={String.raw`2^\circ`} /> alkyl side-chain all the way down to a single{' '}
          <InlineMath math={String.raw`\text{–COOH}`} /> group (benzoic acid), provided the benzylic carbon carries at least one hydrogen atom!
        </p>
        <div className="rounded-xl border border-white/10 bg-[#090E20] p-3">
          <BlockMath math={String.raw`\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{CH}_3 \xrightarrow[\Delta]{\text{KMnO}_4/\text{KOH}} \text{C}_6\text{H}_5\text{COOK} \xrightarrow{\text{H}_3\text{O}^+} \text{C}_6\text{H}_5\text{COOH}`} />
        </div>
      </section>

      {/* Chain-Extension & Hydrolysis */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Nitrile Hydrolysis &amp; Grignard Carbonation (<InlineMath math={String.raw`+1`} /> Carbon Extensions)
        </h3>
        <p>
          Two indispensable synthetic steps add one carbon atom while creating <InlineMath math={String.raw`\text{–COOH}`} />:
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3 space-y-2">
          <BlockMath math={String.raw`\text{R–C}\equiv\text{N} \xrightarrow[\text{mild}]{\text{H}^+/\text{H}_2\text{O}} \text{R–CONH}_2 \xrightarrow[\Delta]{\text{H}_3\text{O}^+} \text{R–COOH} + \text{NH}_4^+`} />
          <BlockMath math={String.raw`\text{R–MgX} + \text{O}=\text{C}=\text{O} \ (\text{dry ice}) \xrightarrow{\text{dry ether}} \text{R–COO}^-\text{MgX}^+ \xrightarrow{\text{H}_3\text{O}^+} \text{R–COOH}`} />
        </div>
        <p className="text-sm text-slate-300">
          Acyl chlorides (<InlineMath math={String.raw`\text{RCOCl}`} />), anhydrides (<InlineMath math={String.raw`(\text{RCO})_2\text{O}`} />), and esters also hydrolyse cleanly in aqueous acid or base (saponification followed by acidification) back to carboxylic acids.
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 08
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Carboxylic Synthesis Pathway Selector
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {ACID_PREP_ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRouteId(r.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                routeId === r.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="font-mono text-xs text-amber-300">Substrate: {route.startingMaterial}</span>
            <span className="font-mono text-xs text-emerald-300">{route.carbonChange}</span>
          </div>
          <div className="text-white font-semibold">Reagents: {route.reagents}</div>
          <div className="text-cyan-200 font-mono text-xs">Product: {route.product}</div>
          <p className="text-xs text-slate-400 pt-1">IIT/IAT Trap Check: {route.caveat}</p>
        </div>
      </section>
    </div>
  );
};
