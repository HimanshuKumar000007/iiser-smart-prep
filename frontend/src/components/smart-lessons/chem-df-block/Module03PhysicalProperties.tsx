import React, { useMemo, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  CONGENERS_4D_5D_COMPARE,
  FIRST_SERIES_PHYSICAL_DATA,
  DSeriesPhysicalRecord,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type PropertyKey =
  | 'atomizationKjMol'
  | 'meltingPointK'
  | 'metallicRadiusPm'
  | 'm2IonicRadiusPm'
  | 'densityGCm3'
  | 'ie1KjMol'
  | 'ie2KjMol';

const PROPERTY_META: Record<
  PropertyKey,
  { label: string; unit: string; color: string; insight: string }
> = {
  atomizationKjMol: {
    label: 'Enthalpy of Atomization (ΔaH°)',
    unit: 'kJ/mol',
    color: '#38bdf8',
    insight: 'Peaks near V/Fe and dips sharply at Mn (281) and Zn (130 kJ/mol, weak d¹⁰ metallic overlap).',
  },
  meltingPointK: {
    label: 'Melting Temperature',
    unit: 'K',
    color: '#fbbf24',
    insight: 'Follows metallic cohesion broadly (V/Cr peak >2180 K), dipping anomalously at Mn (1519 K) and plummeting at Zn (693 K).',
  },
  metallicRadiusPm: {
    label: 'Metallic Atomic Radius (CN=12)',
    unit: 'pm',
    color: '#34d399',
    insight: 'Contracts steadily Sc → Cr, stabilizes through Ni (poor d-shielding balances Z), then expands at Cu–Zn (d¹⁰ repulsion).',
  },
  m2IonicRadiusPm: {
    label: 'M²⁺ Ionic Radius (Shannon CN=6, HS)',
    unit: 'pm',
    color: '#a78bfa',
    insight: 'Generally decreases Ti²⁺ → Ni²⁺ (Sc²⁺ unavailable in aq), with small crystal-field variations.',
  },
  densityGCm3: {
    label: 'Solid Density (ρ = m/V)',
    unit: 'g/cm³',
    color: '#fb7185',
    insight: 'Rises steeply from Sc (2.99) to Cu (8.96 g/cm³) as atomic mass climbs while radius shrinks.',
  },
  ie1KjMol: {
    label: 'First Ionization Enthalpy (IE₁)',
    unit: 'kJ/mol',
    color: '#60a5fa',
    insight: 'Increases gradually Sc → Zn, jumping sharply at Zn (906 kJ/mol, filled 3d¹⁰ 4s²).',
  },
  ie2KjMol: {
    label: 'Second Ionization Enthalpy (IE₂)',
    unit: 'kJ/mol',
    color: '#f97316',
    insight: 'Notice the sharp peaks at Cr (1592, breaking 3d⁵) and Cu (1958 kJ/mol, breaking 3d¹⁰)!',
  },
};

export const Module03PhysicalProperties: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [propKey, setPropKey] = useState<PropertyKey>('atomizationKjMol');
  const [hoveredIdx, setHoveredIdx] = useState<number>(4); // Mn default highlight

  const meta = PROPERTY_META[propKey];

  const chartPoints = useMemo(() => {
    const validVals = FIRST_SERIES_PHYSICAL_DATA.map((d) => d[propKey]).filter(
      (v): v is number => v !== null
    );
    const minV = Math.min(...validVals) * 0.88;
    const maxV = Math.max(...validVals) * 1.06;
    const span = Math.max(1e-6, maxV - minV);

    return FIRST_SERIES_PHYSICAL_DATA.map((row, idx) => {
      const val = row[propKey] as number | null;
      const x = 44 + idx * 43;
      const y = val === null ? null : 185 - ((val - minV) / span) * 145;
      return { row, idx, x, y, val };
    });
  }, [propKey]);

  // Connect consecutive non-null points without fabricating missing Sc²⁺
  const pathSegments = useMemo(() => {
    const segs: string[] = [];
    let current = '';
    for (const pt of chartPoints) {
      if (pt.y === null) {
        if (current) segs.push(current);
        current = '';
      } else {
        current += `${current === '' ? 'M' : ' L'} ${pt.x} ${pt.y.toFixed(1)}`;
      }
    }
    if (current) segs.push(current);
    return segs;
  }, [chartPoints]);

  const focused: DSeriesPhysicalRecord =
    FIRST_SERIES_PHYSICAL_DATA[hoveredIdx] ?? FIRST_SERIES_PHYSICAL_DATA[0];

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Nearly all <InlineMath math={String.raw`d`} />-block elements are hard, lustrous,
          malleable, high-melting metals with high electrical and thermal conductivity. The secret
          is <strong>dual metallic bonding</strong>: in addition to outer <InlineMath math={String.raw`ns`} />{' '}
          valence electrons, inner <InlineMath math={String.raw`(n-1)d`} /> electrons participate in
          delocalized metallic bands—boosting lattice cohesion and enthalpy of atomization (
          <InlineMath math={String.raw`\text{M}(s)\to\text{M}(g)`} />), except at closed{' '}
          <InlineMath math={String.raw`d^{10}`} /> metals (<InlineMath math={String.raw`\text{Zn, Cd, Hg}`} />).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Why Mn &amp; Zn Dip in Melting Point / ΔaH</div>
            <p className="text-white/85">
              Notice the warning: <strong>unpaired <InlineMath math={String.raw`d`} /> electrons alone
              do NOT predict exact melting temperatures!</strong> Mn has 5 unpaired electrons yet melts
              far lower (<InlineMath math={String.raw`1519\text{ K}`} />) than V (<InlineMath math={String.raw`2183\text{ K}`} />)
              because tight <InlineMath math={String.raw`3d^5`} /> exchange localization weakens metallic
              delocalization and produces a complex crystal lattice. Meanwhile Zn (<InlineMath math={String.raw`693\text{ K}`} />)
              and liquid Hg lack unpaired <InlineMath math={String.raw`d`} /> cohesion altogether.
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">4d vs 5d Size Parity (Zr &amp; Hf Twin Effect)</div>
            <p className="text-white/85">
              Going from <InlineMath math={String.raw`3d\to 4d`} /> increases atomic radius sharply, yet{' '}
              <InlineMath math={String.raw`4d\to 5d`} /> stops growing (Zr <InlineMath math={String.raw`160\text{ pm}`} />{' '}
              vs Hf <InlineMath math={String.raw`159\text{ pm}`} />)! Inserting the poorly shielding{' '}
              <InlineMath math={String.raw`4f^{14}`} /> subshell pulls Period-6 <InlineMath math={String.raw`5d`} />{' '}
              shells inward—and packing much greater atomic mass into the same volume nearly doubles{' '}
              <InlineMath math={String.raw`5d`} /> density!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" />
            Interactive Laboratory 03
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Transition Metal Physical Property Explorer (3d Series &amp; 4d/5d Twins)
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PROPERTY_META) as PropertyKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPropKey(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                propKey === k
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {PROPERTY_META[k].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="lg:col-span-8 space-y-2">
            <div className="text-xs font-mono text-white/60">
              {meta.label} ({meta.unit}) vs Atomic Number (hover or click any element)
            </div>
            <svg viewBox="0 0 470 220" className="w-full">
              <line x1="36" y1="25" x2="36" y2="195" stroke="#475569" strokeWidth="1.2" />
              <line x1="36" y1="195" x2="455" y2="195" stroke="#475569" strokeWidth="1.2" />

              {pathSegments.map((d, i) => (
                <path key={i} d={d} fill="none" stroke={meta.color} strokeWidth="2.5" strokeLinecap="round" />
              ))}

              {chartPoints.map(({ row, idx, x, y, val }) => (
                <g
                  key={row.symbol}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                  className="cursor-pointer"
                >
                  <text
                    x={x}
                    y="211"
                    textAnchor="middle"
                    fill={hoveredIdx === idx ? '#fbbf24' : '#94a3b8'}
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {row.symbol}
                  </text>
                  {y !== null && val !== null ? (
                    <>
                      <circle
                        cx={x}
                        cy={y}
                        r={hoveredIdx === idx ? 6 : 4.2}
                        fill={hoveredIdx === idx ? '#fbbf24' : meta.color}
                        stroke="#060916"
                        strokeWidth="1.5"
                      />
                      {hoveredIdx === idx && (
                        <text
                          x={x}
                          y={Math.max(18, y - 10)}
                          textAnchor="middle"
                          fill="#fde68a"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="monospace"
                        >
                          {val}
                        </text>
                      )}
                    </>
                  ) : (
                    <text x={x} y="180" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
                      n/a
                    </text>
                  )}
                </g>
              ))}
            </svg>
            <p className="text-xs text-cyan-300">{meta.insight}</p>
          </div>

          <div className="lg:col-span-4 rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2 text-xs">
            <div className="text-base font-bold font-mono text-white">
              {focused.symbol} ({focused.name}, Z={focused.z})
            </div>
            <div className="space-y-1 font-mono text-white/80">
              <div className="flex justify-between"><span>ΔaH°:</span><span>{focused.atomizationKjMol} kJ/mol</span></div>
              <div className="flex justify-between"><span>Melting Pt:</span><span>{focused.meltingPointK} K</span></div>
              <div className="flex justify-between"><span>Density:</span><span>{focused.densityGCm3} g/cm³</span></div>
              <div className="flex justify-between"><span>Metallic r:</span><span>{focused.metallicRadiusPm} pm</span></div>
              <div className="flex justify-between"><span>M²⁺ r (CN6):</span><span>{focused.m2IonicRadiusPm ? `${focused.m2IonicRadiusPm} pm` : 'unavailable'}</span></div>
              <div className="flex justify-between"><span>IE₁ / IE₂:</span><span>{focused.ie1KjMol} / {focused.ie2KjMol}</span></div>
            </div>
            <p className="text-white/65 pt-2 border-t border-white/10">{focused.note}</p>
          </div>
        </div>

        {/* 4d/5d Twins */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {CONGENERS_4D_5D_COMPARE.map((pair) => (
            <div key={pair.label} className="rounded-xl bg-[#060916] border border-white/10 p-3.5 space-y-1">
              <div className="font-bold text-amber-300">{pair.label}</div>
              <div className="font-mono text-white">
                {pair.el4d} ({pair.r4dPm} pm) ≈ {pair.el5d} ({pair.r5dPm} pm)
              </div>
              <div className="font-mono text-cyan-300">{pair.ion4d} ≈ {pair.ion5d}</div>
              <p className="text-white/65">{pair.note}</p>
            </div>
          ))}
        </div>
      </section>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Dual ns + (n−1)d metallic bonding drives high melting points and atomization enthalpies with sharp dips at Mn and Zn; poor 4f shielding contracts Period-6 5d metals onto their 4d congeners (Zr ≈ Hf)."
      />
    </article>
  );
};
