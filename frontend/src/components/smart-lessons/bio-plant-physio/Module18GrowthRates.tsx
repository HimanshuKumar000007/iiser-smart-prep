import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
  SolvedExampleCard,
} from './bioComponents';
import {
  computeGrowthState,
  computeFiniteGrowthRates,
  GrowthModelType,
} from './bioPlantPhysioEngine';
import { GrowthCurveGraphSvg } from './diagrams/RespirationGrowthDiagrams';

export const Module18GrowthRates: React.FC = () => {
  const [model, setModel] = useState<GrowthModelType>('logistic');
  const [w0, setW0] = useState(10);
  const [rate, setRate] = useState(0.4);
  const [time, setTime] = useState(5);
  const [kCap, setKCap] = useState(100);

  const st = computeGrowthState({ model, w0, rate, time, carryingCapacityK: kCap });
  const leafA = computeFiniteGrowthRates(5, 10, 0, 1);   // 5 cm2 -> 10 cm2
  const leafB = computeFiniteGrowthRates(50, 55, 0, 1); // 50 cm2 -> 55 cm2

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Arithmetic, Geometric (Exponential), Logistic Sigmoid &amp; AGR vs RGR
        </h3>
        <p>
          Two idealized cellular division trajectories govern plant growth kinetics:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>Arithmetic Growth:</strong> Only one daughter cell keeps dividing while the other differentiates—yielding constant absolute elongation over time (<span className="font-mono">dL/dt = r</span> → straight line <span className="font-mono">L_t = L_0 + rt</span>, typical of root elongation at constant rate).</li>
          <li><strong>Geometric (Exponential) Growth:</strong> Both daughter cells remain meristematic—typical of early embryo development before nutrient/space constraints hit (<span className="font-mono">dW/dt = rW → W_t = W_0 e^(rt)</span>; or discrete synchronized divisions <span className="font-mono">N = N_0 · 2^k</span>).</li>
          <li><strong>Sigmoid (S-Shaped) Real Growth Curve:</strong> Real plant organs pass through <strong>lag phase → log (exponential) phase → diminishing-growth deceleration → stationary plateau</strong> due to resource, vascular, and structural limits. An optional supporting logistic curve models this saturation smoothly using carrying limit <span className="font-mono">K</span>!</li>
        </ul>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Arithmetic: } L_t = L_0 + rt \qquad \text{Exponential: } W_t = W_0 e^{rt} \qquad \text{Logistic: } W(t) = \frac{K}{1 + \left(\frac{K - W_0}{W_0}\right)e^{-rt}}`} />
          <BlockMath math={String.raw`\mathrm{AGR} = \frac{W_2 - W_1}{t_2 - t_1}, \qquad \mathrm{RGR} = \frac{1}{W}\frac{dW}{dt} \;\implies\; \overline{\mathrm{RGR}} = \frac{\ln W_2 - \ln W_1}{t_2 - t_1}`} />
        </div>
      </section>

      {/* Flagship Lab 18 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Flagship Interactive Laboratory • 18
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Growth Curve &amp; Rate Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['arithmetic', 'Arithmetic (L₀ + rt)'],
            ['exponential', 'Exponential (W₀e^rt)'],
            ['discrete', 'Discrete Divisions (N₀·2^k)'],
            ['logistic', 'Sigmoid Logistic (Enrichment)'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setModel(id);
                if (id === 'arithmetic') setRate(2);
                else if (id === 'exponential') setRate(0.2);
                else if (id === 'logistic') setRate(0.4);
              }}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                model === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <GrowthCurveGraphSvg model={model} w0={w0} rate={rate} currentTime={time} carryingCapacityK={kCap} />

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2 font-mono">
              <label className="space-y-1">
                <div className="flex justify-between"><span>Initial W₀/L₀</span><span className="text-sky-300">{w0}</span></div>
                <input type="range" min={2} max={30} value={w0} onChange={(e) => setW0(Number(e.target.value))} className="w-full accent-sky-400" />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between"><span>{model === 'discrete' ? 'Doubling rate fixed' : 'Parameter r'}</span><span className="text-amber-300">{rate.toFixed(2)}</span></div>
                <input type="range" min={0.1} max={model === 'arithmetic' ? 5 : 0.8} step={0.1} value={rate} disabled={model === 'discrete'} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-amber-400" />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between"><span>{model === 'discrete' ? 'Cycles (k)' : 'Elapsed Time (t)'}</span><span className="text-emerald-300">{time}</span></div>
                <input type="range" min={0} max={model === 'discrete' ? 8 : 12} step={0.5} value={time} onChange={(e) => setTime(Number(e.target.value))} className="w-full accent-emerald-400" />
              </label>
              {model === 'logistic' && (
                <label className="space-y-1">
                  <div className="flex justify-between"><span>Limit K</span><span className="text-rose-300">{kCap}</span></div>
                  <input type="range" min={40} max={200} step={10} value={kCap} onChange={(e) => setKCap(Number(e.target.value))} className="w-full accent-rose-400" />
                </label>
              )}
            </div>

            {st.valid ? (
              <div className="grid grid-cols-3 gap-2 font-mono text-center">
                <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Size W(t)</div><strong className="text-emerald-300">{st.size.toFixed(2)}</strong></div>
                <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Inst. AGR</div><strong className="text-amber-300">{st.agr.toFixed(2)}</strong></div>
                <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Inst. RGR</div><strong className="text-sky-300">{st.rgr.toFixed(3)}</strong></div>
              </div>
            ) : (
              <div className="text-rose-300">{st.error}</div>
            )}

            <p className="text-[11px] text-slate-400">
              Classical Leaf Comparison: Leaf A (5 → 10 cm²/day) &amp; Leaf B (50 → 55 cm²/day) share identical AGR ({leafA.agr} vs {leafB.agr} cm²/day), yet Leaf A shows far higher RGR ({leafA.rgrLog.toFixed(3)} vs {leafB.rgrLog.toFixed(3)} day⁻¹)!
            </p>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Arithmetic Elongation vs Geometric Biomass Accumulation"
        principle="Linear dL/dt = r vs Exponential dW/dt = rW"
        problem="A root of initial length $L_0 = 5\;\text{cm}$ grows arithmetically at $r = 2\;\text{cm/day}$ for $5$ days. Compare with an embryo of $W_0 = 10$ growing exponentially at $r = 0.2\;\text{day}^{-1}$ for $5$ days."
        steps={[
          {
            label: 'Arithmetic Length',
            content: String.raw`$$L_t = L_0 + rt = 5 + 2(5) = \mathbf{15\;\text{cm}}$$`,
          },
          {
            label: 'Geometric (Exponential) Size',
            content: String.raw`$$W_t = W_0 e^{rt} = 10\,e^{0.2 \times 5} = 10\,e^1 \approx \mathbf{27.18}$$`,
          },
        ]}
        answer="Arithmetic growth yields 15 cm linearly, whereas exponential growth amplifies multiplicatively to ≈ 27.18 units."
        insight="Notice that constant relative growth rate (r = 0.2) implies steadily rising absolute growth rate as W increases!"
      />

      <BiologicalComparisonTable
        title="Arithmetic Growth vs Geometric Growth & AGR vs RGR"
        headers={['Criterion', 'Arithmetic Growth', 'Geometric (Exponential) Growth']}
        rows={[
          ['Daughter Cell Fates', '1 stays meristematic, 1 differentiates', 'BOTH daughter cells retain mitotic division'],
          ['Curve Shape vs Time', 'Linear straight line (Lₜ = L₀ + rt)', 'J-shaped exponential before environmental limit → Sigmoid overall'],
          ['AGR vs RGR Behaviour', 'Constant AGR (= r); RGR declines as L grows', 'Exponentially rising AGR; constant RGR (= r) prior to plateau'],
        ]}
      />

      <ConceptualTrapCard title="Identical AGR Does NOT Mean Identical Relative Growth Rate (RGR)">
        <strong>Common Trap:</strong> Concluding that two leaves adding +5 cm² each day grow at equal relative efficiency.
        <br />
        <strong>Correction:</strong> A small 5 cm² leaf gaining +5 cm² doubled in size (100% linear increase; RGR = ln 2 ≈ 0.693 day⁻¹), whereas a large 50 cm² leaf gaining +5 cm² grew only ~9.5% relatively!
      </ConceptualTrapCard>
    </div>
  );
};
