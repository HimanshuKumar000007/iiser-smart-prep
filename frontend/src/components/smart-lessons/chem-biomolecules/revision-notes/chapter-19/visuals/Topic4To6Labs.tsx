import React, { useState } from 'react';
import {
  VITAMIN_BENCHMARKS,
  analyzeDnaSequence,
} from '../../../chemBiomoleculesEngine';
import { useCh19LabStyles } from './labTheme';

export const VitaminDeficiencyMatrixLab: React.FC = () => {
  const s = useCh19LabStyles();
  const [filter, setFilter] = useState<'all' | 'fat' | 'water' | 'stored'>('all');

  const filtered = VITAMIN_BENCHMARKS.filter((v) => {
    if (filter === 'fat') return v.solubility === 'Fat-Soluble';
    if (filter === 'water') return v.solubility === 'Water-Soluble';
    if (filter === 'stored') return v.storedInLiver;
    return true;
  });

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Vitamin Solubility, Liver Storage &amp; Deficiency Disease Screener
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          { id: 'all', label: 'All 9 NCERT Vitamins' },
          { id: 'fat', label: 'Fat-Soluble (A, D, E, K)' },
          { id: 'water', label: 'Water-Soluble (B-Complex & C)' },
          { id: 'stored', label: 'Stored in Liver (+ B₁₂ Exception!)' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setFilter(btn.id as typeof filter)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              filter === btn.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
        {filtered.map((v) => (
          <div
            key={v.id}
            className={`${s.inset} p-2.5 space-y-1 border ${
              v.id === 'B12' ? 'border-rose-500/45' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sm">{v.name}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                  v.storedInLiver
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-cyan-500/20 text-cyan-400'
                }`}
              >
                {v.storedInLiver ? 'Liver Stored' : 'Excreted Daily'}
              </span>
            </div>
            <div className="font-semibold text-amber-400">{v.chemicalName}</div>
            <div className="opacity-85">{v.deficiency}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DnaChargaffHelixLab: React.FC = () => {
  const s = useCh19LabStyles();
  const [seq, setSeq] = useState<string>('ATGCGATCGGCA');
  const analysis = analyzeDnaSequence(seq);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-cyan-400">
        DNA Chargaff Complement, H-Bond Counter &amp; Thermal Stability Calculator
      </div>

      <div className="flex flex-col sm:flex-row gap-2 text-xs">
        <input
          type="text"
          value={seq}
          onChange={(e) => setSeq(e.target.value)}
          placeholder="Enter DNA strand (A, T, G, C)..."
          aria-label="DNA 5-prime to 3-prime template sequence"
          className={`${s.input} font-mono uppercase`}
        />
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {[
            { label: 'Balanced', s: 'ATGCGATCGGCA' },
            { label: 'GC-Rich', s: 'GCGCGGCCTAGC' },
            { label: 'AT-Rich', s: 'AATTAAATTCGA' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSeq(preset.s)}
              className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${s.btnNeutral}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
          <div>
            <span className="text-cyan-400 font-bold">5′ </span>
            <span className="tracking-widest font-bold">{analysis.cleaned}</span>
            <span className="text-cyan-400 font-bold"> 3′</span>
          </div>
          <div>
            <span className="text-emerald-400 font-bold">3′ </span>
            <span className="tracking-widest font-bold">{analysis.complement3to5}</span>
            <span className="text-emerald-400 font-bold"> 5′</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <div className="p-2 rounded bg-white/5 border border-white/10">
            <div className="opacity-70">Base Length</div>
            <div className="font-bold text-sm">{analysis.cleaned.length} bp</div>
          </div>
          <div className="p-2 rounded bg-white/5 border border-white/10">
            <div className="opacity-70">A=T (2) / G≡C (3)</div>
            <div className="font-bold text-sm">
              {analysis.aCount + analysis.tCount} / {analysis.gCount + analysis.cCount}
            </div>
          </div>
          <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30">
            <div className="opacity-75">Total H-Bonds</div>
            <div className="font-bold text-sm text-emerald-400">{analysis.totalHBonds}</div>
          </div>
          <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30">
            <div className="opacity-75">GC % (Tm ↑)</div>
            <div className="font-bold text-sm text-amber-400">{analysis.gcPercent.toFixed(1)}%</div>
          </div>
        </div>

        <div className="text-[11px] opacity-85">
          Chargaff invariant: <strong>A + G = T + C</strong> ({analysis.aCount + analysis.gCount} +{' '}
          {analysis.tCount + analysis.cCount} purine vs pyrimidine base pairs across the two antiparallel chains).
        </div>
      </div>
    </div>
  );
};

interface HormoneCase {
  id: string;
  name: string;
  chemClass: 'Steroid' | 'Polypeptide' | 'Amino-Acid Derivative';
  gland: string;
  role: string;
  pathology: string;
}

const HORMONE_CASES: HormoneCase[] = [
  {
    id: 'insulin',
    name: 'Insulin vs Glucagon',
    chemClass: 'Polypeptide',
    gland: 'Pancreas (Islets of Langerhans)',
    role: 'Insulin (51 AA, 2 chains joined by S–S bridges) lowers blood glucose rapidly; Glucagon elevates glucose.',
    pathology: 'Insulin deficiency raises blood/urine glucose → Diabetes mellitus.',
  },
  {
    id: 'thyroxine',
    name: 'Thyroxine (T₄)',
    chemClass: 'Amino-Acid Derivative',
    gland: 'Thyroid Gland',
    role: 'Iodinated tyrosine derivative controlling basal metabolic rate (BMR), growth & lethargy threshold.',
    pathology: 'Low dietary I₂ → Hypothyroidism / Simple Goitre; excess → Hyperthyroidism.',
  },
  {
    id: 'adrenaline',
    name: 'Epinephrine (Adrenaline)',
    chemClass: 'Amino-Acid Derivative',
    gland: 'Adrenal Medulla',
    role: 'Emergency fight-or-flight messenger elevating pulse, BP & hepatic glycogen breakdown.',
    pathology: 'Rapid stress mobilisation of blood fatty acids and glucose.',
  },
  {
    id: 'corticoids',
    name: 'Gluco- & Mineralocorticoids',
    chemClass: 'Steroid',
    gland: 'Adrenal Cortex',
    role: 'Glucocorticoids modulate carbohydrate/inflammation; Mineralocorticoids maintain renal Na⁺/H₂O retention.',
    pathology: 'Adrenal cortex hypofunction → Addison’s disease (hypoglycaemia, weakness, stress sensitivity).',
  },
  {
    id: 'sex_steroids',
    name: 'Testosterone / Estradiol / Progesterone',
    chemClass: 'Steroid',
    gland: 'Gonads (Testes / Ovaries)',
    role: 'Testosterone (male secondary traits); Estradiol (female cycle); Progesterone prepares uterus for implantation.',
    pathology: 'Cholesterol-derived cyclic steroid core enables easy lipid membrane permeability.',
  },
];

export const EndocrineHormoneClassLab: React.FC = () => {
  const s = useCh19LabStyles();
  const [selectedId, setSelectedId] = useState<string>('thyroxine');
  const h = HORMONE_CASES.find((x) => x.id === selectedId) ?? HORMONE_CASES[0];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-rose-400">
        Hormone Chemical Classifier &amp; Endocrine Disorder Guide
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {HORMONE_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              h.id === item.id ? 'bg-rose-500 text-white font-bold' : s.btnNeutral
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">{h.name}</span>
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 rounded bg-violet-500/20 border border-violet-500/40 font-bold text-violet-300">
              {h.chemClass}
            </span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 font-semibold">
              {h.gland}
            </span>
          </div>
        </div>
        <div>
          <span className="font-semibold opacity-75">Physiological Function: </span>
          <span>{h.role}</span>
        </div>
        <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 font-medium">
          <span className="font-bold">Clinical / Deficiency Note: </span>
          {h.pathology}
        </div>
      </div>
    </div>
  );
};
