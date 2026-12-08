import React, { useState } from 'react';
import { AlertTriangle, FlaskConical } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

const HALOMETHANES = [
  {
    id: 'ch2cl2',
    name: 'Dichloromethane (CH₂Cl₂)',
    uses: 'Paint remover, aerosol propellant, pharmaceutical extraction solvent.',
    hazard: 'Central nervous system depressant; mild exposure impairs vision/hearing; direct contact causes redness.',
  },
  {
    id: 'chcl3',
    name: 'Trichloromethane / Chloroform (CHCl₃)',
    uses: 'Solvent for fats, alkaloids, iodine, and Freon R-22 feedstock (replaced as anaesthetic by safer ether/halothane).',
    hazard: 'Slowly photo-oxidises in air/light into lethal PHOSGENE (COCl₂). Always stored filled to the brim in dark-coloured bottles containing ~1% ethanol (converts trace COCl₂ to harmless diethyl carbonate!).',
  },
  {
    id: 'chi3',
    name: 'Triiodomethane / Iodoform (CHI₃)',
    uses: 'Yellow crystalline solid formerly used as topical wound antiseptic (antibacterial action stems from liberated free I₂, not CHI₃ itself!).',
    hazard: 'Strong characteristic medicinal odour; replaced by less odorous iodine formulations.',
  },
  {
    id: 'ccl4',
    name: 'Tetrachloromethane / Carbon Tetrachloride (CCl₄)',
    uses: 'Dry cleaning, refrigerant synthesis feedstock, fire extinguishers ("Pyrene").',
    hazard: 'Reacting CCl₄ vapour with hot steam over burning fires generates toxic PHOSGENE; causes severe liver toxicity and stratospheric ozone depletion.',
  },
];

export const Module09PolyhalogensSimple: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('chcl3');
  const active = HALOMETHANES.find((h) => h.id === selectedId) || HALOMETHANES[1];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          9.1 Halomethane Polyhalogen Compounds &amp; Chloroform–Phosgene Preservation
        </h3>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`2\,\text{CHCl}_3 + \text{O}_2 \xrightarrow{\text{light } h\nu} 2\,\text{COCl}_2\ (\text{Phosgene}) + 2\,\text{HCl}`} />
          <p className="text-xs text-cyan-300 text-center">
            Adding 1% <InlineMath math={String.raw`\text{C}_2\text{H}_5\text{OH}`} /> scavenges any trace <InlineMath math={String.raw`\text{COCl}_2`} /> into non-toxic diethyl carbonate <InlineMath math={String.raw`(\text{C}_2\text{H}_5\text{O})_2\text{C=O}`} />!
          </p>
        </div>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Halomethane Applications &amp; Toxicity Inspector
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {HALOMETHANES.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedId(h.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                selectedId === h.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {h.name.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <div className="text-base font-bold text-amber-300">{active.name}</div>
          <p className="text-white">
            <strong>Primary Uses:</strong> {active.uses}
          </p>
          <p className="text-rose-200 flex items-start gap-2 pt-1">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong>Health &amp; Chemical Hazard:</strong> {active.hazard}
            </span>
          </p>
        </div>
      </section>
    </div>
  );
};
