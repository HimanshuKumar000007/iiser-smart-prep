import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const DoubleHalfAngleVisual: React.FC = () => {
  const [deg, setDeg] = useState<number>(30);
  const [subTab, setSubTab] = useState<'double' | 'triple' | 'half' | 'weierstrass'>('double');

  const rad = (deg * Math.PI) / 180;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const t = Math.tan(rad);

  const sin2 = Math.sin(2 * rad);
  const cos2 = Math.cos(2 * rad);
  const sin3 = Math.sin(3 * rad);
  const cos3 = Math.cos(3 * rad);

  const tHalf = Math.tan(rad / 2);
  const sinHalf = Math.sin(rad / 2);
  const cosHalf = Math.cos(rad / 2);

  // Weierstrass calculations
  const wSin = (2 * tHalf) / (1 + tHalf * tHalf);
  const wCos = (1 - tHalf * tHalf) / (1 + tHalf * tHalf);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Multiple & Submultiple Angles
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Double, Triple, Half-Angle & Weierstrass Parametric Lab
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setSubTab('double')}
            className={`px-2 py-1 rounded transition-all ${
              subTab === 'double' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Double (2x)
          </button>
          <button
            onClick={() => setSubTab('triple')}
            className={`px-2 py-1 rounded transition-all ${
              subTab === 'triple' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Triple (3x)
          </button>
          <button
            onClick={() => setSubTab('half')}
            className={`px-2 py-1 rounded transition-all ${
              subTab === 'half' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Half (x/2)
          </button>
          <button
            onClick={() => setSubTab('weierstrass')}
            className={`px-2 py-1 rounded transition-all ${
              subTab === 'weierstrass' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            t = tan(x/2)
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Base Angle x:</span>
          <span className="text-amber-300 font-bold">{deg}°</span>
        </div>
        <input
          type="range"
          min="10"
          max="80"
          step="1"
          value={deg}
          onChange={(e) => setDeg(parseInt(e.target.value, 10))}
          className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
        />
      </div>

      {/* Content depending on subTab */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {subTab === 'double' && (
          <>
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
              <span className="text-cyan-400 font-bold block text-sm">sin 2x = 2 sin x cos x</span>
              <div className="text-white/80 space-y-1 text-[11.5px]">
                <div>• Formula: <InlineMath math="\sin 2x = 2\sin x\cos x" /></div>
                <div>• Evaluated: 2({s.toFixed(3)})({c.toFixed(3)}) = <strong className="text-amber-300">{(2 * s * c).toFixed(4)}</strong></div>
                <div>• Direct check: sin({2 * deg}°) = <strong className="text-cyan-300">{sin2.toFixed(4)}</strong></div>
              </div>
              <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 text-[11px]">
                In terms of tan: <InlineMath math="\sin 2x = \frac{2\tan x}{1 + \tan^2 x}" />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#090D22] border border-pink-500/30 space-y-2">
              <span className="text-pink-400 font-bold block text-sm">cos 2x = cos²x − sin²x</span>
              <div className="text-white/80 space-y-1 text-[11.5px]">
                <div>• Form 1: <InlineMath math="\cos^2 x - \sin^2 x" /></div>
                <div>• Form 2: <InlineMath math="2\cos^2 x - 1" /></div>
                <div>• Form 3: <InlineMath math="1 - 2\sin^2 x" /></div>
                <div>• Direct check: cos({2 * deg}°) = <strong className="text-pink-300">{cos2.toFixed(4)}</strong></div>
              </div>
              <div className="p-2 rounded bg-pink-500/10 border border-pink-500/20 text-pink-200 text-[11px]">
                In terms of tan: <InlineMath math="\cos 2x = \frac{1 - \tan^2 x}{1 + \tan^2 x}" />
              </div>
            </div>
          </>
        )}

        {subTab === 'triple' && (
          <>
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
              <span className="text-amber-400 font-bold block text-sm">sin 3x = 3 sin x − 4 sin³x</span>
              <div className="text-white/80 space-y-1 text-[11.5px]">
                <div>• Formula: <InlineMath math="\sin 3x = 3\sin x - 4\sin^3 x" /></div>
                <div>• Evaluated: 3({s.toFixed(3)}) − 4({s.toFixed(3)}³) = <strong className="text-amber-300">{(3 * s - 4 * Math.pow(s, 3)).toFixed(4)}</strong></div>
                <div>• Direct sin({3 * deg}°) = <strong className="text-cyan-300">{sin3.toFixed(4)}</strong></div>
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px]">
                Memory Trick: <strong>3-4-3 rule</strong> ("three times sin minus four sin-cubed").
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-2">
              <span className="text-purple-400 font-bold block text-sm">cos 3x = 4 cos³x − 3 cos x</span>
              <div className="text-white/80 space-y-1 text-[11.5px]">
                <div>• Formula: <InlineMath math="\cos 3x = 4\cos^3 x - 3\cos x" /></div>
                <div>• Evaluated: 4({c.toFixed(3)}³) − 3({c.toFixed(3)}) = <strong className="text-purple-300">{(4 * Math.pow(c, 3) - 3 * c).toFixed(4)}</strong></div>
                <div>• Direct cos({3 * deg}°) = <strong className="text-pink-300">{cos3.toFixed(4)}</strong></div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200 text-[11px]">
                Memory Trick: <strong>4-3-3 rule</strong> ("four cos-cubed minus three cos").
              </div>
            </div>
          </>
        )}

        {subTab === 'half' && (
          <>
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-2">
              <span className="text-emerald-400 font-bold block text-sm">Power Reduction & Half Angles</span>
              <div className="text-white/80 space-y-1.5 text-[11.5px]">
                <div>• <InlineMath math="\sin^2\left(\frac{x}{2}\right) = \frac{1 - \cos x}{2}" /></div>
                <div>• <InlineMath math="\cos^2\left(\frac{x}{2}\right) = \frac{1 + \cos x}{2}" /></div>
                <div className="text-amber-300 pt-1">
                  Evaluated at x = {deg}° (x/2 = {deg / 2}°):
                </div>
                <div>• sin({deg / 2}°) = <strong className="text-emerald-300">{sinHalf.toFixed(4)}</strong></div>
                <div>• cos({deg / 2}°) = <strong className="text-cyan-300">{cosHalf.toFixed(4)}</strong></div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#090D22] border border-teal-500/30 space-y-2">
              <span className="text-teal-400 font-bold block text-sm">Tangent Half-Angle Forms</span>
              <div className="text-white/80 space-y-1.5 text-[11.5px]">
                <div>• <InlineMath math="\tan\left(\frac{x}{2}\right) = \frac{\sin x}{1 + \cos x}" /></div>
                <div>• <InlineMath math="\tan\left(\frac{x}{2}\right) = \frac{1 - \cos x}{\sin x}" /></div>
                <div className="p-2 rounded bg-teal-500/10 border border-teal-500/20 text-teal-200 text-[11px] mt-2">
                  No ± ambiguity! Sign is naturally preserved by the ratio.
                </div>
              </div>
            </div>
          </>
        )}

        {subTab === 'weierstrass' && (
          <div className="md:col-span-2 p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2.5">
            <span className="text-amber-400 font-bold block text-sm">
              Weierstrass / Tangent Half-Angle Substitution (t = tan(x/2))
            </span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Every trigonometric function can be converted into a rational algebraic function of <InlineMath math="t" />:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center pt-1">
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-white/50 block text-[10.5px]">Sine</span>
                <InlineMath math="\sin x = \frac{2t}{1 + t^2}" />
                <span className="text-cyan-300 block text-xs mt-1">Val: {wSin.toFixed(4)}</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-white/50 block text-[10.5px]">Cosine</span>
                <InlineMath math="\cos x = \frac{1 - t^2}{1 + t^2}" />
                <span className="text-pink-300 block text-xs mt-1">Val: {wCos.toFixed(4)}</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-white/50 block text-[10.5px]">Tangent</span>
                <InlineMath math="\tan x = \frac{2t}{1 - t^2}" />
                <span className="text-amber-300 block text-xs mt-1">Val: {(wSin / wCos).toFixed(4)}</span>
              </div>
            </div>
            <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[11px]">
              <strong>Caution:</strong> Substitution fails at <InlineMath math="x = (2k+1)\pi" /> since <InlineMath math="\tan(\pi/2)" /> is undefined. Odd multiples of π must be checked manually.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
