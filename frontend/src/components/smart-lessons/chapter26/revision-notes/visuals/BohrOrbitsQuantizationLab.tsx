import React, { useState, useId } from 'react';
import { InlineMath } from '../../MathView';
import { Atom, Orbit, Gauge, Zap, Sparkles } from 'lucide-react';

interface HydrogenicIon {
  name: string;
  symbol: string;
  Z: number;
}

const IONS: HydrogenicIon[] = [
  { name: 'Hydrogen', symbol: '¹H', Z: 1 },
  { name: 'Helium Ion', symbol: 'He⁺', Z: 2 },
  { name: 'Lithium Ion', symbol: 'Li²⁺', Z: 3 },
  { name: 'Beryllium Ion', symbol: 'Be³⁺', Z: 4 },
];

export const BohrOrbitsQuantizationLab: React.FC = () => {
  const gradientId = useId();
  const [ionIdx, setIonIdx] = useState<number>(0);
  const [n, setN] = useState<number>(2);

  const ion = IONS[ionIdx];
  const Z = ion.Z;

  // Physics constants & Bohr Formulas:
  // r_n = 0.529 * (n^2 / Z) in Angstroms
  const rAngstrom = 0.529 * (Math.pow(n, 2) / Z);
  const rPm = rAngstrom * 100;

  // v_n = 2.18e6 * (Z / n) m/s
  const vMps = 2.18e6 * (Z / n);
  const vFractionC = Z / (137 * n);

  // Energies:
  const ETotal = -13.6 * (Math.pow(Z, 2) / Math.pow(n, 2));
  const EKinetic = -ETotal;
  const EPotential = 2 * ETotal;

  // Angular momentum: L = n * hbar = n * (h / 2π)
  const lUnits = n; // in units of hbar

  // Frequency and Time period:
  // f_1 for H = 6.58e15 Hz
  const fHz = 6.58e15 * (Math.pow(Z, 2) / Math.pow(n, 3));
  const tSec = 1 / fHz;

  // Magnetic field at center: B_n ∝ Z^3 / n^5
  const bTesla = 12.5 * (Math.pow(Z, 3) / Math.pow(n, 5));

  // SVG display properties
  const svgSize = 340;
  const cx = svgSize / 2;
  const cy = svgSize / 2;

  // Orbit radius in pixels (scaled so n=6 fits comfortably)
  // Max radius for n=6, Z=1 is 0.529 * 36 = 19.044 Å
  // We scale so n=6 has radius around 145px
  const maxOrbitPixels = 145;
  const getRadiusPx = (level: number) => {
    // Non-linear visual scale for visual clarity
    return 24 + ((level - 1) / 5) * (maxOrbitPixels - 24);
  };

  const currentRPx = getRadiusPx(n);

  return (
    <div className="p-5 rounded-2xl bg-[#070B1E] border border-cyan-500/20 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <Atom className="w-3.5 h-3.5" />
            Interactive Bohr Atom &amp; Quantized Scaling Lab
          </span>
          <h4 className="text-base font-bold text-white mt-0.5">
            Stationary Orbits, Kinetic/Potential Energy &amp; Virial Balance
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          {IONS.map((item, idx) => (
            <button
              key={item.symbol}
              onClick={() => setIonIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                ionIdx === idx
                  ? 'bg-amber-400 text-black font-bold shadow-md shadow-amber-400/30'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {item.symbol} (Z={item.Z})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Concentric Orbits SVG Visualizer (5 cols) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative rounded-2xl bg-[#040612] border border-white/10 p-3 shadow-inner">
            <svg viewBox={`0 0 ${svgSize} ${svgSize}`} className="w-[280px] h-[280px] sm:w-[310px] sm:h-[310px] select-none">
              <defs>
                <radialGradient id={`nuclGlow-${gradientId}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="1" />
                  <stop offset="60%" stopColor="#D97706" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Orbit Circles for n = 1 to 6 */}
              {[1, 2, 3, 4, 5, 6].map((lvl) => {
                const rPx = getRadiusPx(lvl);
                const isCurrent = lvl === n;
                return (
                  <g key={lvl}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={rPx}
                      fill="none"
                      stroke={isCurrent ? '#38BDF8' : '#ffffff'}
                      strokeOpacity={isCurrent ? 0.9 : 0.15}
                      strokeWidth={isCurrent ? 2 : 1}
                      strokeDasharray={isCurrent ? 'none' : '3 3'}
                    />
                    <text
                      x={cx + rPx + 4}
                      y={cy - 2}
                      fill={isCurrent ? '#38BDF8' : '#64748B'}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight={isCurrent ? 'bold' : 'normal'}
                    >
                      n={lvl}
                    </text>
                  </g>
                );
              })}

              {/* Central Nucleus */}
              <circle cx={cx} cy={cy} r="18" fill={`url(#nuclGlow-${gradientId})`} />
              <circle cx={cx} cy={cy} r="8" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="1.5" />
              <text
                x={cx}
                y={cy + 3}
                textAnchor="middle"
                fill="#000000"
                fontSize="8"
                fontWeight="bold"
                fontFamily="monospace"
              >
                +{Z}e
              </text>

              {/* Orbiting Electron on Current Level n */}
              <g transform={`rotate(45, ${cx}, ${cy})`}>
                <circle
                  cx={cx + currentRPx}
                  cy={cy}
                  r="6"
                  fill="#38BDF8"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="animate-pulse"
                />
                {/* Velocity Vector Arrow */}
                <line
                  x1={cx + currentRPx}
                  y1={cy}
                  x2={cx + currentRPx}
                  y2={cy - 28}
                  stroke="#10B981"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                <text
                  x={cx + currentRPx + 8}
                  y={cy - 12}
                  fill="#10B981"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  v_n
                </text>
              </g>
            </svg>

            {/* Virial Badge */}
            <div className="absolute bottom-2 left-2 right-2 text-center text-[10px] font-mono text-cyan-300 bg-slate-900/80 px-2 py-1 rounded-lg border border-cyan-500/20">
              Virial Theorem: <InlineMath math="E = -K = \frac{U}{2}" /> &bull; <InlineMath math="U = 2E" />
            </div>
          </div>
        </div>

        {/* Right: Real-time Quantitative Parameter Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {/* Level n Slider */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex justify-between items-center font-mono">
              <span className="text-xs text-slate-300 font-semibold">
                Principal Quantum Number (<InlineMath math="n" />):
              </span>
              <span className="text-base text-amber-400 font-bold bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/30">
                n = {n} {n === 1 ? '(Ground State)' : `(Excited State #${n - 1})`}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>n=1 (Ground)</span>
              <span>n=2 (1st Excited)</span>
              <span>n=3</span>
              <span>n=4</span>
              <span>n=5</span>
              <span>n=6</span>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            {/* Radius */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Orbit Radius (<InlineMath math="r_n \propto \frac{n^2}{Z}" />)</div>
              <div className="text-sm font-bold text-cyan-300 font-mono">{rAngstrom.toFixed(3)} Å</div>
              <div className="text-[10px] text-slate-400 font-mono">{rPm.toFixed(1)} pm</div>
            </div>

            {/* Velocity */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Speed (<InlineMath math="v_n \propto \frac{Z}{n}" />)</div>
              <div className="text-sm font-bold text-emerald-300 font-mono">{(vMps / 1e6).toFixed(2)} × 10⁶ m/s</div>
              <div className="text-[10px] text-slate-400 font-mono">c / {(1 / vFractionC).toFixed(1)} ({(vFractionC * 100).toFixed(2)}% c)</div>
            </div>

            {/* Total Energy */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Total Energy (<InlineMath math="E_n \propto \frac{Z^2}{n^2}" />)</div>
              <div className="text-sm font-bold text-rose-400 font-mono">{ETotal.toFixed(2)} eV</div>
              <div className="text-[10px] text-slate-400 font-mono">Bound state (&lt; 0)</div>
            </div>

            {/* Kinetic Energy */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Kinetic Energy (<InlineMath math="K = -E" />)</div>
              <div className="text-sm font-bold text-amber-300 font-mono">+{EKinetic.toFixed(2)} eV</div>
              <div className="text-[10px] text-slate-400 font-mono">Always positive</div>
            </div>

            {/* Potential Energy */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Potential Energy (<InlineMath math="U = 2E" />)</div>
              <div className="text-sm font-bold text-purple-300 font-mono">{EPotential.toFixed(2)} eV</div>
              <div className="text-[10px] text-slate-400 font-mono">Attractive Coulomb</div>
            </div>

            {/* Angular Momentum */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Ang. Momentum (<InlineMath math="L \propto n" />)</div>
              <div className="text-sm font-bold text-sky-300 font-mono">{lUnits} ℏ</div>
              <div className="text-[10px] text-slate-400 font-mono">Independent of Z!</div>
            </div>

            {/* Time Period */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono">Period (<InlineMath math="T_n \propto \frac{n^3}{Z^2}" />)</div>
              <div className="text-sm font-bold text-teal-300 font-mono">{(tSec * 1e16).toFixed(2)} × 10⁻¹⁶ s</div>
              <div className="text-[10px] text-slate-400 font-mono">f = {(fHz / 1e15).toFixed(2)} PHz</div>
            </div>

            {/* Magnetic Field at Nucleus */}
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5 col-span-2 sm:col-span-2">
              <div className="text-[10px] text-slate-400 font-mono">Center Magnetic Field (<InlineMath math="B_n \propto \frac{Z^3}{n^5}" />)</div>
              <div className="text-sm font-bold text-indigo-300 font-mono">{bTesla >= 0.01 ? bTesla.toFixed(2) : bTesla.toExponential(2)} Tesla</div>
              <div className="text-[10px] text-slate-400 font-mono">Super-strong nuclear B-field</div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Yield Callout */}
      <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200/90 leading-relaxed flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong>IISER IAT Pro-Tip:</strong> Pay extreme attention to the power exponents of <InlineMath math="n" /> and <InlineMath math="Z" />!
          Orbit radius <InlineMath math="r_n \propto n^2/Z" />, speed <InlineMath math="v_n \propto Z/n" />, orbital time period <InlineMath math="T_n \propto n^3/Z^2" />, orbital current <InlineMath math="I_n \propto Z^2/n^3" />, and center magnetic field <InlineMath math="B_n \propto Z^3/n^5" />. Also remember: angular momentum <InlineMath math="L = n\hbar" /> depends <em>strictly</em> on <InlineMath math="n" /> and is completely independent of <InlineMath math="Z" />!
        </div>
      </div>
    </div>
  );
};
