import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface BoilingTriple {
  id: string;
  carbons: number;
  alkaneBp: number;
  aldehydeBp: number;
  alcoholBp: number;
  acidBp: number;
  acidName: string;
  useNote: string;
}

const BOILING_SERIES: BoilingTriple[] = [
  {
    id: 'c1_c2',
    carbons: 1,
    alkaneBp: 111,
    aldehydeBp: 252,
    alcoholBp: 338,
    acidBp: 374,
    acidName: 'Methanoic acid (Formic acid, HCOOH)',
    useNote: 'Used in rubber, textile dyeing, leather tanning, and electroplating industries.',
  },
  {
    id: 'c2',
    carbons: 2,
    alkaneBp: 184,
    aldehydeBp: 294,
    alcoholBp: 351,
    acidBp: 391,
    acidName: 'Ethanoic acid (Acetic acid, CH₃COOH)',
    useNote: 'Glacial acetic acid is used as solvent, in vinegar (food industry), and vinyl acetate monomer.',
  },
  {
    id: 'c3',
    carbons: 3,
    alkaneBp: 231,
    aldehydeBp: 322,
    alcoholBp: 370,
    acidBp: 414,
    acidName: 'Propanoic acid (CH₃CH₂COOH)',
    useNote: 'Salts inhibit mould growth in baked foods; longer alkyl chain lowers water solubility slightly.',
  },
  {
    id: 'c4',
    carbons: 4,
    alkaneBp: 273,
    aldehydeBp: 348,
    alcoholBp: 391,
    acidBp: 437,
    acidName: 'Butanoic acid (Butyric acid, CH₃CH₂CH₂COOH)',
    useNote: 'Borderline miscible with water; higher acids (C₅+) become nearly insoluble due to hydrophobic tails.',
  },
];

export const Module07CarboxylStructureUses: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('c2');
  const current = BOILING_SERIES.find((b) => b.id === selectedId) || BOILING_SERIES[1];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Nomenclature & Trivial Acids */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Nomenclature of Aliphatic, Dicarboxylic &amp; Aromatic Acids
        </h3>
        <p>
          IUPAC replaces the final <em>-e</em> of the parent alkane with <strong>-oic acid</strong> (numbering the carboxyl carbon as <InlineMath math={String.raw`\text{C-1}`} />). When{' '}
          <InlineMath math={String.raw`\text{–COOH}`} /> attaches directly to a ring or when three or more carboxyl groups share an unbranched chain, the suffix <strong>-carboxylic acid</strong> is used so all{' '}
          <InlineMath math={String.raw`\text{–COOH}`} /> groups receive equal status (e.g., <em>propane-1,2,3-tricarboxylic acid</em>).
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/5 text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Formula</th>
                <th className="p-2.5">Common / Trivial Name</th>
                <th className="p-2.5">IUPAC Name</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr>
                <td className="p-2.5 font-mono">HOOC–COOH</td>
                <td className="p-2.5">Oxalic acid</td>
                <td className="p-2.5">Ethanedioic acid</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono">HOOC–(CH₂)₄–COOH</td>
                <td className="p-2.5">Adipic acid (Nylon-6,6 monomer)</td>
                <td className="p-2.5">Hexanedioic acid</td>
              </tr>
              <tr>
                <td className="p-2.5 font-mono">C₆H₄(COOH)₂ (1,2-)</td>
                <td className="p-2.5">Phthalic acid</td>
                <td className="p-2.5">Benzene-1,2-dicarboxylic acid</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Structure of Carboxyl Group */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Planar Structure &amp; Reduced Electrophilicity of the Carboxyl Carbon
        </h3>
        <p>
          In carboxylic acids, all bonds around the carboxyl carbon lie in one plane separated by roughly <InlineMath math={String.raw`120^\circ`} /> (<InlineMath math={String.raw`sp^2`} /> hybridised). Crucially, unlike aldehydes and ketones, the carboxyl carbon is <strong>much less electrophilic</strong> because lone-pair donation (<InlineMath math={String.raw`+R`} />) from the adjacent{' '}
          <InlineMath math={String.raw`\text{–OH}`} /> oxygen partially neutralises its <InlineMath math={String.raw`\delta^+`} /> character:
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3">
          <BlockMath math={String.raw`\text{R–}\overset{\text{O}}{\overset{\parallel}{\text{C}}}\text{–}\ddot{\text{O}}\text{H} \longleftrightarrow \text{R–}\overset{\text{O}^\ominus}{\overset{\vert}{\text{C}}}=\overset{\oplus}{\text{O}}\text{H}`} />
        </div>
      </section>

      {/* Dimers & Uses */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Intermolecular Cyclic Dimers &amp; Industrial Applications
        </h3>
        <p>
          Carboxylic acids exhibit <strong>higher boiling points</strong> than aldehydes, ketones, and even alcohols of comparable molar mass because pairs of{' '}
          <InlineMath math={String.raw`\text{RCOOH}`} /> molecules lock into remarkably strong eight-membered <strong>cyclic hydrogen-bonded dimers</strong>—persisting even in the vapour phase and in aprotic solvents like benzene.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li><strong>Sodium benzoate (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{COONa}`} />):</strong> Widely used food preservative; <strong>Hexanedioic acid:</strong> Polymerised with hexamethylenediamine to make Nylon-6,6.</li>
          <li><strong>Higher fatty acids (<InlineMath math={String.raw`\text{C}_{12}\text{--}\text{C}_{18}`} />):</strong> Manufacture of sodium/potassium soaps and esters for perfumery.</li>
        </ul>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 07
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Carboxylic Dimer Boiling &amp; Nomenclature Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {BOILING_SERIES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                selectedId === b.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              C{b.carbons} Acid: {b.acidName.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[11px] font-mono text-slate-400">Alkane (London)</div>
            <div className="text-lg font-bold text-slate-200 mt-1">{current.alkaneBp} K</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[11px] font-mono text-cyan-300">Aldehyde (Dipole)</div>
            <div className="text-lg font-bold text-cyan-200 mt-1">{current.aldehydeBp} K</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[11px] font-mono text-emerald-300">Alcohol (Chain H-Bond)</div>
            <div className="text-lg font-bold text-emerald-200 mt-1">{current.alcoholBp} K</div>
          </div>
          <div className="rounded-xl bg-amber-500/15 border border-amber-500/35 p-3">
            <div className="text-[11px] font-mono text-amber-300">Acid (Cyclic Dimer)</div>
            <div className="text-lg font-bold text-amber-200 mt-1">{current.acidBp} K</div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-3.5 text-sm">
          <div className="font-semibold text-white">{current.acidName}</div>
          <p className="text-xs text-slate-400 mt-1">
            Practical Profile: {current.useNote} Vapour-phase dimerisation raises apparent molar mass nearly <InlineMath math={String.raw`2\times`} /> until strong heating breaks both H-bonds.
          </p>
        </div>
      </section>
    </div>
  );
};
