import { useState } from 'react';
import { Calculator, ArrowRight, AlertTriangle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { COMMON_SI_PREFIXES, EXTENDED_SI_PREFIXES } from './siDetailedReadData';

export function SiPrefixCalculator() {
  const [showExtended, setShowExtended] = useState(false);
  const [activeTab, setActiveTab] = useState<'linear' | 'area' | 'volume'>('linear');

  return (
    <div className="space-y-6 my-6">
      {/* Exponent Powers Rule Callout */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0F162E] border-l-4 border-l-amber-400 border border-amber-500/20 shadow-lg space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <h4 className="text-[13.5px] font-bold text-amber-300 uppercase tracking-wide font-heading">
            CRITICAL EXAM TRAP: The Prefix Power Rule for Area & Volume
          </h4>
        </div>
        <p className="text-[13px] text-white/85 leading-relaxed">
          An exponent attached to a prefixed unit applies to the <strong>entire compound unit</strong>, including the prefix! You must raise the prefix multiplier to the same exponent:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-center font-mono text-[12.5px]">
          <div className="p-2.5 rounded-xl bg-[#070A18] border border-white/5">
            <span className="text-white/40 block text-[10.5px]">Linear Length (10⁻²)</span>
            <span className="text-cyan-300 font-bold">1 cm = 10⁻² m</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#070A18] border border-amber-500/30">
            <span className="text-amber-400 block text-[10.5px] font-bold">Area (10⁻²)²</span>
            <span className="text-amber-300 font-bold">1 cm² = 10⁻⁴ m²</span>
            <span className="text-[10px] text-white/40 block mt-0.5">(NOT 10⁻² m²!)</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#070A18] border border-rose-500/30">
            <span className="text-rose-400 block text-[10.5px] font-bold">Volume (10⁻²)³</span>
            <span className="text-rose-300 font-bold">1 cm³ = 10⁻⁶ m³</span>
            <span className="text-[10px] text-white/40 block mt-0.5">(NOT 10⁻² or 10⁻³ m²!)</span>
          </div>
        </div>
      </div>

      {/* Case Sensitivity Warning Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-[#0A0E22] border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-[12.5px] font-mono">
            <span className="text-rose-400 font-bold">M ≠ m</span>
            <span className="text-[10.5px] text-white/40 uppercase">Mega vs. Milli</span>
          </div>
          <p className="text-[12px] text-white/70">
            <strong>M</strong> = Mega (10⁶) = 1,000,000.<br />
            <strong>m</strong> = milli (10⁻³) = 0.001 (or metre).
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0A0E22] border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-[12.5px] font-mono">
            <span className="text-cyan-400 font-bold">k ≠ K</span>
            <span className="text-[10.5px] text-white/40 uppercase">Kilo vs. Kelvin</span>
          </div>
          <p className="text-[12px] text-white/70">
            <strong>k</strong> = kilo (10³, lowercase).<br />
            <strong>K</strong> = kelvin (thermodynamic temperature, uppercase).
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0A0E22] border border-white/10 space-y-1">
          <div className="flex justify-between items-center text-[12.5px] font-mono">
            <span className="text-violet-400 font-bold">m ≠ μ</span>
            <span className="text-[10.5px] text-white/40 uppercase">Milli vs. Micro</span>
          </div>
          <p className="text-[12px] text-white/70">
            <strong>m</strong> = milli (10⁻³).<br />
            <strong>μ</strong> = micro (10⁻⁶). Difference of 1,000×!
          </p>
        </div>
      </div>

      {/* Standard SI Prefixes Reference Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-white/10 flex-wrap gap-2">
          <h4 className="text-[13.5px] font-bold text-white font-heading">
            Official SI Prefixes Ladder (Tera to Femto)
          </h4>
          <span className="text-[11px] text-cyan-400 font-mono">
            Multiples (10¹² to 10¹) & Submultiples (10⁻¹ to 10⁻¹⁵)
          </span>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {COMMON_SI_PREFIXES.map((p) => {
            const isSub = String(p.factorLatex).includes('-');
            return (
              <div
                key={p.symbol}
                className={`p-2.5 rounded-xl border flex items-center justify-between gap-1 min-w-0 ${
                  isSub
                    ? 'bg-[#090D1C] border-cyan-500/15'
                    : 'bg-[#0E1328] border-violet-500/15'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1 min-w-0 truncate">
                    <span className="text-white font-bold text-[13px]">{p.prefix}</span>
                    <span className="text-[10.5px] text-white/40 truncate">({p.meaningWord})</span>
                  </div>
                  <span className="text-[10.5px] text-white/50 block font-mono truncate">{p.example}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-[13px] text-cyan-300 block">
                    {p.symbol}
                  </span>
                  <span className="font-mono text-[10.5px] text-white/40">
                    {p.factorLatex.replace(/[{}]/g, '')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expandable 2022 Full Extended Prefixes (Quetta, Ronna, etc.) */}
      <div className="rounded-xl border border-white/10 bg-[#080C1A] overflow-hidden">
        <button
          onClick={() => setShowExtended(!showExtended)}
          className="w-full flex items-center justify-between p-3.5 text-left text-[12.5px] font-medium text-white/70 hover:text-white hover:bg-white/[0.02] cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Full Official BIPM Range (Including 2022 Additions: Quetta, Ronna, Ronto, Quecto)</span>
          </div>
          {showExtended ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showExtended && (
          <div className="p-4 border-t border-white/5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-[12px] animate-in fade-in duration-150">
            {EXTENDED_SI_PREFIXES.map((ext) => (
              <div key={ext.symbol} className="p-2.5 rounded-lg bg-[#0E1428] border border-white/5">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white">{ext.prefix}</span>
                  <span className="font-mono font-bold text-violet-300">{ext.symbol}</span>
                </div>
                <div className="text-cyan-400 font-mono text-[11px]">{ext.factor}</div>
                <div className="text-[10px] text-white/50">{ext.example}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
