import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, Sparkles, Binary } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

interface PolynomialPreset {
  id: string;
  name: string;
  expression: string;
  degree: number;
  roots: { value: string; multiplicity: number; x: number; y: number; isReal: boolean }[];
  factorization: string;
  isRealCoeff: boolean;
}

export function PolynomialRootsExplorer() {
  const presets: PolynomialPreset[] = [
    {
      id: 'z2-4',
      name: 'z² - 4 = 0 (Two Real Roots)',
      expression: 'z^2 - 4 = 0',
      degree: 2,
      roots: [
        { value: '2', multiplicity: 1, x: 2, y: 0, isReal: true },
        { value: '-2', multiplicity: 1, x: -2, y: 0, isReal: true }
      ],
      factorization: '(z - 2)(z + 2) = 0',
      isRealCoeff: true
    },
    {
      id: 'z2+4',
      name: 'z² + 4 = 0 (Conjugate Complex Roots)',
      expression: 'z^2 + 4 = 0',
      degree: 2,
      roots: [
        { value: '2i', multiplicity: 1, x: 0, y: 2, isReal: false },
        { value: '-2i', multiplicity: 1, x: 0, y: -2, isReal: false }
      ],
      factorization: '(z - 2i)(z + 2i) = 0',
      isRealCoeff: true
    },
    {
      id: 'z-2_cubed',
      name: '(z - 2)³ = 0 (Repeated Root, Multiplicity 3)',
      expression: '(z - 2)^3 = 0',
      degree: 3,
      roots: [
        { value: '2', multiplicity: 3, x: 2, y: 0, isReal: true }
      ],
      factorization: '(z - 2)^3 = 0',
      isRealCoeff: true
    },
    {
      id: 'z3-1',
      name: 'z³ - 1 = 0 (Cube Roots of Unity)',
      expression: 'z^3 - 1 = 0',
      degree: 3,
      roots: [
        { value: '1', multiplicity: 1, x: 1, y: 0, isReal: true },
        { value: '-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i', multiplicity: 1, x: -0.5, y: 0.866, isReal: false },
        { value: '-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i', multiplicity: 1, x: -0.5, y: -0.866, isReal: false }
      ],
      factorization: '(z - 1)(z^2 + z + 1) = (z - 1)(z - \\omega)(z - \\omega^2) = 0',
      isRealCoeff: true
    },
    {
      id: 'z-1_z2+1',
      name: '(z - 1)(z² + 1) = 0 (1 Real + 2 Complex Roots)',
      expression: 'z^3 - z^2 + z - 1 = 0',
      degree: 3,
      roots: [
        { value: '1', multiplicity: 1, x: 1, y: 0, isReal: true },
        { value: 'i', multiplicity: 1, x: 0, y: 1, isReal: false },
        { value: '-i', multiplicity: 1, x: 0, y: -1, isReal: false }
      ],
      factorization: '(z - 1)(z - i)(z + i) = 0',
      isRealCoeff: true
    }
  ];

  const [activePreset, setActivePreset] = useState<PolynomialPreset>(presets[1]);

  // SVG parameters
  const size = 220;
  const center = size / 2;
  const scale = 35; // 1 unit = 35px

  const toPxX = (val: number) => center + val * scale;
  const toPxY = (val: number) => center - val * scale;

  const totalRootsCount = activePreset.roots.reduce((acc, r) => acc + r.multiplicity, 0);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 07
            </span>
            <span className="text-xs font-mono text-white/50">Fundamental Theorem of Algebra</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Polynomial Roots, Multiplicity &amp; Argand Plane Symmetry
          </h3>
        </div>
      </div>

      {/* Presets row */}
      <div className="flex flex-wrap items-center gap-2">
        {presets.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePreset(p)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              activePreset.id === p.id
                ? 'bg-amber-500 text-black font-bold shadow-md'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Canvas showing roots on Argand Plane */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-3 rounded-xl bg-[#060916]/90 border border-white/5">
          <div className="relative w-[210px] h-[210px]">
            <svg viewBox={`0 0 <InlineMath math="{size} " />{size}`} className="w-full h-full select-none">
              {/* Axes */}
              <line x1={10} y1={center} x2={size - 10} y2={center} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
              <line x1={center} y1={10} x2={center} y2={size - 10} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

              <text x={size - 18} y={center - 5} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">Re</text>
              <text x={center + 5} y={15} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">Im</text>

              {/* Roots plotted on plane */}
              {activePreset.roots.map((r, idx) => {
                const rx = toPxX(r.x);
                const ry = toPxY(r.y);
                return (
                  <React.Fragment key={idx}>
                    <circle
                      cx={rx}
                      cy={ry}
                      r={r.multiplicity > 1 ? 8 : 6}
                      fill={r.isReal ? '#10B981' : '#F59E0B'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    {r.multiplicity > 1 && (
                      <circle
                        cx={rx}
                        cy={ry}
                        r={12}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="1.5"
                        strokeDasharray="2 2"
                      />
                    )}
                  </React.Fragment>
                );
              })}

              {/* Origin */}
              <circle cx={center} cy={center} r="2.5" fill="#ffffff" />
            </svg>
          </div>

          <div className="mt-2 text-center text-xs font-mono">
            <span className="text-amber-300 font-bold block">
              Degree n = {activePreset.degree} → Total Roots = {totalRootsCount}
            </span>
          </div>
        </div>

        {/* Right Column: Mathematical Breakdown */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-white/40">Polynomial:</span>
              <span className="text-amber-400 font-bold">{activePreset.expression}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Polynomial Degree:</span>
              <span className="text-white font-bold">n = {activePreset.degree}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Factorized Form:</span>
              <span className="text-cyan-300">{activePreset.factorization}</span>
            </div>
          </div>

          {/* Roots List */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-white/50 uppercase tracking-wider block">
              Roots Breakdown with Multiplicity:
            </span>
            <div className="space-y-1.5">
              {activePreset.roots.map((r, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#090D22] border border-white/5 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${r.isReal ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                    <span className="text-white font-bold">
                      <InlineMath math={`z_{<InlineMath math="{idx + 1}} = " />{r.value}`} />
                    </span>
                  </div>
                  <span className="text-amber-300 font-semibold">
                    Multiplicity: {r.multiplicity} {r.isReal ? '(Real Root)' : '(Complex Root)'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200">
            <span className="font-bold text-emerald-300">FTA Verification: </span>
            A degree {activePreset.degree} polynomial has exactly {activePreset.degree} roots counted with multiplicity. Non-real roots pair up as complex conjugates!
          </div>
        </div>
      </div>
    </div>
  );
}
