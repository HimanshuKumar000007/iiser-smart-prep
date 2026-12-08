import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type VennMode =
  | 'union2'
  | 'intersect2'
  | 'diffAB'
  | 'complementA'
  | 'symdiff2'
  | 'disjoint'
  | 'subset'
  | 'union3'
  | 'intersect3'
  | 'onlyA3'
  | 'exact1'
  | 'exact2'
  | 'atleast2'
  | 'none3';

const VENN_OPTIONS: Array<{
  id: VennMode;
  label: string;
  latex: string;
  formula: string;
  kind: '2set' | '3set';
}> = [
  { id: 'union2', label: 'Union', latex: 'A \\cup B', formula: 'n(A) + n(B) - n(A \\cap B)', kind: '2set' },
  { id: 'intersect2', label: 'Intersection', latex: 'A \\cap B', formula: 'n(A) + n(B) - n(A \\cup B)', kind: '2set' },
  { id: 'diffAB', label: 'Difference', latex: 'A - B', formula: 'n(A) - n(A \\cap B)', kind: '2set' },
  { id: 'complementA', label: 'Complement', latex: 'A^c', formula: 'n(U) - n(A)', kind: '2set' },
  { id: 'symdiff2', label: 'Symmetric Diff', latex: 'A \\Delta B', formula: 'n(A) + n(B) - 2n(A \\cap B)', kind: '2set' },
  { id: 'disjoint', label: 'Disjoint Sets', latex: 'A \\cap B = \\emptyset', formula: 'n(A \\cup B) = n(A) + n(B)', kind: '2set' },
  { id: 'subset', label: 'Subset A ⊂ B', latex: 'A \\subset B', formula: 'n(A \\cup B) = n(B),\\; n(A \\cap B) = n(A)', kind: '2set' },
  { id: 'union3', label: '3-Set Union', latex: 'A \\cup B \\cup C', formula: '\\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)', kind: '3set' },
  { id: 'intersect3', label: 'All Three', latex: 'A \\cap B \\cap C', formula: '\\text{Innermost triple overlap } (R_7)', kind: '3set' },
  { id: 'onlyA3', label: 'Only A (3-set)', latex: 'A - (B \\cup C)', formula: 'n(A) - n(A \\cap B) - n(A \\cap C) + n(A \\cap B \\cap C)', kind: '3set' },
  { id: 'exact1', label: 'Exactly 1 Set', latex: '\\text{Only } A \\cup B \\cup C', formula: '\\sum n(A) - 2\\sum n(A \\cap B) + 3n(A \\cap B \\cap C)', kind: '3set' },
  { id: 'exact2', label: 'Exactly 2 Sets', latex: 'R_4 \\cup R_5 \\cup R_6', formula: '\\sum n(A \\cap B) - 3n(A \\cap B \\cap C)', kind: '3set' },
  { id: 'atleast2', label: 'At Least 2 Sets', latex: '(A\\cap B)\\cup(B\\cap C)\\cup(C\\cap A)', formula: '\\sum n(A \\cap B) - 2n(A \\cap B \\cap C)', kind: '3set' },
  { id: 'none3', label: 'None (Outside)', latex: '(A \\cup B \\cup C)^c', formula: 'n(U) - n(A \\cup B \\cup C)', kind: '3set' },
];

export const VennDiagramExplorer: React.FC = () => {
  const [selected, setSelected] = useState<VennMode>('union2');
  const active = VENN_OPTIONS.find((v) => v.id === selected) || VENN_OPTIONS[0];
  const uid = React.useId().replace(/:/g, '');

  // Innermost-to-outermost worked 3-set parameters
  const [triple, setTriple] = useState(5);
  const ab = 14, bc = 12, ca = 11;
  const totalA = 35, totalB = 32, totalC = 30;
  const onlyAB = ab - triple;
  const onlyBC = bc - triple;
  const onlyCA = ca - triple;
  const onlyA = totalA - onlyAB - onlyCA - triple;
  const onlyB = totalB - onlyAB - onlyBC - triple;
  const onlyC = totalC - onlyBC - onlyCA - triple;
  const union3Val = onlyA + onlyB + onlyC + onlyAB + onlyBC + onlyCA + triple;

  // Mask bit helper for 3-set regions (a, b, c booleans -> bitmask)
  const is3RegionActive = (a: boolean, b: boolean, c: boolean): boolean => {
    const count = Number(a) + Number(b) + Number(c);
    switch (selected) {
      case 'union3':
        return count >= 1;
      case 'intersect3':
        return count === 3;
      case 'onlyA3':
        return a && !b && !c;
      case 'exact1':
        return count === 1;
      case 'exact2':
        return count === 2;
      case 'atleast2':
        return count >= 2;
      case 'none3':
        return count === 0;
      default:
        return false;
    }
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="space-y-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
          Interactive Venn Diagram Explorer — Select an Operation to Highlight Regions
        </span>
        <div className="flex flex-wrap gap-1.5">
          {VENN_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelected(opt.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer ${
                selected === opt.id
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Interactive SVG Canvas */}
        <div className="lg:col-span-7 p-3 rounded-xl bg-[#03050d] border border-white/10">
          {active.kind === '2set' ? (
            <svg viewBox="0 0 320 185" role="img" aria-label={`Venn diagram for ${active.label}`} className="w-full max-h-52 mx-auto">
              <defs>
                <clipPath id={`cA-${uid}`}>
                  <circle cx={125} cy={95} r={52} />
                </clipPath>
                <clipPath id={`cB-${uid}`}>
                  <circle cx={195} cy={95} r={52} />
                </clipPath>
              </defs>

              {/* Universe box */}
              <rect
                x="10"
                y="10"
                width="300"
                height="165"
                rx="10"
                fill={selected === 'complementA' ? 'rgba(56,189,248,0.32)' : 'rgba(15,23,42,0.75)'}
                stroke="rgba(148,163,184,0.35)"
              />
              <text x="20" y="27" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">U</text>

              {selected === 'disjoint' ? (
                <>
                  <circle cx={96} cy={95} r={46} fill="rgba(245,158,11,0.22)" stroke="#f59e0b" strokeWidth="2" />
                  <circle cx={224} cy={95} r={46} fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2" />
                  <text x={96} y={99} textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="bold">A</text>
                  <text x={224} y={99} textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="bold">B</text>
                </>
              ) : selected === 'subset' ? (
                <>
                  <circle cx={160} cy={95} r={62} fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2" />
                  <circle cx={160} cy={100} r={34} fill="rgba(245,158,11,0.38)" stroke="#f59e0b" strokeWidth="2" />
                  <text x={160} y={104} textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="bold">A</text>
                  <text x={160} y={50} textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="bold">B</text>
                </>
              ) : (
                <>
                  {/* Base Circles */}
                  <circle
                    cx={125}
                    cy={95}
                    r={52}
                    fill={
                      selected === 'union2' || selected === 'diffAB' || selected === 'symdiff2'
                        ? 'rgba(245,158,11,0.38)'
                        : selected === 'complementA'
                        ? '#03050d'
                        : 'transparent'
                    }
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  <circle
                    cx={195}
                    cy={95}
                    r={52}
                    fill={
                      selected === 'union2' || selected === 'symdiff2'
                        ? 'rgba(245,158,11,0.38)'
                        : 'transparent'
                    }
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  {/* Intersection Cutouts/Fills */}
                  <g clipPath={`url(#cA-${uid})`}>
                    <circle
                      cx={195}
                      cy={95}
                      r={52}
                      fill={
                        selected === 'intersect2'
                          ? 'rgba(245,158,11,0.52)'
                          : selected === 'diffAB' || selected === 'symdiff2'
                          ? '#03050d'
                          : selected === 'complementA'
                          ? '#03050d'
                          : 'transparent'
                      }
                    />
                  </g>
                  {/* Re-stroke outlines cleanly */}
                  <circle cx={125} cy={95} r={52} fill="none" stroke="#f59e0b" strokeWidth="2" />
                  <circle cx={195} cy={95} r={52} fill="none" stroke="#38bdf8" strokeWidth="2" />
                  <text x="82" y="54" fill="#fde68a" fontSize="12" fontWeight="bold">A</text>
                  <text x="232" y="54" fill="#bae6fd" fontSize="12" fontWeight="bold">B</text>
                </>
              )}
            </svg>
          ) : (
            <svg viewBox="0 0 320 210" role="img" aria-label={`3-set Venn diagram for ${active.label}`} className="w-full max-h-56 mx-auto">
              <defs>
                {/* Circles: A(130, 82, 48), B(190, 82, 48), C(160, 132, 48) */}
                <mask id={`m-none-${uid}`}>
                  <rect x="0" y="0" width="320" height="210" fill="white" />
                  <circle cx="130" cy="82" r="48" fill="black" />
                  <circle cx="190" cy="82" r="48" fill="black" />
                  <circle cx="160" cy="132" r="48" fill="black" />
                </mask>
                {/* Exact 7 atomic region masks via SVG masks */}
                {[
                  { id: '100', a: true, b: false, c: false },
                  { id: '010', a: false, b: true, c: false },
                  { id: '001', a: false, b: false, c: true },
                  { id: '110', a: true, b: true, c: false },
                  { id: '011', a: false, b: true, c: true },
                  { id: '101', a: true, b: false, c: true },
                  { id: '111', a: true, b: true, c: true },
                ].map((r) => (
                  <mask key={r.id} id={`m-${r.id}-${uid}`}>
                    <rect x="0" y="0" width="320" height="210" fill="black" />
                    <g>
                      <circle cx="130" cy="82" r="48" fill={r.a ? 'white' : 'black'} />
                      {!r.a && (
                        <>
                          <circle cx="190" cy="82" r="48" fill={r.b ? 'white' : 'black'} />
                          {!r.b && <circle cx="160" cy="132" r="48" fill={r.c ? 'white' : 'black'} />}
                        </>
                      )}
                    </g>
                    {/* Carve out excluded circles */}
                    {!r.a && <circle cx="130" cy="82" r="48" fill="black" />}
                    {!r.b && <circle cx="190" cy="82" r="48" fill="black" />}
                    {!r.c && <circle cx="160" cy="132" r="48" fill="black" />}
                  </mask>
                ))}
              </defs>

              <rect x="10" y="8" width="300" height="194" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.35)" />
              <text x="20" y="25" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">U</text>

              {/* None outside */}
              {is3RegionActive(false, false, false) && (
                <rect x="10" y="8" width="300" height="194" rx="10" fill="rgba(56,189,248,0.28)" mask={`url(#m-none-${uid})`} />
              )}

              {/* Paint union first? No, draw each active atomic subset cleanly using intersection clipPaths! */}
              <g>
                {/* R1: Only A */}
                {is3RegionActive(true, false, false) && (
                  <g>
                    <mask id={`k100-${uid}`}>
                      <circle cx="130" cy="82" r="48" fill="white" />
                      <circle cx="190" cy="82" r="48" fill="black" />
                      <circle cx="160" cy="132" r="48" fill="black" />
                    </mask>
                    <circle cx="130" cy="82" r="48" fill="rgba(245,158,11,0.45)" mask={`url(#k100-${uid})`} />
                  </g>
                )}
                {/* R2: Only B */}
                {is3RegionActive(false, true, false) && (
                  <g>
                    <mask id={`k010-${uid}`}>
                      <circle cx="190" cy="82" r="48" fill="white" />
                      <circle cx="130" cy="82" r="48" fill="black" />
                      <circle cx="160" cy="132" r="48" fill="black" />
                    </mask>
                    <circle cx="190" cy="82" r="48" fill="rgba(245,158,11,0.45)" mask={`url(#k010-${uid})`} />
                  </g>
                )}
                {/* R3: Only C */}
                {is3RegionActive(false, false, true) && (
                  <g>
                    <mask id={`k001-${uid}`}>
                      <circle cx="160" cy="132" r="48" fill="white" />
                      <circle cx="130" cy="82" r="48" fill="black" />
                      <circle cx="190" cy="82" r="48" fill="black" />
                    </mask>
                    <circle cx="160" cy="132" r="48" fill="rgba(245,158,11,0.45)" mask={`url(#k001-${uid})`} />
                  </g>
                )}
                {/* R4: A & B only */}
                {is3RegionActive(true, true, false) && (
                  <g>
                    <clipPath id={`clipA4-${uid}`}><circle cx="130" cy="82" r="48" /></clipPath>
                    <mask id={`exclC4-${uid}`}>
                      <rect width="320" height="210" fill="white" />
                      <circle cx="160" cy="132" r="48" fill="black" />
                    </mask>
                    <circle cx="190" cy="82" r="48" fill="rgba(56,189,248,0.48)" clipPath={`url(#clipA4-${uid})`} mask={`url(#exclC4-${uid})`} />
                  </g>
                )}
                {/* R5: B & C only */}
                {is3RegionActive(false, true, true) && (
                  <g>
                    <clipPath id={`clipB5-${uid}`}><circle cx="190" cy="82" r="48" /></clipPath>
                    <mask id={`exclA5-${uid}`}>
                      <rect width="320" height="210" fill="white" />
                      <circle cx="130" cy="82" r="48" fill="black" />
                    </mask>
                    <circle cx="160" cy="132" r="48" fill="rgba(56,189,248,0.48)" clipPath={`url(#clipB5-${uid})`} mask={`url(#exclA5-${uid})`} />
                  </g>
                )}
                {/* R6: A & C only */}
                {is3RegionActive(true, false, true) && (
                  <g>
                    <clipPath id={`clipA6-${uid}`}><circle cx="130" cy="82" r="48" /></clipPath>
                    <mask id={`exclB6-${uid}`}>
                      <rect width="320" height="210" fill="white" />
                      <circle cx="190" cy="82" r="48" fill="black" />
                    </mask>
                    <circle cx="160" cy="132" r="48" fill="rgba(56,189,248,0.48)" clipPath={`url(#clipA6-${uid})`} mask={`url(#exclB6-${uid})`} />
                  </g>
                )}
                {/* R7: A & B & C */}
                {is3RegionActive(true, true, true) && (
                  <g>
                    <clipPath id={`clipAB7-${uid}`}>
                      <circle cx="130" cy="82" r="48" />
                    </clipPath>
                    <clipPath id={`clipB7-${uid}`}>
                      <circle cx="190" cy="82" r="48" />
                    </clipPath>
                    <g clipPath={`url(#clipAB7-${uid})`}>
                      <circle cx="160" cy="132" r="48" fill="rgba(16,185,129,0.62)" clipPath={`url(#clipB7-${uid})`} />
                    </g>
                  </g>
                )}
              </g>

              {/* Circle Outlines & Labels */}
              <circle cx="130" cy="82" r="48" fill="none" stroke="#f59e0b" strokeWidth="1.8" />
              <circle cx="190" cy="82" r="48" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
              <circle cx="160" cy="132" r="48" fill="none" stroke="#10b981" strokeWidth="1.8" />

              <text x="86" y="42" fill="#fde68a" fontSize="11.5" fontWeight="bold">A</text>
              <text x="228" y="42" fill="#bae6fd" fontSize="11.5" fontWeight="bold">B</text>
              <text x="160" y="192" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="bold">C</text>

              {/* Show live counts inside regions */}
              <g fill="#f8fafc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="bold" textAnchor="middle">
                <text x="108" y="74">{onlyA}</text>
                <text x="212" y="74">{onlyB}</text>
                <text x="160" y="156">{onlyC}</text>
                <text x="160" y="68">{onlyAB}</text>
                <text x="133" y="114">{onlyCA}</text>
                <text x="187" y="114">{onlyBC}</text>
                <text x="160" y="99" fill="#6ee7b7">{triple}</text>
              </g>
            </svg>
          )}
        </div>

        {/* Formula & Innermost-to-Outermost Cardinality Breakdown */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">
              Selected Expression
            </span>
            <div className="text-sm">
              <InlineMath math={active.latex} />
            </div>
            <div className="text-xs pt-1 border-t border-white/10">
              <InlineMath math={active.formula} />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-emerald-300 font-bold">
                Inside-Out Fill Simulator
              </span>
              <span className="font-mono text-white/75">
                n(A∩B∩C) = <strong className="text-emerald-300">{triple}</strong>
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={triple}
              onChange={(e) => setTriple(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="text-[11px] text-white/70 space-y-1 font-mono">
              <div>Fixed: n(A)=35, n(B)=32, n(C)=30</div>
              <div>Pairs: AB=14, BC=12, CA=11</div>
              <div className="text-cyan-300">Only A = 35 − ({onlyAB}+{onlyCA}+{triple}) = {onlyA}</div>
              <div className="text-amber-300">n(A ∪ B ∪ C) = {union3Val}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
