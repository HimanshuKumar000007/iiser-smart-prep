import { useState } from 'react';
import { Sparkles, HelpCircle, Layers, Info } from 'lucide-react';

interface PresetItem {
  value: string;
  sf: number;
  explanation: string;
  ruleTag: string;
}

const PRESETS: PresetItem[] = [
  { value: '0.007020', sf: 4, explanation: 'Leading zeros (0.00) locate the decimal scale. Non-zero 7, trapped zero 0, non-zero 2, and trailing decimal zero 0 are significant.', ruleTag: 'Leading + Trailing Zeros' },
  { value: '4500', sf: 2, explanation: 'Integer without decimal point. Trailing zeros act as placeholders (ambiguous; standard NCERT convention takes 2 SF).', ruleTag: 'Integer Trailing Zeros' },
  { value: '4.500 × 10³', sf: 4, explanation: 'Mantissa is 4.500 (4 digits with explicit decimal point). The 10³ exponent is disregarded in counting.', ruleTag: 'Scientific Notation' },
  { value: '100.0', sf: 4, explanation: 'Explicit decimal point makes all trapped zeros and the trailing zero after decimal significant.', ruleTag: 'Decimal Trailing Zero' },
  { value: '0.0402', sf: 3, explanation: 'Leading 0.0 are placeholders; 4, interior 0, and 2 are significant.', ruleTag: 'Interior Zeros' },
  { value: '6.022 × 10²³', sf: 4, explanation: 'Avogadro constant mantissa 6.022 has 4 significant figures. Exponent 10²³ sets order of magnitude.', ruleTag: 'Scientific Notation' }
];

interface DigitAnalysisToken {
  text: string;
  type: 'leading_zero' | 'trapped_zero' | 'nonzero' | 'trailing_decimal_zero' | 'trailing_int_zero' | 'decimal_point' | 'exponent';
  isSig: boolean;
  explanation: string;
}

export function SigFigCountingTester() {
  const [inputVal, setInputVal] = useState('0.007020');

  // Deconstruct number into highlighted visual tokens
  const deconstructNumber = (raw: string): { tokens: DigitAnalysisToken[]; totalSf: number; summary: string } => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return { tokens: [], totalSf: 0, summary: 'Enter a valid number or select a preset.' };
    }

    const sciMatch = trimmed.match(/^([+-]?\d*\.?\d+)\s*(?:[x×*]\s*10\^?([+-]?\d+))?$/i);
    let mantissaStr = trimmed;
    let expPart = '';

    if (sciMatch && sciMatch[1]) {
      mantissaStr = sciMatch[1];
      if (sciMatch[2] !== undefined) {
        expPart = ` × 10${sciMatch[2] ? `^${sciMatch[2]}` : ''}`;
      }
    }

    const hasDecimal = mantissaStr.includes('.');
    const cleanStr = mantissaStr.replace(/^[+-]/, '');

    const tokens: DigitAnalysisToken[] = [];
    let sfCount = 0;

    if (hasDecimal) {
      let firstNonZero = -1;
      for (let i = 0; i < cleanStr.length; i++) {
        if (cleanStr[i] >= '1' && cleanStr[i] <= '9') {
          firstNonZero = i;
          break;
        }
      }

      if (firstNonZero === -1) {
        // Zero with decimal, e.g. 0.00
        for (let i = 0; i < cleanStr.length; i++) {
          const ch = cleanStr[i];
          if (ch === '.') {
            tokens.push({ text: '.', type: 'decimal_point', isSig: false, explanation: 'Decimal marker' });
          } else {
            tokens.push({ text: ch, type: 'trailing_decimal_zero', isSig: true, explanation: 'Precision indicator' });
            sfCount++;
          }
        }
      } else {
        // Find last non-zero for categorizing interior vs trailing
        let lastNonZero = -1;
        for (let i = cleanStr.length - 1; i >= 0; i--) {
          if (cleanStr[i] >= '1' && cleanStr[i] <= '9') {
            lastNonZero = i;
            break;
          }
        }

        for (let i = 0; i < cleanStr.length; i++) {
          const ch = cleanStr[i];
          if (ch === '.') {
            tokens.push({ text: '.', type: 'decimal_point', isSig: false, explanation: 'Decimal marker' });
          } else if (i < firstNonZero) {
            tokens.push({ text: ch, type: 'leading_zero', isSig: false, explanation: 'Leading zero (scale placeholder, not significant)' });
          } else if (ch >= '1' && ch <= '9') {
            tokens.push({ text: ch, type: 'nonzero', isSig: true, explanation: 'Non-zero digit (always significant)' });
            sfCount++;
          } else if (i > firstNonZero && i < lastNonZero) {
            tokens.push({ text: ch, type: 'trapped_zero', isSig: true, explanation: 'Trapped interior zero (significant)' });
            sfCount++;
          } else {
            tokens.push({ text: ch, type: 'trailing_decimal_zero', isSig: true, explanation: 'Trailing zero after decimal (shows instrument precision, significant)' });
            sfCount++;
          }
        }
      }
    } else {
      // Integer without decimal point
      let firstNonZero = -1;
      let lastNonZero = -1;
      for (let i = 0; i < cleanStr.length; i++) {
        if (cleanStr[i] >= '1' && cleanStr[i] <= '9') {
          if (firstNonZero === -1) firstNonZero = i;
          lastNonZero = i;
        }
      }

      if (firstNonZero === -1) {
        tokens.push({ text: cleanStr, type: 'trailing_int_zero', isSig: false, explanation: 'Zero reading' });
      } else {
        for (let i = 0; i < cleanStr.length; i++) {
          const ch = cleanStr[i];
          if (ch >= '1' && ch <= '9') {
            tokens.push({ text: ch, type: 'nonzero', isSig: true, explanation: 'Non-zero digit (always significant)' });
            sfCount++;
          } else if (i > firstNonZero && i < lastNonZero) {
            tokens.push({ text: ch, type: 'trapped_zero', isSig: true, explanation: 'Trapped interior zero (significant)' });
            sfCount++;
          } else {
            tokens.push({ text: ch, type: 'trailing_int_zero', isSig: false, explanation: 'Trailing integer zero without decimal (placeholder, ambiguous)' });
          }
        }
      }
    }

    if (expPart) {
      tokens.push({ text: expPart, type: 'exponent', isSig: false, explanation: 'Power of 10 order-of-magnitude factor (disregarded in sig fig count)' });
    }

    return {
      tokens,
      totalSf: sfCount,
      summary: hasDecimal
        ? `Contains an explicit decimal point: all digits from the first non-zero to the rightmost trailing zero are significant (${sfCount} SF).`
        : `Integer without decimal point: trailing zeros act as conventional placeholders (${sfCount} SF by standard NCERT convention).`
    };
  };

  const analysis = deconstructNumber(inputVal);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0c1228] to-[#070b18] border border-cyan-500/20 shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
              Significant Figures Digit-by-Digit Inspector
            </h4>
            <p className="text-[12px] text-white/50">
              Interactive educational visualizer: Inspect exact digit classification and NCERT rules
            </p>
          </div>
        </div>
        <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
          Educational Demonstration
        </span>
      </div>

      {/* Preset Pills */}
      <div>
        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 block mb-2 font-heading">
          Explore Standard NCERT Testcases:
        </label>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => {
            const isSelected = inputVal === p.value;
            return (
              <button
                key={p.value}
                onClick={() => setInputVal(p.value)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-mono transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-sm'
                    : 'bg-[#101730] border-white/5 text-white/70 hover:border-white/20 hover:text-white'
                }`}
              >
                {p.value}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Box */}
      <div>
        <label className="text-[11.5px] font-semibold text-white/70 block mb-1">
          Type Any Measurement Value:
        </label>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="e.g. 0.007020 or 4.50 × 10³"
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#050814] border border-white/10 text-white font-mono text-[14.5px] focus:outline-none focus:border-cyan-400 transition-colors"
        />
      </div>

      {/* Live Digit Deconstruction Ribbon */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#090e1f] border border-white/5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
          <span className="text-[11.5px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Digit-by-Digit Deconstruction
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-white/50">Total Significant Figures:</span>
            <span className="text-[20px] font-mono font-bold text-cyan-300 bg-cyan-500/10 px-3 py-0.5 rounded-lg border border-cyan-500/20">
              {analysis.totalSf} SF
            </span>
          </div>
        </div>

        {/* Visual Token Stream */}
        <div className="flex flex-wrap items-center gap-2 py-1">
          {analysis.tokens.map((tok, idx) => {
            let badgeStyle = '';
            if (tok.type === 'nonzero') {
              badgeStyle = 'bg-cyan-500/20 border-cyan-400/60 text-cyan-200';
            } else if (tok.type === 'trapped_zero') {
              badgeStyle = 'bg-violet-500/20 border-violet-400/60 text-violet-200';
            } else if (tok.type === 'trailing_decimal_zero') {
              badgeStyle = 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200';
            } else if (tok.type === 'leading_zero') {
              badgeStyle = 'bg-white/5 border-white/10 text-white/40 line-through';
            } else if (tok.type === 'trailing_int_zero') {
              badgeStyle = 'bg-amber-500/15 border-amber-400/40 text-amber-200/70';
            } else if (tok.type === 'exponent') {
              badgeStyle = 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300';
            } else {
              badgeStyle = 'bg-transparent border-transparent text-white/60 font-bold';
            }

            return (
              <div
                key={idx}
                className="flex flex-col items-center gap-1 group relative"
              >
                <div
                  className={`px-3 py-2 rounded-lg font-mono text-[16px] font-bold border transition-all ${badgeStyle}`}
                >
                  {tok.text}
                </div>
                <span className="text-[9.5px] text-white/40 font-mono">
                  {tok.isSig ? '✓ Sig' : '✕ Not Sig'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Token Legend */}
        <div className="flex flex-wrap gap-2 text-[11px] pt-1 border-t border-white/5">
          <div className="flex items-center gap-1 text-cyan-300">
            <span className="w-2.5 h-2.5 rounded bg-cyan-400/30 border border-cyan-400" />
            <span>Non-Zero (Sig)</span>
          </div>
          <div className="flex items-center gap-1 text-violet-300">
            <span className="w-2.5 h-2.5 rounded bg-violet-400/30 border border-violet-400" />
            <span>Trapped Zero (Sig)</span>
          </div>
          <div className="flex items-center gap-1 text-emerald-300">
            <span className="w-2.5 h-2.5 rounded bg-emerald-400/30 border border-emerald-400" />
            <span>Trailing Decimal Zero (Sig)</span>
          </div>
          <div className="flex items-center gap-1 text-white/40">
            <span className="w-2.5 h-2.5 rounded bg-white/10 border border-white/20" />
            <span>Leading Zero (Placeholder)</span>
          </div>
          <div className="flex items-center gap-1 text-amber-300">
            <span className="w-2.5 h-2.5 rounded bg-amber-400/30 border border-amber-400" />
            <span>Integer Trailing Zero (Ambiguous)</span>
          </div>
        </div>

        {/* Scientific Summary */}
        <div className="p-3 rounded-lg bg-[#060916] border border-white/5 text-[12.5px] text-white/80 flex items-start gap-2">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>{analysis.summary}</span>
        </div>
      </div>
    </div>
  );
}
