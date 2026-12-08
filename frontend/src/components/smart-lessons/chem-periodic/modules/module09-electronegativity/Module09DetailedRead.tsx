import React from 'react';
import { Clock, Magnet, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ElectronegativityLab } from './ElectronegativityLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Magnet className="w-3.5 h-3.5" />
            Module 09 • Electronegativity
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Electronegativity — Attraction of Shared Electrons Inside Chemical Bonds
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Ionization enthalpy and electron gain enthalpy measure isolated gaseous atoms; <strong className="text-white">electronegativity</strong> describes how strongly an atom pulls shared bonding electrons toward itself inside a chemical bond.
        </p>
      </div>

      {/* Section 01: Definition, Pauling vs Mulliken vs Allred-Rochow */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Electronegativity Scales (Pauling, Mulliken, Allred–Rochow)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Unlike measurable isolated-atom enthalpies, <strong className="text-white">electronegativity (<InlineMath math={String.raw`\chi`} />)</strong> is a dimensionless relative property of a <em>bonded</em> atom that shifts slightly with oxidation state and hybridization:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Pauling Scale (primary standard):</strong> inferred from excess bond dissociation energy of heteronuclear bonds A–B relative to A–A and B–B (<InlineMath math={String.raw`\chi(\mathrm{F}) = 3.98`} />, the highest standard value; <InlineMath math={String.raw`\mathrm{Cs} \approx 0.79`} />).</li>
            <li><strong className="text-white">Mulliken Scale (enrichment):</strong> averages ionization energy and energy-released electron affinity in consistent units: <InlineMath math={String.raw`\boxed{\chi_M = (I + A)/2}`} /> (note: <InlineMath math="A" /> uses positive energy-released EA, never negative <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} />, and numeric values require linear rescaling to match Pauling!).</li>
            <li><strong className="text-white">Allred–Rochow Scale:</strong> relates attraction directly to electrostatic field at covalent surface <InlineMath math={String.raw`Z_{\mathrm{eff}}/r_{\mathrm{cov}}^2`} />.</li>
          </ul>
          <BlockMath math={String.raw`\boxed{\Delta\chi = |\chi_A - \chi_B|}, \qquad \chi(\mathrm{F}) = 3.98 > \chi(\mathrm{O}) = 3.44 > \chi(\mathrm{Cl}) = 3.16 \approx \chi(\mathrm{N}) = 3.04.`} />
        </div>
      </section>

      {/* Section 02: Periodic Trends, Bond Polarity & Triple Comparison */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Trends Across Periods &amp; Groups, Bond Polarity &amp; Property Contrast
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Across a period, decreasing atomic radius and rising <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> increase <InlineMath math={String.raw`\chi`} /> cleanly left to right up to Group 17 (<InlineMath math={String.raw`\mathrm{Li}\,0.98 \to \mathrm{F}\,3.98`} />); down a group, increasing size generally lowers <InlineMath math={String.raw`\chi`} /> (<InlineMath math={String.raw`\mathrm{F}\,3.98 &gt; \mathrm{Cl}\,3.16 &gt; \mathrm{Br}\,2.96 &gt; \mathrm{I}\,2.66`} />, with minor <InlineMath math="d/f" /> exceptions). Note that <strong className="text-white">He, Ne, Ar</strong> lack ordinary covalent bond data on the standard Pauling scale—missing data means <em>unassigned</em>, never <InlineMath math={String.raw`\chi = 0`} />! Larger <InlineMath math={String.raw`\Delta\chi`} /> generally yields greater bond polarity (<InlineMath math={String.raw`\delta^+ / \delta^-`} />), though overall ionic/covalent character and molecular dipole moments depend on full molecular geometry (developed in Chapter 4: Chemical Bonding).
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10 font-mono">
                <tr>
                  <th className="p-2.5">Property</th>
                  <th className="p-2.5">Context</th>
                  <th className="p-2.5">Halogen Highlight (<InlineMath math={String.raw`\mathrm{F}`} /> vs <InlineMath math={String.raw`\mathrm{Cl}`} />)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-2.5 font-bold">Ionization Enthalpy (<InlineMath math={String.raw`\Delta_i H_1`} />)</td><td className="p-2.5">Isolated gaseous atom losing <InlineMath math="e^-" /></td><td className="p-2.5 font-mono">F (1681) &gt; Cl (1251 kJ/mol)</td></tr>
                <tr><td className="p-2.5 font-bold">Electron Gain Enthalpy (<InlineMath math={String.raw`\Delta_{\mathrm{eg}} H_1`} />)</td><td className="p-2.5">Isolated gaseous atom gaining <InlineMath math="e^-" /></td><td className="p-2.5 font-mono text-amber-300">Cl (−349) &lt; F (−328 kJ/mol) [more exothermic]</td></tr>
                <tr><td className="p-2.5 font-bold">Electronegativity (<InlineMath math={String.raw`\chi`} />)</td><td className="p-2.5">Bonded atom pulling shared pair</td><td className="p-2.5 font-mono text-emerald-300">F (3.98) &gt; Cl (3.16) [highest Pauling]</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ElectronegativityLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating electronegativity with electron gain enthalpy (claiming Cl is more electronegative than F because <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H_1(\mathrm{Cl})`} /> is more negative).</li>
          <li>Setting Pauling <InlineMath math={String.raw`\chi = 0`} /> for He or Ne when a dataset simply lacks conventional Pauling values.</li>
          <li>Plugging signed negative <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} /> straight into Mulliken’s <InlineMath math="(I+A)/2" /> without reversing sign to positive energy-released EA.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Pauling electronegativity increases toward Fluorine (3.98) across periods and drops down groups, governing bond polarity Δχ while remaining conceptually distinct from isolated-atom enthalpies."
      />
    </div>
  );
};
