import React, { useState } from 'react';
import { CheckCircle2, Flame, AlertTriangle, Bookmark } from 'lucide-react';
import {
  CHEAT_SHEET_SETS,
  CHEAT_SHEET_REL_FUNC,
  TRANSFORMATION_CHEAT_ROWS,
  HIGH_PRIORITY_TRAPS_28,
  FINAL_RAPID_RECALL,
} from './data/masterRevisionData';
import { STANDARD_FUNCTIONS_CATALOG } from './visuals/standardFunctionsData';
import { InlineMath, BlockMath } from '../MathView';

interface MasterRapidRevisionProps {
  formulaBookmarks: Record<string, boolean>;
  onToggleFormulaBookmark: (id: string) => void;
}

type RapidSectionTab = 'all' | 'sets' | 'rel-func' | 'functions' | 'transforms' | 'traps' | 'recall';

export const MasterRapidRevision: React.FC<MasterRapidRevisionProps> = ({
  formulaBookmarks,
  onToggleFormulaBookmark,
}) => {
  const [section, setSection] = useState<RapidSectionTab>('all');
  const [trapQuery, setTrapQuery] = useState('');

  const filteredTraps = HIGH_PRIORITY_TRAPS_28.filter(
    (t) =>
      t.trap.toLowerCase().includes(trapQuery.toLowerCase()) ||
      t.correction.toLowerCase().includes(trapQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Section Jump Pills */}
      <div className="p-5 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold block">
              Master Rapid Revision Section · 8–12 Min Pre-Exam Pass
            </span>
            <h3 className="text-xl font-bold text-white font-heading">
              Consolidated Formula Sheets, 17 Functions Table &amp; 28 Exam Traps
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'All Sections (A–F)'],
              ['sets', 'A. Set Formulas'],
              ['rel-func', 'B. Relations & Functions'],
              ['functions', 'C. 17 Functions Master Table'],
              ['transforms', 'D. Graph Transformations'],
              ['traps', 'E. 28 Priority Traps'],
              ['recall', 'F. Final Checklist'],
            ] as [RapidSectionTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSection(id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition cursor-pointer ${
                section === id
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* A. Set Formula Cheat Sheet */}
      {(section === 'all' || section === 'sets') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
          <h4 className="text-sm font-mono font-bold uppercase text-amber-300">
            A. Set Formula Cheat Sheet
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHEAT_SHEET_SETS.map((item) => (
              <div key={item.id} className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="p-1 rounded text-white/50 hover:text-amber-300 cursor-pointer"
                    title="Bookmark formula"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <BlockMath math={item.latex} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* B. Relations & Functions Cheat Sheet */}
      {(section === 'all' || section === 'rel-func') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
          <h4 className="text-sm font-mono font-bold uppercase text-cyan-300">
            B. Relations and Functions Cheat Sheet
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHEAT_SHEET_REL_FUNC.map((item) => (
              <div key={item.id} className="p-3.5 rounded-xl bg-[#050814] border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{item.title}</span>
                  <button
                    onClick={() => onToggleFormulaBookmark(item.id)}
                    className="p-1 rounded text-white/50 hover:text-amber-300 cursor-pointer"
                    title="Bookmark formula"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${formulaBookmarks[item.id] ? 'text-amber-400 fill-amber-400' : ''}`} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <BlockMath math={item.latex} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* C. Standard Functions Master Table */}
      {(section === 'all' || section === 'functions') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
          <h4 className="text-sm font-mono font-bold uppercase text-emerald-300">
            C. Standard Functions Master Table (All 17 Functions)
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/15 text-white/55 font-mono">
                  <th className="py-2 px-3">Function</th>
                  <th className="py-2 px-3">Expression</th>
                  <th className="py-2 px-3">Domain</th>
                  <th className="py-2 px-3">Range</th>
                  <th className="py-2 px-3">Symmetry</th>
                  <th className="py-2 px-3">Critical Properties</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {STANDARD_FUNCTIONS_CATALOG.map((fn) => (
                  <tr key={fn.id} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 px-3 font-semibold text-white whitespace-nowrap">
                      {fn.name}
                      {fn.isSupplementary && (
                        <span className="ml-1.5 text-[9px] font-mono px-1 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                          Supp
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3"><InlineMath math={fn.expressionLatex} /></td>
                    <td className="py-2.5 px-3"><InlineMath math={fn.domainLatex} /></td>
                    <td className="py-2.5 px-3"><InlineMath math={fn.rangeLatex} /></td>
                    <td className="py-2.5 px-3 font-mono text-white/80">{fn.symmetry}</td>
                    <td className="py-2.5 px-3 text-white/70">{fn.keyProperties[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* D. Graph Transformation Cheat Sheet */}
      {(section === 'all' || section === 'transforms') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
          <h4 className="text-sm font-mono font-bold uppercase text-purple-300">
            D. Graph Transformation Cheat Sheet
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/15 text-white/55 font-mono">
                  <th className="py-2 px-3">Expression</th>
                  <th className="py-2 px-3">Geometrical Effect</th>
                  <th className="py-2 px-3">Domain</th>
                  <th className="py-2 px-3">Range</th>
                  <th className="py-2 px-3">Avoid Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {TRANSFORMATION_CHEAT_ROWS.map((r) => (
                  <tr key={r.expression} className="hover:bg-white/[0.02]">
                    <td className="py-2 px-3 whitespace-nowrap"><InlineMath math={r.expression} /></td>
                    <td className="py-2 px-3 text-white/85">{r.effect}</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">{r.domainImpact}</td>
                    <td className="py-2 px-3 font-mono text-amber-300">{r.rangeImpact}</td>
                    <td className="py-2 px-3 text-rose-300">{r.mistake}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* E. High-Priority Conceptual Traps (28) */}
      {(section === 'all' || section === 'traps') && (
        <section className="p-5 rounded-2xl bg-[#090D22] border border-rose-500/25 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h4 className="text-sm font-mono font-bold uppercase text-rose-300">
              E. High-Priority Conceptual Traps ({filteredTraps.length} of {HIGH_PRIORITY_TRAPS_28.length})
            </h4>
            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Filter traps (e.g. floor, inverse, De Morgan)..."
              className="px-3 py-1.5 rounded-xl bg-[#050814] border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {filteredTraps.map((t, idx) => (
              <div key={t.id} className="p-3 rounded-xl bg-[#050814] border border-white/10 text-xs space-y-1">
                <div className="flex items-start gap-2 text-rose-200 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    #{idx + 1}. {t.trap}
                  </span>
                </div>
                <p className="text-white/75 pl-5">
                  <strong className="text-emerald-300">Fix:</strong> {t.correction}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* F. Final Rapid Recall */}
      {(section === 'all' || section === 'recall') && (
        <section className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-sm font-mono font-bold uppercase text-amber-300">
            <Flame className="w-4 h-4" />
            F. Final Rapid Recall Pre-Exam Checklist
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-white/85">
            {FINAL_RAPID_RECALL.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-[#050814] border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
