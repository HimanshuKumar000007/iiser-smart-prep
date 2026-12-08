import React from 'react';
import {
  FileText,
  Headphones,
  Video,
  Network,
  BookOpen,
  Presentation,
  Sigma,
  ShieldAlert,
  HelpCircle,
  CheckCircle2,
  Circle,
  Sparkles
} from 'lucide-react';

export type ExtendedTabType =
  | 'read'
  | 'misconceptions'
  | 'concept_map'
  | 'summary'
  | 'formulas'
  | 'notes'
  | 'practice'
  | 'listen'
  | 'slides';

interface ModalityItem {
  id: ExtendedTabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isCompleted?: boolean;
  isHighYield?: boolean;
  badge?: string;
}

interface LearningModalitiesMenuProps {
  activeTab: ExtendedTabType;
  onSelectTab: (tab: ExtendedTabType) => void;
  completedTabs?: Record<string, boolean>;
  className?: string;
}

export const MODALITIES: ModalityItem[] = [
  {
    id: 'misconceptions',
    label: 'Misconception Buster',
    icon: ShieldAlert,
    isHighYield: true,
    badge: 'Crucial'
  },
  {
    id: 'read',
    label: 'Detailed Explanation',
    icon: BookOpen,
    isCompleted: true
  },
  {
    id: 'concept_map',
    label: 'Concept Map',
    icon: Network,
    isCompleted: true
  },
  {
    id: 'summary',
    label: 'Summary',
    icon: FileText,
    isCompleted: true
  },
  {
    id: 'formulas',
    label: 'Formulas & Constants',
    icon: Sigma,
    isHighYield: true,
    badge: '18+'
  },
  {
    id: 'notes',
    label: 'Revision Notes',
    icon: FileText,
    isCompleted: true
  },
  {
    id: 'practice',
    label: 'IMP Questions',
    icon: HelpCircle,
    badge: '10 Qs'
  },
  {
    id: 'listen',
    label: 'Listen (Audio)',
    icon: Headphones
  },
  {
    id: 'slides',
    label: 'Slides & Flashcards',
    icon: Presentation
  }
];

export function LearningModalitiesMenu({
  activeTab,
  onSelectTab,
  completedTabs = {},
  className = ''
}: LearningModalitiesMenuProps) {
  return (
    <div className={`p-4 rounded-3xl bg-[#0C1022] border border-white/10 shadow-2xl space-y-3 ${className}`}>
      <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-white/10">
        <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 font-heading">
          Learning Modalities
        </span>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-500/20">
          9 Views
        </span>
      </div>

      <div className="space-y-1">
        {MODALITIES.map((mod) => {
          const Icon = mod.icon;
          const isActive = activeTab === mod.id;
          const isDone = completedTabs[mod.id] || mod.isCompleted;

          return (
            <button
              key={mod.id}
              onClick={() => onSelectTab(mod.id)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-[12.5px] font-semibold transition-all duration-200 cursor-pointer group text-left ${
                isActive
                  ? 'bg-violet-600/30 text-white border border-violet-500/50 shadow-md shadow-violet-600/20 font-bold'
                  : 'text-white/70 hover:text-white hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                {/* Completion indicator matching reference image (check vs circle) */}
                {isDone ? (
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-emerald-300' : 'text-emerald-400/80'}`} />
                ) : (
                  <Circle className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-violet-300' : 'text-white/30'}`} />
                )}

                <span className="truncate">{mod.label}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 ml-1">
                {mod.badge && (
                  <span
                    className={`text-[9.5px] font-extrabold px-1.5 py-0.2 rounded font-mono ${
                      isActive
                        ? 'bg-violet-500/40 text-violet-100'
                        : mod.isHighYield
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-white/5 text-white/40'
                    }`}
                  >
                    {mod.badge}
                  </span>
                )}
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-cyan-300' : 'text-white/40 group-hover:text-white/80'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
