import React from 'react';
import { Clock, Target, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { RutherfordScatteringLab } from './RutherfordScatteringLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Target className="w-3.5 h-3.5" />
            Module 02 • Classical Atomic Models
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Evolution of Atomic Models — From Distributed Charge to the Nuclear Atom
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Knowing electrons exist immediately raised a structural puzzle: how are electrons and positive charge arranged inside a neutral atom? Alpha-particle scattering shattered Thomson’s uniform sphere and uncovered an astonishingly tiny, massive nucleus.
        </p>
      </div>

      {/* Section 01: Thomson Model & Its Scattering Limitation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Thomson’s Plum-Pudding Model &amp; Why It Failed
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            J. J. Thomson (1904) proposed an electrically neutral atom of radius <InlineMath math={String.raw`\sim 10^{-10}\,\mathrm{m}`} /> in which positive charge is smeared uniformly across the entire atomic sphere, with electrons embedded like plums in a pudding. Though it explained overall neutrality and electron emission, spreading <InlineMath math="+79e" /> across <InlineMath math={String.raw`10^{-10}\,\mathrm{m}`} /> produces only weak internal electric fields—far too gentle to deflect fast, heavy <InlineMath math={String.raw`\alpha`} /> particles (<InlineMath math={String.raw`^{4}\mathrm{He}^{2+}, \sim 5.5\,\mathrm{MeV}`} />) by large angles!
          </p>
        </div>
      </section>

      {/* Section 02: Rutherford Alpha-Scattering Experiment & Conclusions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Rutherford’s Gold-Foil Experiment &amp; Nuclear Scale
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Rutherford, Geiger, and Marsden collimated energetic <InlineMath math={String.raw`\alpha`} /> particles onto ultra-thin gold foil (<InlineMath math={String.raw`\sim 100\,\mathrm{nm}`} />) and counted scintillations on a rotatable zinc sulfide screen. Three decisive observations transformed Chemistry:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Almost all <InlineMath math={String.raw`\alpha`} /> particles passed straight through</strong> undeflected <InlineMath math={String.raw`\implies`} /> most of the classical atom’s volume is open space occupied only by light electrons (note: modern quantum mechanics replaces empty trajectories with diffuse electron wave distributions).</li>
            <li><strong className="text-white">A small fraction deflected through noticeable angles</strong> <InlineMath math={String.raw`\implies`} /> positive charge must generate intense localized repulsion.</li>
            <li><strong className="text-white">Very rare particles (<InlineMath math={String.raw`\sim 1\text{ in }20{,}000`} /> for thick-foil backward counts) rebounded past <InlineMath math={String.raw`90^\circ`} />–<InlineMath math={String.raw`180^\circ`} /></strong> <InlineMath math={String.raw`\implies`} /> almost the entire atomic mass and all positive charge reside inside an ultra-compact <strong className="text-white">nucleus</strong>.</li>
          </ul>
          <BlockMath math={String.raw`\boxed{R_{\text{atom}} \sim 10^{-10}\,\mathrm{m}}, \qquad \boxed{R_{\text{nucleus}} \sim 10^{-15}\text{ to }10^{-14}\,\mathrm{m}} \quad (\text{a factor of }\sim 10^4\text{–}10^5 \text{ smaller!}).`} />
          <p>
            Because any schematic diagram showing both atom and nucleus on one screen must exaggerate nuclear radius vastly, always interpret logarithmic scale bars critically.
          </p>
        </div>
      </section>

      {/* Section 03: Coulomb Repulsion, Closest Approach & Failure of Classical Orbits */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Coulomb Repulsion, Closest Approach &amp; Classical Instability
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Coulomb’s repulsive force <InlineMath math={String.raw`F = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r^2}`} /> turns small-impact-parameter <InlineMath math={String.raw`\alpha`} /> particles sharply back. For a head-on (<InlineMath math="b = 0" />) approach toward a stationary nucleus under pure electrostatics, all initial kinetic energy <InlineMath math="K" /> converts into potential energy at the turnaround distance of closest approach <InlineMath math={String.raw`r_{\min}`} />:
          </p>
          <BlockMath math={String.raw`K = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_{\min}} \implies \boxed{r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K}}`} />
          <p>
            (Notice <InlineMath math={String.raw`r_{\min}`} /> sets only an <em>upper bound</em> on nuclear radius unless <InlineMath math="K" /> is high enough to trigger nuclear penetration.)
          </p>
          <p>
            Yet Rutherford’s planetary model contained a fatal classical flaw: an electron orbiting a nucleus accelerates continuously (<InlineMath math="a_c = v^2/r" />). By Maxwell’s classical electrodynamics, an accelerating charge must radiate electromagnetic energy incessantly, spiraling rapidly into the nucleus and radiating a continuous smear—contradicting both atomic stability and discrete atomic spectra!
          </p>
        </div>
      </section>

      <RutherfordScatteringLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating head-on closest approach <InlineMath math={String.raw`r_{\min}`} /> automatically with the nuclear radius <InlineMath math="R" /> (unless <InlineMath math={String.raw`\alpha`} /> grazing deviations break pure Coulomb law).</li>
          <li>Thinking electrons deflect incoming <InlineMath math={String.raw`\alpha`} /> particles backward—an <InlineMath math={String.raw`\alpha`} /> particle is <InlineMath math={String.raw`\sim 7{,}300\times`} /> heavier than an electron!</li>
          <li>Believing Rutherford’s nuclear model already explained why atoms are stable or why emission spectra are discrete lines.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Alpha scattering proved the atom has a dense, tiny positive nucleus (~10⁻¹⁵ m) inside a ~10⁻¹⁰ m electronic domain, yet classical electromagnetism could not keep orbiting electrons stable—motivating quantized radiation and Bohr's model."
      />
    </div>
  );
};
