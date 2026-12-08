import React from 'react';
import { Lock, Sparkles, CheckCircle2, ArrowRight, BookOpen, ShieldAlert } from 'lucide-react';

interface RevisionProLockProps {
  onUpgrade?: () => void;
  chapterTitle?: string;
}

export function RevisionProLock({ onUpgrade, chapterTitle = 'Units and Measurements' }: RevisionProLockProps) {
  return (
    <div className="w-full max-w-3xl mx-auto my-8 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0F142E] via-[#0A0E22] to-[#070A18] border border-amber-500/30 shadow-2xl relative overflow-hidden text-center space-y-6">
      {/* Background glow effects */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center space-y-4">
        {/* Lock Icon Badge */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500/20 to-amber-400/10 border border-amber-500/40 flex items-center justify-center text-amber-300 shadow-lg shadow-amber-500/10">
          <Lock className="w-8 h-8 stroke-[2.2]" />
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Handwritten Notes</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
            Unlock Full Handwritten Notes for {chapterTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#A6B4D0] max-w-xl mx-auto leading-relaxed">
            Gain immediate access to all 30 high-yield handwritten pages across all 5 topics. Original ranker notes featuring crystal-clear equations, shortcut charts, and hand-drawn diagrams.
          </p>
        </div>

        {/* Features list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg text-left text-xs sm:text-sm py-2">
          <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 flex items-center gap-2.5 text-white/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>All 30 Original Handwritten Pages</span>
          </div>
          <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 flex items-center gap-2.5 text-white/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Continuous Document & Single Page View</span>
          </div>
          <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 flex items-center gap-2.5 text-white/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Deep Zoom & High-Res Inspection</span>
          </div>
          <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 flex items-center gap-2.5 text-white/90">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Cross-Device Progress Tracking</span>
          </div>
        </div>

        {/* Upgrade Action */}
        <div className="pt-2">
          <button
            onClick={() => {
              if (onUpgrade) onUpgrade();
              else {
                window.location.href = '/#pricing';
              }
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold font-heading text-sm shadow-xl shadow-amber-500/20 flex items-center gap-2 transition-all transform hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <span>Upgrade to SmartPrep Pro</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
          <span className="block text-[11px] text-white/40 mt-2 font-mono">
            Included with SmartPrep Annual & Lifetime Pro Plans
          </span>
        </div>
      </div>
    </div>
  );
}
