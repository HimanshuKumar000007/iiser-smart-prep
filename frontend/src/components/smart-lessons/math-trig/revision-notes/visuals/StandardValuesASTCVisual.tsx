import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type QuadrantKey = 'QI' | 'QII' | 'QIII' | 'QIV';

interface QuadrantInfo {
  name: string;
  range: string;
  mnemonic: string;
  positive: string[];
  negative: string[];
  signs: { sin: string; cos: string; tan: string; csc: string; sec: string; cot: string };
  refFormula: string;
}

const QUADRANTS: Record<QuadrantKey, QuadrantInfo> = {
  QI: {
    name: 'Quadrant I (0° to 90°)',
    range: '0 < \\theta < \\frac{\\pi}{2}',
    mnemonic: 'A — All Positive',
    positive: ['\\sin', '\\cos', '\\tan', '\\csc', '\\sec', '\\cot'],
    negative: [],
    signs: { sin: '+', cos: '+', tan: '+', csc: '+', sec: '+', cot: '+' },
    refFormula: '\\theta_{\\text{ref}} = \\theta',
  },
  QII: {
    name: 'Quadrant II (90° to 180°)',
    range: '\\frac{\\pi}{2} < \\theta < \\pi',
    mnemonic: 'S — Sine & Cosec Positive',
    positive: ['\\sin', '\\csc'],
    negative: ['\\cos', '\\tan', '\\sec', '\\cot'],
    signs: { sin: '+', cos: '−', tan: '−', csc: '+', sec: '−', cot: '−' },
    refFormula: '\\theta_{\\text{ref}} = 180^\\circ - \\theta = \\pi - \\theta',
  },
  QIII: {
    name: 'Quadrant III (180° to 270°)',
    range: '\\pi < \\theta < \\frac{3\\pi}{2}',
    mnemonic: 'T — Tangent & Cotangent Positive',
    positive: ['\\tan', '\\cot'],
    negative: ['\\sin', '\\cos', '\\csc', '\\sec'],
    signs: { sin: '−', cos: '−', tan: '+', csc: '−', sec: '−', cot: '+' },
    refFormula: '\\theta_{\\text{ref}} = \\theta - 180^\\circ = \\theta - \\pi',
  },
  QIV: {
    name: 'Quadrant IV (270° to 360°)',
    range: '\\frac{3\\pi}{2} < \\theta < 2\\pi',
    mnemonic: 'C — Cosine & Secant Positive',
    positive: ['\\cos', '\\sec'],
    negative: ['\\sin', '\\tan', '\\csc', '\\cot'],
    signs: { sin: '−', cos: '+', tan: '−', csc: '−', sec: '+', cot: '−' },
    refFormula: '\\theta_{\\text{ref}} = 360^\\circ - \\theta = 2\\pi - \\theta',
  },
};

export const StandardValuesASTCVisual: React.FC = () => {
  const [selectedQuad, setSelectedQuad] = useState<QuadrantKey>('QI');
  const [showPattern, setShowPattern] = useState<boolean>(true);
  const [evenOddTab, setEvenOddTab] = useState<boolean>(false);

  const quad = QUADRANTS[selectedQuad];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            ASTC & Symmetry Diagnostic
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Quadrant Signs, Reference Angles & Even/Odd Symmetries
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setEvenOddTab(false)}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
              !evenOddTab ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            ASTC Signs
          </button>
          <button
            onClick={() => setEvenOddTab(true)}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
              evenOddTab ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Even/Odd Symmetry
          </button>
        </div>
      </div>

      {!evenOddTab ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Interactive ASTC Wheel */}
          <div className="md:col-span-6 flex justify-center bg-[#090D22] p-4 rounded-xl border border-white/10">
            <svg viewBox="0 0 280 280" className="w-full max-w-[260px] h-auto select-none">
              {/* Coordinate Axes */}
              <line x1="20" y1="140" x2="260" y2="140" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" />
              <line x1="140" y1="20" x2="140" y2="260" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" />

              {/* Quadrant II: Silver (top-left) */}
              <rect
                x="25"
                y="25"
                width="110"
                height="110"
                rx="8"
                fill={selectedQuad === 'QII' ? '#F59E0B' : '#1E1B4B'}
                fillOpacity={selectedQuad === 'QII' ? 0.35 : 0.4}
                stroke={selectedQuad === 'QII' ? '#F59E0B' : '#6366F1'}
                strokeWidth={selectedQuad === 'QII' ? 2.5 : 1}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedQuad('QII')}
              />
              <text x="80" y="65" fill="#E0E7FF" fontSize="18" fontWeight="bold" textAnchor="middle" pointerEvents="none">
                S
              </text>
              <text x="80" y="85" fill="#A5B4FC" fontSize="10" fontFamily="monospace" textAnchor="middle" pointerEvents="none">
                Sin & Csc (+)
              </text>
              <text x="80" y="105" fill="#ffffff" fillOpacity="0.5" fontSize="9" textAnchor="middle" pointerEvents="none">
                QII (90°-180°)
              </text>

              {/* Quadrant I: All (top-right) */}
              <rect
                x="145"
                y="25"
                width="110"
                height="110"
                rx="8"
                fill={selectedQuad === 'QI' ? '#F59E0B' : '#064E3B'}
                fillOpacity={selectedQuad === 'QI' ? 0.35 : 0.4}
                stroke={selectedQuad === 'QI' ? '#F59E0B' : '#10B981'}
                strokeWidth={selectedQuad === 'QI' ? 2.5 : 1}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedQuad('QI')}
              />
              <text x="200" y="65" fill="#D1FAE5" fontSize="18" fontWeight="bold" textAnchor="middle" pointerEvents="none">
                A
              </text>
              <text x="200" y="85" fill="#6EE7B7" fontSize="10" fontFamily="monospace" textAnchor="middle" pointerEvents="none">
                ALL Positive (+)
              </text>
              <text x="200" y="105" fill="#ffffff" fillOpacity="0.5" fontSize="9" textAnchor="middle" pointerEvents="none">
                QI (0°-90°)
              </text>

              {/* Quadrant III: Tea (bottom-left) */}
              <rect
                x="25"
                y="145"
                width="110"
                height="110"
                rx="8"
                fill={selectedQuad === 'QIII' ? '#F59E0B' : '#701A75'}
                fillOpacity={selectedQuad === 'QIII' ? 0.35 : 0.4}
                stroke={selectedQuad === 'QIII' ? '#F59E0B' : '#D946EF'}
                strokeWidth={selectedQuad === 'QIII' ? 2.5 : 1}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedQuad('QIII')}
              />
              <text x="80" y="185" fill="#FDF4FF" fontSize="18" fontWeight="bold" textAnchor="middle" pointerEvents="none">
                T
              </text>
              <text x="80" y="205" fill="#F0ABFC" fontSize="10" fontFamily="monospace" textAnchor="middle" pointerEvents="none">
                Tan & Cot (+)
              </text>
              <text x="80" y="225" fill="#ffffff" fillOpacity="0.5" fontSize="9" textAnchor="middle" pointerEvents="none">
                QIII (180°-270°)
              </text>

              {/* Quadrant IV: Cups (bottom-right) */}
              <rect
                x="145"
                y="145"
                width="110"
                height="110"
                rx="8"
                fill={selectedQuad === 'QIV' ? '#F59E0B' : '#164E63'}
                fillOpacity={selectedQuad === 'QIV' ? 0.35 : 0.4}
                stroke={selectedQuad === 'QIV' ? '#F59E0B' : '#06B6D4'}
                strokeWidth={selectedQuad === 'QIV' ? 2.5 : 1}
                className="cursor-pointer transition-all"
                onClick={() => setSelectedQuad('QIV')}
              />
              <text x="200" y="185" fill="#ECFEFF" fontSize="18" fontWeight="bold" textAnchor="middle" pointerEvents="none">
                C
              </text>
              <text x="200" y="205" fill="#67E8F9" fontSize="10" fontFamily="monospace" textAnchor="middle" pointerEvents="none">
                Cos & Sec (+)
              </text>
              <text x="200" y="225" fill="#ffffff" fillOpacity="0.5" fontSize="9" textAnchor="middle" pointerEvents="none">
                QIV (270°-360°)
              </text>
            </svg>
          </div>

          {/* Selected Quadrant Diagnostics */}
          <div className="md:col-span-6 space-y-3">
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-400">{quad.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">
                  <InlineMath math={quad.range} />
                </span>
              </div>
              <p className="text-xs text-white/80 font-mono font-semibold text-emerald-400">
                Rule: {quad.mnemonic}
              </p>
              <div className="text-xs font-mono text-white/70">
                <span className="text-white/50 block text-[10.5px]">Reference Angle Reduction:</span>
                <span className="text-cyan-300 font-bold">
                  <InlineMath math={quad.refFormula} />
                </span>
              </div>
            </div>

            {/* Signs Grid */}
            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
              <div className={`p-2 rounded-lg border text-center ${quad.signs.sin === '+' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                <span className="text-[10px] text-white/50 block">sin θ</span>
                <span className="text-base font-bold">{quad.signs.sin}</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${quad.signs.cos === '+' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                <span className="text-[10px] text-white/50 block">cos θ</span>
                <span className="text-base font-bold">{quad.signs.cos}</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${quad.signs.tan === '+' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                <span className="text-[10px] text-white/50 block">tan θ</span>
                <span className="text-base font-bold">{quad.signs.tan}</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${quad.signs.csc === '+' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                <span className="text-[10px] text-white/50 block">cosec θ</span>
                <span className="text-base font-bold">{quad.signs.csc}</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${quad.signs.sec === '+' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                <span className="text-[10px] text-white/50 block">sec θ</span>
                <span className="text-base font-bold">{quad.signs.sec}</span>
              </div>
              <div className={`p-2 rounded-lg border text-center ${quad.signs.cot === '+' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                <span className="text-[10px] text-white/50 block">cot θ</span>
                <span className="text-base font-bold">{quad.signs.cot}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Even / Odd Symmetry Card */
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 text-xs font-mono">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
              <span className="text-emerald-400 font-bold block text-sm">Even Functions (Symmetric across y-axis)</span>
              <p className="text-white/70 text-[11px]">
                Negative angle absorbed: <InlineMath math="f(-x) = f(x)" />
              </p>
              <div className="space-y-1 pt-1 text-white">
                <div>• <InlineMath math="\cos(-x) = \cos x" /></div>
                <div>• <InlineMath math="\sec(-x) = \sec x" /></div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-1.5">
              <span className="text-amber-400 font-bold block text-sm">Odd Functions (Symmetric about origin)</span>
              <p className="text-white/70 text-[11px]">
                Negative angle expelled: <InlineMath math="f(-x) = -f(x)" />
              </p>
              <div className="space-y-1 pt-1 text-white">
                <div>• <InlineMath math="\sin(-x) = -\sin x" /></div>
                <div>• <InlineMath math="\tan(-x) = -\tan x" /></div>
                <div>• <InlineMath math="\csc(-x) = -\csc x" /></div>
                <div>• <InlineMath math="\cot(-x) = -\cot x" /></div>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-white/60">
            *Periodicity note: <InlineMath math="\sin(x + 2\pi) = \sin x" /> and <InlineMath math="\cos(x + 2\pi) = \cos x" /> (Period <InlineMath math="2\pi" />), whereas <InlineMath math="\tan(x + \pi) = \tan x" /> and <InlineMath math="\cot(x + \pi) = \cot x" /> (Period <InlineMath math="\pi" />).
          </p>
        </div>
      )}

      {/* Radical Construction Shortcut */}
      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-xs font-mono">
        <span className="text-amber-400 font-bold block text-[11px]">
          Smart Memory Shortcut: The Square Root of n over 2 Pattern
        </span>
        <div className="overflow-x-auto">
          <div className="flex items-center gap-3 text-white/80 py-1">
            <span><InlineMath math="\sin 0^\circ = \frac{\sqrt{0}}{2} = 0" /></span>
            <span>→</span>
            <span><InlineMath math="\sin 30^\circ = \frac{\sqrt{1}}{2} = \frac{1}{2}" /></span>
            <span>→</span>
            <span><InlineMath math="\sin 45^\circ = \frac{\sqrt{2}}{2} = \frac{1}{\sqrt{2}}" /></span>
            <span>→</span>
            <span><InlineMath math="\sin 60^\circ = \frac{\sqrt{3}}{2}" /></span>
            <span>→</span>
            <span><InlineMath math="\sin 90^\circ = \frac{\sqrt{4}}{2} = 1" /></span>
          </div>
        </div>
      </div>
    </div>
  );
};
