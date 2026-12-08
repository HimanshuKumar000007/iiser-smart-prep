import React, { useMemo, useState } from 'react';
import { InlineMath } from '../../MathView';
import { c, div, powC, unary, X, verifyAntiderivativeSymbolic } from '../../integEngine';

type FamilyPreset = 'x2' | 'cos' | 'exp' | 'inv';

interface PresetSpec {
  label: string;
  fLatex: string;
  FLatex: string;
  f: (x: number) => number | null;
  F: (x: number) => number | null;
  xRange: [number, number];
  yRange: [number, number];
  defaultX0: number;
  disconnected?: boolean;
}

const PRESETS: Record<FamilyPreset, PresetSpec> = {
  x2: {
    label: 'x²',
    fLatex: String.raw`f(x) = x^2`,
    FLatex: String.raw`F(x) = \frac{x^3}{3} + C`,
    f: (x) => x * x,
    F: (x) => (x * x * x) / 3,
    xRange: [-2.4, 2.4],
    yRange: [-5.5, 5.5],
    defaultX0: 1.1,
  },
  cos: {
    label: 'cos x',
    fLatex: String.raw`f(x) = \cos x`,
    FLatex: String.raw`F(x) = \sin x + C`,
    f: (x) => Math.cos(x),
    F: (x) => Math.sin(x),
    xRange: [-3.4, 3.4],
    yRange: [-3.8, 3.8],
    defaultX0: 0.7,
  },
  exp: {
    label: 'eˣ',
    fLatex: String.raw`f(x) = e^x`,
    FLatex: String.raw`F(x) = e^x + C`,
    f: (x) => Math.exp(x),
    F: (x) => Math.exp(x),
    xRange: [-2.0, 1.7],
    yRange: [-3.5, 6.5],
    defaultX0: 0.6,
  },
  inv: {
    label: '1/x (Domain Split)',
    fLatex: String.raw`f(x) = \frac{1}{x} \;(x \neq 0)`,
    FLatex: String.raw`F(x) = \begin{cases} \ln(-x) + C_-, & x < 0 \\ \ln(x) + C_+, & x > 0 \end{cases}`,
    f: (x) => (Math.abs(x) < 0.08 ? null : 1 / x),
    F: (x) => (Math.abs(x) < 0.08 ? null : Math.log(Math.abs(x))),
    xRange: [-3.2, 3.2],
    yRange: [-4.5, 4.5],
    defaultX0: 1.2,
    disconnected: true,
  },
};

const FAMILY_SHIFTS = [-2, -1, 0, 1, 2];

export const AntiderivativeFamilyLab: React.FC = () => {
  const [preset, setPreset] = useState<FamilyPreset>('x2');
  const [cActive, setCActive] = useState<number>(1.2);
  const [cLeft, setCLeft] = useState<number>(-1.0);
  const [x0, setX0] = useState<number>(1.1);

  const spec = PRESETS[preset];

  const verification = useMemo(() => {
    if (preset === 'x2') {
      return verifyAntiderivativeSymbolic(div(powC(X, 3), c(3)), spec.f, [-1.5, 0.5, 1.5]);
    }
    if (preset === 'inv') {
      return verifyAntiderivativeSymbolic(unary('ln', unary('abs', X)), spec.f, [-1.5, -0.5, 0.5, 1.5]);
    }
    return null;
  }, [preset, spec.f]);

  const W = 480;
  const H = 260;
  const pad = { l: 42, r: 20, t: 18, b: 28 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;

  const [xMin, xMax] = spec.xRange;
  const [yMin, yMax] = spec.yRange;

  const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
  const sy = (y: number) => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;

  const buildBranchPath = (shiftFn: (x: number) => number, xLo: number, xHi: number): string => {
    const pts: string[] = [];
    const steps = 70;
    let penUp = true;
    for (let i = 0; i <= steps; i++) {
      const x = xLo + (i / steps) * (xHi - xLo);
      const base = spec.F(x);
      if (base === null) {
        penUp = true;
        continue;
      }
      const y = base + shiftFn(x);
      if (y < yMin - 1 || y > yMax + 1) {
        penUp = true;
        continue;
      }
      pts.push(`${penUp ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      penUp = false;
    }
    return pts.join(' ');
  };

  const clampedX0 = Math.min(xMax - 0.15, Math.max(xMin + 0.15, x0));
  const effectiveX0 = spec.disconnected && Math.abs(clampedX0) < 0.25 ? (clampedX0 >= 0 ? 0.35 : -0.35) : clampedX0;
  const slope = spec.f(effectiveX0);
  const fBaseAtX0 = spec.F(effectiveX0);
  const activeShiftAtX0 = spec.disconnected && effectiveX0 < 0 ? cLeft : cActive;

  const renderTangentSegment = (xCenter: number, yCenter: number, m: number, color: string, width = 2) => {
    const dx = 0.48;
    const x1 = xCenter - dx;
    const y1 = yCenter - m * dx;
    const x2 = xCenter + dx;
    const y2 = yCenter + m * dx;
    return (
      <line
        x1={sx(x1)}
        y1={sy(y1)}
        x2={sx(x2)}
        y2={sy(y2)}
        stroke={color}
        strokeWidth={width}
      />
    );
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 01 Lab · Family of Antiderivatives + C
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Parallel Vertical Shifts &amp; Identical Slope-Field Tangents
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          {(Object.keys(PRESETS) as FamilyPreset[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setPreset(k);
                setX0(PRESETS[k].defaultX0);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                preset === k
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {PRESETS[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Antiderivative family curves">
            {/* Axes */}
            <line x1={pad.l} y1={sy(0)} x2={pad.l + pw} y2={sy(0)} stroke="#334155" strokeWidth={1.2} />
            <line x1={sx(0)} y1={pad.t} x2={sx(0)} y2={pad.t + ph} stroke="#334155" strokeWidth={1.2} />

            {/* Asymptote line for 1/x */}
            {spec.disconnected && (
              <line x1={sx(0)} y1={pad.t} x2={sx(0)} y2={pad.t + ph} stroke="#f43f5e" strokeWidth={1.2} strokeDasharray="4 3" />
            )}

            {/* Vertical guide x = x0 */}
            <line x1={sx(effectiveX0)} y1={pad.t} x2={sx(effectiveX0)} y2={pad.t + ph} stroke="#a78bfa" strokeWidth={1} strokeDasharray="3 3" />

            {/* Family background curves */}
            {!spec.disconnected &&
              FAMILY_SHIFTS.map((cVal) => (
                <g key={cVal}>
                  <path
                    d={buildBranchPath(() => cVal, xMin, xMax)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity={0.32}
                    strokeWidth={1.5}
                  />
                  {slope !== null && fBaseAtX0 !== null && fBaseAtX0 + cVal >= yMin && fBaseAtX0 + cVal <= yMax && (
                    <>
                      {renderTangentSegment(effectiveX0, fBaseAtX0 + cVal, slope, '#34d399', 1.3)}
                      <circle cx={sx(effectiveX0)} cy={sy(fBaseAtX0 + cVal)} r={2.8} fill="#34d399" />
                    </>
                  )}
                </g>
              ))}

            {/* Active highlighted curve */}
            {spec.disconnected ? (
              <>
                <path d={buildBranchPath(() => cLeft, xMin, -0.09)} fill="none" stroke="#a78bfa" strokeWidth={2.5} />
                <path d={buildBranchPath(() => cActive, 0.09, xMax)} fill="none" stroke="#f59e0b" strokeWidth={2.5} />
              </>
            ) : (
              <path d={buildBranchPath(() => cActive, xMin, xMax)} fill="none" stroke="#f59e0b" strokeWidth={2.6} />
            )}

            {/* Highlighted tangent at (x0, F(x0)+C) */}
            {slope !== null && fBaseAtX0 !== null && (
              <g>
                {renderTangentSegment(effectiveX0, fBaseAtX0 + activeShiftAtX0, slope, '#f43f5e', 2.4)}
                <circle cx={sx(effectiveX0)} cy={sy(fBaseAtX0 + activeShiftAtX0)} r={4.5} fill="#f59e0b" stroke="#070A18" strokeWidth={1.5} />
              </g>
            )}

            <text x={pad.l + 6} y={pad.t + 12} fill="#94a3b8" fontSize={9.5}>
              x₀ = {effectiveX0.toFixed(2)} | Common slope F′(x₀) = f(x₀) = {slope !== null ? slope.toFixed(3) : 'undef'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-center">
            <div className="text-cyan-300">
              <InlineMath math={spec.fLatex} />
            </div>
            <div className="text-amber-300">
              <InlineMath math={spec.FLatex} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Probe <InlineMath math="x_0" />:</span>
              <span className="text-violet-300 font-bold">{effectiveX0.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={xMin + 0.2}
              max={xMax - 0.2}
              step={0.05}
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="w-full accent-violet-400 cursor-pointer"
            />

            <div className="flex justify-between pt-1">
              <span className="text-slate-300">{spec.disconnected ? 'Right constant C₊ (x > 0):' : 'Shift constant C:'}</span>
              <span className="text-amber-300 font-bold">{cActive >= 0 ? `+${cActive.toFixed(1)}` : cActive.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={-2.5}
              max={2.5}
              step={0.1}
              value={cActive}
              onChange={(e) => setCActive(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />

            {spec.disconnected && (
              <>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-300">Left constant C₋ (x &lt; 0):</span>
                  <span className="text-violet-300 font-bold">{cLeft >= 0 ? `+${cLeft.toFixed(1)}` : cLeft.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={cLeft}
                  onChange={(e) => setCLeft(parseFloat(e.target.value))}
                  className="w-full accent-violet-400 cursor-pointer"
                />
              </>
            )}
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-sans text-emerald-200 space-y-1">
            {spec.disconnected ? (
              <p>
                <strong>MVT Domain Split:</strong> Because <InlineMath math={String.raw`\mathbb{R}\setminus\{0\}`} /> has two disconnected intervals, <InlineMath math="C_-" /> and <InlineMath math="C_+" /> can differ while still satisfying <InlineMath math="F'(x) = 1/x" /> everywhere on <InlineMath math="x \neq 0" />.
              </p>
            ) : (
              <p>
                <strong>MVT Uniqueness:</strong> On a connected interval, any two antiderivatives differ strictly by a vertical constant shift <InlineMath math="C" />, keeping every tangent line parallel at <InlineMath math="x_0" />.
              </p>
            )}
            {verification?.verified && (
              <p className="text-[10px] font-mono text-cyan-300">
                Engine Symbolic Check: d/dx[{verification.derivativeTex ? 'F(x)' : ''}] matches f(x) (residual {verification.maxResidual.toExponential(1)})
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
