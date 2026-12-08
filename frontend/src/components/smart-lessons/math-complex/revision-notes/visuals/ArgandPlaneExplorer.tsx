import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const ArgandPlaneExplorer: React.FC = () => {
  const [a, setA] = useState<number>(2);
  const [b, setB] = useState<number>(2);

  const modSq = a * a + b * b;
  const modVal = Math.sqrt(modSq);

  // Quadrant-aware argument calculation in (-π, π]
  const argRad = a === 0 && b === 0 ? null : Math.atan2(b, a);
  const argDeg = argRad !== null ? (argRad * 180) / Math.PI : null;

  // Quadrant detection
  let quadrantLabel = 'Origin (0,0)';
  if (a > 0 && b > 0) quadrantLabel = 'Quadrant I (Re > 0, Im > 0)';
  else if (a < 0 && b > 0) quadrantLabel = 'Quadrant II (Re < 0, Im > 0)';
  else if (a < 0 && b < 0) quadrantLabel = 'Quadrant III (Re < 0, Im < 0)';
  else if (a > 0 && b < 0) quadrantLabel = 'Quadrant IV (Re > 0, Im < 0)';
  else if (a > 0 && b === 0) quadrantLabel = 'Positive Real Axis (Arg = 0)';
  else if (a < 0 && b === 0) quadrantLabel = 'Negative Real Axis (Arg = π)';
  else if (a === 0 && b > 0) quadrantLabel = 'Positive Imaginary Axis (Arg = π/2)';
  else if (a === 0 && b < 0) quadrantLabel = 'Negative Imaginary Axis (Arg = -π/2)';

  // SVG parameters
  const width = 320;
  const height = 260;
  const cx = width / 2;
  const cy = height / 2;
  const scale = 22;

  const ptX = cx + a * scale;
  const ptY = cy - b * scale;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const newA = Math.round((clickX - cx) / scale);
    const newB = Math.round((cy - clickY) / scale);
    setA(Math.max(-6, Math.min(6, newA)));
    setB(Math.max(-5, Math.min(5, newB)));
  };

  const formatZ = (re: number, im: number): string => {
    if (im === 0) return `${re}`;
    if (re === 0) return im === 1 ? 'i' : im === -1 ? '-i' : `${im}i`;
    const sign = im > 0 ? '+' : '-';
    const imPart = Math.abs(im) === 1 ? 'i' : `${Math.abs(im)}i`;
    return `${re} ${sign} ${imPart}`;
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Flagship Argand Plane Explorer
          </span>
          <span className="text-[11px] text-white/60">
            Click on grid or adjust sliders to inspect Cartesian &amp; Polar coordinates and vector projections
          </span>
        </div>

        <button
          onClick={() => {
            setA(2);
            setB(2);
          }}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono cursor-pointer self-start sm:self-auto"
        >
          Reset (2 + 2i)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Interactive SVG Argand Plane */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            onClick={handleSvgClick}
            className="w-full max-w-sm h-auto select-none font-mono cursor-crosshair rounded-xl border border-white/10 bg-[#090D22]"
          >
            {/* Grid background */}
            <defs>
              <pattern id="grid-argand" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path
                  d={`M ${scale} 0 L 0 0 0 ${scale}`}
                  fill="none"
                  stroke="#ffffff0a"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width={width} height={height} fill="url(#grid-argand)" />

            {/* Axes */}
            <line x1="15" y1={cy} x2={width - 15} y2={cy} stroke="#ffffff40" strokeWidth="1.5" />
            <line x1={cx} y1="15" x2={cx} y2={height - 15} stroke="#ffffff40" strokeWidth="1.5" />
            <text x={width - 24} y={cy - 6} fill="#ffffff70" fontSize="10" fontWeight="bold">
              Re
            </text>
            <text x={cx + 8} y="22" fill="#ffffff70" fontSize="10" fontWeight="bold">
              Im
            </text>

            {/* Quadrant watermarks */}
            <text x={width - 40} y="35" fill="#ffffff15" fontSize="11" fontWeight="bold">
              Q I
            </text>
            <text x="25" y="35" fill="#ffffff15" fontSize="11" fontWeight="bold">
              Q II
            </text>
            <text x="25" y={height - 25} fill="#ffffff15" fontSize="11" fontWeight="bold">
              Q III
            </text>
            <text x={width - 40} y={height - 25} fill="#ffffff15" fontSize="11" fontWeight="bold">
              Q IV
            </text>

            {/* Vector from origin to z */}
            <line
              x1={cx}
              y1={cy}
              x2={ptX}
              y2={ptY}
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Coordinate projections */}
            <line
              x1={ptX}
              y1={cy}
              x2={ptX}
              y2={ptY}
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <line
              x1={cx}
              y1={ptY}
              x2={ptX}
              y2={ptY}
              stroke="#06B6D4"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Point z */}
            <circle cx={ptX} cy={ptY} r="6" fill="#F59E0B" stroke="#ffffff" strokeWidth="2" />
            <text
              x={ptX > cx ? ptX + 8 : ptX - 60}
              y={ptY < cy ? ptY - 8 : ptY + 16}
              fill="#FDE68A"
              fontSize="11"
              fontWeight="bold"
            >
              z({a}, {b})
            </text>

            {/* Conjugate mirror point */}
            <circle cx={ptX} cy={cy + b * scale} r="4" fill="#10B981" stroke="#ffffff" strokeWidth="1" />
            <text
              x={ptX > cx ? ptX + 8 : ptX - 60}
              y={cy + b * scale + 14}
              fill="#6EE7B7"
              fontSize="9.5"
            >
              z̄({a}, {-b})
            </text>
          </svg>
          <span className="text-[10.5px] font-mono text-white/40 mt-1.5">
            Click anywhere on the plane to set z
          </span>
        </div>

        {/* Diagnostic Panel */}
        <div className="lg:col-span-6 space-y-3">
          {/* Slider controls */}
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/70">Real part (a): {a}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value, 10))}
                className="w-36 accent-cyan-400"
              />
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/70">Imaginary part (b): {b}</span>
              <input
                type="range"
                min="-5"
                max="5"
                value={b}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-36 accent-amber-400"
              />
            </div>
            <div className="text-[11px] font-mono text-cyan-300 pt-1 border-t border-white/5">
              Location: {quadrantLabel}
            </div>
          </div>

          {/* Readout Metrics Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-1">
              <span className="text-[10px] uppercase text-white/50 block">Modulus |z|</span>
              <div className="text-amber-300 text-sm font-bold">
                {Number(modVal.toFixed(3))}
              </div>
              <span className="text-[10px] text-white/60">
                <InlineMath math={`\\sqrt{${a}^2 + ${b}^2} = \\sqrt{${modSq}}`} />
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1">
              <span className="text-[10px] uppercase text-white/50 block">Principal Arg(z)</span>
              <div className="text-cyan-300 text-sm font-bold">
                {argDeg !== null ? `${argDeg.toFixed(2)}°` : 'Undefined'}
              </div>
              <span className="text-[10px] text-white/60">
                {argRad !== null ? `${argRad.toFixed(3)} rad` : 'z = 0'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#090D22] border border-emerald-500/25 space-y-1">
              <span className="text-[10px] uppercase text-white/50 block">Conjugate z̄</span>
              <div className="text-emerald-300 text-xs font-bold truncate">
                {formatZ(a, -b)}
              </div>
              <span className="text-[10px] text-white/60">Reflected over Re axis</span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#090D22] border border-purple-500/25 space-y-1">
              <span className="text-[10px] uppercase text-white/50 block">Product z · z̄</span>
              <div className="text-purple-300 text-sm font-bold">{modSq}</div>
              <span className="text-[10px] text-white/60">Identical to |z|²</span>
            </div>
          </div>

          {/* Polar Representation summary */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 text-xs font-mono space-y-1">
            <span className="text-[10px] uppercase text-white/50 block">
              Polar Form: r(cos θ + i sin θ)
            </span>
            <div className="text-amber-300 overflow-x-auto text-[11.5px] py-0.5">
              {argDeg !== null ? (
                <InlineMath
                  math={`z \\approx ${modVal.toFixed(3)} [\\cos(${argDeg.toFixed(1)}^\\circ) + i\\sin(${argDeg.toFixed(1)}^\\circ)]`}
                />
              ) : (
                <InlineMath math="z = 0 \\quad (\\text{Argument undefined})" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
