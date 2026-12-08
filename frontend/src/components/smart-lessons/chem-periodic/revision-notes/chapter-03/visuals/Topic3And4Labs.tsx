import React, { useMemo, useState } from 'react';
import { Layers, Compass, Search } from 'lucide-react';
import {
  ELEMENTS_118,
  PERIOD_LENGTHS,
  parseConfigurationToPosition,
  PeriodicBlock,
} from '../../../periodicityEngine';
import { useCh3LabStyles } from './labTheme';

// ============================================================================
// 4. CONFIGURATION -> PERIOD / GROUP / BLOCK PREDICTOR
// ============================================================================
export const ConfigToPositionLab: React.FC = () => {
  const st = useCh3LabStyles();
  const [inputCfg, setInputCfg] = useState('[Kr] 4d10');

  const parsed = useMemo(() => parseConfigurationToPosition(inputCfg), [inputCfg]);

  const presets = [
    { lbl: 'He (1s²)', val: '1s2' },
    { lbl: 'S ([Ne] 3s² 3p⁴)', val: '[Ne] 3s2 3p4' },
    { lbl: 'Cr ([Ar] 3d⁵ 4s¹)', val: '[Ar] 3d5 4s1' },
    { lbl: 'Pd ([Kr] 4d¹⁰)', val: '[Kr] 4d10' },
    { lbl: 'La ([Xe] 5d¹ 6s²)', val: '[Xe] 5d1 6s2' },
    { lbl: 'Gd ([Xe] 4f⁷ 5d¹ 6s²)', val: '[Xe] 4f7 5d1 6s2' },
  ];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 04 · Electronic Configuration Algorithm
          </span>
          <h4 className="text-base font-bold font-heading">Configuration → Period, Group &amp; Block Predictor</h4>
        </div>
        {parsed.valid && parsed.element && (
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 font-bold">
            {parsed.element.symbol} (Z={parsed.totalElectrons})
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-sm">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2.5 ${st.inset}`}>
          {parsed.valid && parsed.element ? (
            <>
              <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30">
                  <div className="opacity-70 text-[10px]">Period (n_max)</div>
                  <div className="text-base font-extrabold text-amber-400">{parsed.period}</div>
                </div>
                <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30">
                  <div className="opacity-70 text-[10px]">Block</div>
                  <div className="text-base font-extrabold text-cyan-400">{parsed.block}-block</div>
                </div>
                <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30">
                  <div className="opacity-70 text-[10px]">Group</div>
                  <div className="text-base font-extrabold text-emerald-400">{parsed.group ?? 'f-row'}</div>
                </div>
              </div>
              <div className="text-xs font-mono">
                Ground State: <strong className="text-cyan-400">{parsed.element.config}</strong>
              </div>
              <p className="text-xs opacity-85 leading-relaxed">{parsed.reasoning}</p>
            </>
          ) : (
            <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-xs font-mono text-rose-400">
              {parsed.error}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 order-2 space-y-2.5 text-xs font-mono">
          <label className="block space-y-1">
            <span className="flex items-center gap-1.5 opacity-80">
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              Enter Configuration (e.g. [Ar] 3d5 4s1 or 1s2 2s2 2p5)
            </span>
            <input
              type="text"
              value={inputCfg}
              onChange={(e) => setInputCfg(e.target.value)}
              className={st.input}
              aria-label="Electronic configuration input"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((pr) => (
              <button
                key={pr.lbl}
                type="button"
                onClick={() => setInputCfg(pr.val)}
                className={`px-2 py-1 rounded-lg cursor-pointer ${
                  inputCfg === pr.val ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
                }`}
              >
                {pr.lbl}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. s / p / d / f BLOCK & PERIOD LENGTH EXPLORER
// ============================================================================
const BLOCK_META: Record<
  PeriodicBlock,
  {
    name: string;
    groups: string;
    valenceTemplate: string;
    traits: string[];
    exception: string;
  }
> = {
  s: {
    name: 's-Block (Alkali & Alkaline Earth)',
    groups: 'Groups 1 & 2',
    valenceTemplate: 'ns¹⁻²',
    traits: [
      'Reactive light metals with low IE₁ and fixed +1 (Group 1) or +2 (Group 2) states.',
      'Form predominantly ionic compounds (except covalent Li⁺ and Be²⁺ halides/hydrides due to polarizing power).',
    ],
    exception: 'He (1s², Z=2) is placed in Group 18 by inert closed-shell chemistry; H (1s¹) stands separately.',
  },
  p: {
    name: 'p-Block (Groups 13–18 Representative & Noble)',
    groups: 'Groups 13 to 18 (Group 18 includes He)',
    valenceTemplate: 'ns² np¹⁻⁶',
    traits: [
      'Only block spanning Metals, Metalloids (B, Si, Ge, As, Sb, Te), and Non-metals/Noble gases.',
      'Heavier p-block elements (Tl, Pb, Bi) exhibit the +2 less-than-group Inert Pair state.',
    ],
    exception: 'Halogens (Group 17) & Chalcogens (Group 16) have highly exothermic Δ_egH, whereas Group 18 has positive Δ_egH.',
  },
  d: {
    name: 'd-Block (Transition Elements)',
    groups: 'Groups 3 to 12 across Periods 4–7',
    valenceTemplate: '(n−1)d¹⁻¹⁰ ns⁰⁻²',
    traits: [
      'Form coloured paramagnetic ions, show variable oxidation states, alloy formation & catalysis.',
      'All members are metals with high melting points (except liquid Hg).',
    ],
    exception: 'Zn, Cd, Hg (and Cn) have completely filled (n−1)d¹⁰ shells in ground and common ionic states → d-block, NOT true transition!',
  },
  f: {
    name: 'f-Block (Inner-Transition Series)',
    groups: 'Lanthanoids (4f) & Actinoids (5f)',
    valenceTemplate: '(n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns²',
    traits: [
      'All f-block elements are heavy metals; Lanthanoids favour +3 state (Ce⁴⁺, Eu²⁺ notable).',
      'Actinoids show wide +3 to +7 states and are radioactive (transuranic from Np Z=93 onward).',
    ],
    exception: 'Poor 4f/5f shielding produces Lanthanoid Contraction, equalizing 4d/5d pairs like Zr (175 pm) and Hf (175 pm).',
  },
};

export const SpdfBlockExplorer: React.FC = () => {
  const st = useCh3LabStyles();
  const [block, setBlock] = useState<PeriodicBlock>('d');
  const [period, setPeriod] = useState(4);

  const info = BLOCK_META[block];
  const periodSeq: Record<number, string> = {
    1: '1s (2)',
    2: '2s + 2p (2 + 6 = 8)',
    3: '3s + 3p (2 + 6 = 8)',
    4: '4s + 3d + 4p (2 + 10 + 6 = 18)',
    5: '5s + 4d + 5p (2 + 10 + 6 = 18)',
    6: '6s + 4f + 5d + 6p (2 + 14 + 10 + 6 = 32)',
    7: '7s + 5f + 6d + 7p (2 + 14 + 10 + 6 = 32)',
  };

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 05 · Block &amp; Shell Architecture
          </span>
          <h4 className="text-base font-bold font-heading">s-, p-, d-, f-Block &amp; Period Capacity Explorer</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          {(['s', 'p', 'd', 'f'] as PeriodicBlock[]).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBlock(b)}
              className={`min-h-[34px] px-2.5 rounded-lg border cursor-pointer ${
                block === b ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral
              }`}
            >
              {b}-block
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2 ${st.inset}`}>
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-cyan-400 flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              {info.name}
            </span>
            <span className="font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 font-bold">
              {info.valenceTemplate}
            </span>
          </div>
          <div className="font-mono opacity-80">Location: <strong>{info.groups}</strong></div>
          <ul className="list-disc list-inside space-y-1 opacity-90 leading-relaxed">
            {info.traits.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono">
            <strong>Exam Exception:</strong> {info.exception}
          </div>
        </div>

        <div className={`lg:col-span-6 order-2 p-3.5 space-y-2.5 ${st.inset} font-mono`}>
          <div className="font-bold text-emerald-400">Period {period} Capacity = {PERIOD_LENGTHS[period]} elements</div>
          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  period === p ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
                }`}
              >
                P{p} ({PERIOD_LENGTHS[p]})
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-lg border border-white/10">
            Subshells filled: <strong className="text-amber-400">{periodSeq[period]}</strong>
          </div>
          <p className="opacity-75 font-sans leading-relaxed">
            Every Period starts filling <strong>ns¹</strong> (Group 1) and closes at <strong>np⁶</strong> (Group 18, except Period 1 closing at 1s² He).
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. INTERACTIVE 118-ELEMENT PERIODIC DATA PROBE
// ============================================================================
export const Interactive118TableProbe: React.FC = () => {
  const st = useCh3LabStyles();
  const [selectedZ, setSelectedZ] = useState(24);
  const [blockFilter, setBlockFilter] = useState<PeriodicBlock | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ELEMENTS_118.filter((el) => {
      if (blockFilter !== 'all' && el.block !== blockFilter) return false;
      if (!q) return true;
      return (
        el.symbol.toLowerCase().includes(q) ||
        el.name.toLowerCase().includes(q) ||
        String(el.z) === q
      );
    }).slice(0, 24);
  }, [blockFilter, query]);

  const active = ELEMENTS_118.find((e) => e.z === selectedZ) ?? ELEMENTS_118[0];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 06 · Verified 118-Element Registry
          </span>
          <h4 className="text-base font-bold font-heading">Atomic &amp; Periodic Property Data Explorer</h4>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-400 font-bold">
          Z={active.z} · {active.symbol} · {active.block}-block
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2 ${st.inset}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-extrabold text-amber-400">{active.name} ({active.symbol})</div>
              <div className="font-mono opacity-80">Period {active.period} · Group {active.group ?? 'f-strip'} · {active.block}-block</div>
            </div>
            <div className="font-mono text-right">
              <div>Aᵣ = {active.atomicWeight ?? `[${active.massNumberFallback}]`}</div>
              <div className="text-cyan-400 font-bold">{active.config}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono pt-1">
            <div className="p-2 rounded border border-white/10">
              <div className="opacity-65 text-[10px]">r_cov</div>
              <div className="font-bold">{active.covRadiusPm ?? '—'} pm</div>
            </div>
            <div className="p-2 rounded border border-white/10">
              <div className="opacity-65 text-[10px]">ΔᵢH₁</div>
              <div className="font-bold text-amber-400">{active.ie1KjMol ?? '—'} kJ</div>
            </div>
            <div className="p-2 rounded border border-white/10">
              <div className="opacity-65 text-[10px]">Δ_egH₁</div>
              <div className="font-bold text-emerald-400">{active.egH1KjMol ?? '—'} kJ</div>
            </div>
            <div className="p-2 rounded border border-white/10">
              <div className="opacity-65 text-[10px]">χ_Pauling</div>
              <div className="font-bold text-cyan-400">{active.paulingEN ?? '—'}</div>
            </div>
          </div>
          <div className="font-mono opacity-85">
            Common Oxidation States: <strong>{active.commonOxStates.length ? active.commonOxStates.join(', ') : 'Superheavy / transient'}</strong>
          </div>
          {active.classificationNote && (
            <p className="text-amber-400 font-mono leading-snug">{active.classificationNote}</p>
          )}
        </div>

        <div className="lg:col-span-6 order-2 space-y-2">
          <div className="flex flex-wrap gap-1.5 items-center font-mono">
            <div className="relative flex-1 min-w-[140px]">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-3 opacity-50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter element (e.g. Cr, 46, Og)..."
                className={`${st.input} pl-8`}
              />
            </div>
            {(['all', 's', 'p', 'd', 'f'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBlockFilter(b)}
                className={`px-2 py-1 rounded-lg cursor-pointer ${
                  blockFilter === b ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
                }`}
              >
                {b === 'all' ? 'All' : `${b}`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 font-mono max-h-44 overflow-y-auto pr-1">
            {filtered.map((el) => (
              <button
                key={el.z}
                type="button"
                onClick={() => setSelectedZ(el.z)}
                className={`p-1.5 rounded-lg border text-left cursor-pointer ${
                  selectedZ === el.z
                    ? 'bg-amber-500 text-black font-bold border-amber-400'
                    : st.btnNeutral
                }`}
              >
                <div className="text-[9.5px] opacity-75">{el.z}</div>
                <div className="text-xs font-extrabold leading-tight">{el.symbol}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
