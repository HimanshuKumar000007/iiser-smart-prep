import { useState } from 'react';
import { Compass, RotateCcw, Sliders, ArrowRight } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function ScalarMultiplicationExplorer() {
  const [lambdaVal, setLambdaVal] = useState(2);
  const [muVal, setMuVal] = useState(-1);
  const [ax, setAx] = useState(2);
  const [ay, setAy] = useState(1);
  const [bx, setBx] = useState(1);
  const [by, setBy] = useState(2);

  // Scaled vectors
  const lax = lambdaVal * ax;
  const lay = lambdaVal * ay;
  const magA = Math.sqrt(ax * ax + ay * ay);
  const magLa = Math.abs(lambdaVal) * magA;

  // Linear combination C = lambda*A + mu*B
  const cxVal = lax + muVal * bx;
  const cyVal = lay + muVal * by;
  const magC = Math.sqrt(cxVal * cxVal + cyVal * cyVal);

  // SVG coordinate transformation: center at (150, 150), scale 13
  const toScreen = (x: number, y: number) => ({
    x: 150 + x * 13,
    y: 150 - y * 13,
  });

  const orig = toScreen(0, 0);
  const tipA = toScreen(ax, ay);
  const tipLa = toScreen(lax, lay);
  const tipC = toScreen(cxVal, cyVal);

  const resetAll = () => {
    setLambdaVal(2);
    setMuVal(-1);
    setAx(2);
    setAy(1);
    setBx(1);
    setBy(2);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Lab 07: Vector Scaling &amp; Linear Combination Explorer
            </h4>
            <p className="text-xs text-white/50">
              Vary scalar multiplier <InlineMath math="\lambda" /> through positive, zero, and negative values to observe stretching, shrinkage, and direction reversal.
            </p>
          </div>
        </div>
        <button
          onClick={resetAll}
          className="self-start sm:self-center px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-mono flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visualizer Canvas */}
        <div className="lg:col-span-7 bg-[#060916] rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 300 300" className="w-full aspect-square max-h-[300px]">
            <defs>
              <marker id="arrowAmberM7" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowCyanM7" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 z" fill="#38bdf8" />
              </marker>
              <marker id="arrowEmeraldM7" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 z" fill="#34d399" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x="282" y="153" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">x</text>
            <text x="146" y="16" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">y</text>

            {/* Original vector a (dashed gold) */}
            <line x1={orig.x} y1={orig.y} x2={tipA.x} y2={tipA.y} stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#arrowAmberM7)" />
            <text x={tipA.x + 5} y={tipA.y - 4} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
              a ({magA.toFixed(1)})
            </text>

            {/* Scaled Vector lambda * a (solid cyan) */}
            {lambdaVal !== 0 ? (
              <g>
                <line x1={orig.x} y1={orig.y} x2={tipLa.x} y2={tipLa.y} stroke="#38bdf8" strokeWidth="3.2" markerEnd="url(#arrowCyanM7)" />
                <text x={tipLa.x + 8} y={tipLa.y + 4} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {lambdaVal}a ({magLa.toFixed(1)})
                </text>
              </g>
            ) : (
              <circle cx={orig.x} cy={orig.y} r="5" fill="#f43f5e" />
            )}

            {/* Combined linear combination C = lambda*a + mu*b (emerald) */}
            <line x1={orig.x} y1={orig.y} x2={tipC.x} y2={tipC.y} stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arrowEmeraldM7)" />
            <circle cx={orig.x} cy={orig.y} r="3" fill="#ffffff" />
            <text x={tipC.x + 8} y={tipC.y + 12} fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
              C = λa + μb
            </text>
          </svg>

          {/* Quick HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            <span>
              <InlineMath math={`\\lambda\\vec a = ${lambdaVal}(${ax}\\hat i + ${ay}\\hat j) = ${lax.toFixed(1)}\\hat i + ${lay.toFixed(1)}\\hat j`} />
            </span>
          </div>
        </div>

        {/* Sliders & Configuration */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Multiplier Slider */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-cyan-300 font-bold">Scalar Multiplier λ:</span>
                <span className={`font-bold ${lambdaVal < 0 ? 'text-rose-400' : lambdaVal > 0 ? 'text-emerald-400' : 'text-white/50'}`}>
                  {lambdaVal} {lambdaVal < 0 ? '(Reversed)' : lambdaVal > 0 ? '(Preserved)' : '(Nullified)'}
                </span>
              </div>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.5"
                value={lambdaVal}
                onChange={(e) => setLambdaVal(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-emerald-300 font-bold">Second Scalar μ (for b = {bx}i + {by}j):</span>
                <span className="font-bold text-white">{muVal}</span>
              </div>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.5"
                value={muVal}
                onChange={(e) => setMuVal(parseFloat(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>

          {/* Quick presets for λ */}
          <div className="flex gap-1.5">
            <button
              onClick={() => setLambdaVal(2)}
              className="flex-1 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/80 cursor-pointer"
            >
              Double (λ=2)
            </button>
            <button
              onClick={() => setLambdaVal(-1)}
              className="flex-1 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-[10px] text-rose-300 cursor-pointer"
            >
              Invert (λ=-1)
            </button>
            <button
              onClick={() => setLambdaVal(0.5)}
              className="flex-1 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/80 cursor-pointer"
            >
              Halve (λ=0.5)
            </button>
            <button
              onClick={() => setLambdaVal(0)}
              className="flex-1 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/80 cursor-pointer"
            >
              Zero (λ=0)
            </button>
          </div>

          {/* Analytical Calculation Panel */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="flex justify-between">
              <span className="text-white/60">Magnitude Rule:</span>
              <span className="text-white">
                <InlineMath math={`|\\lambda\\vec a| = |\\lambda||\\vec a| = |${lambdaVal}| \\times ${magA.toFixed(2)} = ${magLa.toFixed(2)}`} />
              </span>
            </div>
            <div className="flex justify-between text-cyan-300">
              <span className="font-bold">Scaled Vector:</span>
              <span><InlineMath math={`${lax.toFixed(1)}\\hat i + ${lay.toFixed(1)}\\hat j`} /></span>
            </div>
            <div className="flex justify-between text-emerald-300 pt-1 border-t border-white/5">
              <span className="font-bold">Linear Combination C:</span>
              <span><InlineMath math={`${cxVal.toFixed(1)}\\hat i + ${cyVal.toFixed(1)}\\hat j`} /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
