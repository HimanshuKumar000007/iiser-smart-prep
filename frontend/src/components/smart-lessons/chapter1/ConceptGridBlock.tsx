import { Layers, Sparkles, Target, Compass, Box, Scale } from 'lucide-react';

export interface ConceptCardItem {
  title: string;
  description: string;
  example?: string;
  iconType?: 'layers' | 'sparkles' | 'target' | 'compass' | 'scale' | 'default';
}

interface ConceptGridBlockProps {
  items: ConceptCardItem[];
}

const iconMap = {
  layers: { icon: Layers, bg: 'bg-indigo-950/40 text-indigo-400 border-indigo-500/30' },
  sparkles: { icon: Sparkles, bg: 'bg-cyan-950/40 text-cyan-400 border-cyan-500/30' },
  target: { icon: Target, bg: 'bg-rose-950/40 text-rose-400 border-rose-500/30' },
  compass: { icon: Compass, bg: 'bg-amber-950/40 text-amber-400 border-amber-500/30' },
  scale: { icon: Scale, bg: 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30' },
  default: { icon: Box, bg: 'bg-violet-950/40 text-violet-400 border-violet-500/30' },
};

export function ConceptGridBlock({ items }: ConceptGridBlockProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
      {items.map((item, idx) => {
        const type = item.iconType || (idx === 0 ? 'layers' : idx === 1 ? 'sparkles' : 'target');
        const cfg = iconMap[type] || iconMap.default;
        const Icon = cfg.icon;

        return (
          <div
            key={idx}
            className="bg-[#0F1428] rounded-2xl p-3.5 sm:p-5 border border-white/10 shadow-lg space-y-3 flex flex-col justify-between hover:border-indigo-500/40 hover:shadow-indigo-500/5 transition-all group"
          >
            <div className="space-y-3">
              {/* Icon Box */}
              <div className={`h-10 w-10 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${cfg.bg}`}>
                <Icon className="h-5 w-5" />
              </div>

              {/* Title */}
              <h4 className="text-[14px] sm:text-[14px] font-bold text-white leading-snug font-heading">
                {item.title}
              </h4>

              {/* Description */}
              <p className="text-[12.5px] sm:text-[12.5px] text-white/75 font-normal leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Example or Footer pill */}
            {item.example && (
              <div className="pt-2 border-t border-white/5 flex items-center gap-1.5 text-[11.5px] sm:text-[11px] font-mono text-cyan-300/90">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="truncate">{item.example}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
