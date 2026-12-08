import React, { useState } from 'react';
import { Compass, RefreshCw, Crosshair, ArrowUpRight } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function ArgandPlaneExplorer() {
  const [realA, setRealA] = useState(3);
  const [imagB, setImagB] = useState(4);
  const [showSecondPoint, setShowSecondPoint] = useState(false);
  const [realC, setRealC] = useState(-2);
  const [imagD, setImagD] = useState(1);

  // SVG dimensions
  const size = 260;
  const center = size / 2;
  const scale = 18; // 1 unit = 18px

  // Convert complex coords to SVG canvas pixels
  const toPxX = (val: number) => center + val * scale;
  const toPxY = (val: number) => center - val * scale; // inverted y

  const p1X = toPxX(realA);
  const p1Y = toPxY(imagB);
  const p2X = toPxX(realC);
  const p2Y = toPxY(imagD);

  // Distance from origin
  const distOrigin = Math.sqrt(realA * realA + imagB * imagB).toFixed(2);

  // Distance between z1 and z2
  const distBetween = Math.sqrt(
    Math.pow(realA - realC, 2) + Math.pow(imagB - imagD, 2)
  ).toFixed(2);

  // Quadrant or axis detection
  const getLocationDesc = (a: number, b: number) => {
    if (a === 0 && b === 0) return 'Origin (0, 0)';
    if (a > 0 && b === 0) return 'Positive Real Axis';
    if (a < 0 && b === 0) return 'Negative Real Axis';
    if (a === 0 && b > 0) return 'Positive Imaginary Axis';
    if (a === 0 && b < 0) return 'Negative Imaginary Axis';
    if (a > 0 && b > 0) return 'Quadrant I (+Re, +Im)';
    if (a < 0 && b > 0) return 'Quadrant II (-Re, +Im)';
    if (a < 0 && b < 0) return 'Quadrant III (-Re, -Im)';
    return 'Quadrant IV (+Re, -Im)';
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 02
            </span>
            <span className="text-xs font-mono text-white/50">Geometry &amp; Vectors</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Interactive Argand Plane &amp; Distance Explorer
          </h3>
        </div>
        <button
          onClick={() => {
            setRealA(3);
            setImagB(4);
            setShowSecondPoint(false);
            setRealC(-2);
            setImagD(1);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Visual Argand Diagram (SVG) */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-3 rounded-xl bg-[#060916]/90 border border-white/5">
          <div className="relative w-[260px] h-[260px]">
            <svg viewBox={`0 0 <InlineMath math="{size} " />{size}`} className="w-full h-full select-none">
              {/* Background grid lines */}
              {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((val) => (
                <React.Fragment key={val}>
                  <line
                    x1={toPxX(val)}
                    y1={10}
                    x2={toPxX(val)}
                    y2={size - 10}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                  <line
                    x1={10}
                    y1={toPxY(val)}
                    x2={size - 10}
                    y2={toPxY(val)}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                </React.Fragment>
              ))}

              {/* Main Axes */}
              <line x1={10} y1={center} x2={size - 10} y2={center} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
              <line x1={center} y1={10} x2={center} y2={size - 10} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

              {/* Axis labels */}
              <text x={size - 18} y={center - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">Re</text>
              <text x={center + 6} y={16} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">Im</text>

              {/* Dashed projections for z1 */}
              <line x1={p1X} y1={center} x2={p1X} y2={p1Y} stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />
              <line x1={center} y1={p1Y} x2={p1X} y2={p1Y} stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />

              {/* Position Vector z1 from Origin */}
              <line x1={center} y1={center} x2={p1X} y2={p1Y} stroke="#F59E0B" strokeWidth="2.5" />
              
              {/* Point z1 */}
              <circle cx={p1X} cy={p1Y} r="6" fill="#F59E0B" stroke="#ffffff" strokeWidth="1.5" />
              <text x={p1X + 8} y={p1Y - 6} fill="#F59E0B" fontSize="11" fontFamily="monospace" fontWeight="bold">
                z₁({realA}, {imagB})
              </text>

              {/* Second Point z2 (if enabled) */}
              {showSecondPoint && (
                <>
                  {/* Line between z1 and z2 */}
                  <line x1={p1X} y1={p1Y} x2={p2X} y2={p2Y} stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 2" />
                  
                  {/* Position vector z2 */}
                  <line x1={center} y1={center} x2={p2X} y2={p2Y} stroke="#06B6D4" strokeWidth="1.5" />
                  <circle cx={p2X} cy={p2Y} r="5" fill="#06B6D4" stroke="#ffffff" strokeWidth="1" />
                  <text x={p2X + 8} y={p2Y - 6} fill="#06B6D4" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    z₂({realC}, {imagD})
                  </text>
                </>
              )}

              {/* Origin dot */}
              <circle cx={center} cy={center} r="3" fill="#ffffff" />
            </svg>
          </div>

          <div className="mt-2 text-center">
            <span className="text-[11px] font-mono text-amber-300 font-bold block">
              {getLocationDesc(realA, imagB)}
            </span>
            <span className="text-[10px] text-white/40 font-mono">
              Euclidean Norm |z₁| = {distOrigin}
            </span>
          </div>
        </div>

        {/* Right Column: Controls & Calculations */}
        <div className="lg:col-span-6 space-y-4">
          {/* Controls for z1 */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-400">Point z₁ Coordinates</span>
              <span className="text-xs font-mono text-white/70">
                z₁ = {realA} {imagB >= 0 ? `+ <InlineMath math="{imagB}i` : `- " />{Math.abs(imagB)}i`}
              </span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
                <span>Real Part: a = {realA}</span>
                <span>[-5 to +5]</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="1"
                value={realA}
                onChange={(e) => setRealA(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
                <span>Imaginary Part: b = {imagB}</span>
                <span>[-5 to +5]</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="1"
                value={imagB}
                onChange={(e) => setImagB(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Toggle for Distance Mode (z2) */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-cyan-400">Distance Between Two Points</span>
              <button
                onClick={() => setShowSecondPoint(!showSecondPoint)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                  showSecondPoint ? 'bg-cyan-500 text-black font-bold' : 'bg-white/10 text-white/70'
                }`}
              >
                {showSecondPoint ? 'Hide z₂' : 'Add Point z₂'}
              </button>
            </div>

            {showSecondPoint ? (
              <div className="space-y-2 pt-1 border-t border-white/5">
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <label className="text-[10px] text-white/40 block">c (Re of z₂): {realC}</label>
                    <input
                      type="range"
                      min="-5"
                      max="5"
                      value={realC}
                      onChange={(e) => setRealC(parseInt(e.target.value, 10))}
                      className="w-full accent-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-white/40 block">d (Im of z₂): {imagD}</label>
                    <input
                      type="range"
                      min="-5"
                      max="5"
                      value={imagD}
                      onChange={(e) => setImagD(parseInt(e.target.value, 10))}
                      className="w-full accent-cyan-500"
                    />
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#090D22] text-xs font-mono text-cyan-300 space-y-1">
                  <div>
                    <InlineMath math={`|z_1 - z_2| = \\sqrt{(<InlineMath math="{realA} - (" />{realC}))^2 + (<InlineMath math="{imagB} - (" />{imagD}))^2}`} />
                  </div>
                  <div className="text-white font-bold">
                    Distance = <span className="text-cyan-400">{distBetween} units</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-white/50">
                Enable point <InlineMath math="z_2" /> to test Euclidean distance <InlineMath math="d(z_1, z_2) = |z_1 - z_2|" />.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
