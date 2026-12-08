import React from 'react';
import {
  BookOpen,
  FileText,
  Sigma,
  Network,
  HelpCircle
} from 'lucide-react';

export type ExtendedTabType =
  | 'read'
  | 'notes'
  | 'formulas'
  | 'concept_map'
  | 'practice';

interface LearningTabsProps {
  activeTab: ExtendedTabType;
  onSelectTab: (tab: ExtendedTabType) => void;
  impQuestionsCount?: number;
}

interface TabItem {
  id: ExtendedTabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string | null;
}

export function LearningTabs({
  activeTab,
  onSelectTab,
  impQuestionsCount = 10
}: LearningTabsProps) {
  // Suffled order as requested:
  // 1. Detailed Read
  // 2. Revision Notes (swapped with Concept Map)
  // 3. Formulas
  // 4. Concept Map (swapped with Revision Notes)
  // 5. IMP Questions
  const tabs: TabItem[] = [
    {
      id: 'read',
      label: 'Detailed Read',
      icon: BookOpen,
      badge: null
    },
    {
      id: 'notes',
      label: 'Revision Notes',
      icon: FileText,
      badge: null
    },
    {
      id: 'concept_map',
      label: 'Concept Map',
      icon: Network,
      badge: 'Graph'
    },
    {
      id: 'practice',
      label: 'IMP Questions',
      icon: HelpCircle,
      badge: `${impQuestionsCount} Qs`
    }
  ];

  return (
    <div className="sticky top-0 z-20 py-2 -mx-3.5 sm:-mx-4 md:-mx-6 lg:-mx-8 px-3.5 sm:px-4 md:px-6 lg:px-8 bg-[#060916]/95 backdrop-blur-md transition-all">
      <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#0F1428] border border-white/10 shadow-lg overflow-x-auto scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center gap-2 py-2 px-3 sm:px-3.5 rounded-xl text-[13px] sm:text-[13px] font-bold transition-all duration-200 cursor-pointer select-none shrink-0 font-heading ${
                isActive
                  ? 'bg-violet-600/30 text-violet-100 border border-violet-500/50 shadow-sm shadow-violet-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                  isActive ? 'text-violet-300' : 'text-white/50'
                }`}
              />
              <span className="truncate">{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[10.5px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded font-mono shrink-0 ${
                    isActive
                      ? 'bg-violet-500/40 text-violet-100'
                      : 'bg-white/5 text-white/40'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
