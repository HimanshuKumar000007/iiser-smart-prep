import { useState } from 'react';
import { Compass, RotateCcw, GitCommit, Split, Triangle } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function SectionFormulaStudio() {
  const [mode, setMode] = useState<'internal' | 'external' | 'centroid'>('internal');
  const [mRatio, setMRatio] = useState(2);
  const [nRatio, setNRatio] = useState(3);
  const [ptAX, setPtAX] = useState(1);
  const [ptAY, setPtAY] = useState(2);
  const [ptBX, setPtBX] = useState(6);
  const [ptBY, setPtBY] = useState(7);
  const [ptCX, setPtCX] = useState(2);
  const [ptCY, setPtCY] = useState(8);

  // Computations
  let px = 0;
  let py = 0;
  let isValid = true;

  if (mode === 'internal') {
    px = (mRatio * ptBX + nRatio * ptAX) / (mRatio + nRatio);
    py = (mRatio * ptBY + nRatio * ptAY) / (mRatio + nRatio);
  } else if (mode === 'external') {
    if (mRatio === nRatio) {
      isValid = false;
    } else {
      px = (mRatio * ptBX - nRatio * ptAX) / (mRatio - nRatio);
      py = (mRatio * ptBY - nRatio * ptAY) / (mRatio - nRatio);
    }
  } else {
    // Centroid
    px = (ptAX + ptBX + ptCX) / 3;
    py = (ptAY + ptBY + ptCY) / 3;
  }

  // SVG coordinate transformation: center at (150, 150), scale 14
  const toScreen = (x: number, y: number) => ({
    x: 40 + x * 20,
    y: 220 - y * 20,
  });

  const sA = toScreen(ptAX, ptAY);
  const sB = toScreen(ptBX, ptBY);
  const sC = toScreen(ptCX, ptCY);
  const sP = toScreen(px, py);

  const resetAll = () => {
    setMode('internal');
    setMRatio(2);
    setNRatio(3);
    setPtAX(1);
    setPtAY(2);
    setPtBX(6);
    setPtBY(7);
    setPtCX(2);
    setPtCY(8);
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
              Interactive Lab 08: Section Formula &amp; Line Division Studio
            </h4>
            <p className="text-xs text-white/50">
              Interactive internal/external division in ratio <InlineMath math="m : n" /> and triangle centroid derivation.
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
          <svg viewBox="0 0 320 260" className="w-full aspect-[320/260] max-h-[290px]">
            {/* Grid Axes */}
            <line x1="20" y1="220" x2="300" y2="220" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <line x1="40" y1="20" x2="40" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

            {/* Triangle Mode */}
            {mode === 'centroid' ? (
              <g>
                <polygon
                  points={`${sA.x},${sA.y} ${sB.x},${sB.y} ${sC.x},${sC.y}`}
                  fill="rgba(56,189,248,0.08)"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                {/* Medians */}
                <line x1={sA.x} y1={sA.y} x2={(sB.x + sC.x) / 2} y2={(sB.y + sC.y) / 2} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />
                <line x1={sB.x} y1={sB.y} x2={(sA.x + sC.x) / 2} y2={(sA.y + sC.y) / 2} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />
                <line x1={sC.x} y1={sC.y} x2={(sA.x + sB.x) / 2} y2={(sA.y + sB.y) / 2} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />

                {/* Vertices */}
                <circle cx={sA.x} cy={sA.y} r="4" fill="#38bdf8" />
                <circle cx={sB.x} cy={sB.y} r="4" fill="#38bdf8" />
                <circle cx={sC.x} cy={sC.y} r="4" fill="#38bdf8" />
                <text x={sA.x - 12} y={sA.y + 12} fill="#38bdf8" fontSize="10" fontFamily="monospace">A</text>
                <text x={sB.x + 8} y={sB.y + 10} fill="#38bdf8" fontSize="10" fontFamily="monospace">B</text>
                <text x={sC.x - 6} y={sC.y - 8} fill="#38bdf8" fontSize="10" fontFamily="monospace">C</text>

                {/* Centroid G */}
                <circle cx={sP.x} cy={sP.y} r="5" fill="#fbbf24" />
                <text x={sP.x + 8} y={sP.y - 4} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  G({px.toFixed(2)}, {py.toFixed(2)})
                </text>
              </g>
            ) : (
              /* Internal / External Line Division */
              <g>
                {/* Extended line for external */}
                {mode === 'external' && isValid && (
                  <line x1={sA.x} y1={sA.y} x2={sP.x} y2={sP.y} stroke="rgba(244,63,94,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />
                )}

                {/* Segment AB */}
                <line x1={sA.x} y1={sA.y} x2={sB.x} y2={sB.y} stroke="#38bdf8" strokeWidth="2.5" />
                <circle cx={sA.x} cy={sA.y} r="4" fill="#38bdf8" />
                <circle cx={sB.x} cy={sB.y} r="4" fill="#38bdf8" />
                <text x={sA.x - 14} y={sA.y + 14} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  A({ptAX},{ptAY})
                </text>
                <text x={sB.x + 8} y={sB.y - 6} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  B({ptBX},{ptBY})
                </text>

                {/* Dividing Point P */}
                {isValid && (
                  <g>
                    <circle cx={sP.x} cy={sP.y} r="5" fill="#fbbf24" />
                    <text x={sP.x + 8} y={sP.y - 6} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      P({px.toFixed(2)}, {py.toFixed(2)})
                    </text>
                  </g>
                )}
              </g>
            )}
          </svg>

          {/* Quick HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            {mode === 'centroid' ? (
              <span className="text-amber-300">
                <InlineMath math={`\\vec g = \\frac{\\vec a + \\vec b + \\vec c}{3} = (${px.toFixed(2)},\\, ${py.toFixed(2)})`} />
              </span>
            ) : isValid ? (
              <span className="text-amber-300">
                <InlineMath math={`\\vec p = \\frac{${mRatio}\\vec b ${mode === 'internal' ? '+' : '-'} ${nRatio}\\vec a}{${mode === 'internal' ? mRatio + nRatio : mRatio - nRatio}} = (${px.toFixed(2)},\\, ${py.toFixed(2)})`} />
              </span>
            ) : (
              <span className="text-rose-400">Undefined: Equal External Division Ratio m = n (m - n = 0)</span>
            )}
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Mode Switcher */}
          <div className="flex gap-2">
            <button
              onClick={() => setMode('internal')}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'internal' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Internal
            </button>
            <button
              onClick={() => setMode('external')}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'external' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              External
            </button>
            <button
              onClick={() => setMode('centroid')}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'centroid' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Centroid
            </button>
          </div>

          {/* Ratio Sliders for Internal/External */}
          {mode !== 'centroid' && (
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-white/70">
                  <span className="text-amber-400 font-bold">Ratio m (Weight for B):</span>
                  <span className="font-bold text-white">{mRatio}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={mRatio}
                  onChange={(e) => setMRatio(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/70">
                  <span className="text-cyan-400 font-bold">Ratio n (Weight for A):</span>
                  <span className="font-bold text-white">{nRatio}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={nRatio}
                  onChange={(e) => setNRatio(parseInt(e.target.value, 10))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div className="flex gap-1.5 pt-1">
                <button
                  onClick={() => { setMRatio(1); setNRatio(1); }}
                  className="flex-1 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/80 cursor-pointer"
                >
                  Midpoint (1:1)
                </button>
                <button
                  onClick={() => { setMRatio(2); setNRatio(3); }}
                  className="flex-1 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/80 cursor-pointer"
                >
                  2:3
                </button>
                <button
                  onClick={() => { setMRatio(2); setNRatio(1); }}
                  className="flex-1 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] text-white/80 cursor-pointer"
                >
                  2:1
                </button>
              </div>
            </div>
          )}

          {/* Coordinates and Formula Card */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="text-white/60">Formula Employed:</div>
            <div className="text-amber-300 font-bold">
              {mode === 'internal' && <InlineMath math="\vec p = \frac{m\vec b + n\vec a}{m + n}" />}
              {mode === 'external' && <InlineMath math="\vec p = \frac{m\vec b - n\vec a}{m - n} \quad (m \ne n)" />}
              {mode === 'centroid' && <InlineMath math="\vec g = \frac{\vec a + \vec b + \vec c}{3}" />}
            </div>
            <div className="pt-1 border-t border-white/5 text-white/80">
              Computed Point Coordinates: <span className="font-bold text-emerald-400">({px.toFixed(3)}, {py.toFixed(3)})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
