import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';

export const Module08Photorespiration: React.FC = () => {
  const [plantMode, setPlantMode] = useState<'c3' | 'c4'>('c3');
  const [co2Level, setCo2Level] = useState(40); // low = favors O2
  const [tempC, setTempC] = useState(36);

  // Illustrative qualitative tendency (NOT empirical rate equation)
  const effectiveCo2 = plantMode === 'c4' ? Math.min(100, co2Level + 55) : co2Level;
  const oxyRisk = Math.max(5, Math.min(95, (100 - effectiveCo2) * 0.65 + (tempC - 15) * 1.1));

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. RuBisCO Oxygenase Activity &amp; Three-Organelle C₂ Salvage Cycle
        </h3>
        <p>
          <strong>RuBisCO</strong>’s active site binds both CO₂ and O₂ competitively. Under moderate CO₂ and cool temperatures, carboxylation dominates; however, under heat stress or stomatal closure (high internal O₂/CO₂ ratio and reduced CO₂ solubility/specificity), O₂ competes at the active site:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Carboxylation: } \mathrm{RuBP} + \mathrm{CO_2} \longrightarrow 2\;(3\text{-PGA})`} />
          <BlockMath math={String.raw`\text{Oxygenation: } \mathrm{RuBP} + \mathrm{O_2} \longrightarrow 1\;(3\text{-PGA}) + 1\;(2\text{-phosphoglycolate})`} />
        </div>
        <p className="text-sm text-slate-300">
          2-Phosphoglycolate cannot enter the Calvin cycle directly. Instead, recovering 75% of its carbon requires a coordinated <strong>C₂ salvage pathway spanning THREE organelles in exact sequence</strong>:
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-slate-300 text-sm">
          <li><strong>Chloroplast:</strong> 2-phosphoglycolate → glycolate (exported to peroxisome).</li>
          <li><strong>Peroxisome:</strong> Glycolate oxidized (producing H₂O₂ detoxified by catalase!) → glyoxylate → transaminated to <strong>glycine</strong>.</li>
          <li><strong>Mitochondrion:</strong> Two glycines combine to form <strong>serine</strong>, releasing <strong>CO₂ + NH₃</strong> (which costs ATP &amp; ferredoxin/NADH downstream to re-assimilate!).</li>
          <li><strong>Return (Peroxisome → Chloroplast):</strong> Serine → hydroxypyruvate → glycerate → phosphorylated by ATP back into <strong>3-PGA</strong>.</li>
        </ol>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 08
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              RuBisCO Competition &amp; Chloroplast–Peroxisome–Mitochondrion Salvage Studio
            </h4>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setPlantMode('c3')}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                plantMode === 'c3' ? 'bg-rose-500 text-white font-bold border-rose-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₃ Leaf (Unshielded RuBisCO)
            </button>
            <button
              type="button"
              onClick={() => setPlantMode('c4')}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                plantMode === 'c4' ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₄ Bundle Sheath Pump
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <label className="block space-y-1 font-mono">
              <div className="flex justify-between">
                <span className="text-sky-300">Ambient / Leaf Internal CO₂ Availability</span>
                <span className="text-amber-300">{co2Level}% scale</span>
              </div>
              <input type="range" min={10} max={100} value={co2Level} onChange={(e) => setCo2Level(Number(e.target.value))} className="w-full accent-sky-400" />
            </label>
            <label className="block space-y-1 font-mono">
              <div className="flex justify-between">
                <span className="text-rose-300">Leaf Temperature</span>
                <span className="text-amber-300">{tempC} °C</span>
              </div>
              <input type="range" min={15} max={45} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="w-full accent-rose-400" />
            </label>
            <div className="rounded-lg bg-black/40 p-3 border border-white/10 space-y-1">
              <div className="font-mono text-slate-400">Qualitative Relative Oxygenation Tendency (Illustrative)</div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={oxyRisk > 50 ? 'h-full bg-rose-500' : 'h-full bg-emerald-400'}
                  style={{ width: `${oxyRisk.toFixed(0)}%` }}
                />
              </div>
              <div className="text-emerald-200 font-semibold">
                {plantMode === 'c4'
                  ? 'Bundle-sheath PEPC/Malate pump maintains elevated CO₂ around RuBisCO → strong suppression of oxygenation!'
                  : oxyRisk > 50
                  ? 'High oxygenase pressure: ~25% of glycolate carbon lost as CO₂ + ATP/NH₃ recovery cost!'
                  : 'Carboxylation strongly outcompetes oxygenation under moderate temperature & good CO₂.'}
              </div>
            </div>
          </div>

          <svg viewBox="0 0 340 185" className="w-full h-auto block rounded-xl border border-white/10" role="img" aria-label="Three organelle photorespiration sequence">
            <rect width="340" height="185" rx="10" fill="#050814" />
            <rect x="14" y="20" width="95" height="65" rx="10" fill="#065f46" fillOpacity="0.45" stroke="#22c55e" strokeWidth="2" />
            <text x="61" y="42" textAnchor="middle" fill="#86efac" fontSize="9.5" fontWeight="bold">1. Chloroplast</text>
            <text x="61" y="60" textAnchor="middle" fill="#cbd5e1" fontSize="8">2-PG → Glycolate</text>

            <rect x="124" y="20" width="95" height="65" rx="10" fill="#1e3a8a" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="2" />
            <text x="171" y="42" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="bold">2. Peroxisome</text>
            <text x="171" y="60" textAnchor="middle" fill="#cbd5e1" fontSize="8">Glyoxylate → Glycine</text>

            <rect x="234" y="20" width="92" height="65" rx="10" fill="#7c2d12" fillOpacity="0.45" stroke="#fb923c" strokeWidth="2" />
            <text x="280" y="42" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontWeight="bold">3. Mitochondrion</text>
            <text x="280" y="60" textAnchor="middle" fill="#fca5a5" fontSize="8">2 Gly → Ser + CO₂ + NH₃</text>

            <path d="M109 52 L124 52" stroke="#fde047" strokeWidth="2" />
            <path d="M219 52 L234 52" stroke="#fde047" strokeWidth="2" />
            <path d="M280 85 L280 125 L61 125 L61 85" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
            <text x="170" y="142" textAnchor="middle" fill="#6ee7b7" fontSize="9">
              Serine → Glycerate → Recovers 3-PGA (consumes ATP + reducing equivalents)
            </text>
            <text x="170" y="168" textAnchor="middle" fill="#fde047" fontSize="9">
              Distinct from aerobic respiration — recovers carbon rather than netting ATP!
            </text>
          </svg>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Photosynthetic Carbon Loss vs Normal Cellular Respiration"
        headers={['Feature', 'Photorespiration (C₂ Cycle)', 'Mitochondrial Aerobic Respiration']}
        rows={[
          ['Substrates Consumed', 'RuBP + O₂ via RuBisCO oxygenase', 'Glucose / fatty acids / organic acids + O₂'],
          ['Organelles Required', 'Chloroplast → Peroxisome → Mitochondrion', 'Cytosol (Glycolysis) + Mitochondrion'],
          ['ATP & Sugar Output', 'NO ATP produced; net ATP & fixed C lost!', 'Synthesizes net cellular ATP (~30–38 eq./glucose)'],
          ['Significance', 'Salvages ~75% of phosphoglycolate carbon & prevents metabolite toxicity/photodamage', 'Principal cellular energy-conservation pathway day & night'],
        ]}
      />

      <ConceptualTrapCard title="Three Organelles in Sequence; Photorespiration Saves Poisoned Carbon Without Netting ATP">
        <strong>Common Trap:</strong> Treating photorespiration as just a chloroplast-mitochondria loop, equating it with mitochondrial ATP respiration, or claiming it serves no biological function.
        <br />
        <strong>Correction:</strong> Photorespiration requires Chloroplast → Peroxisome → Mitochondrion in exact order, consumes ATP to salvage toxic 2-phosphoglycolate back into 3-PGA (preventing stromal buildup), and is strongly suppressed—though not always 100% eliminated—in C₄ plants.
      </ConceptualTrapCard>
    </div>
  );
};
