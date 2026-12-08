import React, { useState } from 'react';
import { InlineMath } from './MathView';

interface HormoneEntry {
  id: string;
  name: string;
  chemClass: 'Polypeptide / Protein' | 'Amino-Acid Derivative' | 'Steroid';
  gland: string;
  primaryRole: string;
  disorder: string;
}

const HORMONE_BENCHMARKS: HormoneEntry[] = [
  {
    id: 'insulin_glucagon',
    name: 'Insulin & Glucagon',
    chemClass: 'Polypeptide / Protein',
    gland: 'Pancreas (Islets of Langerhans)',
    primaryRole: 'Insulin lowers blood glucose (rapid uptake/glycogenesis); Glucagon raises blood glucose.',
    disorder: 'Insulin deficiency causes Diabetes mellitus (hyperglycaemia).',
  },
  {
    id: 'thyroxine',
    name: 'Thyroxine (T₄ — Iodinated)',
    chemClass: 'Amino-Acid Derivative',
    gland: 'Thyroid gland',
    primaryRole: 'Controls basal metabolic rate, growth, and development (iodinated derivative of tyrosine!).',
    disorder: 'Hypothyroidism (lethargy/goitre from low dietary I₂) vs Hyperthyroidism (weight loss).',
  },
  {
    id: 'adrenaline',
    name: 'Epinephrine (Adrenaline)',
    chemClass: 'Amino-Acid Derivative',
    gland: 'Adrenal medulla',
    primaryRole: '“Fight-or-flight” stress mediator raising heart rate, alertness, and glucose release.',
    disorder: 'Acute stress surge elevates blood pressure and pulse.',
  },
  {
    id: 'steroids',
    name: 'Glucocorticoids & Mineralocorticoids',
    chemClass: 'Steroid',
    gland: 'Adrenal cortex',
    primaryRole: 'Glucocorticoids regulate carbohydrate/inflammatory reactions; Mineralocorticoids control water/Na⁺ balance.',
    disorder: 'Hypofunction causes Addison’s disease (weakness, hypoglycaemia, stress vulnerability).',
  },
  {
    id: 'sex_hormones',
    name: 'Testosterone, Estradiol & Progesterone',
    chemClass: 'Steroid',
    gland: 'Testes / Ovaries (Gonads)',
    primaryRole: 'Develop secondary sexual characteristics, menstrual cycle control, and pregnancy maintenance.',
    disorder: 'Imbalances disrupt reproductive cyclicity and bone density.',
  },
];

export const Module10Hormones: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('thyroxine');
  const current = HORMONE_BENCHMARKS.find((h) => h.id === selectedId) || HORMONE_BENCHMARKS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Endocrine Messengers — Chemical Structure Classes &amp; Biological Balance
        </h3>
        <p>
          Hormones are intercellular signalling molecules secreted directly into the bloodstream by ductless <strong>endocrine glands</strong> to maintain internal homeostasis. Chemically they belong to three structural families:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
          <li>
            <strong>Steroids:</strong> Lipophilic tetracyclic core (estrogens, androgens, progesterone, adrenal corticoids).
          </li>
          <li>
            <strong>Polypeptides / Proteins:</strong> Chain hormones (<strong>Insulin</strong> = 51 residues, <strong>Glucagon</strong>, Endorphins).
          </li>
          <li>
            <strong>Amino-Acid Derivatives:</strong> Modified single amino acids such as <strong>Epinephrine/Adrenaline</strong> and iodine-rich <strong>Thyroxine (<InlineMath math={String.raw`\text{T}_4`} />)</strong> derived from tyrosine.
          </li>
        </ul>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0B1722] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
            Interactive Laboratory • 10
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Endocrine Hormone Class &amp; Disorder Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {HORMONE_BENCHMARKS.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setSelectedId(h.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                selectedId === h.id
                  ? 'bg-emerald-500 text-black font-bold border-emerald-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {h.name.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-amber-300">Class: {current.chemClass}</span>
            <span className="text-cyan-300">Source: {current.gland}</span>
          </div>
          <div className="text-white font-semibold">Function: {current.primaryRole}</div>
          <p className="text-xs text-rose-300">Clinical Deficit / Imbalance: {current.disorder}</p>
        </div>
      </section>
    </div>
  );
};
