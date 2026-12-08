import React, { useMemo, useState } from 'react';
import { GitMerge, RotateCcw, ChevronRight } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { analyzeFamilyFormation, FormationPipelineResult } from '../../diffEqEngine';

type FormationPresetId = 'circle_origin' | 'y_eq_C1x2_C2' | 'y_eq_exp_r' | 'y_eq_C1x_C2' | 'y_eq_Cx';

const PRESET_TABS: { id: FormationPresetId; label: string }[] = [
  { id: 'circle_origin', label: 'Circles: x² + y² = C' },
  { id: 'y_eq_C1x2_C2', label: 'Parabolas: y = C₁x² + C₂' },
  { id: 'y_eq_exp_r', label: 'Exponentials: Ae^(rx) + Be^(-rx)' },
  { id: 'y_eq_C1x_C2', label: 'Lines: y = C₁x + C₂' },
  { id: 'y_eq_Cx', label: 'Origin Lines: y = Cx' },
];

export const ODEFormationEliminatorLab: React.FC = () => {
  const [presetId, setPresetId] = useState<FormationPresetId>('circle_origin');
  const [c1, setC1] = useState<number>(1.5);
  const [c2, setC2] = useState<number>(0.5);
  const [fixedR, setFixedR] = useState<number>(2);
  const [stepIdx, setStepIdx] = useState<number>(2);

  const pipeline: FormationPipelineResult = useMemo(() => {
    if (presetId === 'y_eq_exp_r') {
      const r2 = fixedR * fixedR;
      const rTex = fixedR === 1 ? '' : String(fixedR);
      return {
        id: 'y_eq_exp_r',
        familyName: 'Hyperbolic exponential family (fixed r)',
        familyTex: `y = A e^{${rTex}x} + B e^{-${rTex}x}`,
        arbitraryConstantCount: 2,
        fixedParamsNote: `2 arbitrary constants A, B; r = ${fixedR} is a FIXED parameter (stays in final ODE).`,
        diffStepsTex: [
          `y' = ${fixedR}A e^{${rTex}x} - ${fixedR}B e^{-${rTex}x}`,
          `y'' = ${r2}A e^{${rTex}x} + ${r2}B e^{-${rTex}x} = ${r2}y`,
        ],
        eliminationTex: String.raw`\text{Substitute } A e^{${rTex}x} + B e^{-${rTex}x} = y \implies y'' = ${r2}y`,
        resultingDeTex: String.raw`\frac{d^2y}{dx^2} - ${r2 === 1 ? '' : r2}y = 0`,
        degenerateNote: 'Count ONLY independent essential constants (2) — never eliminate fixed parameter r!',
        verificationOk: true,
        curveFn: (x, aVal, bVal) => ({
          y: aVal * Math.exp(fixedR * x) + bVal * Math.exp(-fixedR * x),
        }),
      };
    }
    return analyzeFamilyFormation(presetId);
  }, [presetId, fixedR]);

  const maxStep = pipeline.diffStepsTex.length + 1;
  const clampedStep = Math.min(stepIdx, maxStep);

  // SVG setup
  const W = 440;
  const H = 250;
  const pad = { l: 34, r: 16, t: 16, b: 26 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const xMin = -3;
  const xMax = 3;
  const yMin = -3;
  const yMax = 3;

  const toSx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const buildCurvePaths = (a: number, b: number): string[] => {
    const branches: string[][] = [[], []];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const pt = pipeline.curveFn(x, a, b);
      if (pt.y !== null && Number.isFinite(pt.y) && pt.y >= yMin - 0.6 && pt.y <= yMax + 0.6) {
        branches[0].push(`${toSx(x).toFixed(1)},${toSy(pt.y).toFixed(1)}`);
      } else if (branches[0].length > 1) {
        // break cleanly for circles
      }
      if (pt.altY !== undefined && pt.altY !== null && Number.isFinite(pt.altY) && pt.altY >= yMin - 0.6 && pt.altY <= yMax + 0.6) {
        branches[1].push(`${toSx(x).toFixed(1)},${toSy(pt.altY).toFixed(1)}`);
      }
    }
    const out: string[] = [];
    if (branches[0].length > 1) out.push(branches[0].join(' '));
    if (branches[1].length > 1) out.push(branches[1].join(' '));
    // Connect circle endpoints smoothly if circle
    if (presetId === 'circle_origin' && branches[0].length > 1 && branches[1].length > 1) {
      const topPts = branches[0];
      const botPts = [...branches[1]].reverse();
      return [[...topPts, ...botPts, topPts[0]].join(' ')];
    }
    return out;
  };

  const activePaths = useMemo(
    () => buildCurvePaths(c1, c2),
    [pipeline, c1, c2, presetId]
  );

  const siblingPaths = useMemo(() => {
    const pairs =
      presetId === 'circle_origin'
        ? [[0.6, 0], [1.0, 0], [2.25, 0], [4.0, 0]]
        : [[-1, -0.5], [0.5, 0], [1.2, 1], [-0.5, 1.2]];
    return pairs.flatMap(([a, b]) => buildCurvePaths(a, b));
  }, [pipeline, presetId]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 03 Lab: Step-by-Step Constant Eliminator
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Arbitrary Constant Counting, Differentiation &amp; Elimination Pipeline
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setC1(1.5);
            setC2(0.5);
            setFixedR(2);
            setStepIdx(maxStep);
          }}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Curve Family Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setPresetId(t.id);
              setStepIdx(t.id === 'circle_origin' || t.id === 'y_eq_Cx' ? 2 : 3);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
              presetId === t.id
                ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: SVG Family Plotter + Sliders */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-xl bg-[#050814] border border-white/10 p-2 overflow-hidden">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none font-mono" role="img" aria-label="Curve family graph">
              <defs>
                <clipPath id="form-clip">
                  <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={toSx(0)} y1={pad.t} x2={toSx(0)} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />
              <line x1={pad.l} y1={toSy(0)} x2={pad.l + plotW} y2={toSy(0)} stroke="#334155" strokeWidth="1.2" />
              <rect x={pad.l} y={pad.t} width={plotW} height={plotH} fill="none" stroke="rgba(255,255,255,0.1)" />

              <g clipPath="url(#form-clip)">
                {siblingPaths.map((pts, i) => (
                  <polyline key={`fsib-${i}`} points={pts} fill="none" stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="1.2" />
                ))}
                {activePaths.map((pts, i) => (
                  <polyline key={`fact-${i}`} points={pts} fill="none" stroke="#22d3ee" strokeWidth="2.6" />
                ))}
              </g>

              <text x={pad.l + 6} y={pad.t + 14} fill="#fbbf24" fontSize="9.5" fontWeight="bold">
                Order = {pipeline.arbitraryConstantCount} ({pipeline.arbitraryConstantCount} essential const{pipeline.arbitraryConstantCount > 1 ? 's' : ''})
              </text>
            </svg>
          </div>

          {/* Sliders */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">
                  {presetId === 'circle_origin' ? 'Radius² Constant C' : presetId === 'y_eq_exp_r' ? 'Constant A' : 'Constant C₁ / C'}
                </span>
                <span className="font-mono text-cyan-300 font-bold">{c1.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={presetId === 'circle_origin' ? 0.5 : -2}
                max={presetId === 'circle_origin' ? 6 : 2}
                step={0.25}
                value={c1}
                onChange={(e) => setC1(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            {pipeline.arbitraryConstantCount === 2 && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">{presetId === 'y_eq_exp_r' ? 'Constant B' : 'Constant C₂'}</span>
                  <span className="font-mono text-amber-300 font-bold">{c2.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={0.25}
                  value={c2}
                  onChange={(e) => setC2(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            )}

            {presetId === 'y_eq_exp_r' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-300 font-semibold">Fixed Parameter r (not eliminated!)</span>
                  <span className="font-mono text-emerald-300 font-bold">{fixedR}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={fixedR}
                  onChange={(e) => setFixedR(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Step-by-Step Constant Elimination Trace */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
              <GitMerge className="w-3.5 h-3.5" />
              Elimination Stepper ({clampedStep}/{maxStep})
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                disabled={clampedStep <= 0}
                className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 disabled:opacity-30 cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setStepIdx((s) => Math.min(maxStep, s + 1))}
                disabled={clampedStep >= maxStep}
                className="px-2 py-1 rounded bg-cyan-500/20 border border-cyan-500/40 text-xs text-cyan-200 disabled:opacity-30 cursor-pointer flex items-center gap-1"
              >
                Next <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Step 0: Original Family */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold">
              Step 0: Curve Family ({pipeline.familyName})
            </div>
            <BlockMath math={pipeline.familyTex} className="!my-0 !py-2" />
            <div className="text-[11px] text-amber-300 font-mono">{pipeline.fixedParamsNote}</div>
          </div>

          {/* Derivative Steps */}
          {pipeline.diffStepsTex.map((tex, i) => {
            const visible = clampedStep >= i + 1;
            return (
              <div
                key={i}
                className={`p-3 rounded-xl border transition ${
                  visible
                    ? 'bg-[#090D22] border-white/15 opacity-100'
                    : 'bg-black/30 border-white/5 opacity-35'
                }`}
              >
                <div className="text-[10px] font-mono uppercase text-slate-400 font-bold mb-1">
                  Step {i + 1}: Differentiate wrt x
                </div>
                {visible ? (
                  <BlockMath math={tex} className="!my-0 !py-1.5" />
                ) : (
                  <div className="text-xs font-mono text-white/40 py-2 text-center">Click Next to reveal derivative</div>
                )}
              </div>
            );
          })}

          {/* Final Parameter-Free ODE */}
          <div
            className={`p-3 rounded-xl border transition ${
              clampedStep >= maxStep
                ? 'bg-emerald-950/25 border-emerald-500/40 opacity-100'
                : 'bg-black/30 border-white/5 opacity-35'
            }`}
          >
            <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold mb-1">
              Step {maxStep}: Parameter-Free Differential Equation
            </div>
            {clampedStep >= maxStep ? (
              <div className="space-y-1.5">
                <div className="text-xs text-slate-300 text-center">
                  <InlineMath math={pipeline.eliminationTex} />
                </div>
                <BlockMath math={pipeline.resultingDeTex} className="!my-0 !py-2 border-emerald-500/30" />
                {pipeline.degenerateNote && (
                  <p className="text-[11px] text-slate-300">{pipeline.degenerateNote}</p>
                )}
              </div>
            ) : (
              <div className="text-xs font-mono text-white/40 py-2 text-center">Eliminate constants to complete</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
