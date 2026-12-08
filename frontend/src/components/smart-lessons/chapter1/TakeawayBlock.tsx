import { Bookmark } from 'lucide-react';

interface TakeawayBlockProps {
  title?: string;
  text: string;
}

export function TakeawayBlock({ title = "Key Takeaway", text }: TakeawayBlockProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-950/40 via-violet-950/30 to-purple-950/30 border-l-4 border-l-indigo-500 border border-indigo-500/20 p-3.5 sm:p-6 space-y-2.5 relative overflow-hidden my-4 sm:my-6 shadow-lg shadow-indigo-950/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
            <Bookmark className="h-3.5 w-3.5" />
          </div>
          <span className="text-[11.5px] sm:text-[11.5px] font-black text-indigo-300 uppercase tracking-widest font-heading">
            {title}
          </span>
        </div>
        <span className="text-3xl font-serif text-indigo-400/30 leading-none select-none">“</span>
      </div>
      <p className="text-[14px] sm:text-[14.5px] font-medium text-white/90 leading-relaxed pl-0 sm:pl-8">
        {text}
      </p>
    </div>
  );
}
