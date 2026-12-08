import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

type LineFormType = 'slope-point' | 'two-point' | 'slope-intercept' | 'intercept' | 'normal' | 'general';

export const LineEquationBuilder: React.FC = () => {
  const [activeForm, setActiveForm] = useState<LineFormType>('slope-intercept');

  // Parameters for each form
  const [m, setM] = useState<number>(1.5);
  const [c, setC] = useState<number>(-1);

  const [x1, setX1] = useState<number>(1);
  const [y1, setY1] = useState<number>(2);

  const [x2, setX2] = useState<number>(4);
  const [y2, setY2] = useState<number>(5);

  const [intA, setIntA] = useState<number>(3);
  const [intB, setIntB] = useState<number>(2);

  const [normP, setNormP] = useState<number>(3);
  const [normOmega, setNormOmega] = useState<number>(45);

  const [genA, setGenA] = useState<number>(2);
  const [genB, setGenB] = useState<number>(-3);
  const [genC, setGenC] = useState<number>(6);

  // Compute equivalent General Form Ax + By + C = 0 for plotting
  let curA = 0;
  let curB = 0;
  let curC = 0;
  let latexDisplay = '';

  switch (activeForm) {
    case 'slope-intercept':
      // y = mx + c => mx - y + c = 0
      curA = m;
      curB = -1;
      curC = c;
      latexDisplay = `y = ${fmtNum(m)}x ${c >= 0 ? '+ ' + fmtNum(c) : '- ' + fmtNum(Math.abs(c))}`;
      break;
    case 'slope-point':
      // y - y1 = m(x - x1) => mx - y + (y1 - m*x1) = 0
      curA = m;
      curB = -1;
      curC = y1 - m * x1;
      latexDisplay = `y - (${y1}) = ${fmtNum(m)}(x - (${x1}))`;
      break;
    case 'two-point': {
      const dx = x2 - x1 || 1e-5;
      const dy = y2 - y1;
      curA = dy;
      curB = -dx;
      curC = dx * y1 - dy * x1;
      latexDisplay = `\\frac{y - (${y1})}{x - (${x1})} = \\frac{${y2} - (${y1})}{${x2} - (${x1})}`;
      break;
    }
    case 'intercept':
      // x/a + y/b = 1 => bx + ay - ab = 0
      curA = intB;
      curB = intA;
      curC = -(intA * intB);
      latexDisplay = `\\frac{x}{${fmtNum(intA)}} + \\frac{y}{${fmtNum(intB)}} = 1`;
      break;
    case 'normal': {
      const rad = (normOmega * Math.PI) / 180;
      curA = Math.cos(rad);
      curB = Math.sin(rad);
      curC = -normP;
      latexDisplay = `x\\cos(${normOmega}^\\circ) + y\\sin(${normOmega}^\\circ) = ${fmtNum(normP)}`;
      break;
    }
    case 'general':
      curA = genA;
      curB = genB;
      curC = genC;
      latexDisplay = `${genA}x ${genB >= 0 ? '+ ' + genB : '- ' + Math.abs(genB)}y ${genC >= 0 ? '+ ' + genC : '- ' + Math.abs(genC)} = 0`;
      break;
  }

  // Svg mapping: [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 200 + x * 26;
  const toSvgY = (y: number) => 130 - y * 26;

  // Compute two endpoints on boundary for line
  let xLeft = -6;
  let yLeft = Math.abs(curB) > 1e-5 ? -(curA * xLeft + curC) / curB : 0;
  let xRight = 6;
  let yRight = Math.abs(curB) > 1e-5 ? -(curA * xRight + curC) / curB : 0;

  if (Math.abs(curB) <= 1e-5) {
    // Vertical line x = -curC / curA
    xLeft = -curC / curA;
    xRight = -curC / curA;
    yLeft = -5;
    yRight = 5;
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="mb-3">
        <h4 className="text-sm font-bold text-amber-300">The 6 Standard Forms of Straight Line Equations</h4>
        <p className="text-xs text-slate-400">Select any standard form to inspect its parameters and graphical behavior</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-3">
        {(
          [
            ['slope-intercept', 'Slope-Intercept'],
            ['slope-point', 'Point-Slope'],
            ['two-point', 'Two-Point'],
            ['intercept', 'Intercept Form'],
            ['normal', 'Normal Form'],
            ['general', 'General Form'],
          ] as [LineFormType, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveForm(key)}
            className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
              activeForm === key
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={200} y1={10} x2={200} y2={250} stroke="#334155" strokeWidth="1" />
          <text x={382} y={134} fill="#64748b" fontSize="10">x</text>
          <text x={204} y={18} fill="#64748b" fontSize="10">y</text>

          {/* Line */}
          <line
            x1={toSvgX(xLeft)}
            y1={toSvgY(yLeft)}
            x2={toSvgX(xRight)}
            y2={toSvgY(yRight)}
            stroke="#38bdf8"
            strokeWidth="2.5"
          />

          {/* Normal vector segment if in normal form */}
          {activeForm === 'normal' && (
            <g>
              <line
                x1={200}
                y1={130}
                x2={toSvgX(normP * Math.cos((normOmega * Math.PI) / 180))}
                y2={toSvgY(normP * Math.sin((normOmega * Math.PI) / 180))}
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <circle
                cx={toSvgX(normP * Math.cos((normOmega * Math.PI) / 180))}
                cy={toSvgY(normP * Math.sin((normOmega * Math.PI) / 180))}
                r="4"
                fill="#f59e0b"
              />
              <text
                x={toSvgX(normP * Math.cos((normOmega * Math.PI) / 180)) + 6}
                y={toSvgY(normP * Math.sin((normOmega * Math.PI) / 180)) - 6}
                fill="#fbbf24"
                fontSize="10"
              >
                p = {normP}
              </text>
            </g>
          )}

          {/* Intercept markers if in intercept form */}
          {activeForm === 'intercept' && (
            <g>
              <circle cx={toSvgX(intA)} cy={130} r="4.5" fill="#10b981" />
              <text x={toSvgX(intA)} y={145} fill="#34d399" fontSize="10" textAnchor="middle">
                (a, 0)
              </text>
              <circle cx={200} cy={toSvgY(intB)} r="4.5" fill="#10b981" />
              <text x={185} y={toSvgY(intB) + 4} fill="#34d399" fontSize="10" textAnchor="end">
                (0, b)
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Dynamic Controls based on form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Adjust Parameters</div>
          {activeForm === 'slope-intercept' && (
            <div className="space-y-1.5">
              <div>
                <span className="text-sky-400">Slope m: {m}</span>
                <input type="range" min="-3" max="3" step="0.5" value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-sky-400" />
              </div>
              <div>
                <span className="text-sky-400">Y-intercept c: {c}</span>
                <input type="range" min="-4" max="4" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-sky-400" />
              </div>
            </div>
          )}
          {activeForm === 'slope-point' && (
            <div className="space-y-1.5">
              <div>
                <span className="text-sky-400">Fixed Point (x₁, y₁): ({x1}, {y1})</span>
                <div className="flex gap-2">
                  <input type="range" min="-4" max="4" value={x1} onChange={(e) => setX1(Number(e.target.value))} className="w-full accent-sky-400" />
                  <input type="range" min="-4" max="4" value={y1} onChange={(e) => setY1(Number(e.target.value))} className="w-full accent-sky-400" />
                </div>
              </div>
              <div>
                <span className="text-sky-400">Slope m: {m}</span>
                <input type="range" min="-3" max="3" step="0.5" value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-sky-400" />
              </div>
            </div>
          )}
          {activeForm === 'two-point' && (
            <div className="space-y-1.5">
              <div>
                <span className="text-sky-400">Point 1 (x₁, y₁): ({x1}, {y1})</span>
                <div className="flex gap-2">
                  <input type="range" min="-4" max="4" value={x1} onChange={(e) => setX1(Number(e.target.value))} className="w-full accent-sky-400" />
                  <input type="range" min="-4" max="4" value={y1} onChange={(e) => setY1(Number(e.target.value))} className="w-full accent-sky-400" />
                </div>
              </div>
              <div>
                <span className="text-purple-400">Point 2 (x₂, y₂): ({x2}, {y2})</span>
                <div className="flex gap-2">
                  <input type="range" min="-4" max="4" value={x2} onChange={(e) => setX2(Number(e.target.value))} className="w-full accent-purple-400" />
                  <input type="range" min="-4" max="4" value={y2} onChange={(e) => setY2(Number(e.target.value))} className="w-full accent-purple-400" />
                </div>
              </div>
            </div>
          )}
          {activeForm === 'intercept' && (
            <div className="space-y-1.5">
              <div>
                <span className="text-emerald-400">X-intercept a: {intA}</span>
                <input type="range" min="-5" max="5" value={intA} onChange={(e) => setIntA(Number(e.target.value) || 1)} className="w-full accent-emerald-400" />
              </div>
              <div>
                <span className="text-emerald-400">Y-intercept b: {intB}</span>
                <input type="range" min="-5" max="5" value={intB} onChange={(e) => setIntB(Number(e.target.value) || 1)} className="w-full accent-emerald-400" />
              </div>
            </div>
          )}
          {activeForm === 'normal' && (
            <div className="space-y-1.5">
              <div>
                <span className="text-amber-400">Normal Length p: {normP}</span>
                <input type="range" min="1" max="5" step="0.5" value={normP} onChange={(e) => setNormP(Number(e.target.value))} className="w-full accent-amber-400" />
              </div>
              <div>
                <span className="text-amber-400">Normal Angle ω: {normOmega}°</span>
                <input type="range" min="0" max="360" step="15" value={normOmega} onChange={(e) => setNormOmega(Number(e.target.value))} className="w-full accent-amber-400" />
              </div>
            </div>
          )}
          {activeForm === 'general' && (
            <div className="space-y-1.5">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <span className="text-slate-300">A: {genA}</span>
                  <input type="range" min="-4" max="4" value={genA} onChange={(e) => setGenA(Number(e.target.value))} className="w-full accent-slate-400" />
                </div>
                <div>
                  <span className="text-slate-300">B: {genB}</span>
                  <input type="range" min="-4" max="4" value={genB} onChange={(e) => setGenB(Number(e.target.value))} className="w-full accent-slate-400" />
                </div>
                <div>
                  <span className="text-slate-300">C: {genC}</span>
                  <input type="range" min="-6" max="6" value={genC} onChange={(e) => setGenC(Number(e.target.value))} className="w-full accent-slate-400" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 text-slate-300">
          <div className="text-slate-400 font-semibold text-[11px]">Equation Representation</div>
          <div className="p-2 bg-slate-900 rounded border border-slate-800 text-center overflow-x-auto">
            <BlockMath math={latexDisplay} />
          </div>
          <div className="pt-1 border-t border-slate-800 text-[11px] font-mono flex justify-between">
            <span className="text-slate-400">General Form Ax + By + C = 0:</span>
            <span className="text-amber-300 font-bold">
              {fmtNum(curA)}x {curB >= 0 ? '+ ' + fmtNum(curB) : '- ' + fmtNum(Math.abs(curB))}y {curC >= 0 ? '+ ' + fmtNum(curC) : '- ' + fmtNum(Math.abs(curC))} = 0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
