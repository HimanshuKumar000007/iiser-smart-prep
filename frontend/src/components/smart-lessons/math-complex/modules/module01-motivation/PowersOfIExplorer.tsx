import React, { useState, useEffect } from 'react';
import { RotateCw, Play, Pause, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function PowersOfIExplorer() {
  const [exponent, setExponent] = useState(13);
  const [isPlaying, setIsPlaying] = useState(false);
  const [negativeA, setNegativeA] = useState(16);

  // Auto-rotation player
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setExponent((prev) => (prev >= 24 ? 0 : prev + 1));
    }, 1200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Compute modulo 4 remainder
  // Note: in JS (-1 % 4) is -1, so handle negative integers properly
  const mod4 = ((exponent % 4) + 4) % 4;

  const valueMap: Record<number, { text: string; latex: string; angle: number; desc: string }> = {
    0: { text: '1', latex: '1', angle: 0, desc: 'Real positive unit (+1 on real axis)' },
    1: { text: 'i', latex: 'i', angle: 90, desc: 'Imaginary positive unit (+1 on imaginary axis)' },
    2: { text: '-1', latex: '-1', angle: 180, desc: 'Real negative unit (-1 on real axis)' },
    3: { text: '-i', latex: '-i', angle: 270, desc: 'Imaginary negative unit (-1 on imaginary axis)' }
  };

  const currentVal = valueMap[mod4];
  const quotient = Math.floor(exponent / 4);

  // Angle in radians for SVG needle
  const rad = (currentVal.angle * Math.PI) / 180;
  const needleX = 100 + 65 * Math.cos(rad - Math.PI / 2);
  const needleY = 100 + 65 * Math.sin(rad - Math.PI / 2);

  const sqrtA = Math.sqrt(negativeA);
  const isPerfectSquare = Number.isInteger(sqrtA);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 01
            </span>
            <span className="text-xs font-mono text-white/50">Powers of i &amp; Radicals</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Powers of i Rotation Cycle &amp; Imaginary Radicals
          </h3>
        </div>
        <button
          onClick={() => {
            setExponent(1);
            setIsPlaying(false);
            setNegativeA(16);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Visual Phasor Rotation on Complex Plane */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-[#060916]/80 border border-white/5">
          <div className="relative w-[210px] h-[210px]">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Axes */}
              <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              
              {/* Axis Labels */}
              <text x="185" y="104" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">Re</text>
              <text x="95" y="15" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">Im</text>

              {/* Unit Circle Orbit */}
              <circle cx="100" cy="100" r="65" fill="none" stroke="rgba(245,158,11,0.25)" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* The 4 Cardinal Nodes */}
              {/* 1 (Right) */}
              <circle cx="165" cy="100" r={mod4 === 0 ? 7 : 4} fill={mod4 === 0 ? '#F59E0B' : 'rgba(255,255,255,0.3)'} />
              <text x="172" y="115" fill={mod4 === 0 ? '#F59E0B' : 'rgba(255,255,255,0.5)'} fontSize="11" fontWeight="bold" fontFamily="monospace">1</text>

              {/* i (Top) */}
              <circle cx="100" cy="35" r={mod4 === 1 ? 7 : 4} fill={mod4 === 1 ? '#F59E0B' : 'rgba(255,255,255,0.3)'} />
              <text x="108" y="38" fill={mod4 === 1 ? '#F59E0B' : 'rgba(255,255,255,0.5)'} fontSize="11" fontWeight="bold" fontFamily="monospace">i</text>

              {/* -1 (Left) */}
              <circle cx="35" cy="100" r={mod4 === 2 ? 7 : 4} fill={mod4 === 2 ? '#F59E0B' : 'rgba(255,255,255,0.3)'} />
              <text x="18" y="115" fill={mod4 === 2 ? '#F59E0B' : 'rgba(255,255,255,0.5)'} fontSize="11" fontWeight="bold" fontFamily="monospace">-1</text>

              {/* -i (Bottom) */}
              <circle cx="100" cy="165" r={mod4 === 3 ? 7 : 4} fill={mod4 === 3 ? '#F59E0B' : 'rgba(255,255,255,0.3)'} />
              <text x="108" y="175" fill={mod4 === 3 ? '#F59E0B' : 'rgba(255,255,255,0.5)'} fontSize="11" fontWeight="bold" fontFamily="monospace">-i</text>

              {/* Phasor Needle from Origin */}
              <line x1="100" y1="100" x2={needleX} y2={needleY} stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx={needleX} cy={needleY} r="5" fill="#F59E0B" />
              <circle cx="100" cy="100" r="3" fill="#ffffff" />
            </svg>
          </div>

          <div className="mt-3 text-center">
            <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider block">Phasor Orientation</span>
            <span className="text-sm font-bold text-amber-300 font-mono">
              Angle: {mod4 * 90}° ({currentVal.text})
            </span>
            <p className="text-[11px] text-white/50 mt-0.5">{currentVal.desc}</p>
          </div>
        </div>

        {/* Right Column: Interactive Sliders & Live Mathematical Breakdown */}
        <div className="lg:col-span-7 space-y-4">
          {/* Exponent Controller */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-white/70 font-semibold flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5 text-amber-400" />
                <span>Integer Exponent: n = {exponent}</span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer ${
                    isPlaying ? 'bg-amber-500 text-black font-bold' : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isPlaying ? 'Pause' : 'Animate'}</span>
                </button>
              </div>
            </div>

            <input
              type="range"
              min="-8"
              max="40"
              value={exponent}
              onChange={(e) => {
                setExponent(parseInt(e.target.value, 10));
                setIsPlaying(false);
              }}
              className="w-full accent-amber-500 cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-mono text-white/40">
              <span>n = -8</span>
              <span>n = 0</span>
              <span>n = 16</span>
              <span>n = 40</span>
            </div>
          </div>

          {/* Mathematical Step-by-Step Derivation Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/50 uppercase">Modular Division:</span>
              <span className="text-amber-300 font-bold">
                {exponent} = 4 × ({quotient}) + {mod4}
              </span>
            </div>

            <div className="text-xs sm:text-[13px] text-white/80 space-y-1">
              <div>
                <span className="text-white/50">Exponent law: </span>
                <InlineMath math={`i^{<InlineMath math="{exponent}} = (i^4)^{" />{quotient}} \\times i^{<InlineMath math="{mod4}} = (1)^{" />{quotient}} \\times i^{${mod4}}`} />
              </div>
              <div>
                <span className="text-white/50">Reduced form: </span>
                <InlineMath math={`i^{<InlineMath math="{exponent}} = i^{" />{mod4}} = \\mathbf{${currentVal.latex}}`} />
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between">
              <span className="text-[11px] font-mono text-white/40">Result:</span>
              <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-base font-mono font-extrabold">
                i^{exponent} = {currentVal.text}
              </span>
            </div>
          </div>

          {/* Section 2 of Lab: Negative Radicand & Square Roots */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-white/70 font-semibold">
                Radical Solver: <InlineMath math={`\\sqrt{-${negativeA}}`} />
              </span>
              <span className="text-xs font-mono text-amber-300 font-bold">a = {negativeA}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setNegativeA(4)}
                className={`px-2 py-1 rounded text-[11px] font-mono ${negativeA === 4 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'}`}
              >
                a = 4
              </button>
              <button
                onClick={() => setNegativeA(9)}
                className={`px-2 py-1 rounded text-[11px] font-mono ${negativeA === 9 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'}`}
              >
                a = 9
              </button>
              <button
                onClick={() => setNegativeA(16)}
                className={`px-2 py-1 rounded text-[11px] font-mono ${negativeA === 16 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'}`}
              >
                a = 16
              </button>
              <button
                onClick={() => setNegativeA(25)}
                className={`px-2 py-1 rounded text-[11px] font-mono ${negativeA === 25 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'}`}
              >
                a = 25
              </button>
              <button
                onClick={() => setNegativeA(2)}
                className={`px-2 py-1 rounded text-[11px] font-mono ${negativeA === 2 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'}`}
              >
                a = 2 (Surd)
              </button>
            </div>

            <div className="text-xs font-mono text-white/80 bg-[#090D22] p-2.5 rounded-lg border border-white/5 space-y-1">
              <div>
                Principal Root: <InlineMath math={`\\sqrt{-${negativeA}} = i\\sqrt{${negativeA}} = ${isPerfectSquare ? `${sqrtA}i` : `i\\sqrt{${negativeA}}`}`} />
              </div>
              <div className="text-white/50 text-[11px]">
                Solutions of <InlineMath math={`z^2 = -${negativeA}`} />: <span className="text-emerald-400 font-bold"><InlineMath math={`z = \\pm ${isPerfectSquare ? `${sqrtA}i` : `i\\sqrt{${negativeA}}`}`} /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
