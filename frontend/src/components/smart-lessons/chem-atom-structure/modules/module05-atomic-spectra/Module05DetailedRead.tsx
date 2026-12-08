import React from 'react';
import { Clock, Activity, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { HydrogenSpectrumLab } from './HydrogenSpectrumLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Activity className="w-3.5 h-3.5" />
            Module 05 • Atomic Spectra &amp; Hydrogen Series
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Atomic Spectra — Experimental Fingerprint of Quantized Energy Levels
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Unlike glowing incandescent solids that emit seamless rainbows, low-pressure excited atomic gases emit only razor-sharp discrete spectral lines—offering direct empirical proof of quantized internal atomic energies.
        </p>
      </div>

      {/* Section 01: Continuous, Emission & Absorption Spectra */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Continuous vs. Emission Line vs. Absorption Line Spectra
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Dispersed white light from a hot dense filament forms a <strong className="text-white">continuous spectrum</strong> merging seamlessly from violet to red. By contrast, a low-density atomic vapour excited by electrical discharge emits an <strong className="text-white">emission line spectrum</strong> (bright isolated wavelengths on a dark background), while shining white light through cool gas produces an <strong className="text-white">absorption line spectrum</strong> (dark gaps at the exact same characteristic wavelengths where atoms absorb upward transitions!). Every chemical element owns a unique atomic spectral fingerprint.
          </p>
        </div>
      </section>

      {/* Section 02: Rydberg Formula & Hydrogen Spectral Series */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Rydberg Formula, First Lines and Series Convergence Limits
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Johannes Rydberg unified Johann Balmer’s visible hydrogen lines into an empirical master formula for every emission transition from upper shell <InlineMath math="n_i" /> to lower shell <InlineMath math="n_f &lt; n_i" /> (derived theoretically in Module 07):
          </p>
          <BlockMath math={String.raw`\boxed{\tilde{\nu} = \frac{1}{\lambda} = R_H \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)}, \qquad R_H \approx 1.097 \times 10^7\,\mathrm{m^{-1}}.`} />
          <p className="text-xs text-slate-400">
            Note: High-precision work distinguishes the finite-nuclear-mass hydrogen Rydberg constant (<InlineMath math={String.raw`1.09678 \times 10^7\,\mathrm{m^{-1}}`} />) from <InlineMath math={String.raw`R_\infty = 1.09737 \times 10^7\,\mathrm{m^{-1}}`} />; standard classroom calculations use <InlineMath math={String.raw`1.097 \times 10^7\,\mathrm{m^{-1}}`} />.
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10">
                <tr>
                  <th className="p-3">Series</th>
                  <th className="p-3">Final <InlineMath math="n_f" /></th>
                  <th className="p-3">Initial <InlineMath math="n_i" /></th>
                  <th className="p-3">Main Spectral Region</th>
                  <th className="p-3">Series Limit (<InlineMath math={String.raw`\lambda_{\min}`} />)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-3 font-sans font-bold">Lyman</td><td className="p-3">1</td><td className="p-3">2, 3, 4, …</td><td className="p-3 text-violet-300">Ultraviolet</td><td className="p-3">91.2 nm</td></tr>
                <tr><td className="p-3 font-sans font-bold">Balmer</td><td className="p-3">2</td><td className="p-3">3, 4, 5, …</td><td className="p-3 text-cyan-300">Visible &amp; Near-UV</td><td className="p-3">364.6 nm</td></tr>
                <tr><td className="p-3 font-sans font-bold">Paschen</td><td className="p-3">3</td><td className="p-3">4, 5, 6, …</td><td className="p-3 text-rose-300">Infrared</td><td className="p-3">820.4 nm</td></tr>
                <tr><td className="p-3 font-sans font-bold">Brackett</td><td className="p-3">4</td><td className="p-3">5, 6, 7, …</td><td className="p-3 text-rose-300">Infrared</td><td className="p-3">1458.5 nm</td></tr>
                <tr><td className="p-3 font-sans font-bold">Pfund</td><td className="p-3">5</td><td className="p-3">6, 7, 8, …</td><td className="p-3 text-rose-300">Infrared</td><td className="p-3">2278.9 nm</td></tr>
                <tr><td className="p-3 font-sans text-slate-400">Humphreys</td><td className="p-3">6</td><td className="p-3">7, 8, 9, …</td><td className="p-3 text-slate-400">Far Infrared</td><td className="p-3">3281.7 nm</td></tr>
              </tbody>
            </table>
          </div>

          <p>
            Within any series (fixed <InlineMath math="n_f" />), the <strong className="text-white">first line</strong> (often labelled <InlineMath math={String.raw`\alpha`} />: Lyman-<InlineMath math={String.raw`\alpha`} /> <InlineMath math={String.raw`2\to 1`} />, Balmer-<InlineMath math={String.raw`\alpha`} /> <InlineMath math={String.raw`3\to 2`} />, Paschen-<InlineMath math={String.raw`\alpha`} /> <InlineMath math={String.raw`4\to 3`} />) corresponds to <InlineMath math="n_i = n_f + 1" />, yielding the smallest energy jump and hence the <strong className="text-white">longest wavelength</strong>. Conversely, letting <InlineMath math={String.raw`n_i \to \infty`} /> defines the <strong className="text-white">series limit</strong> with the <strong className="text-white">shortest wavelength</strong> <InlineMath math={String.raw`\boxed{\lambda_{\min} = n_f^2 / R_H}`} />, as lines crowd progressively closer together.
          </p>
        </div>
      </section>

      <HydrogenSpectrumLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Mixing up the first line (<InlineMath math={String.raw`n_i = n_f+1 \implies \lambda_{\max}`} />) with the series limit (<InlineMath math={String.raw`n_i \to \infty \implies \lambda_{\min}`} />).</li>
          <li>Assuming every line in the Balmer series is visible to the human eye—higher Balmer lines converge below <InlineMath math={String.raw`380\,\mathrm{nm}`} /> down to <InlineMath math={String.raw`364.6\,\mathrm{nm}`} /> in the near-UV!</li>
          <li>Treating <InlineMath math={String.raw`\tilde{\nu} = 1/\lambda`} /> as the frequency instead of inverse wavelength (forgetting to multiply by <InlineMath math="c" />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Hydrogen's razor-sharp spectral series obey 1/λ = R_H(1/n_f² − 1/n_i²), directly demanding quantized atomic energy levels explained next by Niels Bohr."
      />
    </div>
  );
};
