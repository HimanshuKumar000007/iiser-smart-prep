import React, { useState } from 'react';
import {
  evaluateWilliamsonSynthesisPair,
  predictEtherHICleavage,
} from '../../../chemAlcoholsEngine';
import { useCh16LabStyles } from './labTheme';

export const WilliamsonEtherValidatorLab: React.FC = () => {
  const s = useCh16LabStyles();
  const [alkoxide, setAlkoxide] = useState<'1°' | '2°' | '3°' | 'phenoxide'>('3°');
  const [halide, setHalide] = useState<'methyl_1°' | '2°' | '3°' | 'aryl'>('methyl_1°');

  const res = evaluateWilliamsonSynthesisPair(alkoxide, halide);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Williamson Ether Synthesis Pair Validator (SN2 vs E2)
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Sodium Alkoxide / Phenoxide (RO⁻ Na⁺)</span>
          <select
            value={alkoxide}
            onChange={(e) => setAlkoxide(e.target.value as any)}
            className={s.input}
          >
            <option value="1°">1° Alkoxide (CH₃CH₂O⁻)</option>
            <option value="2°">2° Alkoxide ((CH₃)₂CHO⁻)</option>
            <option value="3°">3° Alkoxide ((CH₃)₃CO⁻Na⁺)</option>
            <option value="phenoxide">Sodium Phenoxide (C₆H₅O⁻Na⁺)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Halide Partner (R′–X)</span>
          <select
            value={halide}
            onChange={(e) => setHalide(e.target.value as any)}
            className={s.input}
          >
            <option value="methyl_1°">Methyl / 1° Halide (CH₃Br, C₂H₅Br)</option>
            <option value="2°">2° Halide ((CH₃)₂CHBr)</option>
            <option value="3°">3° Halide ((CH₃)₃C–Br)</option>
            <option value="aryl">Aryl Halide (C₆H₅–Br)</option>
          </select>
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div>
          <strong>Synthesis Verdict:</strong>{' '}
          <span className={`font-bold ${res.succeeds ? 'text-emerald-400' : 'text-rose-400'}`}>
            {res.succeeds ? 'VALID ETHER SYNTHESIS' : 'FAILS / E2 TRAP'}
          </span>
        </div>
        <div>
          <strong>Major Product:</strong>{' '}
          <span className="text-cyan-400 font-semibold">{res.majorProduct}</span>
        </div>
        <div className="opacity-85">{res.mechanismNote}</div>
      </div>
    </div>
  );
};

export const EtherHICleavageLab: React.FC = () => {
  const s = useCh16LabStyles();
  const [leftGrp, setLeftGrp] = useState<'CH3_1°' | '3°_benzyl_allyl' | 'aryl'>('aryl');
  const [rightGrp, setRightGrp] = useState<'CH3_1°' | '3°_benzyl_allyl' | 'aryl'>('CH3_1°');

  const res = predictEtherHICleavage(leftGrp, rightGrp);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Hot Concentrated HI Ether Cleavage Predictor (SN2 vs SN1 vs Anisole)
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Left Group (R in R–O–R′)</span>
          <select
            value={leftGrp}
            onChange={(e) => setLeftGrp(e.target.value as any)}
            className={s.input}
          >
            <option value="CH3_1°">Methyl / Unhindered 1° (CH₃, C₂H₅)</option>
            <option value="3°_benzyl_allyl">3° Alkyl / Benzylic / Allylic ((CH₃)₃C, PhCH₂)</option>
            <option value="aryl">Aryl Ring (C₆H₅–O, sp²)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Right Group (R′ in R–O–R′)</span>
          <select
            value={rightGrp}
            onChange={(e) => setRightGrp(e.target.value as any)}
            className={s.input}
          >
            <option value="CH3_1°">Methyl / Unhindered 1° (CH₃, C₂H₅)</option>
            <option value="3°_benzyl_allyl">3° Alkyl / Benzylic / Allylic ((CH₃)₃C, PhCH₂)</option>
            <option value="aryl">Aryl Ring (C₆H₅–O, sp²)</option>
          </select>
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div>
          <strong>Equimolar Hot HI Products:</strong>{' '}
          <span className="text-emerald-400 font-bold">{res.products}</span>
        </div>
        <div className="opacity-85">
          <strong>Mechanistic Rule:</strong> {res.pathway}
        </div>
      </div>
    </div>
  );
};
