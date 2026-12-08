import { useState } from 'react';
import { Compass, RotateCcw, GitCommit, Split, ArrowUpRight } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function VectorTypesExplorer() {
  const [mode, setMode] = useState<'equal' | 'parallel' | 'coinitial' | 'position' | 'between_points'>('equal');
  const [lambdaVal, setLambdaVal] = useState(1.5);
  const [ptAX, setPtAX] = useState(1);
  const [ptAY, setPtAY] = useState(2);
  const [ptBX, setPtBX] = useState(5);
  const [ptBY, setPtBY] = useState(5);

  // Computed vector between A and B
  const dx = ptBX - ptAX;
  const dy = ptBY - ptAY;
  const dist = Math.sqrt(dx * dx + dy * dy);

  // SVG coordinate transformation: center at (150, 150), scale 14
  const toSvg = (x: number, y: number) => ({
    x: 150 + x * 15,
    y: 150 - y * 15,
  });

  const orig = toSvg(0, 0);
  const svgA = toSvg(ptAX, ptAY);
  const svgB = toSvg(ptBX, ptBY);

  const resetAll = () => {
    setMode('equal');
    setLambdaVal(1.5);
    setPtAX(1);
    setPtAY(2);
    setPtBX(5);
    setPtBY(5);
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
              Interactive Lab 04: Vector Types &amp; Position Vector Studio
            </h4>
            <p className="text-xs text-white/50">
              Explore equality, collinearity, coinitial configurations, and the displacement vector <InlineMath math="\overrightarrow{AB} = \vec r_B - \vec r_A" />.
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
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 bg-[#060916] rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 300 300" className="w-full aspect-square max-h-[300px]">
            <defs>
              <marker id="arrowGoldM4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowCyanM4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#38bdf8" />
              </marker>
              <marker id="arrowEmeraldM4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#34d399" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x="282" y="153" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">x</text>
            <text x="146" y="16" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">y</text>

            {/* Mode 1: Equal Vectors */}
            {mode === 'equal' && (
              <g>
                {/* Vector 1 at (-6, -2) -> (-2, 2) */}
                <line x1={toSvg(-6, -2).x} y1={toSvg(-6, -2).y} x2={toSvg(-2, 2).x} y2={toSvg(-2, 2).y} stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arrowGoldM4)" />
                <circle cx={toSvg(-6, -2).x} cy={toSvg(-6, -2).y} r="3" fill="#fbbf24" />
                <text x={toSvg(-2, 2).x + 5} y={toSvg(-2, 2).y} fill="#fbbf24" fontSize="10" fontFamily="monospace">u = 4i + 4j</text>

                {/* Vector 2 at (1, 1) -> (5, 5) */}
                <line x1={toSvg(1, 1).x} y1={toSvg(1, 1).y} x2={toSvg(5, 5).x} y2={toSvg(5, 5).y} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowCyanM4)" />
                <circle cx={toSvg(1, 1).x} cy={toSvg(1, 1).y} r="3" fill="#38bdf8" />
                <text x={toSvg(5, 5).x + 5} y={toSvg(5, 5).y} fill="#38bdf8" fontSize="10" fontFamily="monospace">v = 4i + 4j</text>
              </g>
            )}

            {/* Mode 2: Parallel / Collinear Vectors */}
            {mode === 'parallel' && (
              <g>
                {/* Base vector u = (2, 2) at origin */}
                <line x1={orig.x} y1={orig.y} x2={toSvg(3, 2).x} y2={toSvg(3, 2).y} stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arrowGoldM4)" />
                <text x={toSvg(3, 2).x + 5} y={toSvg(3, 2).y} fill="#fbbf24" fontSize="10" fontFamily="monospace">u = (3, 2)</text>

                {/* Scaled parallel vector v = lambda * u */}
                <line x1={orig.x} y1={orig.y} x2={toSvg(3 * lambdaVal, 2 * lambdaVal).x} y2={toSvg(3 * lambdaVal, 2 * lambdaVal).y} stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#arrowCyanM4)" />
                <text x={toSvg(3 * lambdaVal, 2 * lambdaVal).x + 5} y={toSvg(3 * lambdaVal, 2 * lambdaVal).y + 10} fill="#38bdf8" fontSize="10" fontFamily="monospace">
                  v = {lambdaVal}u
                </text>
              </g>
            )}

            {/* Mode 3: Coinitial Vectors */}
            {mode === 'coinitial' && (
              <g>
                <circle cx={orig.x} cy={orig.y} r="4" fill="#ffffff" />
                <text x={orig.x - 14} y={orig.y + 14} fill="#ffffff" fontSize="10" fontFamily="monospace">O (Tail)</text>
                <line x1={orig.x} y1={orig.y} x2={toSvg(5, 1).x} y2={toSvg(5, 1).y} stroke="#fbbf24" strokeWidth="2.5" markerEnd="url(#arrowGoldM4)" />
                <text x={toSvg(5, 1).x + 5} y={toSvg(5, 1).y} fill="#fbbf24" fontSize="10" fontFamily="monospace">a</text>
                <line x1={orig.x} y1={orig.y} x2={toSvg(2, 5).x} y2={toSvg(2, 5).y} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowCyanM4)" />
                <text x={toSvg(2, 5).x + 5} y={toSvg(2, 5).y} fill="#38bdf8" fontSize="10" fontFamily="monospace">b</text>
              </g>
            )}

            {/* Mode 4: Position Vector of Point */}
            {mode === 'position' && (
              <g>
                <line x1={orig.x} y1={orig.y} x2={svgA.x} y2={svgA.y} stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arrowEmeraldM4)" />
                <circle cx={orig.x} cy={orig.y} r="3" fill="#ffffff" />
                <circle cx={svgA.x} cy={svgA.y} r="4" fill="#34d399" />
                <text x={svgA.x + 6} y={svgA.y - 6} fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  P({ptAX}, {ptAY})
                </text>
                <line x1={svgA.x} y1={svgA.y} x2={svgA.x} y2={orig.y} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="2 2" />
                <line x1={svgA.x} y1={svgA.y} x2={orig.x} y2={svgA.y} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="2 2" />
              </g>
            )}

            {/* Mode 5: Vector Between Two Points */}
            {mode === 'between_points' && (
              <g>
                {/* Position vector rA */}
                <line x1={orig.x} y1={orig.y} x2={svgA.x} y2={svgA.y} stroke="rgba(56,189,248,0.5)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrowCyanM4)" />
                <text x={svgA.x - 18} y={svgA.y - 6} fill="#38bdf8" fontSize="10" fontFamily="monospace">rA</text>

                {/* Position vector rB */}
                <line x1={orig.x} y1={orig.y} x2={svgB.x} y2={svgB.y} stroke="rgba(52,211,153,0.5)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrowEmeraldM4)" />
                <text x={svgB.x + 6} y={svgB.y + 4} fill="#34d399" fontSize="10" fontFamily="monospace">rB</text>

                {/* Displacement vector AB = rB - rA */}
                <line x1={svgA.x} y1={svgA.y} x2={svgB.x} y2={svgB.y} stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrowGoldM4)" />
                <circle cx={svgA.x} cy={svgA.y} r="4" fill="#38bdf8" />
                <circle cx={svgB.x} cy={svgB.y} r="4" fill="#34d399" />
                <text x={svgA.x - 12} y={svgA.y + 12} fill="#ffffff" fontSize="10" fontFamily="monospace">A</text>
                <text x={svgB.x + 8} y={svgB.y - 6} fill="#ffffff" fontSize="10" fontFamily="monospace">B</text>
              </g>
            )}
          </svg>

          {/* Quick HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            {mode === 'equal' && <span className="text-amber-300">Equal Free Vectors: Same Length (4√2) &amp; Dir (45°)</span>}
            {mode === 'parallel' && (
              <span className={lambdaVal < 0 ? 'text-rose-300' : 'text-cyan-300'}>
                {lambdaVal < 0 ? 'Antiparallel (Opposite Direction)' : 'Collinear / Parallel (Same Direction)'}
              </span>
            )}
            {mode === 'coinitial' && <span className="text-white">Coinitial: Both originate from Common Tail O</span>}
            {mode === 'position' && (
              <span className="text-emerald-300">
                <InlineMath math={`\\overrightarrow{OP} = ${ptAX}\\hat i + ${ptAY}\\hat j`} />
              </span>
            )}
            {mode === 'between_points' && (
              <span className="text-amber-300">
                <InlineMath math={`\\overrightarrow{AB} = (${dx})\\hat i + (${dy})\\hat j, \\; |AB| = ${dist.toFixed(2)}`} />
              </span>
            )}
          </div>
        </div>

        {/* Configuration Controls */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Mode Selector Buttons */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => setMode('equal')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'equal' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Equal Vectors
            </button>
            <button
              onClick={() => setMode('parallel')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'parallel' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Parallel / Collinear
            </button>
            <button
              onClick={() => setMode('coinitial')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'coinitial' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Coinitial Vectors
            </button>
            <button
              onClick={() => setMode('position')}
              className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'position' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Position Vector
            </button>
            <button
              onClick={() => setMode('between_points')}
              className={`col-span-2 p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'between_points' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Vector Between 2 Points (AB = rB - rA)
            </button>
          </div>

          {/* Conditional Sliders */}
          {mode === 'parallel' && (
            <div className="space-y-1 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="flex justify-between text-white/70">
                <span>Scalar Multiple λ:</span>
                <span className="font-bold text-cyan-300">{lambdaVal}</span>
              </div>
              <input
                type="range"
                min="-2"
                max="2.5"
                step="0.5"
                value={lambdaVal}
                onChange={(e) => setLambdaVal(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <span className="text-[10px] text-white/40 block">
                λ &gt; 0: Same direction | λ &lt; 0: Opposite direction
              </span>
            </div>
          )}

          {(mode === 'position' || mode === 'between_points') && (
            <div className="space-y-2 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[11px] text-amber-300 font-bold block">Point Coordinates:</span>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-white/50 block">A(x): {ptAX}</label>
                  <input
                    type="range"
                    min="-4"
                    max="6"
                    value={ptAX}
                    onChange={(e) => setPtAX(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 block">A(y): {ptAY}</label>
                  <input
                    type="range"
                    min="-4"
                    max="6"
                    value={ptAY}
                    onChange={(e) => setPtAY(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-500"
                  />
                </div>
                {mode === 'between_points' && (
                  <>
                    <div>
                      <label className="text-[10px] text-white/50 block">B(x): {ptBX}</label>
                      <input
                        type="range"
                        min="-4"
                        max="6"
                        value={ptBX}
                        onChange={(e) => setPtBX(parseInt(e.target.value, 10))}
                        className="w-full accent-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-white/50 block">B(y): {ptBY}</label>
                      <input
                        type="range"
                        min="-4"
                        max="6"
                        value={ptBY}
                        onChange={(e) => setPtBY(parseInt(e.target.value, 10))}
                        className="w-full accent-cyan-500"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Result Card */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="text-white/60">Key Classification &amp; Formula:</div>
            <div className="text-amber-300 font-bold">
              {mode === 'equal' && 'u = v ⟺ |u|=|v| and directions match (a_x=b_x, a_y=b_y)'}
              {mode === 'parallel' && 'v = λu ⟺ vectors are collinear'}
              {mode === 'coinitial' && 'Vectors sharing origin: crucial for dot & cross products'}
              {mode === 'position' && `Position vector of P: rP = (${ptAX})i + (${ptAY})j`}
              {mode === 'between_points' && `AB = rB - rA = (${dx})i + (${dy})j | Length = ${dist.toFixed(2)}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
