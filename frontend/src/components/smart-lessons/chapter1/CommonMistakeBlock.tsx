import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface CommonMistakeBlockProps {
  title?: string;
  mistake: string;
  correction: string;
}

export function CommonMistakeBlock({
  title = "COMMON MISTAKE",
  mistake,
  correction
}: CommonMistakeBlockProps) {
  return (
    <div className="rounded-2xl border-l-4 border-l-rose-500 bg-rose-950/20 border border-rose-500/20 p-3.5 sm:p-6 space-y-4 my-5 sm:my-6 shadow-lg shadow-rose-950/20">
      <div className="flex items-center gap-2.5">
        <div className="h-6 w-6 rounded-lg bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0">
          <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
        </div>
        <span className="text-[12px] sm:text-[12px] font-bold text-rose-300 uppercase tracking-widest font-heading">
          {title}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 h-5 w-5 rounded-full bg-rose-900/50 border border-rose-500/30 flex items-center justify-center shrink-0 text-rose-400 text-[11px] font-bold">
            ✕
          </span>
          <p className="text-[13.5px] sm:text-[13.5px] text-white/90 leading-relaxed font-normal">
            {mistake}
          </p>
        </div>

        <div className="flex items-start gap-2.5 bg-white/[0.03] rounded-xl p-3 sm:p-3.5 border border-white/5">
          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[12.5px] sm:text-[12.5px] font-bold text-emerald-400 block mb-0.5 font-heading">
              Correct Approach
            </span>
            <p className="text-[13px] sm:text-[13px] text-white/90 leading-relaxed font-normal">
              {correction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
