import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const DiscriminantGraphLab: React.FC = () => {
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(-2);
  const [c, setC] = useState<number>(-3);

  // Discriminant calculation
  const D = b * b - 4 * a * c;

  // Vertex coordinates (-b/(2a), -D/(4a))
  const vx = a !== 0 ? -b / (2 * a) : 0;
  const vy = a !== 0 ? -D / (4 * a) : 0;

  // Root calculations
  let natureOfRoots = '';
  let rootsDisplay = '';
  let complexRoots: { re: number; im: number }[] = [];

  if (a === 0) {
    natureOfRoots = 'Degenerate (Linear Function, a = 0)';
    rootsDisplay = b !== 0 ? `x = ${(-c / b).toFixed(2)}` : 'No roots / Identity';
  } else if (D > 0) {
    natureOfRoots = 'Two Distinct Real Roots (D > 0)';
    const r1 = (-b - Math.sqrt(D)) / (2 * a);
    const r2 = (-b + Math.sqrt(D)) / (2 * a);
    rootsDisplay = `x_1 = ${r1.toFixed(2)}, \\quad x_2 = ${r2.toFixed(2)}`;
  } else if (D === 0) {
    natureOfRoots = 'Two Equal Real Roots / Repeated Root (D = 0)';
    rootsDisplay = `x_1 = x_2 = ${vx.toFixed(2)} \\quad (\\text{multiplicity } 2)`;
  } else {
    natureOfRoots = 'Two Non-Real Complex Conjugate Roots (D < 0)';
    const re = -b / (2 * a);
    const im = Math.sqrt(-D) / (2 * Math.abs(a));
    complexRoots = [
      { re, im },
      { re, im: -im },
    ];
    rootsDisplay = `x = ${re.toFixed(2)} \\pm ${im.toFixed(2)}i`;
  }

  // Parabola SVG plot parameters
  const svgWidth = 260;
  const svgHeight = 220;
  const cx = svgWidth / 2;
  const cy = svgHeight / 2;
  const scaleX = 20;
  const scaleY = 12;

  // Generate parabola path
  const numPoints = 60;
  const xMin = -6;
  const xMax = 6;
  const pathD: string[] = [];

  for (let i = 0; i <= numPoints; i++) {
    const xVal = xMin + ((xMax - xMin) * i) / numPoints;
    const yVal = a * xVal * xVal + b * xVal + c;
    const px = cx + xVal * scaleX;
    const py = cy - yVal * scaleY;
    if (i === 0) pathD.push(`M ${px} ${py}`);
    else pathD.push(`L ${px} ${py}`);
  }

  // Mini Argand Plane for D < 0
  const argCx = 65;
  const argCy = 65;
  const argScale = 18;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Discriminant &amp; Nature of Roots Lab
          </span>
          <span className="text-[11px] text-white/60">
            Real parabolic curve on coordinate plane + companion Argand plane when <InlineMath math="D < 0" />
          </span>
        </div>

        <button
          onClick={() => {
            setA(1);
            setB(-2);
            setC(-3);
          }}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono cursor-pointer self-start sm:self-auto"
        >
          Reset (x² - 2x - 3)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Parabola Plot SVG */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full max-w-xs h-auto select-none font-mono rounded-xl border border-white/10 bg-[#090D22]"
            >
              {/* Axes */}
              <line x1="15" y1={cy} x2={svgWidth - 15} y2={cy} stroke="#ffffff30" strokeWidth="1.5" />
              <line x1={cx} y1="15" x2={cx} y2={svgHeight - 15} stroke="#ffffff30" strokeWidth="1.5" />
              <text x={svgWidth - 22} y={cy - 5} fill="#ffffff50" fontSize="9">
                x
              </text>
              <text x={cx + 6} y="22" fill="#ffffff50" fontSize="9">
                y
              </text>

              {/* Axis of symmetry */}
              {a !== 0 && (
                <line
                  x1={cx + vx * scaleX}
                  y1="10"
                  x2={cx + vx * scaleX}
                  y2={svgHeight - 10}
                  stroke="#6366F140"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              )}

              {/* Parabola curve */}
              <path
                d={pathD.join(' ')}
                fill="none"
                stroke={D > 0 ? '#10B981' : D === 0 ? '#F59E0B' : '#EF4444'}
                strokeWidth="2.5"
              />

              {/* Vertex Point */}
              {a !== 0 && (
                <circle
                  cx={cx + vx * scaleX}
                  cy={cy - vy * scaleY}
                  r="5"
                  fill="#F59E0B"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              )}

              {/* Real x-intercepts when D >= 0 */}
              {a !== 0 && D > 0 && (
                <>
                  <circle
                    cx={cx + ((-b - Math.sqrt(D)) / (2 * a)) * scaleX}
                    cy={cy}
                    r="4.5"
                    fill="#10B981"
                    stroke="#ffffff"
                  />
                  <circle
                    cx={cx + ((-b + Math.sqrt(D)) / (2 * a)) * scaleX}
                    cy={cy}
                    r="4.5"
                    fill="#10B981"
                    stroke="#ffffff"
                  />
                </>
              )}
              {a !== 0 && D === 0 && (
                <circle cx={cx + vx * scaleX} cy={cy} r="5" fill="#F59E0B" stroke="#ffffff" />
              )}
            </svg>

            {/* Companion Argand Plane Overlay when D < 0 */}
            {D < 0 && a !== 0 && (
              <div className="absolute bottom-2 right-2 p-2 rounded-xl bg-[#050814]/95 border border-purple-500/40 shadow-xl space-y-1">
                <span className="text-[9px] font-mono uppercase text-purple-300 font-bold block">
                  Argand Plane (Complex Roots)
                </span>
                <svg viewBox="0 0 130 130" className="w-28 h-28 font-mono select-none">
                  <rect width="130" height="130" fill="#090D22" rx="8" />
                  <line x1="10" y1={argCy} x2="120" y2={argCy} stroke="#ffffff25" strokeWidth="1" />
                  <line x1={argCx} y1="10" x2={argCx} y2="120" stroke="#ffffff25" strokeWidth="1" />
                  <text x="110" y={argCy - 3} fill="#ffffff40" fontSize="7">
                    Re
                  </text>
                  <text x={argCx + 3} y="15" fill="#ffffff40" fontSize="7">
                    Im
                  </text>

                  {/* Complex conjugate roots */}
                  {complexRoots.map((cr, idx) => (
                    <g key={idx}>
                      <circle
                        cx={argCx + cr.re * argScale}
                        cy={argCy - cr.im * argScale}
                        r="3.5"
                        fill="#EC4899"
                        stroke="#ffffff"
                        strokeWidth="1"
                      />
                      <text
                        x={argCx + cr.re * argScale + 4}
                        y={argCy - cr.im * argScale + 3}
                        fill="#F472B6"
                        fontSize="7.5"
                        fontWeight="bold"
                      >
                        {idx === 0 ? 'z₁' : 'z₂'}
                      </text>
                    </g>
                  ))}
                  <line
                    x1={argCx + complexRoots[0].re * argScale}
                    y1={argCy - complexRoots[0].im * argScale}
                    x2={argCx + complexRoots[1].re * argScale}
                    y2={argCy - complexRoots[1].im * argScale}
                    stroke="#EC4899"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Sliders & Analytical Metrics */}
        <div className="lg:col-span-6 space-y-3 font-mono text-xs">
          {/* Sliders */}
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-white/70">Coefficient a: {a}</span>
              <input
                type="range"
                min="-3"
                max="3"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value, 10))}
                className="w-32 accent-cyan-400"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Coefficient b: {b}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={b}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-32 accent-amber-400"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Coefficient c: {c}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={c}
                onChange={(e) => setC(parseInt(e.target.value, 10))}
                className="w-32 accent-emerald-400"
              />
            </div>
          </div>

          {/* Metric cards */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-1">
              <span className="text-[10px] uppercase text-white/50 block">Discriminant D</span>
              <div
                className={`text-sm font-bold ${
                  D > 0 ? 'text-emerald-300' : D === 0 ? 'text-amber-300' : 'text-rose-300'
                }`}
              >
                D = {D}
              </div>
              <span className="text-[10px] text-white/60">b² - 4ac = ({b})² - 4({a})({c})</span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1">
              <span className="text-[10px] uppercase text-white/50 block">Vertex (h, k)</span>
              <div className="text-cyan-300 text-sm font-bold">
                ({vx.toFixed(2)}, {vy.toFixed(2)})
              </div>
              <span className="text-[10px] text-white/60">Extremum: {a > 0 ? 'Min' : 'Max'}</span>
            </div>
          </div>

          {/* Nature of Roots readout */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-[10px] uppercase text-white/50 block">Nature of Roots:</span>
            <div className="text-white font-bold">{natureOfRoots}</div>
            <div className="text-amber-300 text-[11.5px] pt-1">
              <InlineMath math={rootsDisplay} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
