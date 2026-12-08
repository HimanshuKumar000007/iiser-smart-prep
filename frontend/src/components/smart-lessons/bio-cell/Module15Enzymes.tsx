import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
  SolvedExampleCard,
} from './bioComponents';
import { ENZYME_CLASSES_EC } from './bioCellData';
import {
  computeEnzymeVelocity,
  computeInhibitionParams,
  InhibitionMode,
} from './bioCellEngine';
import {
  ActivationEnergySvg,
  MichaelisMentenGraphSvg,
} from './diagrams/BiomoleculeKineticsDiagrams';

export const Module15Enzymes: React.FC = () => {
  const [vmax, setVmax] = useState(100);
  const [km, setKm] = useState(4);
  const [substrateS, setSubstrateS] = useState(4);
  const [inhibition, setInhibition] = useState<InhibitionMode>('none');
  const [barrierScale, setBarrierScale] = useState(0.45);

  const { alpha, alphaPrime } = computeInhibitionParams(inhibition, 2);
  const stats = computeEnzymeVelocity({
    substrateS,
    vmax,
    km,
    alpha,
    alphaPrime,
  });

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Activation Energy, Induced Fit, Catalysis &amp; Michaelis–Menten Kinetics
        </h3>
        <p>
          Almost all cellular enzymes are globular 3D proteins—with vital RNA exceptions called <strong>ribozymes</strong> (including ribosomal peptidyl transferase and RNase P). Enzymes accelerate reaction rates tremendously by stabilizing the high-energy <strong>transition state</strong> and lowering the <strong>activation energy barrier (Eₐ)</strong> via an alternative catalytic pathway. Crucially, enzymes NEVER alter the overall net free-energy change (<strong>ΔG</strong>) or equilibrium constant (<strong>K_eq</strong>); they simply speed attainment of equilibrium.
        </p>
        <p className="text-sm text-slate-300">
          Rather than Fischer’s rigid lock-and-key picture, Koshland’s <strong>induced-fit model</strong> explains how substrate binding induces subtle conformational rearrangements in the active site that strain substrate bonds toward the transition state. Enzymatic rate depends sensitively on <strong>temperature</strong> (bell-shaped optimum before thermal denaturation), <strong>pH</strong> (optimum maintaining active-site ionization), and <strong>substrate concentration [S]</strong> (hyperbolic saturation curve).
        </p>
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs sm:text-sm text-emerald-200 space-y-2">
          <div>
            <strong>Quantitative Kinetics Link (Supporting IISER Enrichment Beyond Basic NCERT):</strong> Under rapid-equilibrium / steady-state assumptions, initial velocity obeys the Michaelis–Menten equation:
          </div>
          <BlockMath math={String.raw`v_0 = \frac{V_{\max}[S]}{K_m + [S]} \qquad \text{When } [S] = K_m \;\implies\; v_0 = \frac{V_{\max}}{2}`} />
          <div className="text-[11px] text-emerald-100/90">
            At high substrate saturation, all active sites are occupied (<strong>ES complex saturated</strong>) and rate plateaus at V_max unless more enzyme is added.
          </div>
        </div>
      </section>

      {/* Flagship Lab 15 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Flagship Interactive Laboratory • 15
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Enzyme Mechanism, Activation Barrier &amp; Reversible Inhibition Kinetics Studio
          </h4>
        </div>

        {/* Energy diagram */}
        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <ActivationEnergySvg barrierScale={barrierScale} />
          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-emerald-300">Catalytic Transition-State Stabilization</span>
                <span className="text-amber-300">{Math.round(barrierScale * 100)}% of uncatalysed Eₐ</span>
              </div>
              <input
                type="range"
                min={0.35}
                max={0.75}
                step={0.05}
                value={barrierScale}
                onChange={(e) => setBarrierScale(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
            <p className="text-slate-300">
              Notice that lowering Eₐ changes only the kinetic barrier height—initial Reactants (S), final Products (P), and net <strong>ΔG</strong> stay locked in place!
            </p>
          </div>
        </div>

        {/* Michaelis-Menten Kinetics + Inhibition Modes */}
        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-4">
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {([
              ['none', 'Uninhibited Control'],
              ['competitive', 'Competitive (Malonate / Sulfa)'],
              ['noncompetitive', 'Pure Non-Competitive (α = α′ = 2)'],
              ['uncompetitive', 'Uncompetitive (α′ = 2)'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setInhibition(id)}
                className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                  inhibition === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
            <MichaelisMentenGraphSvg
              vmax={vmax}
              km={km}
              currentS={substrateS}
              inhibitionMode={inhibition}
              alphaFactor={2}
            />

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2 font-mono">
                <label className="space-y-1">
                  <span className="text-slate-400">V_max ({vmax})</span>
                  <input type="range" min={50} max={150} step={10} value={vmax} onChange={(e) => setVmax(Number(e.target.value))} className="w-full accent-sky-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-400">K_m ({km} mM)</span>
                  <input type="range" min={1} max={10} step={0.5} value={km} onChange={(e) => setKm(Number(e.target.value))} className="w-full accent-sky-400" />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-400">[S] ({substrateS} mM)</span>
                  <input type="range" min={0} max={20} step={0.5} value={substrateS} onChange={(e) => setSubstrateS(Number(e.target.value))} className="w-full accent-emerald-400" />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-center">
                <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                  <div className="text-slate-400">Velocity v₀</div>
                  <strong className="text-emerald-300">{stats.velocity.toFixed(1)}</strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                  <div className="text-slate-400">Apparent V_max</div>
                  <strong className="text-amber-300">{stats.apparentVmax.toFixed(1)}</strong>
                </div>
                <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                  <div className="text-slate-400">Apparent K_m</div>
                  <strong className="text-sky-300">{stats.apparentKm.toFixed(2)} mM</strong>
                </div>
              </div>

              <div className="rounded-lg bg-black/35 p-2.5 text-slate-300">
                {inhibition === 'none' && 'Uninhibited: v₀ = V_max / 2 exactly when [S] = K_m.'}
                {inhibition === 'competitive' && 'Competitive (e.g., malonate on succinate dehydrogenase): Inhibitor competes at active site → apparent K_m increases (α = 2), while V_max stays UNCHANGED because excess [S] outcompetes inhibitor!'}
                {inhibition === 'noncompetitive' && 'Pure Non-Competitive: Inhibitor binds outside active site on both E and ES → apparent V_max drops (V_max/α′), while apparent K_m stays UNCHANGED; excess [S] CANNOT overcome it!'}
                {inhibition === 'uncompetitive' && 'Uncompetitive: Inhibitor binds ONLY ES complex → both apparent V_max and apparent K_m decrease in parallel!'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Applying Michaelis–Menten & Competitive Inhibition to IISER Kinetics Problems"
        principle="Michaelis–Menten Equation & Reversible Inhibition Factors"
        problem={String.raw`An enzyme shows $V_{\max} = 100\;\mu\text{mol min}^{-1}$ and $K_m = 4.0\;\text{mM}$. What is $v_0$ at $[S] = 4.0\;\text{mM}$ without inhibitor? If a competitive inhibitor doubles apparent $K_m$ ($\alpha = 2, \alpha' = 1$), what become $V_{\max,\text{app}}$ and $K_{m,\text{app}}$?`}
        steps={[
          {
            label: 'Uninhibited velocity at [S] = Km',
            content: String.raw`$$v_0 = \frac{V_{\max}[S]}{K_m + [S]} = \frac{100 \times 4.0}{4.0 + 4.0} = 50\;\mu\text{mol min}^{-1} = \frac{V_{\max}}{2}$$`,
          },
          {
            label: 'Competitive inhibitor parameters',
            content: String.raw`$$K_{m,\text{app}} = \alpha K_m = 2 \times 4.0 = 8.0\;\text{mM}, \qquad V_{\max,\text{app}} = \frac{V_{\max}}{\alpha'} = \frac{100}{1} = 100\;\mu\text{mol min}^{-1}$$`,
          },
        ]}
        answer={String.raw`$v_0 = 50\;\mu\text{mol min}^{-1}$; with competitive inhibitor $K_{m,\text{app}} = 8.0\;\text{mM}$ and $V_{\max,\text{app}} = 100\;\mu\text{mol min}^{-1}$.`}
        insight="Verify this directly in Lab 15 above by setting V_max = 100, K_m = 4, [S] = 4 and toggling Competitive Mode!"
      />

      <section className="space-y-2">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Cofactors (Apoenzyme + Cofactor = Holoenzyme) &amp; IUBMB 6 + 1 Enzyme Classification
        </h3>
        <p className="text-sm text-slate-300">
          Simple enzymes consist solely of protein; conjugated <strong>holoenzymes</strong> combine a protein part (<strong>apoenzyme</strong>) with a non-protein <strong>cofactor</strong> essential for catalysis: (a) tightly bound organic <strong>prosthetic groups</strong> (e.g., <strong>haem</strong> in catalase &amp; peroxidase breaking H₂O₂), (b) transiently associating vitamin-derived <strong>coenzymes</strong> (<strong>NAD⁺</strong>, <strong>NADP⁺</strong> carrying niacin; <strong>FAD</strong> carrying riboflavin), and (c) <strong>metal ions</strong> forming coordination bonds at active sites (<strong>Zn²⁺</strong> in carbonic anhydrase &amp; carboxypeptidase).
        </p>
        <BiologicalComparisonTable
          title="International Classification of Enzymes (NCERT EC 1–6 + Modern EC 7)"
          headers={['EC Class', 'Catalysed Transformation', 'Representative Biological Examples']}
          rows={ENZYME_CLASSES_EC}
        />
      </section>

      <ConceptualTrapCard title="Competitive vs Non-Competitive Saturation Recovery & ΔG Myth">
        <strong>Common Trap:</strong> Students think enzymes make reactions thermodynamically spontaneous or that excess substrate rescues non-competitive inhibition.
        <br />
        <strong>Correction:</strong> Enzymes only lower activation energy (Eₐ) without altering ΔG or equilibrium. High [S] rescues Vmax in competitive inhibition, NEVER in non-competitive inhibition.
      </ConceptualTrapCard>
    </div>
  );
};
