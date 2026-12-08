import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { computeLimitingPhotosynthesis } from './bioPlantPhysioEngine';

export const Module09PhotosyntheticFactors: React.FC = () => {
  const [light, setLight] = useState(65);
  const [co2, setCo2] = useState(40);
  const [tempC, setTempC] = useState(26);
  const [water, setWater] = useState(85);
  const [isC4, setIsC4] = useState(false);

  const sim = computeLimitingPhotosynthesis({ light, co2, tempC, water, isC4 });

  // Build normalized Blackman curve along varying Light axis
  const pts: string[] = [];
  for (let x = 0; x <= 100; x += 5) {
    const res = computeLimitingPhotosynthesis({ light: x, co2, tempC, water, isC4 });
    pts.push(`${x === 0 ? 'M' : 'L'} ${40 + (x / 100) * 320} ${155 - (res.relativeRate / 100) * 125}`);
  }

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Blackman’s Law of Limiting Factors &amp; Interacting Environmental Controls
        </h3>
        <p>
          Photosynthetic rate reflects internal plant traits (chlorophyll content, leaf age/anatomy, stomatal density, mesophyll orientation, CO₂-fixation pathway) integrated with four primary external factors: <strong>light intensity/quality</strong>, <strong>CO₂ availability</strong>, <strong>temperature</strong>, and <strong>water availability</strong>. F. F. Blackman formulated the <strong>Law of Limiting Factors</strong> (1905): <em>if a chemical process is affected by more than one factor, its rate will be determined by the factor nearest its minimal value</em>—meaning boosting non-limiting factors produces little immediate gain until the bottleneck itself is relieved (while real leaves exhibit smooth co-limitation transitions rather than sharp corners).
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Idealized Limiting Model: } R = R_{\max}\,\min\bigl(f_L,\,f_C,\,f_T,\,f_W\bigr)`} />
          <p className="text-[11px] text-slate-400">
            Notice two light thresholds: at the <strong>light-compensation point</strong>, gross CO₂ uptake equals respiratory + photorespiratory CO₂ release (net CO₂ exchange = 0), whereas beyond the <strong>light-saturation point</strong>, further irradiance stops raising assimilation and excessive light can trigger photoinhibition. Water stress depresses photosynthesis primarily indirectly by inducing ABA-mediated <strong>stomatal closure</strong> (starving leaves of CO₂) and wilting leaf surface area.
          </p>
        </div>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 09
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Photosynthesis Limiting-Factor &amp; C₃/C₄ Response Simulator
            </h4>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setIsC4(false)}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                !isC4 ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₃ Plant
            </button>
            <button
              type="button"
              onClick={() => setIsC4(true)}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                isC4 ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₄ Plant (Higher Temp Opt &amp; CO₂ Efficiency)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <svg viewBox="0 0 385 185" className="w-full h-auto block" role="img" aria-label="Normalized Blackman limiting-factor light response curve">
            <rect width="385" height="185" rx="10" fill="#050814" />
            <line x1="40" y1="20" x2="40" y2="155" stroke="#64748b" strokeWidth="1.5" />
            <line x1="40" y1="155" x2="365" y2="155" stroke="#64748b" strokeWidth="1.5" />
            <path d={pts.join(' ')} fill="none" stroke="#34d399" strokeWidth="3" />
            <circle
              cx={40 + (light / 100) * 320}
              cy={155 - (sim.relativeRate / 100) * 125}
              r="5.5"
              fill="#fbbf24"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="200" y="175" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
              Relative Irradiance (%) — Plateau height set by most limiting non-light factor
            </text>
          </svg>

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2 font-mono">
              <label className="space-y-1">
                <div className="flex justify-between"><span>Light</span><span className="text-amber-300">{light}%</span></div>
                <input type="range" min={0} max={100} value={light} onChange={(e) => setLight(Number(e.target.value))} className="w-full accent-amber-400" />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between"><span>CO₂ Supply</span><span className="text-sky-300">{co2}%</span></div>
                <input type="range" min={0} max={100} value={co2} onChange={(e) => setCo2(Number(e.target.value))} className="w-full accent-sky-400" />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between"><span>Temperature</span><span className="text-rose-300">{tempC}°C</span></div>
                <input type="range" min={5} max={48} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="w-full accent-rose-400" />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between"><span>Water</span><span className="text-emerald-300">{water}%</span></div>
                <input type="range" min={0} max={100} value={water} onChange={(e) => setWater(Number(e.target.value))} className="w-full accent-emerald-400" />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-center">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Relative Gross Model Rate</div>
                <strong className="text-lg text-emerald-300">{sim.relativeRate.toFixed(0)}%</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Primary Bottleneck</div>
                <strong className="text-amber-300">{sim.limitingFactor}</strong>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              Simplified normalized teaching illustration (<span className="font-mono">R = R_max · min(f_L, f_C, f_T, f_W)</span>); real field curves also subtract respiration and photorespiration to report net assimilation.
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Environmental Factors Controlling Photosynthesis (C₃ vs C₄)"
        headers={['Factor', 'Mechanism of Limitation', 'C₃ vs C₄ Typical Pattern']}
        rows={[
          ['Light Intensity', 'Drives PSII/PSI ATP + NADPH generation until Calvin turnover or pigments saturate', 'Shade leaves saturate early; full-sun C₄ crops often utilize higher irradiances without saturating'],
          ['CO₂ Concentration', 'Principal substrate limiting RuBisCO in open mesophylls', 'C₄ plants saturate at lower external CO₂ due to PEPC pump; C₃ greenhouse crops (tomato, bell pepper) respond strongly to CO₂ enrichment'],
          ['Temperature', 'Governs enzymatic kinetics & membrane stability (dark phase far more T-sensitive than light capture)', 'C₄ species display higher temperature optima than temperate C₃ species'],
          ['Water Availability', 'Drought closes stomata via ABA (cutting CO₂ diffusion) and wilts leaves', 'Indirect effect dominates long before chemical water substrate runs out'],
        ]}
      />

      <ConceptualTrapCard title="Light Compensation Point vs Light Saturation Point">
        <strong>Common Trap:</strong> Confusing the light-compensation point with light saturation, or assuming boosting light raises photosynthesis even when CO₂ or temperature is limiting.
        <br />
        <strong>Correction:</strong> Compensation occurs at LOW irradiance where gross photosynthesis balances respiratory CO₂ loss (net gas exchange = 0); saturation occurs at HIGH irradiance when dark-phase enzymes/CO₂ cannot keep pace.
      </ConceptualTrapCard>
    </div>
  );
};
