import React, { useState } from 'react';
import { RotateCw, RefreshCw } from 'lucide-react';
import { InlineMath } from '../../MathView';

export const CircularPermutationsVisual: React.FC = () => {
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [isNecklaceMode, setIsNecklaceMode] = useState<boolean>(false);

  const people = ['A', 'B', 'C', 'D'];
  const n = people.length;

  const handleRotate = () => {
    setRotationAngle((prev) => (prev + 90) % 360);
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Circular Rotational Equivalence Explorer
          </span>
          <span className="text-[11px] text-white/60">
            Why (n − 1)!? In a round table, shifting everyone 1 seat produces the SAME relative arrangement.
          </span>
        </div>

        <div className="flex gap-1.5">
          <button
            onClick={() => setIsNecklaceMode(false)}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              !isNecklaceMode ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            Seating Table ((n − 1)!)
          </button>
          <button
            onClick={() => setIsNecklaceMode(true)}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              isNecklaceMode ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            Necklace / Garland ((n − 1)! / 2)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Interactive Rotating Round Table SVG */}
        <div className="md:col-span-6 p-4 rounded-xl bg-[#03050d] border border-white/10 text-center space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-white/50 px-2">
            <span>Rotation: {rotationAngle}°</span>
            <button
              onClick={handleRotate}
              className="flex items-center gap-1 text-cyan-300 hover:text-white cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" /> Rotate 1 seat
            </button>
          </div>

          <svg viewBox="0 0 240 200" role="img" aria-label="Round table with 4 seated people" className="w-full max-h-48 mx-auto">
            {/* Table Circle */}
            <circle cx="120" cy="100" r="54" fill="#090D22" stroke="rgba(245,158,11,0.4)" strokeWidth="2" strokeDasharray="3 3" />
            <text x="120" y="104" textAnchor="middle" fill="#fde68a" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              Round Table
            </text>

            {/* 4 Seated People with CSS rotation */}
            <g style={{ transform: `rotate(${rotationAngle}deg)`, transformOrigin: '120px 100px', transition: 'transform 0.4s ease' }}>
              {/* Top: A */}
              <circle cx="120" cy="34" r="14" fill="#090D22" stroke="#f59e0b" strokeWidth="2" />
              <text x="120" y="38" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">A</text>

              {/* Right: B */}
              <circle cx="186" cy="100" r="14" fill="#090D22" stroke="#38bdf8" strokeWidth="2" />
              <text x="186" y="104" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">B</text>

              {/* Bottom: C */}
              <circle cx="120" cy="166" r="14" fill="#090D22" stroke="#10b981" strokeWidth="2" />
              <text x="120" y="170" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">C</text>

              {/* Left: D */}
              <circle cx="54" cy="100" r="14" fill="#090D22" stroke="#a855f7" strokeWidth="2" />
              <text x="54" y="104" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono">D</text>
            </g>
          </svg>
        </div>

        {/* Math & Equivalence Explanation */}
        <div className="md:col-span-6 space-y-3 text-xs">
          <div className="p-3.5 rounded-lg bg-[#090D22] border border-white/10 space-y-1.5 font-mono">
            <span className="text-[10px] uppercase text-amber-300 block">Derivation via Overcounting:</span>
            <div className="text-white text-sm">
              <InlineMath math={`\\text{Circular Ways} = \\frac{n!}{n} = (n - 1)! = (4 - 1)! = 3! = 6`} />
            </div>
            {isNecklaceMode && (
              <div className="text-cyan-300 pt-1 border-t border-white/10">
                <InlineMath math={`\\text{Necklace (Flip Invariant)} = \\frac{(n - 1)!}{2} = \\frac{6}{2} = 3`} />
              </div>
            )}
          </div>

          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-[10px] font-mono uppercase text-rose-300 font-bold block">
              Critical Trap — Numbered Seats
            </span>
            <p className="text-white/75 font-sans leading-relaxed">
              If the chairs around the table are <strong>numbered (1, 2, 3...)</strong>, positions become distinguishable! Rotational symmetry is broken, so total arrangements revert back to <InlineMath math="n!" />, NOT <InlineMath math="(n-1)!" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
