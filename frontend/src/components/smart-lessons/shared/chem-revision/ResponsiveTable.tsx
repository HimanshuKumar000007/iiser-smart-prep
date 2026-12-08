import React, { useState } from 'react';
import { Columns3, Rows3, ArrowRight } from 'lucide-react';
import { PropertyTableData } from './types';
import { FormattedMathText, InlineMath, useSafeIsLight } from './ChemMathView';

export interface ResponsiveTableProps {
  table: PropertyTableData;
}

/**
 * Adaptive 3-tier scientific table component:
 * - Small tables (<=3 cols): full-width wrapping cells with zero horizontal scroll
 * - Medium tables (4 cols): local horizontal scroll with sticky column 1 + subtle hint
 * - Large tables (>=5 cols): sticky-column horizontal scroll OR clean stacked comparison toggle on narrow phones
 */
export const ResponsiveTable: React.FC<ResponsiveTableProps> = ({ table }) => {
  const isLight = useSafeIsLight();
  const colCount = table.headers.length;
  const isSmall = colCount <= 3;
  const isLarge = colCount >= 5;
  const [stackedOnMobile, setStackedOnMobile] = useState(false);

  const surfaceCls = isLight
    ? 'bg-slate-50/70 border-slate-200 text-slate-900'
    : 'bg-[#050814] border-white/10 text-white/90';

  const stickyBg = isLight ? 'bg-slate-100' : 'bg-[#090F22]';
  const stickyCellBg = isLight ? 'bg-white' : 'bg-[#060B1A]';

  return (
    <div className={`w-full min-w-0 rounded-xl border p-2.5 sm:p-3.5 space-y-2 ${surfaceCls}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {table.title && (
          <h5
            className={`text-[13px] min-[360px]:text-sm font-mono font-bold uppercase tracking-wide ${
              isLight ? 'text-amber-800' : 'text-amber-300'
            }`}
          >
            {table.title}
          </h5>
        )}

        <div className="flex items-center gap-2 ml-auto">
          {!isSmall && !stackedOnMobile && (
            <span
              className={`min-[640px]:hidden inline-flex items-center gap-1 text-[11px] font-mono ${
                isLight ? 'text-slate-500' : 'text-cyan-300/75'
              }`}
            >
              Scroll <ArrowRight className="w-3 h-3" />
            </span>
          )}
          {isLarge && (
            <button
              type="button"
              onClick={() => setStackedOnMobile((p) => !p)}
              className={`min-[600px]:hidden inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                isLight
                  ? 'bg-white border-slate-300 text-slate-700'
                  : 'bg-white/5 border-white/15 text-cyan-300'
              }`}
            >
              {stackedOnMobile ? (
                <>
                  <Columns3 className="w-3 h-3" /> Table
                </>
              ) : (
                <>
                  <Rows3 className="w-3 h-3" /> Stack Rows
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Stacked relational comparison mode ONLY on narrow screens (<600px) when toggled */}
      {isLarge && stackedOnMobile && (
        <div className="min-[600px]:hidden divide-y divide-white/10">
          {table.rows.map((row, rIdx) => (
            <div key={rIdx} className="py-2.5 space-y-1.5">
              <div
                className={`text-sm font-bold ${
                  isLight ? 'text-cyan-900' : 'text-cyan-300'
                }`}
              >
                {row.isLatexCell?.[0] ? (
                  <InlineMath math={row.cells[0]} />
                ) : (
                  <FormattedMathText text={row.cells[0]} />
                )}
              </div>
              <dl className="grid grid-cols-1 gap-1 text-[13px] leading-[1.55]">
                {row.cells.slice(1).map((cell, offset) => {
                  const colIdx = offset + 1;
                  return (
                    <div key={colIdx} className="flex flex-wrap gap-x-2">
                      <dt className={`font-mono font-semibold ${isLight ? 'text-slate-600' : 'text-white/60'}`}>
                        {table.headers[colIdx]}:
                      </dt>
                      <dd className="flex-1 min-w-[140px]">
                        {row.isLatexCell?.[colIdx] ? (
                          <InlineMath math={cell} />
                        ) : (
                          <FormattedMathText text={cell} />
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ))}
        </div>
      )}

      {/* Standard Accessible HTML Table */}
      <div
        className={`w-full min-w-0 overflow-x-auto touch-pan-x ${
          isLarge && stackedOnMobile ? 'hidden min-[600px]:block' : ''
        }`}
      >
        <table className="w-full text-left border-collapse text-[13px] min-[360px]:text-[13.5px] md:text-sm">
          <thead>
            <tr
              className={`border-b font-mono ${
                isLight
                  ? 'border-slate-300 text-slate-800 bg-slate-100'
                  : 'border-white/15 text-cyan-300 bg-white/[0.04]'
              }`}
            >
              {table.headers.map((h, hIdx) => (
                <th
                  key={h}
                  className={`py-2 px-2 sm:px-3 font-bold align-bottom ${
                    isSmall ? '' : 'whitespace-nowrap'
                  } ${
                    !isSmall && hIdx === 0
                      ? `sticky left-0 z-10 ${stickyBg}`
                      : ''
                  }`}
                >
                  <FormattedMathText text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${isLight ? 'divide-slate-200' : 'divide-white/10'}`}>
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.cells.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-2 px-2 sm:px-3 align-top leading-[1.55] ${
                      !isSmall && cIdx === 0
                        ? `sticky left-0 z-10 font-semibold ${stickyCellBg}`
                        : ''
                    }`}
                  >
                    {row.isLatexCell?.[cIdx] ? (
                      <InlineMath math={cell} />
                    ) : (
                      <FormattedMathText text={cell} />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.caption && (
        <p className={`text-[12px] min-[360px]:text-[13px] italic ${isLight ? 'text-slate-600' : 'text-white/65'}`}>
          {table.caption}
        </p>
      )}
    </div>
  );
};
