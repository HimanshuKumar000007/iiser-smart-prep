import React from 'react';
import { Lightbulb, AlertOctagon, BookmarkCheck } from 'lucide-react';
import { ExamTipItem } from './chapter1Data';

export function ExamTip({ tip }: { tip: ExamTipItem }) {
  if (tip.type === 'tip') {
    return (
      <div className="rounded-xl border border-cyan-500/20 bg-gradient-to-r from-cyan-950/20 to-[#0A0F24] p-4 flex items-start gap-3.5">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
          <Lightbulb className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
            {tip.title || 'IISER IAT Tip'}
          </span>
          <p className="text-[13px] text-white/80 leading-relaxed font-normal">
            {tip.content}
          </p>
        </div>
      </div>
    );
  }

  if (tip.type === 'mistake') {
    return (
      <div className="rounded-xl border border-rose-500/20 bg-gradient-to-r from-rose-950/20 to-[#0A0F24] p-4 flex items-start gap-3.5">
        <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
          <AlertOctagon className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
            {tip.title || 'Common Mistake'}
          </span>
          <p className="text-[13px] text-white/80 leading-relaxed font-normal">
            {tip.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-violet-500/20 bg-gradient-to-r from-violet-950/20 to-[#0A0F24] p-4 flex items-start gap-3.5">
      <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0 mt-0.5">
        <BookmarkCheck className="w-4 h-4" />
      </div>
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400">
          {tip.title || 'Remember This'}
        </span>
        <p className="text-[13px] text-white/80 leading-relaxed font-normal">
          {tip.content}
        </p>
      </div>
    </div>
  );
}
