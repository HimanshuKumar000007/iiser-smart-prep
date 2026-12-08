import { useState } from 'react';
import { Sparkles, ChevronDown, ChevronUp, Atom, Info, ExternalLink, ShieldCheck } from 'lucide-react';
import { DEFINING_CONSTANTS } from './siDetailedReadData';

export function SiDefiningConstantsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedConstant, setSelectedConstant] = useState<string>('h');

  const current = DEFINING_CONSTANTS.find((c) => c.symbol === selectedConstant) || DEFINING_CONSTANTS[2];

  return (
    <div className="rounded-2xl border border-violet-500/25 bg-[#0D1328] overflow-hidden shadow-xl transition-all my-6">
      {/* Header Banner */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between p-4 sm:p-5 bg-gradient-to-r from-violet-950/40 via-purple-950/20 to-transparent cursor-pointer select-none hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-300 shrink-0">
            <Atom className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20 font-heading">
                Beyond NCERT — Advanced Understanding
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20 font-mono hidden xs:inline">
                2019 CIPM Revision
              </span>
            </div>
            <h4 className="text-[14px] sm:text-[15px] font-bold text-white mt-1 font-heading">
              The Seven Defining Constants of the Modern SI
            </h4>
          </div>
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-[12px] font-medium transition-colors border border-white/5 cursor-pointer">
          <span>{isOpen ? 'Collapse' : 'Explore Constants'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded Content */}
      {isOpen && (
        <div className="p-4 sm:p-6 border-t border-white/10 space-y-5 text-[13.5px] text-white/80 leading-relaxed animate-in fade-in duration-200">
          {/* Conceptual Introduction */}
          <div className="p-4 rounded-xl bg-[#070A18] border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-violet-300 font-bold text-[13px] font-heading">
              <Info className="w-4 h-4 text-violet-400 shrink-0" />
              <span>Why Did Physics Abandon Physical Artifacts on 20 May 2019?</span>
            </div>
            <p className="text-white/75 text-[13px] leading-relaxed">
              For more than a century, standard units relied on physical artifacts—such as the platinum-iridium cylinder for the kilogram in Sèvres, France. However, all physical artifacts accumulate microscopic airborne contaminants, lose atoms during cleaning, and could potentially be damaged or destroyed. Under the landmark 26th CGPM resolution (effective World Metrology Day, 20 May 2019), SI units are now anchored to <strong>seven exact, immutable numerical values of fundamental physical constants</strong>.
            </p>
          </div>

          {/* Constant Selection Pills */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 block font-heading">
              Click a Defining Constant to Inspect its BIPM Invariant:
            </span>
            <div className="flex flex-wrap gap-2">
              {DEFINING_CONSTANTS.map((c) => (
                <button
                  key={c.symbol}
                  onClick={() => setSelectedConstant(c.symbol)}
                  className={`px-3 py-1.5 rounded-xl text-[12px] font-mono transition-all cursor-pointer border ${
                    selectedConstant === c.symbol
                      ? 'bg-violet-600/30 border-violet-400 text-violet-200 font-bold shadow-sm shadow-violet-500/20'
                      : 'bg-white/[0.02] border-white/5 text-white/60 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span className="text-cyan-300 font-bold">{c.symbol}</span> ({c.anchorsUnit.split(' ')[0]})
                </button>
              ))}
            </div>
          </div>

          {/* Constant Detail Showcase */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#070A1A] border border-violet-500/20 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-white/5">
              <div>
                <span className="text-[11px] text-violet-400 uppercase font-bold tracking-wider font-heading">
                  Defining Invariant Constant
                </span>
                <h5 className="text-[16px] font-bold text-white font-heading">
                  {current.name} (<span className="text-cyan-400 font-mono">{current.symbol}</span>)
                </h5>
              </div>
              <span className="text-[11.5px] font-medium text-emerald-300 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                Anchors: {current.anchorsUnit}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#0D1326] border border-white/5">
                <span className="text-[10.5px] text-white/40 uppercase block">Exact Assigned Numerical Value</span>
                <span className="text-[14px] sm:text-[15px] font-mono font-bold text-cyan-300 break-all">
                  {current.exactValue}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1326] border border-white/5">
                <span className="text-[10.5px] text-white/40 uppercase block">Official SI Unit of Constant</span>
                <span className="text-[14px] font-mono font-bold text-white">
                  {current.unit}
                </span>
              </div>
            </div>

            <p className="text-[13px] text-white/70 italic pt-1">
              {current.significance}
            </p>
          </div>

          {/* IISER IAT Syllabus Note */}
          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-2.5 text-[12.5px] text-cyan-200/90">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong>IISER IAT Exam Guidance:</strong> You are <em>not</em> required to memorize the exact 9-digit integers (e.g. 6.626 070 15 × 10⁻³⁴). What IISER IAT tests is the <strong>conceptual correspondence</strong>—knowing that the kilogram is tied to Planck\'s constant h, the metre to c, the ampere to e, the second to Δν_Cs, the kelvin to k, and the mole to N_A!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
