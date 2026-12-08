import React, { useState } from 'react';
import { Check, RefreshCw, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export const VennProofExplorer: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'demorgan' | 'three_set'>('demorgan');
  const [selectedLaw, setSelectedLaw] = useState<'law1' | 'law2'>('law1');

  // 3-set calculator inputs
  const [nA, setNA] = useState(50);
  const [nB, setNB] = useState(45);
  const [nC, setNC] = useState(40);
  const [nAB, setNAB] = useState(20);
  const [nBC, setNBC] = useState(15);
  const [nCA, setNCA] = useState(18);
  const [nABC, setNABC] = useState(8);

  // Computed values
  const nUnion = nA + nB + nC - nAB - nBC - nCA + nABC;
  const nExactlyOne = (nA - nAB - nCA + nABC) + (nB - nAB - nBC + nABC) + (nC - nBC - nCA + nABC);
  const nExactlyTwo = (nAB - nABC) + (nBC - nABC) + (nCA - nABC);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 04 • Venn Diagram Identity Proof &amp; 3-Set Calculator
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Verify De Morgan's laws with side-by-side independent region shading, and solve 3-set inclusion-exclusion problems dynamically.
          </p>
        </div>

        <div className="flex bg-[#060814] p-1 rounded-xl border border-white/10 self-start sm:self-auto text-xs font-heading">
          <button
            onClick={() => setActiveMode('demorgan')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
              activeMode === 'demorgan' ? 'bg-cyan-500 text-black shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            De Morgan's Laws
          </button>
          <button
            onClick={() => setActiveMode('three_set')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
              activeMode === 'three_set' ? 'bg-amber-500 text-black shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            3-Set Inclusion-Exclusion
          </button>
        </div>
      </div>

      {activeMode === 'demorgan' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedLaw('law1')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedLaw === 'law1'
                  ? 'bg-amber-500 text-black shadow'
                  : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              Law 1: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ
            </button>
            <button
              onClick={() => setSelectedLaw('law2')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedLaw === 'law2'
                  ? 'bg-cyan-500 text-black shadow'
                  : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              Law 2: (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* LHS SVG */}
            <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 space-y-2 text-center">
              <span className="text-xs font-mono uppercase text-amber-300 font-bold block">
                Left-Hand Side (LHS)
              </span>
              <div className="text-xs font-mono text-white/80 py-1">
                {selectedLaw === 'law1' ? '(A ∪ B)ᶜ : Complement of Union' : '(A ∩ B)ᶜ : Complement of Intersection'}
              </div>

              <svg viewBox="0 0 240 140" className="w-full max-h-36 mx-auto">
                {/* U background */}
                <rect x="5" y="5" width="230" height="130" rx="8" fill={selectedLaw === 'law1' ? '#38bdf8' : '#38bdf8'} fillOpacity={selectedLaw === 'law1' ? '0.35' : '0.35'} stroke="#475569" strokeWidth="1" />
                
                {/* Circle A and B cutouts / fills */}
                {selectedLaw === 'law1' ? (
                  <>
                    <circle cx="85" cy="70" r="45" fill="#04060E" stroke="#f59e0b" strokeWidth="1.5" />
                    <circle cx="155" cy="70" r="45" fill="#04060E" stroke="#38bdf8" strokeWidth="1.5" />
                  </>
                ) : (
                  <>
                    <circle cx="85" cy="70" r="45" fill="#38bdf8" fillOpacity="0.35" stroke="#f59e0b" strokeWidth="1.5" />
                    <circle cx="155" cy="70" r="45" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.5" />
                    {/* Cut out the intersection */}
                    <g clipPath="url(#dm_lhs_clipA)">
                      <circle cx="155" cy="70" r="45" fill="#04060E" stroke="#ffffff" strokeWidth="1" />
                    </g>
                    <defs>
                      <clipPath id="dm_lhs_clipA">
                        <circle cx="85" cy="70" r="45" />
                      </clipPath>
                    </defs>
                  </>
                )}

                <text x="60" y="40" fill="#f59e0b" fontSize="10" fontFamily="sans-serif" fontWeight="bold">A</text>
                <text x="175" y="40" fill="#38bdf8" fontSize="10" fontFamily="sans-serif" fontWeight="bold">B</text>
                <text x="15" y="20" fill="#94a3b8" fontSize="9" fontFamily="monospace">U</text>
              </svg>
              <p className="text-[11px] text-white/60">
                {selectedLaw === 'law1'
                  ? 'Shades everything outside the union of circles A and B.'
                  : 'Shades everything outside the tiny intersection of A and B.'}
              </p>
            </div>

            {/* RHS SVG */}
            <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 space-y-2 text-center">
              <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
                Right-Hand Side (RHS)
              </span>
              <div className="text-xs font-mono text-white/80 py-1">
                {selectedLaw === 'law1' ? 'Aᶜ ∩ Bᶜ : Intersection of Complements' : 'Aᶜ ∪ Bᶜ : Union of Complements'}
              </div>

              <svg viewBox="0 0 240 140" className="w-full max-h-36 mx-auto">
                {/* U background */}
                <rect x="5" y="5" width="230" height="130" rx="8" fill="#38bdf8" fillOpacity="0.35" stroke="#475569" strokeWidth="1" />
                
                {selectedLaw === 'law1' ? (
                  <>
                    <circle cx="85" cy="70" r="45" fill="#04060E" stroke="#f59e0b" strokeWidth="1.5" />
                    <circle cx="155" cy="70" r="45" fill="#04060E" stroke="#38bdf8" strokeWidth="1.5" />
                  </>
                ) : (
                  <>
                    <circle cx="85" cy="70" r="45" fill="#38bdf8" fillOpacity="0.35" stroke="#f59e0b" strokeWidth="1.5" />
                    <circle cx="155" cy="70" r="45" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.5" />
                    <g clipPath="url(#dm_rhs_clipA)">
                      <circle cx="155" cy="70" r="45" fill="#04060E" stroke="#ffffff" strokeWidth="1" />
                    </g>
                    <defs>
                      <clipPath id="dm_rhs_clipA">
                        <circle cx="85" cy="70" r="45" />
                      </clipPath>
                    </defs>
                  </>
                )}

                <text x="60" y="40" fill="#f59e0b" fontSize="10" fontFamily="sans-serif" fontWeight="bold">A</text>
                <text x="175" y="40" fill="#38bdf8" fontSize="10" fontFamily="sans-serif" fontWeight="bold">B</text>
                <text x="15" y="20" fill="#94a3b8" fontSize="9" fontFamily="monospace">U</text>
              </svg>
              <p className="text-[11px] text-white/60">
                Notice the shaded region is pixel-for-pixel identical to the LHS. Hence LHS = RHS!
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0 text-emerald-400 stroke-[3]" />
            <span>
              <strong>Visual Verification:</strong> Both geometric masks cover the exact same area, validating De Morgan's Law for all arbitrary sets.
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-xs text-white/70">
            Adjust the 3-set survey values below to see the 7 internal partition regions and overall union cardinality calculated dynamically:
          </div>

          {/* Sliders Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-[#060814] border border-white/5 text-xs">
            <div>
              <span className="text-white/60 block">|A| = {nA}</span>
              <input type="range" min="30" max="80" value={nA} onChange={(e) => setNA(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <span className="text-white/60 block">|B| = {nB}</span>
              <input type="range" min="30" max="80" value={nB} onChange={(e) => setNB(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <span className="text-white/60 block">|C| = {nC}</span>
              <input type="range" min="30" max="80" value={nC} onChange={(e) => setNC(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <span className="text-amber-300 font-bold block">|A ∩ B ∩ C| = {nABC}</span>
              <input type="range" min="2" max="15" value={nABC} onChange={(e) => setNABC(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <span className="text-white/60 block">|A ∩ B| = {nAB}</span>
              <input type="range" min={nABC} max="30" value={nAB} onChange={(e) => setNAB(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <span className="text-white/60 block">|B ∩ C| = {nBC}</span>
              <input type="range" min={nABC} max="30" value={nBC} onChange={(e) => setNBC(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <span className="text-white/60 block">|C ∩ A| = {nCA}</span>
              <input type="range" min={nABC} max="30" value={nCA} onChange={(e) => setNCA(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          </div>

          {/* Results Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-[#060814] border border-cyan-500/30 space-y-1">
              <span className="text-cyan-400 font-bold block uppercase text-[10.5px]">Total Union |A ∪ B ∪ C|</span>
              <span className="text-xl font-bold text-white">{nUnion}</span>
              <span className="text-[11px] text-white/50 block">Formula result</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#060814] border border-amber-500/30 space-y-1">
              <span className="text-amber-400 font-bold block uppercase text-[10.5px]">Belonging to Exactly One</span>
              <span className="text-xl font-bold text-white">{nExactlyOne}</span>
              <span className="text-[11px] text-white/50 block">Pure A + pure B + pure C</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#060814] border border-emerald-500/30 space-y-1">
              <span className="text-emerald-400 font-bold block uppercase text-[10.5px]">Belonging to Exactly Two</span>
              <span className="text-xl font-bold text-white">{nExactlyTwo}</span>
              <span className="text-[11px] text-white/50 block">Pairwise intersections minus 3-way</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#04060E] border border-white/5 font-mono text-xs text-white/70">
            |A ∪ B ∪ C| = {nA} + {nB} + {nC} - ({nAB} + {nBC} + {nCA}) + {nABC} = <strong className="text-cyan-300">{nUnion}</strong>
          </div>
        </div>
      )}
    </div>
  );
};
