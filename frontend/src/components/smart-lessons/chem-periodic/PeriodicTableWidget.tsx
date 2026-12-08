import React, { useMemo, useState } from 'react';
import { Search, RotateCcw, Plus, X, Info } from 'lucide-react';
import {
  ELEMENTS_118,
  ELEMENT_BY_Z,
  ElementCategory,
  ElementRecord118,
  PeriodicBlock,
} from './elements118Data';

export type PeriodicHeatmapMode =
  | 'category'
  | 'block'
  | 'covRadiusPm'
  | 'ie1KjMol'
  | 'egH1KjMol'
  | 'paulingEN';

export type PeriodicFilterMode =
  | 'all'
  | 'metals'
  | 'nonmetals'
  | 'metalloids'
  | 'alkali'
  | 'alkaline_earth'
  | 'halogens'
  | 'noble_gases'
  | 'd_block'
  | 'lanthanoids'
  | 'actinoids';

export interface PeriodicTableWidgetProps {
  initialSelectedZ?: number;
  initialHeatmap?: PeriodicHeatmapMode;
  initialFilter?: PeriodicFilterMode;
  allowHeatmapSwitch?: boolean;
  allowCategoryFilter?: boolean;
  compareMode?: boolean;
  maxCompare?: number;
  selectedCompareZs?: number[];
  onChangeCompareZs?: (zs: number[]) => void;
  onSelectElement?: (el: ElementRecord118) => void;
  title?: string;
  subtitle?: string;
}

const CATEGORY_LABELS: Record<ElementCategory, { label: string; badgeClass: string }> = {
  alkali_metal: { label: 'Alkali Metal', badgeClass: 'bg-rose-500/20 border-rose-400/50 text-rose-200' },
  alkaline_earth: { label: 'Alkaline Earth', badgeClass: 'bg-amber-500/20 border-amber-400/50 text-amber-200' },
  transition_metal: { label: 'd-Block / Transition', badgeClass: 'bg-cyan-500/18 border-cyan-400/45 text-cyan-200' },
  post_transition: { label: 'Post-Transition Metal', badgeClass: 'bg-sky-500/20 border-sky-400/45 text-sky-200' },
  metalloid: { label: 'Metalloid', badgeClass: 'bg-teal-500/20 border-teal-400/50 text-teal-200' },
  reactive_nonmetal: { label: 'Nonmetal', badgeClass: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200' },
  noble_gas: { label: 'Noble Gas', badgeClass: 'bg-violet-500/20 border-violet-400/50 text-violet-200' },
  lanthanoid: { label: 'Lanthanoid (4f)', badgeClass: 'bg-fuchsia-500/18 border-fuchsia-400/45 text-fuchsia-200' },
  actinoid: { label: 'Actinoid (5f)', badgeClass: 'bg-orange-500/18 border-orange-400/45 text-orange-200' },
};

const BLOCK_STYLES: Record<PeriodicBlock, string> = {
  s: 'bg-rose-500/20 border-rose-400/50 text-rose-100',
  p: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-100',
  d: 'bg-cyan-500/20 border-cyan-400/50 text-cyan-100',
  f: 'bg-amber-500/20 border-amber-400/50 text-amber-100',
};

const HALOGEN_ZS = new Set([9, 17, 35, 53, 85, 117]);

function matchesFilter(el: ElementRecord118, filter: PeriodicFilterMode): boolean {
  if (filter === 'all') return true;
  if (filter === 'metals') {
    return (
      el.category === 'alkali_metal' ||
      el.category === 'alkaline_earth' ||
      el.category === 'transition_metal' ||
      el.category === 'post_transition' ||
      el.category === 'lanthanoid' ||
      el.category === 'actinoid'
    );
  }
  if (filter === 'nonmetals') return el.category === 'reactive_nonmetal' || el.category === 'noble_gas';
  if (filter === 'metalloids') return el.category === 'metalloid';
  if (filter === 'alkali') return el.category === 'alkali_metal';
  if (filter === 'alkaline_earth') return el.category === 'alkaline_earth';
  if (filter === 'halogens') return HALOGEN_ZS.has(el.z);
  if (filter === 'noble_gases') return el.category === 'noble_gas';
  if (filter === 'd_block') return el.block === 'd';
  if (filter === 'lanthanoids') return el.category === 'lanthanoid';
  if (filter === 'actinoids') return el.category === 'actinoid';
  return true;
}

function heatBgColor(frac: number, invert = false): string {
  const t = Math.max(0, Math.min(1, invert ? 1 - frac : frac));
  // Smooth restrained slate -> cyan -> amber heat scale
  const r = Math.round(25 + t * 215);
  const g = Math.round(70 + (1 - Math.abs(t - 0.5)) * 120);
  const b = Math.round(210 - t * 170);
  return `rgba(${r}, ${g}, ${b}, 0.28)`;
}

export const PeriodicTableWidget: React.FC<PeriodicTableWidgetProps> = ({
  initialSelectedZ = 17,
  initialHeatmap = 'category',
  initialFilter = 'all',
  allowHeatmapSwitch = true,
  allowCategoryFilter = true,
  compareMode = false,
  maxCompare = 5,
  selectedCompareZs,
  onChangeCompareZs,
  onSelectElement,
  title = 'Interactive Periodic Table — All 118 Elements',
  subtitle = 'Tap any element to inspect verified configuration, group/period/block, and periodic properties. Scroll horizontally on compact mobile screens.',
}) => {
  const [selectedZ, setSelectedZ] = useState(initialSelectedZ);
  const [heatmap, setHeatmap] = useState<PeriodicHeatmapMode>(initialHeatmap);
  const [filter, setFilter] = useState<PeriodicFilterMode>(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [compactZoom, setCompactZoom] = useState(false);

  const selectedEl = ELEMENT_BY_Z[selectedZ] ?? ELEMENT_BY_Z[17];

  const mainGridMap = useMemo(() => {
    const map: Record<string, ElementRecord118> = {};
    for (const el of ELEMENTS_118) {
      if (el.group !== null) {
        map[`${el.period}-${el.group}`] = el;
      }
    }
    return map;
  }, []);

  const lanthanoids = useMemo(() => ELEMENTS_118.filter((e) => e.category === 'lanthanoid'), []);
  const actinoids = useMemo(() => ELEMENTS_118.filter((e) => e.category === 'actinoid'), []);

  const searchLower = searchQuery.trim().toLowerCase();
  const matchedZSet = useMemo(() => {
    if (!searchLower) return null;
    const set = new Set<number>();
    for (const el of ELEMENTS_118) {
      if (
        el.name.toLowerCase().includes(searchLower) ||
        el.symbol.toLowerCase() === searchLower ||
        el.symbol.toLowerCase().startsWith(searchLower) ||
        String(el.z) === searchLower
      ) {
        set.add(el.z);
      }
    }
    return set;
  }, [searchLower]);

  const heatmapStats = useMemo(() => {
    if (heatmap === 'category' || heatmap === 'block') return null;
    const vals = ELEMENTS_118.map((el) => el[heatmap]).filter((v): v is number => v !== null);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    return { min, max, count: vals.length };
  }, [heatmap]);

  const handleClickEl = (el: ElementRecord118) => {
    setSelectedZ(el.z);
    onSelectElement?.(el);
    if (compareMode && onChangeCompareZs && selectedCompareZs) {
      if (selectedCompareZs.includes(el.z)) {
        if (selectedCompareZs.length > 1) {
          onChangeCompareZs(selectedCompareZs.filter((z) => z !== el.z));
        }
      } else if (selectedCompareZs.length < maxCompare) {
        onChangeCompareZs([...selectedCompareZs, el.z]);
      }
    }
  };

  const renderCell = (el: ElementRecord118) => {
    const isSelected = el.z === selectedZ;
    const isCompared = compareMode && selectedCompareZs?.includes(el.z);
    const filterOk = matchesFilter(el, filter);
    const searchOk = !matchedZSet || matchedZSet.has(el.z);
    const dimmed = !filterOk || !searchOk;

    let styleClass = CATEGORY_LABELS[el.category].badgeClass;
    let inlineBg: React.CSSProperties | undefined;
    let propMiniText = '';

    if (heatmap === 'block') {
      styleClass = BLOCK_STYLES[el.block];
    } else if (heatmap !== 'category' && heatmapStats) {
      const val = el[heatmap];
      if (val === null) {
        styleClass = 'bg-slate-900/70 border-white/10 text-slate-500';
        propMiniText = 'N/A';
      } else {
        const frac = (val - heatmapStats.min) / Math.max(1e-6, heatmapStats.max - heatmapStats.min);
        inlineBg = { backgroundColor: heatBgColor(frac, heatmap === 'egH1KjMol') };
        styleClass = 'border-white/20 text-white';
        propMiniText = heatmap === 'paulingEN' ? val.toFixed(2) : String(val);
      }
    }

    return (
      <button
        key={el.z}
        type="button"
        onClick={() => handleClickEl(el)}
        style={inlineBg}
        aria-label={`${el.name}, atomic number ${el.z}, symbol ${el.symbol}`}
        className={`relative p-1 rounded-md border text-left transition-all cursor-pointer select-none flex flex-col justify-between ${
          compactZoom ? 'h-11 min-w-[34px]' : 'h-12 sm:h-14 min-w-[40px]'
        } ${styleClass} ${dimmed ? 'opacity-20' : 'opacity-100 hover:scale-[1.04] hover:z-10'} ${
          isSelected ? 'ring-2 ring-amber-400 z-20 shadow-lg' : isCompared ? 'ring-2 ring-cyan-400 z-10' : ''
        }`}
      >
        <div className="flex items-center justify-between text-[9px] font-mono leading-none opacity-80">
          <span>{el.z}</span>
          {isCompared && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />}
        </div>
        <div className="text-xs sm:text-[13px] font-extrabold font-heading leading-tight truncate text-center">
          {el.symbol}
        </div>
        <div className="text-[8px] font-mono leading-none truncate text-center opacity-80">
          {propMiniText || el.name.slice(0, 6)}
        </div>
      </button>
    );
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-3.5 sm:p-6 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">{title}</div>
          <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCompactZoom((v) => !v)}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            {compactZoom ? 'Normal Cells' : 'Compact Cells'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedZ(17);
              setHeatmap(initialHeatmap);
              setFilter('all');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Search + Heatmap + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search element name, symbol, or Z (e.g. Pd, 46, Gold)..."
            className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-[#050914] border border-white/15 text-xs text-white placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {allowHeatmapSwitch && (
          <select
            value={heatmap}
            onChange={(e) => setHeatmap(e.target.value as PeriodicHeatmapMode)}
            aria-label="Property heatmap mode"
            className="rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white"
          >
            <option value="category">Color by Chemical Category</option>
            <option value="block">Color by Block (s, p, d, f)</option>
            <option value="covRadiusPm">Heatmap: Covalent Radius (pm)</option>
            <option value="ie1KjMol">Heatmap: First Ionization Enthalpy (kJ/mol)</option>
            <option value="egH1KjMol">Heatmap: Signed Δ_egH₁ (kJ/mol)</option>
            <option value="paulingEN">Heatmap: Pauling Electronegativity (χ)</option>
          </select>
        )}

        {allowCategoryFilter && (
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as PeriodicFilterMode)}
            aria-label="Filter elements"
            className="rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white"
          >
            <option value="all">Filter: All 118 Elements</option>
            <option value="metals">Metals</option>
            <option value="nonmetals">Nonmetals</option>
            <option value="metalloids">Metalloids</option>
            <option value="alkali">Alkali Metals (Group 1 excl. H)</option>
            <option value="alkaline_earth">Alkaline Earth (Group 2)</option>
            <option value="halogens">Halogens (Group 17)</option>
            <option value="noble_gases">Noble Gases (Group 18)</option>
            <option value="d_block">d-Block Elements</option>
            <option value="lanthanoids">Lanthanoids (57–71)</option>
            <option value="actinoids">Actinoids (89–103)</option>
          </select>
        )}
      </div>

      {/* Heatmap / Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-[#050914] border border-white/10 rounded-xl px-3 py-2">
        {heatmap === 'category' && (
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CATEGORY_LABELS) as ElementCategory[]).map((cat) => (
              <span key={cat} className={`px-2 py-0.5 rounded border text-[10px] ${CATEGORY_LABELS[cat].badgeClass}`}>
                {CATEGORY_LABELS[cat].label}
              </span>
            ))}
          </div>
        )}
        {heatmap === 'block' && (
          <div className="flex flex-wrap gap-2">
            {(['s', 'p', 'd', 'f'] as PeriodicBlock[]).map((b) => (
              <span key={b} className={`px-2.5 py-0.5 rounded border font-mono text-[10px] ${BLOCK_STYLES[b]}`}>
                {b}-block
              </span>
            ))}
          </div>
        )}
        {heatmapStats && (
          <div className="flex flex-wrap items-center gap-3 w-full justify-between font-mono">
            <span className="text-cyan-300">
              Range: {heatmapStats.min} to {heatmapStats.max} ({heatmapStats.count} verified elements; grey N/A = Data unavailable, never treated as zero)
            </span>
            <span className="text-slate-400 font-sans text-[10.5px]">
              Convention: Standard NCERT / NIST / Pyykkö–Cordero / Pauling values
            </span>
          </div>
        )}
      </div>

      {/* Preserved 18-Column Long-Form Grid (local horizontal scroll only on narrow screens) */}
      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div className="min-w-[760px] space-y-1.5">
          {/* Group Numbers Header 1..18 */}
          <div className="grid grid-cols-[24px_repeat(18,minmax(0,1fr))] gap-1 text-center text-[10px] font-mono text-slate-400">
            <div />
            {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
              <div key={g} className="py-0.5 bg-white/[0.03] rounded">
                {g}
              </div>
            ))}
          </div>

          {/* Main 7 Periods */}
          {[1, 2, 3, 4, 5, 6, 7].map((period) => (
            <div key={period} className="grid grid-cols-[24px_repeat(18,minmax(0,1fr))] gap-1 items-center">
              <div className="text-[10px] font-mono text-slate-400 text-center">{period}</div>
              {Array.from({ length: 18 }, (_, i) => i + 1).map((group) => {
                if ((period === 6 || period === 7) && group === 3) {
                  return (
                    <button
                      key={`placeholder-${period}`}
                      type="button"
                      onClick={() => setFilter(period === 6 ? 'lanthanoids' : 'actinoids')}
                      className="h-12 sm:h-14 rounded-md border border-dashed border-amber-400/40 bg-amber-500/10 text-amber-200 text-[9px] font-mono flex flex-col items-center justify-center cursor-pointer hover:bg-amber-500/20"
                    >
                      <span>{period === 6 ? '57–71' : '89–103'}</span>
                      <span className="text-[8px] opacity-75">{period === 6 ? 'La–Lu*' : 'Ac–Lr**'}</span>
                    </button>
                  );
                }
                const el = mainGridMap[`${period}-${group}`];
                if (!el) return <div key={`empty-${period}-${group}`} />;
                return renderCell(el);
              })}
            </div>
          ))}

          {/* Detached Lanthanoids (57-71) & Actinoids (89-103) */}
          <div className="pt-2 space-y-1">
            <div className="grid grid-cols-[24px_repeat(18,minmax(0,1fr))] gap-1 items-center">
              <div className="text-[9px] font-mono text-fuchsia-300 text-center col-span-3 text-right pr-2">
                4f Lanthanoids *
              </div>
              {lanthanoids.map((el) => renderCell(el))}
            </div>
            <div className="grid grid-cols-[24px_repeat(18,minmax(0,1fr))] gap-1 items-center">
              <div className="text-[9px] font-mono text-orange-300 text-center col-span-3 text-right pr-2">
                5f Actinoids **
              </div>
              {actinoids.map((el) => renderCell(el))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Element Detail Card */}
      <div className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-14 h-14 rounded-xl border flex flex-col items-center justify-center ${CATEGORY_LABELS[selectedEl.category].badgeClass}`}>
              <span className="text-[10px] font-mono leading-none">{selectedEl.z}</span>
              <span className="text-xl font-extrabold font-heading leading-tight">{selectedEl.symbol}</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white font-heading">{selectedEl.name}</h4>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${CATEGORY_LABELS[selectedEl.category].badgeClass}`}>
                  {CATEGORY_LABELS[selectedEl.category].label}
                </span>
              </div>
              <div className="text-xs font-mono text-cyan-300 mt-0.5">
                Config: {selectedEl.config} · Period {selectedEl.period} ·{' '}
                {selectedEl.group !== null ? `Group ${selectedEl.group}` : 'Detached f-Block'} · {selectedEl.block}-block
              </div>
            </div>
          </div>

          {compareMode && onChangeCompareZs && selectedCompareZs && (
            <button
              type="button"
              onClick={() => handleClickEl(selectedEl)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-xs text-cyan-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {selectedCompareZs.includes(selectedEl.z) ? 'Pinned in Comparison' : 'Pin to Comparison'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-slate-400 text-[10px]">
              {selectedEl.atomicWeight !== null ? 'Std. Atomic Weight' : 'Most-Stable Mass #'}
            </div>
            <div className="text-white font-bold mt-0.5">
              {selectedEl.atomicWeight !== null ? `${selectedEl.atomicWeight} u` : `[${selectedEl.massNumberFallback}]`}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-slate-400 text-[10px]">Covalent Radius</div>
            <div className="text-cyan-300 font-bold mt-0.5">
              {selectedEl.covRadiusPm !== null ? `${selectedEl.covRadiusPm} pm` : 'Data unavailable'}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-slate-400 text-[10px]">1st Ionization Δ_iH₁</div>
            <div className="text-amber-300 font-bold mt-0.5">
              {selectedEl.ie1KjMol !== null ? `${selectedEl.ie1KjMol} kJ/mol` : 'Data unavailable'}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-slate-400 text-[10px]">Signed Δ_egH₁</div>
            <div className="text-emerald-300 font-bold mt-0.5">
              {selectedEl.egH1KjMol !== null ? `${selectedEl.egH1KjMol > 0 ? '+' : ''}${selectedEl.egH1KjMol} kJ/mol` : 'Data unavailable'}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-slate-400 text-[10px]">Pauling χ</div>
            <div className="text-violet-300 font-bold mt-0.5">
              {selectedEl.paulingEN !== null ? selectedEl.paulingEN.toFixed(2) : 'Data unavailable'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <span>
            <strong className="text-slate-400 font-mono">Common Oxidation States:</strong>{' '}
            {selectedEl.commonOxStates.length > 0
              ? selectedEl.commonOxStates.map((s) => (s > 0 ? `+${s}` : s)).join(', ')
              : 'Experimental chemistry extremely limited / short-lived isotopes'}
          </span>
          {selectedEl.classificationNote && (
            <span className="inline-flex items-center gap-1.5 text-amber-300 text-[11px]">
              <Info className="w-3.5 h-3.5 shrink-0" />
              {selectedEl.classificationNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
