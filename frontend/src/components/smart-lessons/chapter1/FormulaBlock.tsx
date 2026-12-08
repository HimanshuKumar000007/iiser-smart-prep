import { useState, useMemo } from 'react';
import { Copy, Check, Info } from 'lucide-react';
import katex from 'katex';
import { FormulaItem } from './chapter1Data';

export function FormulaBlock({ formula }: { formula: FormulaItem }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(formula.rawText || formula.latex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderedLatex = useMemo(() => {
    try {
      return katex.renderToString(formula.latex, {
        displayMode: true,
        throwOnError: false,
      });
    } catch {
      return formula.rawText;
    }
  }, [formula.latex, formula.rawText]);

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-[#0E1326] p-3.5 sm:p-5 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_8px_24px_rgba(0,212,255,0.08)]">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
          <h4 className="text-[13.5px] sm:text-[13.5px] font-semibold text-white/95 tracking-wide font-heading">
            {formula.name}
          </h4>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-[11.5px] sm:text-[11px] font-medium transition-colors cursor-pointer border border-white/5 shrink-0"
          title="Copy formula text"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* KaTeX Math Display */}
      <div className="py-3.5 my-2 px-3 rounded-lg bg-[#070A18] border border-white/5 overflow-x-auto text-center text-cyan-200">
        <div
          className="katex-formula text-[15.5px] sm:text-[17px] inline-block font-mono"
          dangerouslySetInnerHTML={{ __html: renderedLatex }}
        />
      </div>

      {/* Variables and Application Guide */}
      <div className="mt-2.5 space-y-1.5 text-[12px]">
        {formula.variables && formula.variables.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
            {formula.variables.map((v, idx) => (
              <div key={idx} className="flex items-baseline gap-1.5 text-white/80">
                <span className="font-mono font-bold text-cyan-400 shrink-0 text-[12.5px] sm:text-[12px]">{v.symbol}:</span>
                <span className="text-white/70 text-[12px] sm:text-[11.5px] leading-snug">{v.meaning}</span>
              </div>
            ))}
          </div>
        )}

        {formula.whenToApply && (
          <div className="flex items-start gap-1.5 pt-2 border-t border-white/5 text-white/60 text-[12px] sm:text-[12px] leading-relaxed">
            <Info className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
            <span><strong className="text-violet-300 font-medium">When to apply:</strong> {formula.whenToApply}</span>
          </div>
        )}
      </div>
    </div>
  );
}
