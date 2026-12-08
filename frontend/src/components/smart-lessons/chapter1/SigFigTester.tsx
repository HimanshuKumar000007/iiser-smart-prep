import { useState } from 'react';
import { Sparkles, HelpCircle, Check, AlertCircle } from 'lucide-react';

export function SigFigTester() {
  const [inputVal, setInputVal] = useState('0.0750');

  const calculateSigFigs = (numStr: string) => {
    const trimmed = numStr.trim();
    if (!trimmed || isNaN(Number(trimmed))) {
      return { count: 0, explanation: 'Please enter a valid numeric value.', rule: 'Invalid Input' };
    }

    if (!trimmed.includes('.')) {
      const nonZeroMatch = trimmed.match(/[^0]/g);
      if (!nonZeroMatch) {
        return { count: 1, explanation: 'Zero itself as a standalone integer has 1 significant figure.', rule: 'Zero Integer' };
      }
      const firstIdx = trimmed.indexOf(nonZeroMatch[0]);
      const lastIdx = trimmed.lastIndexOf(nonZeroMatch[nonZeroMatch.length - 1]);
      const count = lastIdx - firstIdx + 1;
      return {
        count,
        explanation: `In an integer without a decimal point, trailing zeros are NOT significant. Only digits from the first non-zero to the last non-zero count (${trimmed.substring(firstIdx, lastIdx + 1)}).`,
        rule: 'Integer without Decimal'
      };
    } else {
      let firstNonZeroIndex = -1;
      for (let i = 0; i < trimmed.length; i++) {
        if (trimmed[i] !== '0' && trimmed[i] !== '.') {
          firstNonZeroIndex = i;
          break;
        }
      }

      if (firstNonZeroIndex === -1) {
        const count = trimmed.replace('.', '').length;
        return {
          count,
          explanation: 'All zeros after a decimal point in a measured decimal fraction are significant.',
          rule: 'All Zeros Decimal'
        };
      }

      const significantPart = trimmed.substring(firstNonZeroIndex).replace('.', '');
      return {
        count: significantPart.length,
        explanation: `Leading zeros before the first non-zero digit are NEVER significant (they merely locate decimal place). Trailing zeros after the decimal point ARE significant (${significantPart}).`,
        rule: 'Decimal Number'
      };
    }
  };

  const result = calculateSigFigs(inputVal);

  const presets = ['0.0750', '2008', '4.200', '0.0035', '4500', '1.0080'];

  return (
    <div className="rounded-xl border border-cyan-500/20 bg-[#0A0E22] p-5 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <h4 className="text-[13.5px] font-bold text-white tracking-wide">
            Interactive Significant Figures Tester
          </h4>
        </div>
        <span className="text-[10.5px] uppercase tracking-wider font-semibold text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/20">
          Live Tool
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="e.g. 0.00750"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#060814] border border-white/10 text-white font-mono text-[14px] focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 bg-[#060814] px-4 py-2 rounded-lg border border-cyan-500/30">
            <span className="text-white/50 text-[11px] uppercase tracking-wider font-medium">Count:</span>
            <span className="text-2xl font-black text-cyan-300 font-mono">{result.count}</span>
            <span className="text-[11px] text-white/50">sig figs</span>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-white/40 mr-1">Quick Presets:</span>
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setInputVal(p)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                inputVal === p
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Explanation Card */}
        <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-2.5 text-[12px] text-white/70 leading-relaxed">
          <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-cyan-300 font-medium">Rule ({result.rule}): </strong>
            {result.explanation}
          </div>
        </div>
      </div>
    </div>
  );
}
