import { useState } from 'react';
import { Compass, RotateCcw, GitBranch, Triangle, Move, Split } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function VectorAdditionStudio() {
  const [mode, setMode] = useState<'parallelogram' | 'triangle' | 'subtraction' | 'components'>('parallelogram');
  const [magA, setMagA] = useState(6);
  const [magB, setMagB] = useState(5);
  const [thetaDeg, setThetaDeg] = useState(60);

  // Mathematics
  const thetaRad = (thetaDeg * Math.PI) / 180;
  // Let vector A lie along the positive x-axis for clean geometric clarity
  const ax = magA;
  const ay = 0;

  // Vector B at angle theta to A
  const bx = magB * Math.cos(thetaRad);
  const by = magB * Math.sin(thetaRad);

  // Resultant R = A + B
  const rx = ax + bx;
  const ry = ay + by;
  const resMag = Math.sqrt(rx * rx + ry * ry);
  const phiRad = Math.atan2(ry, rx);
  const phiDeg = ((phiRad * 180) / Math.PI + 360) % 360;

  // Difference S = A - B
  const sx = ax - bx;
  const sy = ay - by;
  const diffMag = Math.sqrt(sx * sx + sy * sy);
  const psiRad = Math.atan2(sy, sx);
  const psiDeg = ((psiRad * 180) / Math.PI + 360) % 360;

  // SVG coordinate transformation: origin at (50, 220), scale 14
  const ox = 50;
  const oy = 210;
  const scale = 14;

  const toScreen = (x: number, y: number) => ({
    x: ox + x * scale,
    y: oy - y * scale,
  });

  const pO = toScreen(0, 0);
  const pA = toScreen(ax, ay);
  const pB = toScreen(bx, by);
  const pR = toScreen(rx, ry);
  const pNegB = toScreen(-bx, -by);
  const pS = toScreen(sx, sy);

  const resetAll = () => {
    setMode('parallelogram');
    setMagA(6);
    setMagB(5);
    setThetaDeg(60);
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
              Interactive Lab 06: Vector Addition &amp; Resultant Studio
            </h4>
            <p className="text-xs text-white/50">
              Interactive parallelogram and triangle laws, cosine-rule resultant <InlineMath math="R = \sqrt{A^2 + B^2 + 2AB\cos\theta}" />, and vector difference.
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
          <svg viewBox="0 0 320 260" className="w-full aspect-[320/260] max-h-[290px]">
            <defs>
              <marker id="arrowAmberM6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowCyanM6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#38bdf8" />
              </marker>
              <marker id="arrowEmeraldM6" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 z" fill="#34d399" />
              </marker>
              <marker id="arrowRoseM6" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 z" fill="#f43f5e" />
              </marker>
            </defs>

            {/* Baseline grid axis */}
            <line x1="20" y1={oy} x2="300" y2={oy} stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Parallelogram Mode */}
            {mode === 'parallelogram' && (
              <g>
                {/* Dotted Parallelogram Completion Lines */}
                <line x1={pA.x} y1={pA.y} x2={pR.x} y2={pR.y} stroke="rgba(56,189,248,0.4)" strokeWidth="1.2" strokeDasharray="3 3" />
                <line x1={pB.x} y1={pB.y} x2={pR.x} y2={pR.y} stroke="rgba(251,191,36,0.4)" strokeWidth="1.2" strokeDasharray="3 3" />

                {/* Vector a along base */}
                <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arrowAmberM6)" />
                <text x={(pO.x + pA.x) / 2} y={pO.y + 16} fill="#fbbf24" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  a ({magA})
                </text>

                {/* Vector b inclined at theta */}
                <line x1={pO.x} y1={pO.y} x2={pB.x} y2={pB.y} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowCyanM6)" />
                <text x={pB.x - 8} y={pB.y - 6} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  b ({magB})
                </text>

                {/* Diagonal Resultant R */}
                <line x1={pO.x} y1={pO.y} x2={pR.x} y2={pR.y} stroke="#34d399" strokeWidth="3.2" markerEnd="url(#arrowEmeraldM6)" />
                <circle cx={pO.x} cy={pO.y} r="3.5" fill="#34d399" />
                <text x={pR.x + 8} y={pR.y - 4} fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  R = a + b ({resMag.toFixed(2)})
                </text>
              </g>
            )}

            {/* Triangle Mode (Head to Tail) */}
            {mode === 'triangle' && (
              <g>
                {/* First leg: vector a */}
                <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arrowAmberM6)" />
                <text x={(pO.x + pA.x) / 2} y={pO.y + 16} fill="#fbbf24" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  a ({magA})
                </text>

                {/* Second leg: vector b shifted to head of a */}
                <line x1={pA.x} y1={pA.y} x2={pR.x} y2={pR.y} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowCyanM6)" />
                <text x={(pA.x + pR.x) / 2 + 10} y={(pA.y + pR.y) / 2} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  b ({magB})
                </text>

                {/* Closing leg: Resultant R from tail of a to tip of b */}
                <line x1={pO.x} y1={pO.y} x2={pR.x} y2={pR.y} stroke="#34d399" strokeWidth="3.2" markerEnd="url(#arrowEmeraldM6)" />
                <text x={pR.x + 8} y={pR.y - 4} fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  R ({resMag.toFixed(2)})
                </text>
              </g>
            )}

            {/* Subtraction Mode: A - B = A + (-B) */}
            {mode === 'subtraction' && (
              <g>
                {/* Vector a */}
                <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arrowAmberM6)" />
                <text x={(pO.x + pA.x) / 2} y={pO.y + 16} fill="#fbbf24" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  a ({magA})
                </text>

                {/* Vector b (original, dashed ghost) */}
                <line x1={pO.x} y1={pO.y} x2={pB.x} y2={pB.y} stroke="rgba(56,189,248,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />

                {/* Vector -b (inverted) */}
                <line x1={pO.x} y1={pO.y} x2={pNegB.x} y2={pNegB.y} stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrowCyanM6)" />
                <text x={pNegB.x - 14} y={pNegB.y + 14} fill="#38bdf8" fontSize="10" fontFamily="monospace">
                  -b
                </text>

                {/* Parallelogram for A and -B */}
                <line x1={pA.x} y1={pA.y} x2={pS.x} y2={pS.y} stroke="rgba(244,63,94,0.4)" strokeWidth="1" strokeDasharray="2 2" />
                <line x1={pNegB.x} y1={pNegB.y} x2={pS.x} y2={pS.y} stroke="rgba(251,191,36,0.4)" strokeWidth="1" strokeDasharray="2 2" />

                {/* Resultant Difference S = a - b */}
                <line x1={pO.x} y1={pO.y} x2={pS.x} y2={pS.y} stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrowRoseM6)" />
                <text x={pS.x + 8} y={pS.y + 4} fill="#f43f5e" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  S = a - b ({diffMag.toFixed(2)})
                </text>
              </g>
            )}

            {/* Component Mode */}
            {mode === 'components' && (
              <g>
                {/* Horizontal component additions */}
                <line x1={pO.x} y1={oy} x2={toScreen(rx, 0).x} y2={oy} stroke="#38bdf8" strokeWidth="2.5" />
                <text x={(pO.x + toScreen(rx, 0).x) / 2} y={oy + 18} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                  R_x = a_x + b_x = {rx.toFixed(2)}
                </text>

                {/* Vertical component additions */}
                <line x1={toScreen(rx, 0).x} y1={oy} x2={pR.x} y2={pR.y} stroke="#34d399" strokeWidth="2.5" />
                <text x={toScreen(rx, 0).x + 10} y={(oy + pR.y) / 2} fill="#34d399" fontSize="10" fontFamily="monospace">
                  R_y = b_y = {ry.toFixed(2)}
                </text>

                {/* Hypotenuse Resultant */}
                <line x1={pO.x} y1={pO.y} x2={pR.x} y2={pR.y} stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrowAmberM6)" />
                <text x={pR.x + 6} y={pR.y - 6} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  R = ({rx.toFixed(1)}, {ry.toFixed(1)})
                </text>
              </g>
            )}

            {/* Included Angle Arc at Origin */}
            <path
              d={`M ${pO.x + 25} ${pO.y} A 25 25 0 0 0 ${pO.x + 25 * Math.cos(thetaRad)} ${pO.y - 25 * Math.sin(thetaRad)}`}
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.2"
            />
            <text x={pO.x + 32 * Math.cos(thetaRad / 2)} y={pO.y - 32 * Math.sin(thetaRad / 2)} fill="#ffffff" fontSize="9" fontFamily="monospace">
              θ={thetaDeg}°
            </text>
          </svg>

          {/* Quick HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            {mode === 'subtraction' ? (
              <span className="text-rose-300">
                <InlineMath math={`|\\vec a - \\vec b| = \\sqrt{${magA}^2 + ${magB}^2 - 2(${magA})(${magB})\\cos(${thetaDeg}^\\circ)} = ${diffMag.toFixed(2)}`} />
              </span>
            ) : (
              <span className="text-emerald-300">
                <InlineMath math={`|\\vec a + \\vec b| = \\sqrt{${magA}^2 + ${magB}^2 + 2(${magA})(${magB})\\cos(${thetaDeg}^\\circ)} = ${resMag.toFixed(2)}`} />
              </span>
            )}
          </div>
        </div>

        {/* Configuration Sliders & Controls */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Law Mode Selector */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => setMode('parallelogram')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'parallelogram' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Parallelogram Law
            </button>
            <button
              onClick={() => setMode('triangle')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'triangle' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Triangle Law (Head-to-Tail)
            </button>
            <button
              onClick={() => setMode('subtraction')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'subtraction' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Vector Subtraction (a - b)
            </button>
            <button
              onClick={() => setMode('components')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'components' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Component Addition
            </button>
          </div>

          {/* Sliders */}
          <div className="space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-amber-400">Magnitude <InlineMath math="A = |\vec a|" />:</span>
                <span className="font-bold text-white">{magA}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={magA}
                onChange={(e) => setMagA(parseFloat(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-cyan-400">Magnitude <InlineMath math="B = |\vec b|" />:</span>
                <span className="font-bold text-white">{magB}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={magB}
                onChange={(e) => setMagB(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Included Angle θ:</span>
                <span className="font-bold text-amber-300">{thetaDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          {/* Analytical Calculation Panel */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="flex justify-between">
              <span className="text-white/60">2AB cos θ:</span>
              <span className="font-mono text-white">
                2({magA})({magB})cos({thetaDeg}°) = {(2 * magA * magB * Math.cos(thetaRad)).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-emerald-400 font-bold">
              <span>Resultant Length R:</span>
              <span className="font-mono">{resMag.toFixed(3)} units</span>
            </div>
            <div className="flex justify-between text-white/70">
              <span>Orientation Angle φ relative to a:</span>
              <span className="font-mono text-cyan-300">{phiDeg.toFixed(1)}°</span>
            </div>
            <div className="flex justify-between text-rose-300 pt-1 border-t border-white/5">
              <span>Difference Length |a - b|:</span>
              <span className="font-mono">{diffMag.toFixed(3)} units</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
