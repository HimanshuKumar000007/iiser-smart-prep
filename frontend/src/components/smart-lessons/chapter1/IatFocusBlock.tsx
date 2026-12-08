import { Target, Sparkles } from 'lucide-react';

interface IatFocusBlockProps {
  title?: string;
  points: string[];
  takeaway?: string;
}

export function IatFocusBlock({
  title = "IISER IAT FOCUS",
  points,
  takeaway
}: IatFocusBlockProps) {
  return (
    <div className="rounded-2xl border-l-4 border-l-cyan-400 bg-cyan-950/20 border border-cyan-500/20 p-3.5 sm:p-6 space-y-4 my-5 sm:my-6 shadow-lg shadow-cyan-950/20">
      <div className="flex items-center gap-2.5">
        <div className="h-6 w-6 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
          <Target className="h-3.5 w-3.5 text-cyan-400" />
        </div>
        <span className="text-[12px] sm:text-[12px] font-bold text-cyan-300 uppercase tracking-widest font-heading">
          {title}
        </span>
      </div>
      <ul className="space-y-2">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-2.5 text-[13.5px] sm:text-[13.5px] text-white/90 leading-relaxed font-normal">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0 shadow-sm shadow-cyan-400/50" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {takeaway && (
        <p className="text-[12.5px] sm:text-[12.5px] text-cyan-200/80 italic border-t border-cyan-500/20 pt-2.5 leading-relaxed flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>{takeaway}</span>
        </p>
      )}
    </div>
  );
}
