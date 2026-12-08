import React from 'react';
import { Clock, Grid3X3, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ElectronicConfigLab } from './ElectronicConfigLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module12DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Grid3X3 className="w-3.5 h-3.5" />
            Module 12 • Electronic Configuration
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            15 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Electronic Configuration — Aufbau, Pauli Exclusion, Hund’s Rule and Exceptions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Chemical reactivity, magnetic behaviour, and periodic trends flow directly from how electrons populate an atom’s subshells under three guiding quantum principles—and why transition metals like Cr and Cu subtly depart from the simplest diagonal order.
        </p>
      </div>

      {/* Section 01: Aufbau, Pauli & Hund Rules */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Three Governing Rules &amp; Usual Filling Sequence
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Ground-state configurations distribute an atom’s <InlineMath math="Z" /> electrons (written e.g. <InlineMath math={String.raw`\mathrm{1s^2\,2s^2\,2p^6}`} /> or via noble-gas core shorthand <InlineMath math={String.raw`\mathrm{Na: [Ne]\,3s^1}`} />, <InlineMath math={String.raw`\mathrm{Ca: [Ar]\,4s^2}`} />) according to three distinct principles:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-white">Aufbau (Building-Up) Principle</strong>: electrons occupy lowest total energy first, approximated by the standard <InlineMath math="(n+l)" /> diagonal sequence: <InlineMath math="1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p" />.
            </li>
            <li>
              <strong className="text-white">Pauli Exclusion Principle</strong>: no two electrons in one atom may share all four quantum numbers <InlineMath math="(n,l,m_l,m_s)" />—limiting any single spatial orbital box to at most two electrons with opposite spins (<InlineMath math={String.raw`\uparrow\downarrow`} />; note spin arrows represent spin projections <InlineMath math={String.raw`\pm 1/2`} />, not literal velocity vectors).
            </li>
            <li>
              <strong className="text-white">Hund’s Rule of Maximum Multiplicity</strong>: within degenerate subshell boxes (<InlineMath math="p:3, d:5, f:7" />), electrons occupy separate orbitals with parallel spins before pairing up (explaining 2 unpaired electrons in C, 3 in N, and 2 in O).
            </li>
          </ul>
        </div>
      </section>

      {/* Section 02: Exceptions, Half-Filled Stability, Ions & Isoelectronic Species */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Cr/Cu Ground-State Exceptions, Transition-Metal Ions &amp; Isoelectronic Sets
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Special occupancies such as half-filled (<InlineMath math="p^3, d^5, f^7" />) and completely filled (<InlineMath math="p^6, d^{10}, f^{14}" />) subshells maximize stabilizing quantum exchange interactions among parallel-spin electrons while lowering inter-electronic repulsion and restoring spherical charge symmetry. When the <InlineMath math="3d" /> and <InlineMath math="4s" /> levels lie very close in energy, two classic <InlineMath math="3d" />-series ground states depart from the naive diagonal prediction:
          </p>
          <BlockMath math={String.raw`\boxed{\mathrm{Cr}\;(Z=24): [\mathrm{Ar}]\,3d^5\,4s^1} \;\;(\text{not }3d^4\,4s^2), \qquad \boxed{\mathrm{Cu}\;(Z=29): [\mathrm{Ar}]\,3d^{10}\,4s^1} \;\;(\text{not }3d^9\,4s^2).`} />
          <p>
            Equally vital for IISER IAT: filling order does <strong className="text-white">not</strong> match ionization removal order in transition-metal cations! Once <InlineMath math="3d" /> holds electrons, outer <InlineMath math="4s" /> electrons lie further out and are removed first during ionization:
          </p>
          <BlockMath math={String.raw`\mathrm{Fe}: [\mathrm{Ar}]\,3d^6\,4s^2 \;\longrightarrow\; \boxed{\mathrm{Fe^{2+}}: [\mathrm{Ar}]\,3d^6} \;\longrightarrow\; \boxed{\mathrm{Fe^{3+}}: [\mathrm{Ar}]\,3d^5}\;\;(5\text{ unpaired }e^-,\text{ paramagnetic}).`} />
          <p>
            Finally, <strong className="text-white">isoelectronic species</strong> possess identical electron counts—e.g., <InlineMath math={String.raw`\mathrm{O^{2-}, F^-, Ne, Na^+, Mg^{2+}}`} /> each hold <InlineMath math={String.raw`10\,e^-`} /> (<InlineMath math="1s^2 2s^2 2p^6" />)—yet differ sharply in nuclear charge <InlineMath math="Z" /> and ionic radius.
          </p>
        </div>
      </section>

      <ElectronicConfigLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Removing <InlineMath math="3d" /> electrons before <InlineMath math="4s" /> when writing <InlineMath math={String.raw`\mathrm{Fe^{2+}}`} /> or <InlineMath math={String.raw`\mathrm{Cu^{2+}}`} /> (wrongly giving <InlineMath math="3d^4 4s^2" /> instead of <InlineMath math={String.raw`[\mathrm{Ar}]\,3d^6`} />).</li>
          <li>Applying naive diagonal filling blindly to Cr (<InlineMath math="3d^5 4s^1" />) and Cu (<InlineMath math="3d^{10} 4s^1" />) or claiming half-filled/filled symmetry overrides every atom’s configuration unconditionally.</li>
          <li>Assuming isoelectronic species share identical radii or chemical reactivity despite differing nuclear charges <InlineMath math="Z" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="You have completed all 12 modules of Structure of the Atom—tracing Matter's architecture from Subatomic Particles and Classical Atomic Models through EM Radiation, Planck Quanta, Atomic Spectra, Bohr Orbits, Matter Waves, Heisenberg Uncertainty, Schrödinger Wave Functions, Quantum Numbers, 3D Atomic Orbitals, and Electronic Configurations."
      />
    </div>
  );
};
