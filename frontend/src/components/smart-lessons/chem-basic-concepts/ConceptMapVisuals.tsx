'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  Atom,
  Scale,
  FlaskConical,
  Beaker,
  Calculator,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  AVOGADRO_CONSTANT,
  CONSERVATION_PRESETS,
  GAS_VOLUME_PRESETS,
  calculateFormulaMass,
  computeGasVolumeReaction,
  computeIsotopeWeightedMass,
  computeLimitingReaction,
  computePurityAndYield,
  computeReactionBalanceScale,
  convertMoleQuantity,
  deriveEmpiricalAndMolecular,
} from './chemEngine';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <span
      className="inline-block align-baseline px-0.5 font-serif text-inherit"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathExpression({
  latex,
  display = false,
  className = '',
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// =============================================================================
// 1. Matter Hierarchy, Dalton & Laws of Chemical Combination Visualizer
// =============================================================================

type MatterNodeKey =
  | 'matter'
  | 'pure'
  | 'mixture'
  | 'element'
  | 'compound'
  | 'homogeneous'
  | 'heterogeneous';

const MATTER_NODES: Record<
  MatterNodeKey,
  {
    title: string;
    subtitle: string;
    composition: string;
    separation: string;
    examples: string;
    daltonNote: string;
  }
> = {
  matter: {
    title: 'Matter',
    subtitle: 'Anything with mass and volume',
    composition: 'Exists physically as solid, liquid, gas (or plasma/BEC)',
    separation: 'First split chemically vs physically into Pure Substances or Mixtures',
    examples: 'Air, iron nail, glucose, granite, distilled water',
    daltonNote: 'Macroscopic matter is built from indivisible-in-reaction atomic building blocks.',
  },
  pure: {
    title: 'Pure Substance',
    subtitle: 'Fixed composition & constant properties',
    composition: 'Identical repeating chemical entities throughout',
    separation: 'Cannot be separated into simpler components by physical methods alone',
    examples: 'Cu wire, O₂ gas, pure NaCl, sucrose C₁₂H₂₂O₁₁',
    daltonNote: 'All constituent units share identical atomic ratio and chemical identity.',
  },
  mixture: {
    title: 'Mixture',
    subtitle: 'Variable ratio of two or more pure substances',
    composition: 'Components retain their individual chemical identities',
    separation: 'Separable by physical methods (filtration, distillation, chromatography)',
    examples: 'Air, brass alloy, salt water, smoke, soil',
    daltonNote: 'Not governed by the Law of Definite Proportions — mass ratio is adjustable.',
  },
  element: {
    title: 'Element',
    subtitle: 'Only one kind of atom (same atomic number Z)',
    composition: 'Monoatomic (He, Fe), diatomic (N₂, Cl₂), or polyatomic (P₄, S₈)',
    separation: 'Cannot be decomposed chemically into simpler substances',
    examples: 'Gold (Au), Diamond (C), White phosphorus (P₄), Ozone (O₃)',
    daltonNote: 'Dalton thought all atoms of an element had identical mass; isotopes later refined this.',
  },
  compound: {
    title: 'Compound',
    subtitle: '2+ elements combined in a fixed whole-number mass ratio',
    composition: 'Fixed stoichiometry; completely different properties from parent elements',
    separation: 'Decomposed only by chemical or electrochemical reactions',
    examples: 'H₂O (H:O = 1:8), CO₂ (C:O = 3:8), CaCO₃, NH₃',
    daltonNote: 'Explains Law of Definite Proportions and Law of Multiple Proportions directly!',
  },
  homogeneous: {
    title: 'Homogeneous Mixture (Solution)',
    subtitle: 'Uniform composition & properties throughout single phase',
    composition: 'Particle size < 1 nm; no visible phase boundary',
    separation: 'Distillation, evaporation, crystallization, chromatography',
    examples: 'Aqueous NaCl, brass (Cu + Zn), dry air (N₂ + O₂ + Ar), vinegar',
    daltonNote: 'Pure water looks homogeneous too, but pure water has fixed b.p. unlike salt water.',
  },
  heterogeneous: {
    title: 'Heterogeneous Mixture',
    subtitle: 'Non-uniform composition; visible regions or colloids',
    composition: 'Distinct phases or suspended domains (> 1 nm)',
    separation: 'Filtration, decantation, centrifugation, magnetic separation',
    examples: 'Sand + water, oil + water, milk (colloid), gun powder, granite',
    daltonNote: 'Samples taken from different regions give different mass % compositions.',
  },
};

export function MatterDaltonAndLawsVisualizer() {
  const [subTab, setSubTab] = useState<'matter' | 'mass_law' | 'gas_law'>('matter');
  const [selectedNode, setSelectedNode] = useState<MatterNodeKey>('compound');
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [r1Qty, setR1Qty] = useState<number>(CONSERVATION_PRESETS[0].reactants[0].defaultG);
  const [r2Qty, setR2Qty] = useState<number>(CONSERVATION_PRESETS[0].reactants[1]?.defaultG ?? 0);
  const [isClosedVessel, setIsClosedVessel] = useState<boolean>(true);
  const [gasPresetIdx, setGasPresetIdx] = useState<number>(0);
  const [gasVolA, setGasVolA] = useState<number>(GAS_VOLUME_PRESETS[0].reactants[0].defaultVolML);
  const [gasVolB, setGasVolB] = useState<number>(GAS_VOLUME_PRESETS[0].reactants[1].defaultVolML);
  const [waterAsLiquid, setWaterAsLiquid] = useState<boolean>(true);

  const preset = CONSERVATION_PRESETS[presetIdx];
  const balanceResult = useMemo(
    () =>
      computeReactionBalanceScale({
        reactionId: preset.id,
        reactantMassesG: preset.reactants.length > 1 ? [r1Qty, r2Qty] : [r1Qty],
      }),
    [preset.id, preset.reactants.length, r1Qty, r2Qty]
  );

  const escapedGasG = useMemo(() => {
    if (!balanceResult.valid || isClosedVessel) return 0;
    return balanceResult.productStates
      .filter((p) => preset.eqTex.includes(`${p.formula}(g)`))
      .reduce((sum, p) => sum + p.formedMassG, 0);
  }, [balanceResult, isClosedVessel, preset.eqTex]);

  const gasPreset = GAS_VOLUME_PRESETS[gasPresetIdx];
  const gasResult = useMemo(
    () =>
      computeGasVolumeReaction({
        reactionId: gasPreset.id,
        reactantVolumesML: [gasVolA, gasVolB],
        waterAsLiquid,
      }),
    [gasPreset.id, gasVolA, gasVolB, waterAsLiquid]
  );

  const activeInfo = MATTER_NODES[selectedNode];

  return (
    <div className="bg-[#080C1F] border border-cyan-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
            <Scale className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Matter Taxonomy &amp; Chemical Combination Laws Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Click any matter node, test Lavoisier&apos;s closed vs open vessel mass balance, or inspect Gay-Lussac volumes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'matter', label: 'Matter Tree' },
            { id: 'mass_law', label: 'Mass Conservation' },
            { id: 'gas_law', label: 'Gay-Lussac Volumes' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                subTab === t.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subtab 1: Matter Classification Interactive Flowchart */}
      {subTab === 'matter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-3">
            <svg viewBox="0 0 540 245" className="w-full h-auto select-none">
              {/* Connecting Lines */}
              <path d="M270 42 L270 64 L135 64 L135 84" stroke="rgba(56,189,248,0.45)" strokeWidth="2" fill="none" />
              <path d="M270 64 L405 64 L405 84" stroke="rgba(168,85,247,0.45)" strokeWidth="2" fill="none" />
              <path d="M135 124 L135 144 L68 144 L68 166" stroke="rgba(16,185,129,0.45)" strokeWidth="2" fill="none" />
              <path d="M135 144 L202 144 L202 166" stroke="rgba(245,158,11,0.45)" strokeWidth="2" fill="none" />
              <path d="M405 124 L405 144 L338 144 L338 166" stroke="rgba(56,189,248,0.45)" strokeWidth="2" fill="none" />
              <path d="M405 144 L472 144 L472 166" stroke="rgba(244,63,94,0.45)" strokeWidth="2" fill="none" />

              {/* Node Helper Boxes */}
              {(
                [
                  { k: 'matter', x: 195, y: 10, w: 150, h: 32, label: 'MATTER', color: '#38BDF8' },
                  { k: 'pure', x: 60, y: 84, w: 150, h: 40, label: 'Pure Substances', color: '#10B981' },
                  { k: 'mixture', x: 330, y: 84, w: 150, h: 40, label: 'Mixtures (Impure)', color: '#A855F7' },
                  { k: 'element', x: 10, y: 166, w: 116, h: 52, label: 'Elements\n(He, O₂, P₄)', color: '#34D399' },
                  { k: 'compound', x: 144, y: 166, w: 116, h: 52, label: 'Compounds\n(H₂O, CO₂)', color: '#F59E0B' },
                  { k: 'homogeneous', x: 280, y: 166, w: 116, h: 52, label: 'Homogeneous\n(Air, Brine)', color: '#38BDF8' },
                  { k: 'heterogeneous', x: 414, y: 166, w: 116, h: 52, label: 'Heterogeneous\n(Sand + H₂O)', color: '#F43F5E' },
                ] as { k: MatterNodeKey; x: number; y: number; w: number; h: number; label: string; color: string }[]
              ).map((n) => {
                const isSel = selectedNode === n.k;
                const lines = n.label.split('\n');
                return (
                  <g
                    key={n.k}
                    onClick={() => setSelectedNode(n.k)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={n.x}
                      y={n.y}
                      width={n.w}
                      height={n.h}
                      rx={10}
                      fill={isSel ? 'rgba(15,23,42,0.98)' : '#0B1120'}
                      stroke={n.color}
                      strokeWidth={isSel ? 2.5 : 1.2}
                      strokeOpacity={isSel ? 1 : 0.55}
                    />
                    {lines.map((line, i) => (
                      <text
                        key={i}
                        x={n.x + n.w / 2}
                        y={lines.length === 1 ? n.y + n.h / 2 + 4 : n.y + 21 + i * 16}
                        textAnchor="middle"
                        fill={i === 0 ? '#FFFFFF' : '#94A3B8'}
                        fontSize={i === 0 ? 11.5 : 9.5}
                        fontWeight={i === 0 ? 'bold' : 'normal'}
                        fontFamily="monospace"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-white/50 pt-1">
              <span>Dalton Core: Chemical reactions rearrange atoms — they never transmute elements.</span>
              <span className="text-amber-300">Multiple Proportions: CO (12:16) vs CO₂ (12:32) ➔ 1:2</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                  Selected Class
                </span>
                <h5 className="text-sm font-bold text-white">{activeInfo.title}</h5>
              </div>
              <Atom className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-amber-300 font-medium text-[11px]">{activeInfo.subtitle}</p>
            <div className="space-y-2 text-[11px] text-white/75">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/50 font-mono block text-[10px] uppercase">Composition</span>
                {activeInfo.composition}
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/50 font-mono block text-[10px] uppercase">Separation Rule</span>
                {activeInfo.separation}
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/50 font-mono block text-[10px] uppercase">Classic Examples</span>
                <span className="text-emerald-300">{activeInfo.examples}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200">
                <span className="text-amber-400 font-bold font-mono block text-[10px] uppercase">
                  Dalton &amp; Law Link
                </span>
                {activeInfo.daltonNote}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtab 2: Law of Conservation of Mass */}
      {subTab === 'mass_law' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {CONSERVATION_PRESETS.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPresetIdx(i);
                    setR1Qty(p.reactants[0].defaultG);
                    setR2Qty(p.reactants[1]?.defaultG ?? 0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer border transition ${
                    presetIdx === i
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsClosedVessel((v) => !v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer transition ${
                isClosedVessel
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-rose-500/20 border-rose-400 text-rose-200'
              }`}
            >
              Vessel: {isClosedVessel ? 'Closed Sealed Flask' : 'Open Flask (Gas Escapes!)'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">{preset.reactants[0].formula} initial mass</span>
                <span className="text-white font-bold">{r1Qty.toFixed(1)} g</span>
              </div>
              <input
                type="range"
                min={2}
                max={120}
                step={0.5}
                value={r1Qty}
                onChange={(e) => setR1Qty(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              {preset.reactants[1] && (
                <>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-purple-300">{preset.reactants[1].formula} initial mass</span>
                    <span className="text-white font-bold">{r2Qty.toFixed(1)} g</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={120}
                    step={0.5}
                    value={r2Qty}
                    onChange={(e) => setR2Qty(Number(e.target.value))}
                    className="w-full accent-purple-400"
                  />
                </>
              )}
            </div>

            <div className="md:col-span-2 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              {balanceResult.valid && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-white/80 font-bold">
                      Before Reaction: <span className="text-cyan-300">{balanceResult.initialTotalMassG.toFixed(2)} g</span>
                    </span>
                    <span className="font-mono text-xs text-white/80 font-bold">
                      Weighed After:{' '}
                      <span className="text-emerald-300">
                        {(balanceResult.finalTotalMassG - escapedGasG).toFixed(2)} g
                      </span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        escapedGasG < 1e-4
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {escapedGasG < 1e-4
                        ? 'Exact Lavoisier Balance'
                        : `Escaped Gas: ${escapedGasG.toFixed(2)} g`}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/70 leading-relaxed">
                    Limiting check: <strong className="text-white">{balanceResult.limitingLabel}</strong> (
                    <InlineMath math={`\\xi_{\\max} = ${balanceResult.xiMax.toFixed(2)}\\text{ mol}`} />).{' '}
                    {escapedGasG > 1e-4
                      ? 'Because the flask is open, evolved CO₂ gas escapes into the air — the total atom mass of the system itself is still strictly conserved!'
                      : 'In a sealed flask, all products and unreacted excess remain trapped inside so balance reading stays invariant.'}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtab 3: Gay-Lussac Law of Gaseous Volumes */}
      {subTab === 'gas_law' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {GAS_VOLUME_PRESETS.map((gp, i) => (
                <button
                  key={gp.id}
                  onClick={() => {
                    setGasPresetIdx(i);
                    setGasVolA(gp.reactants[0].defaultVolML);
                    setGasVolB(gp.reactants[1].defaultVolML);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer border transition ${
                    gasPresetIdx === i
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {gp.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setWaterAsLiquid((w) => !w)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer transition ${
                waterAsLiquid
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-purple-500/20 border-purple-400 text-purple-200'
              }`}
            >
              Cool to 298 K (H₂O liquid): {waterAsLiquid ? 'ON (0 gas mL)' : 'OFF (Steam >100°C)'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-mono text-[11px] mb-1">
                  <span className="text-cyan-300">{gasPreset.reactants[0].formula} (g) Volume</span>
                  <span className="text-white font-bold">{gasVolA} mL</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={gasVolA}
                  onChange={(e) => setGasVolA(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between font-mono text-[11px] mb-1">
                  <span className="text-purple-300">{gasPreset.reactants[1].formula} (g) Volume</span>
                  <span className="text-white font-bold">{gasVolB} mL</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={gasVolB}
                  onChange={(e) => setGasVolB(Number(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200 font-mono">
                Reacting Gas Coeffs ({gasPreset.reactants[0].formula}:{gasPreset.reactants[1].formula}):{' '}
                {gasPreset.reactants[0].coeff}:{gasPreset.reactants[1].coeff} ➔{' '}
                {gasPreset.products.map((p) => `${p.coeff} ${p.formula}`).join(' + ')}
              </div>
            </div>

            <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 text-xs">
              {gasResult.valid && (
                <>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-[10px] text-white/50 font-mono block">Gas Product Vol</span>
                      <strong className="text-emerald-300 font-mono text-sm">
                        {gasResult.productResults.reduce((s, p) => s + p.gasVolumeML, 0).toFixed(1)} mL
                      </strong>
                      <span className="text-[10px] text-white/40 block">
                        {gasPreset.products.map((p) => p.formula).join(', ')}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-[10px] text-white/50 font-mono block">Unreacted Excess</span>
                      <strong className="text-amber-300 font-mono text-sm">
                        {gasResult.reactantResults.reduce((s, r) => s + r.remainingML, 0).toFixed(1)} mL
                      </strong>
                      <span className="text-[10px] text-white/40 block">
                        {gasResult.reactantResults.find((r) => r.remainingML > 0)?.formula ?? 'None'}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-[10px] text-white/50 font-mono block">Final Gas Total</span>
                      <strong className="text-cyan-300 font-mono text-sm">
                        {gasResult.finalGasTotalML.toFixed(1)} mL
                      </strong>
                      <span className="text-[10px] text-white/40 block">
                        ΔV contraction: {gasResult.volumeContractionML.toFixed(1)} mL
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/65 leading-relaxed">
                    Notice how total gas volume need <strong className="text-white">NOT</strong> be conserved (e.g.,{' '}
                    <InlineMath math="N_2 + 3H_2 \to 2NH_3" /> shrinks 4 vols ➔ 2 vols), while{' '}
                    <em>mass</em> and <em>atom count</em> are always conserved!
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 2. Atomic/Isotopic Mass + Mass <-> Moles <-> Particles <-> STP Gas Bridge
// =============================================================================

const FORMULA_PRESETS = ['H2O', 'CO2', 'CH4', 'NH3', 'H2SO4', 'CaCO3', 'CuSO4·5H2O'];

export function AtomicMassAndMoleBridgeVisualizer() {
  const [mode, setMode] = useState<'mole_bridge' | 'isotopes'>('mole_bridge');
  const [formula, setFormula] = useState<string>('CO2');
  const [knownType, setKnownType] = useState<'massG' | 'moles' | 'particles' | 'gasVolumeL'>('massG');
  const [knownValue, setKnownValue] = useState<number>(44);
  const [stpStandard, setStpStandard] = useState<'atm' | 'bar'>('atm');

  // Isotope abundances (2-isotope interactive model, Cl-35 & Cl-37 default)
  const [isoPct1, setIsoPct1] = useState<number>(75.77);
  const [isoMass1, setIsoMass1] = useState<number>(34.9689);
  const [isoMass2, setIsoMass2] = useState<number>(36.9659);

  const conversion = useMemo(
    () =>
      convertMoleQuantity({
        formula,
        knownType,
        knownValue,
        gasTempK: 273.15,
        gasPressure: 1,
        pressureUnit: stpStandard,
      }),
    [formula, knownType, knownValue, stpStandard]
  );

  const isotopeResult = useMemo(
    () =>
      computeIsotopeWeightedMass([
        { label: 'Isotope 1', massU: isoMass1, percentAbundance: isoPct1 },
        { label: 'Isotope 2', massU: isoMass2, percentAbundance: Number((100 - isoPct1).toFixed(2)) },
      ]),
    [isoMass1, isoMass2, isoPct1]
  );

  const fmtSci = (num: number) => {
    if (num === 0) return '0';
    if (Math.abs(num) >= 1e5 || Math.abs(num) < 1e-3) {
      return num.toExponential(3);
    }
    return num.toFixed(4).replace(/\.?0+$/, '');
  };

  return (
    <div className="bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
            <Calculator className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Atomic Mass, Isotope &amp; Mole Bridge Workbench
            </h4>
            <p className="text-[11px] text-white/50">
              Drive between mass, moles, particle count, total atoms, and 22.4 L vs 22.7 L STP volume
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMode('mole_bridge')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              mode === 'mole_bridge'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Mole Bridge Wheel
          </button>
          <button
            onClick={() => setMode('isotopes')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              mode === 'isotopes'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Isotope Mass Avg
          </button>
        </div>
      </div>

      {mode === 'mole_bridge' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {FORMULA_PRESETS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFormula(f)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border transition ${
                    formula === f
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono">
              <span className="text-white/50">STP Convention:</span>
              <button
                onClick={() => setStpStandard('atm')}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                  stpStandard === 'atm'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                    : 'bg-white/5 border-white/10 text-white/50'
                }`}
              >
                1 atm (22.4 L)
              </button>
              <button
                onClick={() => setStpStandard('bar')}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                  stpStandard === 'bar'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                    : 'bg-white/5 border-white/10 text-white/50'
                }`}
              >
                1 bar IUPAC (22.7 L)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 text-xs">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-white/50 uppercase block">
                  Known Input Driver
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { k: 'massG', label: 'Mass (g)' },
                      { k: 'moles', label: 'Moles (n)' },
                      { k: 'particles', label: 'Molecules (N)' },
                      { k: 'gasVolumeL', label: 'Gas Vol (L)' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.k}
                      onClick={() => {
                        setKnownType(item.k);
                        if (item.k === 'massG') setKnownValue(44);
                        if (item.k === 'moles') setKnownValue(1);
                        if (item.k === 'particles') setKnownValue(AVOGADRO_CONSTANT);
                        if (item.k === 'gasVolumeL') setKnownValue(22.414);
                      }}
                      className={`py-1.5 px-2 rounded-lg font-mono text-[11px] border cursor-pointer ${
                        knownType === item.k
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                          : 'bg-white/5 border-white/10 text-white/60'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-white/50 uppercase block">
                  Numeric Input ({knownType})
                </label>
                <input
                  type="number"
                  step="any"
                  min={0}
                  value={knownValue}
                  onChange={(e) => setKnownValue(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {conversion.valid && (
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-[11px] font-mono text-cyan-300 flex justify-between">
                  <span>Molar Mass M({formula}):</span>
                  <strong>{conversion.molarMass.toFixed(2)} g mol⁻¹</strong>
                </div>
              )}
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#050816] border border-cyan-500/25 space-y-1">
                <span className="text-[10px] font-mono text-cyan-400 uppercase">Moles (n = m/M)</span>
                <div className="text-base font-bold text-white font-mono">
                  {conversion.valid ? fmtSci(conversion.moles) : '—'}
                </div>
                <span className="text-[10px] text-white/40 font-mono">mol</span>
              </div>

              <div className="p-3 rounded-xl bg-[#050816] border border-amber-500/25 space-y-1">
                <span className="text-[10px] font-mono text-amber-400 uppercase">Mass (m = n·M)</span>
                <div className="text-base font-bold text-white font-mono">
                  {conversion.valid ? fmtSci(conversion.massG) : '—'}
                </div>
                <span className="text-[10px] text-white/40 font-mono">grams</span>
              </div>

              <div className="p-3 rounded-xl bg-[#050816] border border-purple-500/25 space-y-1">
                <span className="text-[10px] font-mono text-purple-400 uppercase">Entities (N = n·N_A)</span>
                <div className="text-base font-bold text-white font-mono">
                  {conversion.valid ? fmtSci(conversion.particles) : '—'}
                </div>
                <span className="text-[10px] text-white/40 font-mono">molecules / f.u.</span>
              </div>

              <div className="p-3 rounded-xl bg-[#050816] border border-emerald-500/25 space-y-1">
                <span className="text-[10px] font-mono text-emerald-400 uppercase">Total Atoms</span>
                <div className="text-base font-bold text-white font-mono">
                  {conversion.valid ? fmtSci(conversion.totalAtoms) : '—'}
                </div>
                <span className="text-[10px] text-white/40 font-mono">
                  {conversion.valid ? `${fmtSci(conversion.molesAtoms)} mol atoms` : ''}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#050816] border border-sky-500/25 space-y-1 col-span-2">
                <span className="text-[10px] font-mono text-sky-400 uppercase">
                  Ideal Gas Volume at 273.15 K, 1 {stpStandard}
                </span>
                <div className="text-base font-bold text-white font-mono">
                  {conversion.valid && conversion.gasVolumeL !== null
                    ? `${fmtSci(conversion.gasVolumeL)} L`
                    : '—'}
                </div>
                <span className="text-[10px] text-white/40 font-mono">
                  V_m = {conversion.molarVolumeL?.toFixed(3)} L mol⁻¹ (valid only for ideal gases!)
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div className="md:col-span-6 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Chlorine (³⁵Cl / ³⁷Cl)', m1: 34.9689, m2: 36.9659, p1: 75.77 },
                { label: 'Boron (¹⁰B / ¹¹B)', m1: 10.0129, m2: 11.0093, p1: 19.9 },
                { label: 'Copper (⁶³Cu / ⁶⁵Cu)', m1: 62.9296, m2: 64.9278, p1: 69.17 },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setIsoMass1(p.m1);
                    setIsoMass2(p.m2);
                    setIsoPct1(p.p1);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-cyan-300 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">Lighter Isotope ({isoMass1.toFixed(4)} u)</span>
                <span className="text-white font-bold">{isoPct1.toFixed(2)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={isoPct1}
                onChange={(e) => setIsoPct1(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="flex justify-between font-mono text-[11px] text-purple-300">
              <span>Heavier Isotope ({isoMass2.toFixed(4)} u)</span>
              <span>{(100 - isoPct1).toFixed(2)}%</span>
            </div>
          </div>

          <div className="md:col-span-6 p-4 rounded-xl bg-[#050816] border border-amber-500/20 flex flex-col justify-center space-y-2">
            <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">
              Weighted Average Atomic Mass
            </span>
            <div className="text-2xl font-extrabold font-mono text-white">
              {isotopeResult.valid ? `${isotopeResult.avgMassU.toFixed(4)} u` : isotopeResult.error}
            </div>
            <div className="text-amber-200 font-mono text-[11px]">
              <InlineMath math="\bar{A} = \frac{\%_{1}\,m_{1} + \%_{2}\,m_{2}}{100}" />
            </div>
            <p className="text-[11px] text-white/60 leading-relaxed">
              No single chlorine atom weighs <strong className="text-white">35.45 u</strong>! That number is the natural isotopic weighted expectation value across a macroscopic sample.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 3. Percentage Composition & Empirical <-> Molecular Formula Stepper
// =============================================================================

interface CompositionPreset {
  label: string;
  rows: { symbol: string; value: number }[];
  molarMass: number;
}

const COMP_PRESETS: CompositionPreset[] = [
  {
    label: 'Glucose (C:40%, H:6.67%, O:53.33%)',
    rows: [
      { symbol: 'C', value: 40.0 },
      { symbol: 'H', value: 6.67 },
      { symbol: 'O', value: 53.33 },
    ],
    molarMass: 180,
  },
  {
    label: 'Oxalic Acid (C:26.67%, H:2.22%, O:71.11%)',
    rows: [
      { symbol: 'C', value: 26.67 },
      { symbol: 'H', value: 2.22 },
      { symbol: 'O', value: 71.11 },
    ],
    molarMass: 90,
  },
  {
    label: 'Iron Oxide (Fe:69.94%, O:30.06%)',
    rows: [
      { symbol: 'Fe', value: 69.94 },
      { symbol: 'O', value: 30.06 },
    ],
    molarMass: 160,
  },
  {
    label: 'Ethane-like (C:80%, H:20%, VD=15)',
    rows: [
      { symbol: 'C', value: 80 },
      { symbol: 'H', value: 20 },
    ],
    molarMass: 30,
  },
];

export function CompositionAndFormulaVisualizer() {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [molarMassInput, setMolarMassInput] = useState<number>(COMP_PRESETS[0].molarMass);
  const [hydrateCheckFormula, setHydrateCheckFormula] = useState<string>('CuSO4·5H2O');

  const preset = COMP_PRESETS[selectedPreset];
  const empiricalRes = useMemo(
    () => deriveEmpiricalAndMolecular(preset.rows, 'percent', molarMassInput),
    [preset.rows, molarMassInput]
  );

  const formulaMassRes = useMemo(() => calculateFormulaMass(hydrateCheckFormula), [hydrateCheckFormula]);

  return (
    <div className="bg-[#080C1F] border border-emerald-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
            <FlaskConical className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              % Composition, Empirical &amp; Molecular Formula Stepper
            </h4>
            <p className="text-[11px] text-white/50">
              Convert elemental mass % ➔ relative moles ➔ simplest integer ratio ➔ molecular formula (<InlineMath math="M = 2 \times \text{VD}" />)
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {COMP_PRESETS.map((p, idx) => (
          <button
            key={p.label}
            onClick={() => {
              setSelectedPreset(idx);
              setMolarMassInput(p.molarMass);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              selectedPreset === idx
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Stepper Table */}
        <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-white/10 bg-[#050816]">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-emerald-300 bg-white/5">
                <th className="p-2.5">Element</th>
                <th className="p-2.5">% Mass</th>
                <th className="p-2.5">Moles (%/A)</th>
                <th className="p-2.5">Mole Ratio</th>
                <th className="p-2.5">Empirical Int</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {empiricalRes.valid &&
                empiricalRes.steps.map((s) => (
                  <tr key={s.symbol}>
                    <td className="p-2.5 font-bold text-cyan-300">{s.symbol}</td>
                    <td className="p-2.5">{s.value.toFixed(2)}%</td>
                    <td className="p-2.5">{s.moles.toFixed(3)}</td>
                    <td className="p-2.5">{s.normalized.toFixed(2)}</td>
                    <td className="p-2.5 font-bold text-amber-300">{s.wholeSubscript}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Multiplier & Molecular Formula Card */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-white/60">Molar Mass (g mol⁻¹):</span>
            <input
              type="number"
              min={1}
              value={molarMassInput}
              onChange={(e) => setMolarMassInput(Math.max(1, Number(e.target.value) || 1))}
              className="w-24 px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-right font-mono text-white"
            />
          </div>

          {empiricalRes.valid && (
            <div className="grid grid-cols-2 gap-2 text-center pt-1">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 block">Empirical Formula</span>
                <strong className="text-base text-emerald-300 font-mono">
                  {empiricalRes.empiricalFormula}
                </strong>
                <span className="text-[10px] text-white/40 block font-mono">
                  M_emp = {empiricalRes.empiricalMass.toFixed(1)} u
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/25">
                <span className="text-[10px] font-mono text-cyan-300 block">
                  Molecular Formula (k = {empiricalRes.molecularMultiplierK ?? '?'})
                </span>
                <strong className="text-base text-white font-mono">
                  {empiricalRes.molecularFormula ?? 'Set M ≈ k·M_emp'}
                </strong>
                <span className="text-[10px] text-white/40 block font-mono">
                  VD = {(molarMassInput / 2).toFixed(1)}
                </span>
              </div>
            </div>
          )}

          {/* Hydrate Water % quick check */}
          <div className="pt-2 border-t border-white/10 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/50 uppercase">Hydrate Composition Inspector</span>
              <select
                value={hydrateCheckFormula}
                onChange={(e) => setHydrateCheckFormula(e.target.value)}
                className="bg-slate-900 border border-white/15 rounded px-2 py-0.5 text-[11px] font-mono text-amber-300"
              >
                <option value="CuSO4·5H2O">CuSO₄·5H₂O</option>
                <option value="Na2CO3·10H2O">Na₂CO₃·10H₂O</option>
                <option value="CaSO4·2H2O">CaSO₄·2H₂O</option>
                <option value="FeSO4·7H2O">FeSO₄·7H₂O</option>
              </select>
            </div>
            {formulaMassRes.valid && (
              <p className="text-[11px] text-white/65 font-mono">
                Total M = {formulaMassRes.molarMassGPerMol.toFixed(1)} g mol⁻¹ | Water % ={' '}
                <strong className="text-cyan-300">
                  {formulaMassRes.hydrateWaterMassPercent?.toFixed(2)}%
                </strong>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 4. Chemical Equations, Extent xi, Limiting Reagent & Yield Simulator
// =============================================================================

const STOICH_PRESETS = [
  {
    id: 'haber',
    label: 'N₂ + 3H₂ → 2NH₃ (Haber)',
    reactants: [
      { formula: 'N2', coeff: 1, defaultMol: 2.0 },
      { formula: 'H2', coeff: 3, defaultMol: 4.5 },
    ],
    products: [{ formula: 'NH3', coeff: 2 }],
  },
  {
    id: 'water',
    label: '2H₂ + O₂ → 2H₂O',
    reactants: [
      { formula: 'H2', coeff: 2, defaultMol: 5.0 },
      { formula: 'O2', coeff: 1, defaultMol: 2.0 },
    ],
    products: [{ formula: 'H2O', coeff: 2 }],
  },
  {
    id: 'combustion',
    label: 'CH₄ + 2O₂ → CO₂ (+ 2H₂O)',
    reactants: [
      { formula: 'CH4', coeff: 1, defaultMol: 3.0 },
      { formula: 'O2', coeff: 2, defaultMol: 5.0 },
    ],
    products: [{ formula: 'CO2', coeff: 1 }],
  },
];

export function LimitingReagentStoichVisualizer() {
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const preset = STOICH_PRESETS[presetIdx];
  const [molA, setMolA] = useState<number>(preset.reactants[0].defaultMol);
  const [molB, setMolB] = useState<number>(preset.reactants[1].defaultMol);
  const [progress, setProgress] = useState<number>(1.0);
  const [purityPct, setPurityPct] = useState<number>(100);
  const [yieldPct, setYieldPct] = useState<number>(85);

  const limitingRes = useMemo(
    () =>
      computeLimitingReaction({
        reactants: [
          { formula: preset.reactants[0].formula, coeff: preset.reactants[0].coeff, initialQty: molA * (purityPct / 100) },
          { formula: preset.reactants[1].formula, coeff: preset.reactants[1].coeff, initialQty: molB },
        ],
        products: preset.products,
        inputUnit: 'mol',
        progressFraction: progress,
      }),
    [preset, molA, molB, progress, purityPct]
  );

  const mainProduct = limitingRes.productStates[0];
  const purityYieldSummary = useMemo(() => {
    if (!mainProduct) return null;
    const actualMass = mainProduct.theoreticalMaxMassG * (yieldPct / 100);
    return computePurityAndYield({
      sampleMassG: limitingRes.reactantStates[0]?.initialMol ? molA * limitingRes.reactantStates[0].molarMass : 0,
      purityPercent: purityPct,
      reactantFormula: preset.reactants[0].formula,
      reactantCoeff: preset.reactants[0].coeff,
      productFormula: preset.products[0].formula,
      productCoeff: preset.products[0].coeff,
      actualProductMassG: actualMass,
    });
  }, [mainProduct, yieldPct, purityPct, limitingRes.reactantStates, molA, preset]);

  return (
    <div className="bg-[#080C1F] border border-purple-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <Beaker className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Limiting Reagent (<InlineMath math="\xi = \min(n_i/\nu_i)" />), Purity &amp; Yield Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Identify the limiting reactant from mole-to-coefficient ratios and track leftover excess + actual yield
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {STOICH_PRESETS.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => {
              setPresetIdx(idx);
              setMolA(p.reactants[0].defaultMol);
              setMolB(p.reactants[1].defaultMol);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              presetIdx === idx
                ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Controls */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 text-xs">
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-cyan-300">Initial {preset.reactants[0].formula} (mol)</span>
              <span className="text-white font-bold">{molA.toFixed(1)} mol</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={10}
              step={0.5}
              value={molA}
              onChange={(e) => setMolA(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-purple-300">Initial {preset.reactants[1].formula} (mol)</span>
              <span className="text-white font-bold">{molB.toFixed(1)} mol</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={12}
              step={0.5}
              value={molB}
              onChange={(e) => setMolB(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>
              <div className="flex justify-between font-mono text-[10px] text-amber-300">
                <span>{preset.reactants[0].formula} Purity</span>
                <span>{purityPct}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                step={5}
                value={purityPct}
                onChange={(e) => setPurityPct(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono text-[10px] text-emerald-300">
                <span>Reaction Yield</span>
                <span>{yieldPct}%</span>
              </div>
              <input
                type="range"
                min={40}
                max={100}
                step={5}
                value={yieldPct}
                onChange={(e) => setYieldPct(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-mono text-[10px] text-white/60">
              <span>Extent Progress (<InlineMath math="\xi / \xi_{\max}" />)</span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-sky-400"
            />
          </div>
        </div>

        {/* Live Readout + Bar Gauges */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 text-xs">
          {limitingRes.valid && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="font-bold text-white">{limitingRes.limitingLabel}</span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <InlineMath math={`\\xi_{\\max} = ${limitingRes.xiMax.toFixed(2)}\\text{ mol}`} />
                </span>
              </div>

              <div className="space-y-2">
                {limitingRes.reactantStates.map((rs, i) => {
                  const pctLeft = rs.initialMol > 0 ? (rs.remainingMol / rs.initialMol) * 100 : 0;
                  const isLR =
                    (limitingRes.limitingStatus === 'first' && i === 0) ||
                    (limitingRes.limitingStatus === 'second' && i === 1);
                  return (
                    <div key={rs.formula} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className={isLR ? 'text-rose-300 font-bold' : 'text-cyan-300'}>
                          {rs.formula} (n/ν = {rs.ratioNOverNu.toFixed(2)}) {isLR ? '— LIMITING' : ''}
                        </span>
                        <span className="text-white/75">
                          Left: {rs.remainingMol.toFixed(2)} mol ({rs.remainingMassG.toFixed(1)} g)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-200 ${
                            isLR ? 'bg-rose-400' : 'bg-cyan-400'
                          }`}
                          style={{ width: `${Math.max(0, Math.min(100, pctLeft))}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {mainProduct && (
                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] font-mono text-white/50 block">
                      Theoretical {mainProduct.formula} (100% yield)
                    </span>
                    <strong className="text-emerald-300 font-mono text-sm">
                      {mainProduct.formedMol.toFixed(2)} mol ({mainProduct.formedMassG.toFixed(1)} g)
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
                    <span className="text-[10px] font-mono text-emerald-300 block">
                      Actual Recovered ({yieldPct}% yield)
                    </span>
                    <strong className="text-white font-mono text-sm">
                      {(mainProduct.formedMol * (yieldPct / 100)).toFixed(2)} mol (
                      {(mainProduct.formedMassG * (yieldPct / 100)).toFixed(1)} g)
                    </strong>
                  </div>
                </div>
              )}

              {purityYieldSummary && !purityYieldSummary.valid && (
                <div className="text-[11px] text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {purityYieldSummary.error}
                </div>
              )}
              {purityPct < 100 && (
                <div className="text-[10px] text-amber-300 font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  Purity acts BEFORE reaction (reduces active reactant); Yield acts AFTER (reduces recovered product).
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
