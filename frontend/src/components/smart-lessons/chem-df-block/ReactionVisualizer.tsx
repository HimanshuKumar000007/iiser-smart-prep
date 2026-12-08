import React, { useMemo, useState } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { BlockMath } from '../math-diff/MathView';
import {
  RedoxReactionTemplate,
  verifyReactionConservation,
} from './dAndFBlockEngine';

interface ReactionVisualizerProps {
  reaction: RedoxReactionTemplate;
  showSafetyNote?: string;
}

type StepView = 'overall' | 'ox' | 'red' | 'balance' | 'conserve';

export const ReactionVisualizer: React.FC<ReactionVisualizerProps> = ({
  reaction,
  showSafetyNote,
}) => {
  const [step, setStep] = useState<StepView>('overall');
  const conservation = useMemo(() => verifyReactionConservation(reaction), [reaction]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#060916] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
            {reaction.medium} Environment · Theoretical Reaction Breakdown
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">{reaction.title}</h4>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
          <span
            className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
              conservation.atomConserved && conservation.chargeConserved
                ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                : 'bg-rose-500/15 border-rose-400/35 text-rose-300'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            Atoms &amp; Charge Conserved ({conservation.reactantCharge} = {conservation.productCharge})
          </span>
        </div>
      </div>

      {/* Step Selector */}
      <div className="flex flex-wrap gap-1.5 text-xs">
        {(
          [
            ['overall', 'Overall Equation'],
            ['ox', 'Oxidation Half'],
            ['red', 'Reduction Half'],
            ['balance', 'Electron Transfer'],
            ['conserve', 'Atom Check'],
          ] as [StepView, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setStep(key)}
            className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
              step === key
                ? 'bg-amber-500 text-black border-amber-400 font-bold'
                : 'bg-white/5 border-white/10 text-white/75 hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Interactive View */}
      <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5 overflow-x-auto">
        {step === 'overall' && <BlockMath math={reaction.equationLatex} />}
        {step === 'ox' && <BlockMath math={reaction.oxHalfLatex} />}
        {step === 'red' && <BlockMath math={reaction.redHalfLatex} />}
        {step === 'balance' && (
          <div className="space-y-1.5 text-xs">
            <div className="font-mono text-amber-300 font-bold">
              Electrons Exchanged: {reaction.electronsTransferred} e⁻
            </div>
            <div className="text-white/85">Oxidation-state shift: {reaction.oxChangeText}</div>
            <div className="text-cyan-300">Representative appearance: {reaction.colourShiftText}</div>
          </div>
        )}
        {step === 'conserve' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="rounded-lg bg-black/40 p-2.5">
              <div className="text-slate-400 mb-1">LHS Atom Sum (Charge {conservation.reactantCharge})</div>
              <div className="text-white/85">
                {Object.entries(conservation.reactantAtoms)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' · ') || 'e⁻ only'}
              </div>
            </div>
            <div className="rounded-lg bg-black/40 p-2.5">
              <div className="text-slate-400 mb-1">RHS Atom Sum (Charge {conservation.productCharge})</div>
              <div className="text-emerald-300">
                {Object.entries(conservation.productAtoms)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' · ')}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/75">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          {reaction.interpretation}
        </span>
        <span className="text-cyan-300 font-mono shrink-0 flex items-center gap-1">
          <ArrowRight className="w-3 h-3" />
          {reaction.colourShiftText}
        </span>
      </div>

      {showSafetyNote && (
        <div className="text-[11px] text-amber-200/80 border-t border-white/10 pt-2">
          Note: {showSafetyNote}
        </div>
      )}
    </div>
  );
};
