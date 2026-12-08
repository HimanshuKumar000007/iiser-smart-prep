import { useState } from 'react';
import { CheckCircle2, XCircle, Info, FileCheck, HelpCircle } from 'lucide-react';
import { WRITING_RULES } from './siDetailedReadData';

export function SiWritingRulesTable() {
  const [selectedRule, setSelectedRule] = useState<number | null>(null);

  return (
    <div className="space-y-4 my-6">
      {/* Intro Banner */}
      <div className="p-4 rounded-xl bg-[#0B1024] border border-cyan-500/20 flex items-start gap-3">
        <FileCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-[13px] text-white/80 leading-relaxed">
          <strong className="text-white">BIPM / NIST International Standard Rules:</strong> In scientific writing and high-level competitive examinations like IISER IAT, unit notation is strictly governed by international conventions. A misplaced capital letter, an unnecessary period, or an omission of space between number and unit turns an otherwise sound physical calculation into a formal error.
        </div>
      </div>

      {/* Rules Table */}
      <div className="space-y-1.5">
        <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-cyan-400/70 px-1">
          <span>← Swipe table horizontally →</span>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
          <table className="w-full min-w-[540px] text-left text-[13px] border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
              <th className="py-3 px-3 text-center w-12">#</th>
              <th className="py-3 px-4">Standard Rule & BIPM Principle</th>
              <th className="py-3 px-4 text-emerald-400">Correct Scientific Form</th>
              <th className="py-3 px-4 text-rose-400">Incorrect Form (Common Trap)</th>
              <th className="py-3 px-4 hidden md:table-cell">Why It Matters</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-white/80 font-sans">
            {WRITING_RULES.map((rule) => {
              const isSelected = selectedRule === rule.ruleNumber;
              return (
                <tr
                  key={rule.ruleNumber}
                  onClick={() => setSelectedRule(isSelected ? null : rule.ruleNumber)}
                  className={`hover:bg-white/[0.03] cursor-pointer transition-colors ${
                    isSelected ? 'bg-cyan-500/10' : ''
                  }`}
                >
                  <td className="py-3 px-3 text-center font-mono font-bold text-cyan-400">
                    {rule.ruleNumber}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-white block font-heading">
                      {rule.ruleTitle}
                    </span>
                    <span className="text-[11.5px] text-white/60 block mt-0.5">
                      {rule.bipmGuideline}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono font-semibold text-emerald-300">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{rule.correct}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-rose-300 line-through">
                    <div className="flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{rule.incorrect}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-[12px] text-white/70 leading-snug">
                    {rule.explanation}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      </div>

      {/* Quick Visual Checklist of Correct vs Incorrect */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {[
          { label: 'Length Spacing', correct: '15 m', wrong: '15m' },
          { label: 'Mass Plural', correct: '20 kg', wrong: '20 kgs' },
          { label: 'Force Symbol', correct: '10 N', wrong: '10 n' },
          { label: 'Prefix Space', correct: '5 km', wrong: '5 k m' },
          { label: 'Temperature', correct: '300 K', wrong: '300 °K' },
          { label: 'Time Symbol', correct: '25 s', wrong: '25 sec' },
          { label: 'Division Notation', correct: 'm/s²', wrong: 'm/s/s' },
          { label: 'Compound Mass', correct: '1 mg', wrong: '1 μkg' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-[#0C1226] border border-white/5 space-y-1">
            <span className="text-[10px] uppercase font-bold text-white/40 block font-heading">{item.label}</span>
            <div className="flex items-center justify-between font-mono text-[12px]">
              <span className="text-emerald-400 font-bold">✓ {item.correct}</span>
              <span className="text-rose-400 line-through text-[11px]">✗ {item.wrong}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
