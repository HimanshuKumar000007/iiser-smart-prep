import React, { useState } from 'react';
import { RefreshCw, Play, ArrowRight, Layers, Split } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export const CompositionInverseExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'composition' | 'inverse'>('composition');

  // Composition states
  const [funcF, setFuncF] = useState<'2x' | 'x2' | 'x+3'>('2x');
  const [funcG, setFuncG] = useState<'x-1' | '3x' | 'x2'>('x-1');
  const [inputX, setInputX] = useState<number>(3);

  // Evaluate f(x)
  const evalF = (x: number): number => {
    switch (funcF) {
      case '2x': return 2 * x;
      case 'x2': return x * x;
      case 'x+3': return x + 3;
    }
  };

  // Evaluate g(x)
  const evalG = (x: number): number => {
    switch (funcG) {
      case 'x-1': return x - 1;
      case '3x': return 3 * x;
      case 'x2': return x * x;
    }
  };

  const g_of_x = evalG(inputX);
  const fog_x = evalF(g_of_x);

  const f_of_x = evalF(inputX);
  const gof_x = evalG(f_of_x);

  // Inverse states
  const [invFunc, setInvFunc] = useState<'linear' | 'rational' | 'cubic'>('linear');
  const [testA, setTestA] = useState<number>(2);

  // Inverse definitions
  const getInvData = () => {
    switch (invFunc) {
      case 'linear':
        return {
          fName: 'f(x) = 2x + 3',
          fLatex: 'f(x) = 2x + 3',
          invLatex: 'f^{-1}(x) = \\frac{x - 3}{2}',
          fVal: 2 * testA + 3,
          invVal: (testA - 3) / 2,
          fPoints: [-2, -1, 0, 1, 2, 3].map((x) => ({ x, y: 2 * x + 3 })),
          invPoints: [-1, 1, 3, 5, 7, 9].map((x) => ({ x, y: (x - 3) / 2 })),
        };
      case 'rational':
        return {
          fName: 'f(x) = (2x + 1)/(x - 1)',
          fLatex: 'f(x) = \\frac{2x + 1}{x - 1}',
          invLatex: 'f^{-1}(x) = \\frac{x + 1}{x - 2}',
          fVal: testA !== 1 ? (2 * testA + 1) / (testA - 1) : NaN,
          invVal: testA !== 2 ? (testA + 1) / (testA - 2) : NaN,
          fPoints: [-3, -1, 0, 2, 3, 4].map((x) => ({ x, y: (2 * x + 1) / (x - 1) })),
          invPoints: [-1, 0, 1, 3, 4, 5].map((x) => ({ x, y: (x + 1) / (x - 2) })),
        };
      case 'cubic':
        return {
          fName: 'f(x) = x³',
          fLatex: 'f(x) = x^3',
          invLatex: 'f^{-1}(x) = \\sqrt[3]{x}',
          fVal: Math.pow(testA, 3),
          invVal: Math.cbrt(testA),
          fPoints: [-2, -1.5, -1, 0, 1, 1.5, 2].map((x) => ({ x, y: Math.pow(x, 3) })),
          invPoints: [-8, -3.375, -1, 0, 1, 3.375, 8].map((x) => ({ x, y: Math.cbrt(x) })),
        };
    }
  };

  const invData = getInvData();

  // Graph coordinate mapping for range -6 to +6 (center 120, 120, scale 16 px per unit)
  const toSvgX = (x: number) => 120 + x * 16;
  const toSvgY = (y: number) => 120 - y * 16;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 09 • Function Composition &amp; Inverse Explorer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Simulate step-by-step composition pipelines (f ∘ g)(x) vs (g ∘ f)(x), and explore reflection across the diagonal line y = x for inverse functions.
          </p>
        </div>

        <div className="flex bg-[#060814] p-1 rounded-xl border border-white/10 self-start sm:self-auto text-xs font-heading">
          <button
            onClick={() => setActiveTab('composition')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
              activeTab === 'composition' ? 'bg-cyan-500 text-black shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            Composition Pipeline
          </button>
          <button
            onClick={() => setActiveTab('inverse')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
              activeTab === 'inverse' ? 'bg-amber-500 text-black shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            Inverse &amp; Reflection
          </button>
        </div>
      </div>

      {activeTab === 'composition' ? (
        <div className="space-y-5">
          {/* Function Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#060814] border border-white/5 text-xs">
            <div className="space-y-1.5">
              <span className="text-cyan-300 font-bold block">Outer Function f(x)</span>
              <div className="flex gap-1.5">
                {[
                  { id: '2x', label: '2x' },
                  { id: 'x2', label: 'x²' },
                  { id: 'x+3', label: 'x + 3' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFuncF(f.id as any)}
                    className={`px-2.5 py-1 rounded font-mono font-bold transition-all cursor-pointer ${
                      funcF === f.id
                        ? 'bg-cyan-500 text-black shadow'
                        : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-amber-300 font-bold block">Inner Function g(x)</span>
              <div className="flex gap-1.5">
                {[
                  { id: 'x-1', label: 'x - 1' },
                  { id: '3x', label: '3x' },
                  { id: 'x2', label: 'x²' },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setFuncG(g.id as any)}
                    className={`px-2.5 py-1 rounded font-mono font-bold transition-all cursor-pointer ${
                      funcG === g.id
                        ? 'bg-amber-500 text-black shadow'
                        : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-white/70">
                <span>Input x</span>
                <span className="text-white font-mono font-bold">{inputX}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                value={inputX}
                onChange={(e) => setInputX(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          </div>

          {/* Animated Pipeline Displays */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Pipeline (f ∘ g)(x) */}
            <div className="p-4 rounded-xl bg-[#04060E] border border-cyan-500/30 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-cyan-300 font-bold font-mono">
                  (f ∘ g)({inputX}) = f(g({inputX}))
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  g first, then f
                </span>
              </div>

              {/* Pipeline blocks */}
              <div className="flex items-center justify-between gap-2 text-xs font-mono py-2">
                <div className="p-2.5 rounded-lg bg-[#060A18] border border-white/10 text-center flex-1">
                  <span className="text-[10px] text-white/40 block">Input x</span>
                  <strong className="text-white text-sm">{inputX}</strong>
                </div>

                <ArrowRight className="w-4 h-4 text-white/30 shrink-0" />

                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-center flex-1">
                  <span className="text-[10px] text-amber-300 block">Step 1: g(x)</span>
                  <strong className="text-amber-200 text-sm">{g_of_x}</strong>
                </div>

                <ArrowRight className="w-4 h-4 text-white/30 shrink-0" />

                <div className="p-2.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-center flex-1">
                  <span className="text-[10px] text-cyan-300 block">Step 2: f(g(x))</span>
                  <strong className="text-cyan-200 text-base">{fog_x}</strong>
                </div>
              </div>
            </div>

            {/* Pipeline (g ∘ f)(x) */}
            <div className="p-4 rounded-xl bg-[#04060E] border border-amber-500/30 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-300 font-bold font-mono">
                  (g ∘ f)({inputX}) = g(f({inputX}))
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  f first, then g
                </span>
              </div>

              {/* Pipeline blocks */}
              <div className="flex items-center justify-between gap-2 text-xs font-mono py-2">
                <div className="p-2.5 rounded-lg bg-[#060A18] border border-white/10 text-center flex-1">
                  <span className="text-[10px] text-white/40 block">Input x</span>
                  <strong className="text-white text-sm">{inputX}</strong>
                </div>

                <ArrowRight className="w-4 h-4 text-white/30 shrink-0" />

                <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-center flex-1">
                  <span className="text-[10px] text-cyan-300 block">Step 1: f(x)</span>
                  <strong className="text-cyan-200 text-sm">{f_of_x}</strong>
                </div>

                <ArrowRight className="w-4 h-4 text-white/30 shrink-0" />

                <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-center flex-1">
                  <span className="text-[10px] text-amber-300 block">Step 2: g(f(x))</span>
                  <strong className="text-amber-200 text-base">{gof_x}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Commutativity Verdict */}
          <div className={`p-3.5 rounded-xl border text-xs font-mono flex items-center justify-between ${
            fog_x === gof_x
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}>
            <span>
              (f ∘ g)({inputX}) = {fog_x} &nbsp;vs&nbsp; (g ∘ f)({inputX}) = {gof_x}
            </span>
            <span className="font-bold font-sans">
              {fog_x === gof_x ? 'COINCIDENT EQUAL' : 'f ∘ g ≠ g ∘ f (NON-COMMUTATIVE)'}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Invertible Presets */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'linear', label: 'Linear: 2x + 3' },
              { id: 'rational', label: 'Rational: (2x+1)/(x-1)' },
              { id: 'cubic', label: 'Cubic: x³' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setInvFunc(item.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  invFunc === item.id
                    ? 'bg-amber-500 text-black shadow'
                    : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Coordinate Graph showing Reflection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            {/* SVG Reflection Graph */}
            <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 flex flex-col items-center justify-center space-y-2">
              <svg viewBox="0 0 240 240" className="w-full max-w-[230px]">
                {/* Axes */}
                <line x1="10" y1="120" x2="230" y2="120" stroke="#334155" strokeWidth="1.5" />
                <line x1="120" y1="10" x2="120" y2="230" stroke="#334155" strokeWidth="1.5" />

                {/* Diagonal Symmetry Line y = x */}
                <line x1="20" y1="220" x2="220" y2="20" stroke="#64748b" strokeWidth="1" strokeDasharray="3,3" />
                <text x="200" y="25" fill="#64748b" fontSize="9" fontFamily="monospace">y = x</text>

                {/* Function f(x) curve/line */}
                {invFunc === 'linear' && (
                  <line x1={toSvgX(-3.5)} y1={toSvgY(2 * -3.5 + 3)} x2={toSvgX(1.5)} y2={toSvgY(2 * 1.5 + 3)} stroke="#38bdf8" strokeWidth="2" />
                )}
                {/* Inverse f^-1(x) curve/line */}
                {invFunc === 'linear' && (
                  <line x1={toSvgX(-4)} y1={toSvgY((-4 - 3) / 2)} x2={toSvgX(6)} y2={toSvgY((6 - 3) / 2)} stroke="#f59e0b" strokeWidth="2" />
                )}

                {/* Points probe */}
                {!isNaN(invData.fVal) && Math.abs(invData.fVal) <= 6 && (
                  <circle cx={toSvgX(testA)} cy={toSvgY(invData.fVal)} r="4" fill="#38bdf8" />
                )}
                {!isNaN(invData.fVal) && Math.abs(invData.fVal) <= 6 && (
                  <circle cx={toSvgX(invData.fVal)} cy={toSvgY(testA)} r="4" fill="#f59e0b" />
                )}
              </svg>

              <div className="flex gap-4 text-[11px] font-mono">
                <span className="text-cyan-400 font-bold">• y = f(x)</span>
                <span className="text-white/40">• y = x (Mirror line)</span>
                <span className="text-amber-400 font-bold">• y = f⁻¹(x)</span>
              </div>
            </div>

            {/* Formula & Symmetry Verification */}
            <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-3">
              <div>
                <span className="text-[10px] uppercase font-mono text-cyan-400 font-bold block">
                  Original Function
                </span>
                <div className="font-mono text-cyan-300 text-sm font-bold">
                  <InlineMath math={invData.fLatex} />
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-amber-400 font-bold block">
                  Calculated Inverse Function
                </span>
                <div className="font-mono text-amber-300 text-sm font-bold">
                  <InlineMath math={invData.invLatex} />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#04060E] border border-white/5 space-y-1 text-xs font-mono">
                <span className="text-white/40 block text-[10px] uppercase">Geometric Mirror Property</span>
                <div className="text-white/80">
                  Point on f: <strong className="text-cyan-300">({testA}, {invData.fVal.toFixed(1)})</strong>
                </div>
                <div className="text-white/80">
                  Point on f⁻¹: <strong className="text-amber-300">({invData.fVal.toFixed(1)}, {testA})</strong>
                </div>
              </div>

              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-300">
                Identity check: f⁻¹(f(x)) = x for all inputs x.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
