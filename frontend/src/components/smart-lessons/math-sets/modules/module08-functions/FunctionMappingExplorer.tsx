import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { InlineMath } from '../../MathView';

export const FunctionMappingExplorer: React.FC = () => {
  const setA = [1, 2, 3, 4];
  const setB = ['p', 'q', 'r', 's'];

  // Mapping from each element in A to element in B (or null if unmapped, or multiple for invalid)
  const [mapping, setMapping] = useState<Record<number, string | null>>({
    1: 'p',
    2: 'q',
    3: 'r',
    4: 's',
  });

  const [hasDoubleMapping, setHasDoubleMapping] = useState<boolean>(false);

  // Presets
  const applyPreset = (preset: string) => {
    setHasDoubleMapping(false);
    if (preset === 'bijective') {
      setMapping({ 1: 'p', 2: 'q', 3: 'r', 4: 's' });
    } else if (preset === 'injective_into') {
      // 4 mapped to q, p unused
      setMapping({ 1: 'q', 2: 'r', 3: 's', 4: null });
    } else if (preset === 'many_one_onto') {
      // 1->p, 2->p, 3->q, 4->r (s unused)
      setMapping({ 1: 'p', 2: 'p', 3: 'q', 4: 'r' });
    } else if (preset === 'constant') {
      setMapping({ 1: 'p', 2: 'p', 3: 'p', 4: 'p' });
    } else if (preset === 'invalid_unmapped') {
      setMapping({ 1: 'p', 2: 'q', 3: null, 4: 'r' });
    } else if (preset === 'invalid_multivalued') {
      setMapping({ 1: 'p', 2: 'q', 3: 'r', 4: 's' });
      setHasDoubleMapping(true);
    }
  };

  const handleSetTarget = (a: number, b: string) => {
    setHasDoubleMapping(false);
    setMapping((prev) => ({ ...prev, [a]: b }));
  };

  // Evaluation
  const unmapped = setA.filter((a) => mapping[a] === null);
  const isValidFunction = unmapped.length === 0 && !hasDoubleMapping;

  // Compute Range
  const mappedTargets = setA
    .map((a) => mapping[a])
    .filter((b): b is string => b !== null);
  const rangeSet = Array.from(new Set(mappedTargets));

  // Injective check: each target in B mapped at most once
  const counts: Record<string, number> = {};
  mappedTargets.forEach((t) => {
    counts[t] = (counts[t] || 0) + 1;
  });
  const isInjective = isValidFunction && Object.values(counts).every((c) => c <= 1);

  // Surjective check: range == codomain (all 4 elements of B hit)
  const isSurjective = isValidFunction && rangeSet.length === setB.length;

  const isBijective = isInjective && isSurjective;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 08 • Function Mapping &amp; Classification Explorer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Construct mapping arrows between Set A and Set B, test valid function rules, and dynamically evaluate Injective (One-One), Surjective (Onto), and Bijective classifications.
          </p>
        </div>

        <button
          onClick={() => applyPreset('bijective')}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Reset Bijection
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-white/50 uppercase block">Mapping Presets</label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bijective', label: 'Bijective (1-1 & Onto)' },
            { id: 'many_one_onto', label: 'Many-to-One' },
            { id: 'constant', label: 'Constant Function' },
            { id: 'invalid_unmapped', label: 'Invalid: Unmapped Input' },
            { id: 'invalid_multivalued', label: 'Invalid: Multi-Valued Output' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => applyPreset(item.id)}
              className="px-3 py-1.5 rounded-xl text-xs font-heading bg-[#060814] text-white/80 hover:text-white border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Arrow Mapping Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Arrow Diagram */}
        <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 flex flex-col items-center justify-center space-y-2">
          <svg viewBox="0 0 320 200" className="w-full max-w-[300px]">
            {/* Domain Ellipse A */}
            <ellipse cx="60" cy="100" rx="35" ry="85" fill="#0E1528" stroke="#f59e0b" strokeWidth="2" />
            <text x="60" y="30" fill="#f59e0b" fontSize="12" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
              Domain A
            </text>

            {/* Codomain Ellipse B */}
            <ellipse cx="260" cy="100" rx="35" ry="85" fill="#0E1528" stroke="#38bdf8" strokeWidth="2" />
            <text x="260" y="30" fill="#38bdf8" fontSize="12" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
              Codomain B
            </text>

            {/* Elements of A */}
            {setA.map((a, idx) => {
              const y = 55 + idx * 30;
              return (
                <g key={a}>
                  <circle cx="60" cy={y} r="8" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="1" />
                  <text x="60" y={y + 3.5} fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                    {a}
                  </text>
                </g>
              );
            })}

            {/* Elements of B */}
            {setB.map((b, idx) => {
              const y = 55 + idx * 30;
              const isHit = rangeSet.includes(b);
              return (
                <g key={b}>
                  <circle
                    cx="260"
                    cy={y}
                    r="8"
                    fill={isHit ? '#22d3ee' : '#1e293b'}
                    fillOpacity={isHit ? '0.3' : '0.5'}
                    stroke={isHit ? '#22d3ee' : '#475569'}
                    strokeWidth="1.5"
                  />
                  <text x="260" y={y + 3.5} fill={isHit ? '#ffffff' : '#94a3b8'} fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                    {b}
                  </text>
                </g>
              );
            })}

            {/* Mapping Arrows */}
            {setA.map((a, idx) => {
              const target = mapping[a];
              if (!target) return null;
              const y1 = 55 + idx * 30;
              const targetIdx = setB.indexOf(target);
              if (targetIdx === -1) return null;
              const y2 = 55 + targetIdx * 30;
              return (
                <line
                  key={`arrow-${a}`}
                  x1="70"
                  y1={y1}
                  x2="250"
                  y2={y2}
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Second arrow if multi-valued invalid demo */}
            {hasDoubleMapping && (
              <line x1="70" y1="55" x2="250" y2="85" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3,3" />
            )}
          </svg>

          <span className="text-[11px] text-white/40 font-mono">
            Range = {`{ ${rangeSet.join(', ')} }`} ({rangeSet.length} of {setB.length} Codomain elements)
          </span>
        </div>

        {/* Target Selector Table */}
        <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-3">
          <span className="text-xs font-mono uppercase text-cyan-400 font-bold block">
            Arrow Assignment Editor
          </span>

          <div className="space-y-2">
            {setA.map((a) => (
              <div key={a} className="flex items-center justify-between p-2 rounded-lg bg-[#04060E] border border-white/5 text-xs font-mono">
                <span className="text-amber-300 font-bold">Input {a} &rarr;</span>
                <div className="flex gap-1">
                  {setB.map((b) => (
                    <button
                      key={b}
                      onClick={() => handleSetTarget(a, b)}
                      className={`w-7 h-6 rounded text-xs font-bold transition-all cursor-pointer ${
                        mapping[a] === b && !hasDoubleMapping
                          ? 'bg-cyan-500 text-black shadow'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                  <button
                    onClick={() => setMapping((prev) => ({ ...prev, [a]: null }))}
                    className={`px-1.5 h-6 rounded text-[10px] transition-all cursor-pointer ${
                      mapping[a] === null
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'text-white/30 hover:text-rose-400'
                    }`}
                  >
                    Unmap
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Classification Diagnostics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* Valid Function */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isValidFunction ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
          <span className="font-heading font-bold text-white block">Function Status</span>
          <span className={`font-mono text-xs font-bold ${isValidFunction ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isValidFunction ? 'VALID FUNCTION' : 'NOT A FUNCTION'}
          </span>
          <p className="text-[11px] text-white/70">
            {isValidFunction
              ? 'Every element of Domain A has exactly one image.'
              : hasDoubleMapping
              ? 'Input 1 maps to multiple outputs!'
              : `Input ${unmapped.join(', ')} has no mapped image!`}
          </p>
        </div>

        {/* One-One / Injective */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isInjective ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'}`}>
          <span className="font-heading font-bold text-white block">One-to-One (Injective)</span>
          <span className={`font-mono text-xs font-bold ${isInjective ? 'text-emerald-400' : 'text-white/40'}`}>
            {isInjective ? 'YES (Injective)' : 'NO (Many-to-One)'}
          </span>
          <p className="text-[11px] text-white/70">
            {isInjective
              ? 'Distinct inputs map to distinct outputs.'
              : 'At least two distinct inputs share the same output.'}
          </p>
        </div>

        {/* Onto / Surjective */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isSurjective ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'}`}>
          <span className="font-heading font-bold text-white block">Onto (Surjective)</span>
          <span className={`font-mono text-xs font-bold ${isSurjective ? 'text-emerald-400' : 'text-white/40'}`}>
            {isSurjective ? 'YES (Surjective)' : 'NO (Into)'}
          </span>
          <p className="text-[11px] text-white/70">
            {isSurjective
              ? 'Range = Codomain (no leftover elements in B).'
              : 'Some elements in Codomain B have no preimage.'}
          </p>
        </div>

        {/* Bijective */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isBijective ? 'bg-amber-500/15 border-amber-500/40' : 'bg-white/5 border-white/10'}`}>
          <span className="font-heading font-bold text-white block">Bijective (Invertible)</span>
          <span className={`font-mono text-xs font-bold ${isBijective ? 'text-amber-300' : 'text-white/40'}`}>
            {isBijective ? 'YES (Bijective)' : 'NO (Non-Invertible)'}
          </span>
          <p className="text-[11px] text-white/70">
            {isBijective
              ? 'Both One-One and Onto. Inverse function exists!'
              : 'Cannot be inverted without domain/codomain restriction.'}
          </p>
        </div>
      </div>
    </div>
  );
};
