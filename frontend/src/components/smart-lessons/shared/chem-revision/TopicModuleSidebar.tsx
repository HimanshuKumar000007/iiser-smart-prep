import React from 'react';
import { Bookmark, Check, ChevronRight, Highlighter, LayoutDashboard } from 'lucide-react';
import { ChemTopicData } from './types';
import { useSafeIsLight } from './ChemMathView';

export interface TopicModuleSidebarProps {
  topics: ChemTopicData[];
  activeTopicIdx: number;
  showMasterOverview: boolean;
  completedMap: Record<string, boolean>;
  bookmarkedModules: Record<string, boolean>;
  highlightedModules: Record<string, string>;
  onSelectTopic: (idx: number) => void;
  onSelectOverview: () => void;
  onJumpToModule: (topicIdx: number, moduleId: string) => void;
}

export const TopicModuleSidebar: React.FC<TopicModuleSidebarProps> = ({
  topics,
  activeTopicIdx,
  showMasterOverview,
  completedMap,
  bookmarkedModules,
  highlightedModules,
  onSelectTopic,
  onSelectOverview,
  onJumpToModule,
}) => {
  const isLight = useSafeIsLight();

  return (
    <nav aria-label="Chapter Topics and Modules" className="space-y-2">
      {/* Chapter Master Overview Button */}
      <button
        type="button"
        onClick={onSelectOverview}
        className={`w-full px-3 py-2.5 rounded-xl border text-left text-xs font-bold transition cursor-pointer flex items-center justify-between gap-2 ${
          showMasterOverview
            ? isLight
              ? 'bg-indigo-600 text-white border-indigo-600 shadow'
              : 'bg-indigo-500/20 text-indigo-200 border-indigo-400/50'
            : isLight
            ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            : 'bg-[#090D22]/80 border-white/10 text-white/75 hover:bg-white/5'
        }`}
      >
        <span className="flex items-center gap-2">
          <LayoutDashboard className="w-3.5 h-3.5" />
          Chapter Master Revision
        </span>
        <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      </button>

      {/* Topics List */}
      <div className="space-y-1.5">
        {topics.map((topic, tIdx) => {
          const isActiveTopic = !showMasterOverview && tIdx === activeTopicIdx;
          const totalM = topic.modules.length;
          const doneM = topic.modules.filter((m) => !!completedMap[m.id]).length;
          const topicDone = totalM > 0 && doneM === totalM;

          return (
            <div key={topic.id} className="space-y-1">
              <button
                type="button"
                onClick={() => onSelectTopic(tIdx)}
                className={`w-full px-3 py-2.5 rounded-xl border text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                  isActiveTopic
                    ? isLight
                      ? 'bg-amber-50 border-amber-400 text-amber-950 font-semibold shadow-sm'
                      : 'bg-amber-500/15 border-amber-500/50 text-amber-200 font-semibold'
                    : isLight
                    ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    : 'bg-[#090D22]/80 border-white/10 text-white/75 hover:bg-white/5'
                }`}
              >
                <div className="flex items-start gap-2 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-md font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 ${
                      isActiveTopic
                        ? 'bg-amber-500 text-black font-bold'
                        : topicDone
                        ? 'bg-emerald-500/25 text-emerald-400 font-bold'
                        : isLight
                        ? 'bg-slate-100 text-slate-600'
                        : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {topicDone ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      String(topic.number).padStart(2, '0')
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs leading-snug">{topic.shortTitle}</div>
                    <div
                      className={`text-[10px] font-mono mt-0.5 ${
                        isLight ? 'text-slate-500' : 'text-white/45'
                      }`}
                    >
                      {doneM}/{totalM} mod · {topic.priority}
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded Sub-modules for Active Topic */}
              {isActiveTopic && (
                <div
                  className={`pl-3 ml-2.5 border-l space-y-1 py-0.5 ${
                    isLight ? 'border-amber-300' : 'border-amber-500/30'
                  }`}
                >
                  {topic.modules.map((m) => {
                    const mDone = !!completedMap[m.id];
                    const mBkm = !!bookmarkedModules[m.id];
                    const mHi = !!highlightedModules[m.id];
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onJumpToModule(tIdx, m.id)}
                        className={`w-full px-2 py-1.5 rounded-lg text-[11px] text-left flex items-center justify-between gap-1.5 transition cursor-pointer ${
                          isLight
                            ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                            : 'text-white/65 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono opacity-75 mr-1">{m.code}</span>
                          {m.shortTitle}
                        </span>
                        <span className="flex items-center gap-1 shrink-0">
                          {mHi && <Highlighter className="w-2.5 h-2.5 text-yellow-400" />}
                          {mBkm && (
                            <Bookmark className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                          )}
                          {mDone && <Check className="w-3 h-3 text-emerald-400" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
};
