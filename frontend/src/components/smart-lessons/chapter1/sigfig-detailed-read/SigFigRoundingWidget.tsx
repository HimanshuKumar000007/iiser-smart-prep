import { useState } from 'react';
import { RefreshCw, CheckCircle2, AlertTriangle, ArrowRight, BookOpen } from 'lucide-react';

interface RoundingPreset {
  label: string;
  value: string;
  targetSf: number;
  expected: string;
  ruleExplanation: string;
}

const ROUNDING_PRESETS: RoundingPreset[] = [
  {
    label: '2.7450 → 3 SF (Even Preceding)',
    value: '2.7450',
    targetSf: 3,
    expected: '2.74',
    ruleExplanation: 'Dropped digit is 5 followed by 0. Preceding digit 4 is EVEN → remains unchanged.'
  },
  {
    label: '2.7350 → 3 SF (Odd Preceding)',
    value: '2.7350',
    targetSf: 3,
    expected: '2.74',
    ruleExplanation: 'Dropped digit is 5 followed by 0. Preceding digit 3 is ODD → rounds up to 4 (even).'
  },
  {
    label: '2.7451 → 3 SF (Followed by Non-Zero)',
    value: '2.7451',
    targetSf: 3,
    expected: '2.75',
    ruleExplanation: 'Dropped tail is 51 (> 50). This is NOT a tie! Preceding digit increases unconditionally to 5.'
  },
  {
    label: '15.65 → 3 SF (Even Preceding)',
    value: '15.65',
    targetSf: 3,
    expected: '15.6',
    ruleExplanation: 'Dropped digit is 5. Preceding digit 6 is EVEN → remains 15.6.'
  },
  {
    label: '15.75 → 3 SF (Odd Preceding)',
    value: '15.75',
    targetSf: 3,
    expected: '15.8',
    ruleExplanation: 'Dropped digit is 5. Preceding digit 7 is ODD → rounds up to 15.8.'
  }
];

export function SigFigRoundingWidget() {
  const [numStr, setNumStr] = useState('2.7450');
  const [targetSf, setTargetSf] = useState(3);

  // Perform round-half-to-even simulation
  const simulateRounding = (raw: string, sf: number) => {
    const trimmed = raw.trim();
    if (!trimmed || isNaN(Number(trimmed))) {
      return {
        valid: false,
        message: 'Enter a valid decimal number',
        rounded: '',
        details: [] as string[]
      };
    }

    const clean = trimmed.replace(/^[+-]/, '');
    const hasDecimal = clean.includes('.');
    const details: string[] = [];

    // Find significant digits indices
    let firstNonZero = -1;
    for (let i = 0; i < clean.length; i++) {
      if (clean[i] >= '1' && clean[i] <= '9') {
        firstNonZero = i;
        break;
      }
    }

    if (firstNonZero === -1) {
      return {
        valid: true,
        message: 'Zero reading',
        rounded: '0',
        details: ['Input represents zero.']
      };
    }

    // Extract significant character sequence
    const sigChars: { char: string; origIdx: number }[] = [];
    for (let i = firstNonZero; i < clean.length; i++) {
      if (clean[i] !== '.') {
        sigChars.push({ char: clean[i], origIdx: i });
      }
    }

    if (sf >= sigChars.length) {
      return {
        valid: true,
        message: 'Target sig figs ≥ available digits (no rounding needed)',
        rounded: trimmed,
        details: [`Number currently has ${sigChars.length} significant figures.`]
      };
    }

    const precedingItem = sigChars[sf - 1];
    const droppedItem = sigChars[sf];
    const precedingDigit = parseInt(precedingItem.char, 10);
    const droppedDigit = parseInt(droppedItem.char, 10);

    // Check what follows dropped digit
    const remainingSigChars = sigChars.slice(sf + 1);
    const hasNonZeroAfterDropped = remainingSigChars.some((c) => parseInt(c.char, 10) > 0);

    let roundUp = false;
    let ruleName = '';

    if (droppedDigit < 5) {
      roundUp = false;
      ruleName = `Rule 1: Dropped digit (${droppedDigit}) < 5 → Preceding digit remains unchanged.`;
      details.push(ruleName);
    } else if (droppedDigit > 5) {
      roundUp = true;
      ruleName = `Rule 2: Dropped digit (${droppedDigit}) > 5 → Preceding digit increases by 1.`;
      details.push(ruleName);
    } else {
      // droppedDigit === 5
      if (hasNonZeroAfterDropped) {
        roundUp = true;
        ruleName = `Rule 3: Dropped digit is 5 followed by non-zero digits → strictly > 5.0, so increases by 1 unconditionally.`;
        details.push(ruleName);
      } else {
        // Strict tie! NCERT round-half-to-even
        const isEven = precedingDigit % 2 === 0;
        if (isEven) {
          roundUp = false;
          ruleName = `Rule 4 (Tie): Dropped digit is 5 (or 500...). Preceding digit (${precedingDigit}) is EVEN → remains unchanged!`;
        } else {
          roundUp = true;
          ruleName = `Rule 4 (Tie): Dropped digit is 5 (or 500...). Preceding digit (${precedingDigit}) is ODD → increases by 1 to make it EVEN!`;
        }
        details.push(ruleName);
      }
    }

    // Reconstruct rounded string
    // Simplified string-based precision reconstruction for visualization
    const decimalPos = clean.indexOf('.');
    let resultStr = '';
    
    // Convert to number for arithmetic addition if rounded up
    const factor = Math.pow(10, sf - 1 - (decimalPos >= 0 ? decimalPos - 1 : clean.length - 1));
    // Let's do accurate string manipulation:
    let retainedDigits = sigChars.slice(0, sf).map(c => parseInt(c.char, 10));
    if (roundUp) {
      let carry = 1;
      for (let i = retainedDigits.length - 1; i >= 0; i--) {
        const sum = retainedDigits[i] + carry;
        if (sum >= 10) {
          retainedDigits[i] = 0;
          carry = 1;
        } else {
          retainedDigits[i] = sum;
          carry = 0;
          break;
        }
      }
      if (carry > 0) {
        retainedDigits.unshift(1);
      }
    }

    // Position of decimal in original relative to firstNonZero
    if (decimalPos !== -1) {
      const decOffset = decimalPos - firstNonZero;
      if (decOffset <= 0) {
        // e.g. 0.045
        resultStr = '0.' + '0'.repeat(Math.abs(decOffset)) + retainedDigits.join('');
      } else if (decOffset < retainedDigits.length) {
        resultStr = retainedDigits.slice(0, decOffset).join('') + '.' + retainedDigits.slice(decOffset).join('');
      } else {
        resultStr = retainedDigits.join('') + '0'.repeat(decOffset - retainedDigits.length);
      }
    } else {
      const zerosToAdd = clean.length - (firstNonZero + sf);
      resultStr = retainedDigits.join('') + '0'.repeat(Math.max(0, zerosToAdd));
    }

    return {
      valid: true,
      message: 'Calculation complete',
      rounded: (trimmed.startsWith('-') ? '-' : '') + resultStr,
      details,
      precedingDigit,
      droppedDigit,
      ruleName
    };
  };

  const currentResult = simulateRounding(numStr, targetSf);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0c1228] to-[#070b18] border border-violet-500/20 shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
              NCERT Round-Half-to-Even Simulator
            </h4>
            <p className="text-[12px] text-white/50">
              Interactive testbed for the unbiased tie-breaking convention in modern science
            </p>
          </div>
        </div>
        <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/30">
          Unbiased Rounding
        </span>
      </div>

      {/* Preset Buttons */}
      <div>
        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 block mb-2 font-heading">
          Try Tricky Tie-Breaking Examples:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {ROUNDING_PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setNumStr(p.value);
                setTargetSf(p.targetSf);
              }}
              className="p-2.5 rounded-xl bg-[#0a0f24] hover:bg-[#101738] border border-white/5 hover:border-violet-500/30 text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-[12px] font-mono font-bold text-violet-300 group-hover:text-violet-200">
                <span>{p.value}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300">
                  → {p.expected}
                </span>
              </div>
              <p className="text-[11px] text-white/50 mt-1 line-clamp-1">
                {p.ruleExplanation}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 space-y-1">
          <label className="text-[11.5px] font-semibold text-white/70">
            Number to Round:
          </label>
          <input
            type="text"
            value={numStr}
            onChange={(e) => setNumStr(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#050814] border border-white/10 text-white font-mono text-[14px] focus:outline-none focus:border-violet-400"
            placeholder="e.g. 2.7450"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[11.5px] font-semibold text-white/70">
            Target Sig Figs:
          </label>
          <div className="flex items-center gap-1.5">
            {[2, 3, 4, 5].map((sf) => (
              <button
                key={sf}
                onClick={() => setTargetSf(sf)}
                className={`flex-1 py-2.5 rounded-xl font-mono text-[13px] font-bold transition-all cursor-pointer border ${
                  targetSf === sf
                    ? 'bg-violet-600 text-white border-violet-400 shadow-md'
                    : 'bg-[#050814] text-white/60 border-white/10 hover:border-white/20'
                }`}
              >
                {sf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Result Demonstration */}
      {currentResult.valid && (
        <div className="p-4 rounded-xl bg-[#090e1f] border border-violet-500/20 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-violet-300 font-heading">
              Step-by-Step Decision Engine
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[12px] text-white/50">Rounded Result:</span>
              <span className="text-[18px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
                {currentResult.rounded}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {currentResult.details.map((d, i) => (
              <div key={i} className="flex items-start gap-2 text-[12.5px] text-white/80 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                <span>{d}</span>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-start gap-2 text-[11.5px] text-amber-300">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Why Round-Half-to-Even?</strong> In NCERT physics curricula and standard metrology (including ASTM E29 and Banker’s rounding in scientific computing), rounding exact halfway ties to the nearest even number ensures that over large experimental datasets, half of the ties round up and half round down, effectively neutralizing cumulative statistical bias.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
