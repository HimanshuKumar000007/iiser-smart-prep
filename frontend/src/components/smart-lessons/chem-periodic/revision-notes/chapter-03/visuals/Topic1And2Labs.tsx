import React, { useMemo, useState } from 'react';
import { Scale, Cpu, Hash } from 'lucide-react';
import {
  DOBEREINER_TRIADS,
  ELEMENT_BY_Z,
  MENDELEEV_ANOMALOUS_PAIRS,
  MENDELEEV_PREDICTIONS,
  generateIupacSystematicName,
} from '../../../periodicityEngine';
import { BlockMath } from '../../../../shared/chem-revision/ChemMathView';
import { useCh3LabStyles } from './labTheme';

// ============================================================================
// 1. DOBEREINER TRIAD & MENDELEEV PREDICTIONS TESTER
// ============================================================================
export const TriadMendeleevTester: React.FC = () => {
  const st = useCh3LabStyles();
  const [tab, setTab] = useState<'triads' | 'mendeleev'>('triads');
  const [m1, setM1] = useState(7);
  const [m2, setM2] = useState(23);
  const [m3, setM3] = useState(39);

  const predictedMid = (m1 + m3) / 2;
  const diff = Math.abs(predictedMid - m2);
  const passesTriad = diff <= 2.0 && ((m1 < m2 && m2 < m3) || (m3 < m2 && m2 < m1));

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 01 · Early Classification &amp; Mendeleev
          </span>
          <h4 className="text-base font-bold font-heading">Döbereiner Triad &amp; Mendeleev Predictor</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setTab('triads')}
            className={`min-h-[34px] px-2.5 rounded-lg border cursor-pointer ${
              tab === 'triads' ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral
            }`}
          >
            Triad Arithmetic
          </button>
          <button
            type="button"
            onClick={() => setTab('mendeleev')}
            className={`min-h-[34px] px-2.5 rounded-lg border cursor-pointer ${
              tab === 'mendeleev' ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral
            }`}
          >
            Eka-Gaps &amp; Pairs
          </button>
        </div>
      </div>

      {tab === 'triads' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-sm">
          <div className={`lg:col-span-6 order-1 p-3.5 space-y-3 ${st.inset}`}>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="opacity-75 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-amber-400" />
                Arithmetic Mean Verification
              </span>
              <span
                className={`px-2 py-0.5 rounded font-bold ${
                  passesTriad ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                }`}
              >
                {passesTriad ? 'Valid Triad Match' : 'Deviates from Triad Rule'}
              </span>
            </div>
            <BlockMath
              math={`\\overline{A} = \\frac{${m1.toFixed(1)} + ${m3.toFixed(1)}}{2} = ${predictedMid.toFixed(2)} \\;\\text{u} \\quad (\\text{actual mid} = ${m2.toFixed(1)} \\;\\text{u},\\; |\\Delta| = ${diff.toFixed(2)} \\;\\text{u})`}
              bare
            />
            <p className="text-xs opacity-80 leading-relaxed">
              Notice how non-triad families like <strong>(F 19, Cl 35.5, Br 80)</strong> fail ((19+80)/2 = 49.5 ≠ 35.5) and transition triads <strong>(Fe 55.8, Co 58.9, Ni 58.7)</strong> have nearly identical masses rather than equal gaps.
            </p>
          </div>

          <div className="lg:col-span-6 order-2 space-y-2.5">
            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
              {DOBEREINER_TRIADS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setM1(t.elements[0].approxMass);
                    setM2(t.elements[1].approxMass);
                    setM3(t.elements[2].approxMass);
                  }}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${st.btnNeutral}`}
                >
                  {t.elements.map((e) => e.symbol).join('–')}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setM1(19);
                  setM2(35.5);
                  setM3(80);
                }}
                className={`px-2.5 py-1 rounded-lg cursor-pointer text-rose-400 ${st.btnNeutral}`}
              >
                F–Cl–Br (Fails)
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
              <label className="space-y-1">
                <span className="opacity-75">Element 1 (u)</span>
                <input type="number" step="0.5" value={m1} onChange={(e) => setM1(Number(e.target.value) || 0)} className={st.input} />
              </label>
              <label className="space-y-1">
                <span className="opacity-75">Middle (u)</span>
                <input type="number" step="0.5" value={m2} onChange={(e) => setM2(Number(e.target.value) || 0)} className={st.input} />
              </label>
              <label className="space-y-1">
                <span className="opacity-75">Element 3 (u)</span>
                <input type="number" step="0.5" value={m3} onChange={(e) => setM3(Number(e.target.value) || 0)} className={st.input} />
              </label>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className={`p-3 space-y-2 ${st.inset}`}>
            <div className="font-mono font-bold text-amber-400 uppercase">Mendeleev Verified Predictions</div>
            {MENDELEEV_PREDICTIONS.map((mp) => (
              <div key={mp.symbol} className="flex items-center justify-between border-b border-white/10 pb-1.5 last:border-0">
                <span className="font-semibold">{mp.historicalName}</span>
                <span className="font-mono text-emerald-400 font-bold">
                  → {mp.discoveredElement} ({mp.symbol}, Z={mp.z})
                </span>
              </div>
            ))}
          </div>
          <div className={`p-3 space-y-2 ${st.inset}`}>
            <div className="font-mono font-bold text-rose-400 uppercase">Anomalous Weight Pairs Fixed by Z</div>
            {MENDELEEV_ANOMALOUS_PAIRS.map((ap) => (
              <div key={ap.pair} className="space-y-0.5 border-b border-white/10 pb-1.5 last:border-0">
                <div className="font-mono font-bold text-cyan-400">
                  {ap.pair}: {ap.first.symbol} ({ap.first.mass} u, Z={ap.first.z}) → {ap.second.symbol} ({ap.second.mass} u, Z={ap.second.z})
                </div>
                <p className="opacity-80 leading-snug">{ap.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. MOSELEY X-RAY LAW EXPLORER
// ============================================================================
export const MoseleyLawExplorer: React.FC = () => {
  const st = useCh3LabStyles();
  const [z, setZ] = useState(27); // Co default (anomalous pair with Ni 28)

  const kAlphaRel = Math.max(1, z - 1); // sqrt(nu) ~ C*(Z - 1) for K_alpha
  const el = ELEMENT_BY_Z[z];

  const samplePairs = [
    { label: 'Ar (18) vs K (19)', z1: 18, z2: 19 },
    { label: 'Co (27) vs Ni (28)', z1: 27, z2: 28 },
    { label: 'Te (52) vs I (53)', z1: 52, z2: 53 },
  ];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 02 · Modern Periodic Law Basis
          </span>
          <h4 className="text-base font-bold font-heading">Moseley X-Ray Frequency (√ν vs Z) Explorer</h4>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-400 font-bold">
          Z = {z} · {el?.symbol} ({el?.name})
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-sm">
        <div className="lg:col-span-6 order-1">
          <svg viewBox="0 0 320 175" className="w-full h-auto block rounded-xl border border-white/10" role="img" aria-label="Moseley K-alpha square-root frequency straight line with highlighted element Z">
            <rect x="0" y="0" width="320" height="175" fill={st.svgBg} />
            <line x1="38" y1="145" x2="298" y2="145" stroke={st.textMuted} strokeWidth="1.4" />
            <line x1="38" y1="16" x2="38" y2="145" stroke={st.textMuted} strokeWidth="1.4" />
            <line x1="42" y1="142" x2="294" y2="20" stroke="#22d3ee" strokeWidth="2.5" />
            {(() => {
              const frac = (z - 10) / 50;
              const cx = Math.max(42, Math.min(294, 42 + frac * 252));
              const cy = 142 - ((cx - 42) / 252) * 122;
              return (
                <g>
                  <line x1={cx} y1={cy} x2={cx} y2={145} stroke="#fbbf24" strokeDasharray="3 2" />
                  <circle cx={cx} cy={cy} r="5.5" fill="#fbbf24" />
                  <text x={Math.min(240, Math.max(50, cx + 8))} y={Math.max(28, cy - 8)} fontSize="10" fontWeight="bold" fill="#fbbf24">
                    {el?.symbol} (Z={z})
                  </text>
                </g>
              );
            })()}
            <text x="168" y="164" textAnchor="middle" fontSize="10" fill={st.textMuted}>Atomic Number Z (10 → 60)</text>
            <text x="16" y="82" textAnchor="middle" transform="rotate(-90 16 82)" fontSize="10" fill={st.textMuted}>√ν ∝ (Z − b)</text>
          </svg>
        </div>

        <div className="lg:col-span-6 order-2 space-y-2.5 text-xs font-mono">
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Inspect Atomic Number Z ({z})</span>
              <span className="text-cyan-400 font-bold">Relative √ν ∝ {kAlphaRel}</span>
            </div>
            <input type="range" min={11} max={56} step={1} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {samplePairs.map((sp) => (
              <React.Fragment key={sp.label}>
                <button type="button" onClick={() => setZ(sp.z1)} className={`px-2 py-1 rounded-lg cursor-pointer ${st.btnNeutral}`}>
                  {ELEMENT_BY_Z[sp.z1].symbol} ({sp.z1})
                </button>
                <button type="button" onClick={() => setZ(sp.z2)} className={`px-2 py-1 rounded-lg cursor-pointer ${st.btnNeutral}`}>
                  {ELEMENT_BY_Z[sp.z2].symbol} ({sp.z2})
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className={`p-3 space-y-1 ${st.inset}`}>
            <div>Atomic Weight Aᵣ: <strong className="text-amber-400">{el?.atomicWeight ?? `[${el?.massNumberFallback}]`} u</strong></div>
            <div>Modern Position: <strong className="text-emerald-400">Period {el?.period}, Group {el?.group ?? 'f-strip'}</strong></div>
            <div className="opacity-80">Even when Aᵣ decreases slightly (Ar→K, Co→Ni, Te→I), Moseley X-ray √ν rises strictly linearly with proton number Z!</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. IUPAC SYSTEMATIC NOMENCLATURE GENERATOR (Z = 101..118+)
// ============================================================================
export const IupacSuperheavyNamer: React.FC = () => {
  const st = useCh3LabStyles();
  const [z, setZ] = useState(113);

  const res = useMemo(() => generateIupacSystematicName(z), [z]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 03 · Superheavy Elements (Z ≥ 101)
          </span>
          <h4 className="text-base font-bold font-heading">IUPAC Systematic Nomenclature Translator</h4>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 font-bold">
          Z = {z}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-sm">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2.5 ${st.inset}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono opacity-70 uppercase">Systematic IUPAC Name</div>
              <div className="text-xl font-extrabold text-cyan-400">{res.systematicName}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-mono opacity-70 uppercase">Temp Symbol</div>
              <div className="text-xl font-mono font-extrabold text-amber-400">{res.systematicSymbol}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            <Hash className="w-3.5 h-3.5 text-amber-400" />
            <span>Roots:</span>
            {res.parts?.map((rt, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 font-bold">
                {String(z)[i]} = {rt}
              </span>
            ))}
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30">+ ium</span>
          </div>

          {res.elisionApplied && res.elisionApplied.length > 0 && (
            <div className="text-xs font-mono text-rose-400">
              Elision Rule: {res.elisionApplied.join(' · ')}
            </div>
          )}

          {res.officialElement ? (
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono">
              Official IUPAC Name: <strong className="text-emerald-400">{res.officialElement.name} ({res.officialElement.symbol})</strong> · Group {res.officialElement.group ?? 'Actinoid'}, Period {res.officialElement.period}
            </div>
          ) : (
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-400">
              Hypothetical Period 8 Element — Not yet officially synthesized/named.
            </div>
          )}
        </div>

        <div className="lg:col-span-6 order-2 space-y-2.5 text-xs font-mono">
          <div className="flex justify-between">
            <span>Select Z (101 → 120)</span>
            <span className="font-bold text-emerald-400">Z = {z}</span>
          </div>
          <input type="range" min={101} max={120} step={1} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-emerald-400" />
          <div className="flex flex-wrap gap-1.5">
            {[102, 104, 109, 112, 113, 117, 118, 119, 120].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setZ(v)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  z === v ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
                }`}
              >
                Z={v}
              </button>
            ))}
          </div>
          <p className="opacity-80 leading-relaxed flex items-start gap-1.5">
            <Cpu className="w-4 h-4 shrink-0 text-cyan-400 mt-0.5" />
            <span>Memorize double-letter elisions: <strong>bi+ium → bium</strong> (102, 112), <strong>tri+ium → trium</strong> (103, 113), and <strong>enn+nil → ennil</strong> (e.g., 190).</span>
          </p>
        </div>
      </div>
    </div>
  );
};
