import React from 'react';
import { Clock, Radio, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ElectromagneticWaveLab } from './ElectromagneticWaveLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Radio className="w-3.5 h-3.5" />
            Module 03 • Electromagnetic Radiation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Electromagnetic Radiation — Wave Foundations of Atomic Spectroscopy
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Almost everything chemists know about electronic structure arrives carried by light. Understanding wavelength, frequency, wave number, and intensity lays the direct mathematical foundation for Planck’s quanta and atomic spectroscopy.
        </p>
      </div>

      {/* Section 01: Transverse EM Waves & Wave Parameters */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Orthogonal E &amp; B Fields, Wave Speed and Spectroscopic Wave Number
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            James Clerk Maxwell established that visible light, radio waves, and X-rays are propagating <strong className="text-white">electromagnetic waves</strong>: mutually perpendicular oscillating electric (<InlineMath math={String.raw`\mathbf{E}`} />) and magnetic (<InlineMath math={String.raw`\mathbf{B}`} />) fields, both perpendicular to the direction of travel, requiring no material medium and moving in vacuum at exact SI speed <InlineMath math={String.raw`c = 299{,}792{,}458\,\mathrm{m\,s^{-1}}`} />.
          </p>
          <BlockMath math={String.raw`\boxed{c = \nu\lambda} \implies \boxed{\nu = \frac{c}{\lambda}}, \qquad \boxed{T = \frac{1}{\nu}}, \qquad \boxed{\tilde{\nu} = \frac{1}{\lambda}} \;\; (\text{vs. angular } k = \frac{2\pi}{\lambda}).`} />
          <p>
            In spectroscopy, <strong className="text-white">spectroscopic wave number <InlineMath math={String.raw`\tilde{\nu} = 1/\lambda`} /></strong> counts full wavelengths per unit length—customarily quoted in <InlineMath math={String.raw`\mathrm{cm^{-1}}`} /> (<InlineMath math={String.raw`1\,\mathrm{m^{-1}} = 10^{-2}\,\mathrm{cm^{-1}}`} />; e.g., <InlineMath math={String.raw`500\,\mathrm{nm} \implies \tilde{\nu} = 2.00 \times 10^6\,\mathrm{m^{-1}} = 20{,}000\,\mathrm{cm^{-1}}`} />). Always keep amplitude <InlineMath math="E_0" /> distinct from frequency <InlineMath math={String.raw`\nu`} />: intensity scales with squared field amplitude (<InlineMath math={String.raw`\boxed{I \propto E_0^2}`} />), whereas <InlineMath math={String.raw`\nu`} /> sets spectral colour and photon energy.
          </p>
        </div>
      </section>

      {/* Section 02: Logarithmic Spectrum & Classical Wave Limits */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Electromagnetic Spectrum &amp; Classical Successes vs. Failures
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Ordered from longest wavelength / lowest frequency to shortest wavelength / highest frequency, the continuous electromagnetic spectrum spans: <strong className="text-white">Radio → Microwaves → Infrared → Visible (<InlineMath math={String.raw`\approx 380\text{–}750\,\mathrm{nm}`} />) → Ultraviolet → X-rays → Gamma rays</strong> (spectral region boundaries are conventional and may overlap slightly across instrumentation). Within the narrow visible slice, red (<InlineMath math={String.raw`\sim 700\,\mathrm{nm}`} />) carries lower frequency than violet (<InlineMath math={String.raw`\sim 400\,\mathrm{nm}`} />).
          </p>
          <p>
            While classical wave optics explained interference, diffraction, and polarization brilliantly, it could not explain <strong className="text-white">blackbody spectral curves</strong>, the <strong className="text-white">photoelectric threshold</strong>, or <strong className="text-white">discrete atomic line spectra</strong>—forcing energy quantization in Module 04.
          </p>
        </div>
      </section>

      <ElectromagneticWaveLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Confusing wave frequency <InlineMath math={String.raw`\nu`} /> (<InlineMath math={String.raw`\mathrm{s^{-1}}`} />) with electron particle velocity <InlineMath math="v" /> (<InlineMath math={String.raw`\mathrm{m\,s^{-1}}`} />).</li>
          <li>Applying <InlineMath math={String.raw`1\,\mathrm{m^{-1}} = 100\,\mathrm{cm^{-1}}`} /> backwards—since centimeters are smaller, fewer wavelengths fit per cm: <InlineMath math={String.raw`\tilde{\nu}(\mathrm{cm^{-1}}) = \tilde{\nu}(\mathrm{m^{-1}})/100`} />.</li>
          <li>Assuming higher amplitude/brightness means higher frequency or faster vacuum speed (all EM waves share speed <InlineMath math="c" /> in vacuum).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="All vacuum electromagnetic radiation satisfies c = nu*lambda and nu-tilde = 1/lambda; wave propagation explained diffraction and interference yet left blackbody radiation, photoemission, and line spectra unexplained."
      />
    </div>
  );
};
