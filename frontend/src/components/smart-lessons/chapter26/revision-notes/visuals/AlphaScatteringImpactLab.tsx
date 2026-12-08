import React, { useState, useId } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Zap, Compass, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';

interface TargetElement {
  name: string;
  symbol: string;
  Z: number;
}

const TARGETS: TargetElement[] = [
  { name: 'Gold', symbol: 'Au', Z: 79 },
  { name: 'Silver', symbol: 'Ag', Z: 47 },
  { name: 'Copper', symbol: 'Cu', Z: 29 },
  { name: 'Aluminum', symbol: 'Al', Z: 13 },
];

export const AlphaScatteringImpactLab: React.FC = () => {
  const gradientId = useId();
  const [targetIdx, setTargetIdx] = useState<number>(0);
  const [impactParamB, setImpactParamB] = useState<number>(18); // scaled 0 to 60 units (fm equivalent)
  const [energyMeV, setEnergyMeV] = useState<number>(5.5); // 4.0 to 8.0 MeV

  const target = TARGETS[targetIdx];

  // Physics formulas:
  // r_min = (1 / 4πε₀) * (2 * Z * e²) / K_α
  // With 1/(4πε₀) * e² ≈ 1.44 MeV·fm:
  // r_min = 2 * Z * 1.44 / K_α  (in femtometers)
  const rMinFm = (2 * target.Z * 1.44) / energyMeV;

  // Impact parameter b formula: b = (r_min / 2) * cot(θ / 2)
  // Therefore: cot(θ/2) = 2b / r_min  =>  tan(θ/2) = r_min / (2b)
  // θ = 2 * arctan(r_min / (2b))
  let thetaDeg: number;
  if (impactParamB === 0) {
    thetaDeg = 180;
  } else {
    const halfAngleRad = Math.atan((rMinFm / 2) / impactParamB);
    thetaDeg = (2 * halfAngleRad * 180) / Math.PI;
  }

  // Scattering probability factor N(θ) ∝ 1 / sin⁴(θ/2)
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const sinHalf = Math.sin(thetaRad / 2);
  const relProbability = sinHalf > 0.05 ? Math.min(9999, Math.round(1 / Math.pow(sinHalf, 4))) : 10000;

  // SVG dimensions
  const width = 580;
  const height = 300;
  const nucleusX = 320;
  const nucleusY = 150;

  // Compute hyperbolic trajectory points for SVG
  // Asymptote 1: coming from x = 20, y = nucleusY - impactParamB * 2.2
  // Deflected towards angle thetaDeg
  const scale = 2.2;
  const bPixels = impactParamB * scale;
  const startY = nucleusY - bPixels;

  // Generate smooth trajectory path
  const numSteps = 40;
  const points: [number, number][] = [];
  const startX = 30;

  for (let i = 0; i <= numSteps; i++) {
    const t = i / numSteps; // 0 to 1
    // Approaching from left towards x = nucleusX
    if (t <= 0.6) {
      const segT = t / 0.6;
      const curX = startX + segT * (nucleusX - startX - Math.max(10, rMinFm * 1.5));
      // Hyperbolic deflection effect
      const distToNuc = nucleusX - curX;
      const dy = bPixels > 1 ? (bPixels * (1 + (rMinFm * scale * 0.3) / Math.max(15, distToNuc))) : 0;
      points.push([curX, nucleusY - dy]);
    } else {
      // Scattering away after closest approach
      const segT = (t - 0.6) / 0.4;
      const angleRad = (thetaDeg * Math.PI) / 180;
      // Head-on bounce back vs angled deflection
      const distAway = segT * 220;
      if (thetaDeg > 175) {
        // Head-on bounce backward
        const curX = nucleusX - (rMinFm * scale) - distAway;
        points.push([curX, nucleusY]);
      } else {
        // Angle deflection upwards
        const curX = nucleusX - Math.cos(angleRad) * distAway;
        const curY = nucleusY - Math.sin(angleRad) * distAway - bPixels;
        points.push([curX, curY]);
      }
    }
  }

  const pathD = points.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt[0]} ${pt[1]}` : `${acc} L ${pt[0]} ${pt[1]}`;
  }, '');

  return (
    <div className="p-5 rounded-2xl bg-[#070B1E] border border-cyan-500/20 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            Interactive Rutherford Scattering &amp; Impact Parameter Lab
          </span>
          <h4 className="text-base font-bold text-white mt-0.5">
            Coulomb Repulsion, Trajectory Deflection &amp; Distance of Closest Approach
          </h4>
        </div>
        <div className="flex items-center gap-2">
          {TARGETS.map((t, idx) => (
            <button
              key={t.symbol}
              onClick={() => setTargetIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                targetIdx === idx
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/30'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {t.name} ({t.symbol}, Z={t.Z})
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative rounded-xl bg-[#040612] border border-white/10 overflow-hidden flex justify-center p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-[620px] h-auto select-none"
        >
          <defs>
            <radialGradient id={`nucleusGlow-${gradientId}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="1" />
              <stop offset="40%" stopColor="#D97706" stopOpacity="0.8" />
              <stop offset="80%" stopColor="#B45309" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`beamGrad-${gradientId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Central Axis (b = 0 line) */}
          <line
            x1="20"
            y1={nucleusY}
            x2={width - 20}
            y2={nucleusY}
            stroke="#ffffff"
            strokeOpacity="0.15"
            strokeDasharray="4 4"
          />
          <text x="30" y={nucleusY + 16} fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Nuclear Axis (b = 0)
          </text>

          {/* Coulomb field rings around nucleus */}
          <circle cx={nucleusX} cy={nucleusY} r="70" fill="none" stroke="#F59E0B" strokeOpacity="0.1" strokeDasharray="3 3" />
          <circle cx={nucleusX} cy={nucleusY} r="45" fill="none" stroke="#F59E0B" strokeOpacity="0.2" strokeDasharray="3 3" />
          <circle cx={nucleusX} cy={nucleusY} r="25" fill="none" stroke="#F59E0B" strokeOpacity="0.3" />

          {/* Gold Target Nucleus */}
          <circle cx={nucleusX} cy={nucleusY} r="26" fill={`url(#nucleusGlow-${gradientId})`} />
          <circle cx={nucleusX} cy={nucleusY} r="9" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="1.5" />
          <text
            x={nucleusX}
            y={nucleusY + 3}
            textAnchor="middle"
            fill="#000000"
            fontSize="8"
            fontWeight="bold"
            fontFamily="monospace"
          >
            +{target.Z}e
          </text>

          {/* Impact parameter dimension guide */}
          {impactParamB > 0 && (
            <g>
              <line
                x1="90"
                y1={nucleusY}
                x2="90"
                y2={startY}
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              <circle cx="90" cy={nucleusY} r="2.5" fill="#38BDF8" />
              <circle cx="90" cy={startY} r="2.5" fill="#38BDF8" />
              <text x="96" y={(nucleusY + startY) / 2 + 4} fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                b = {impactParamB} fm
              </text>
            </g>
          )}

          {/* Alpha particle trajectory path */}
          <path
            d={pathD}
            fill="none"
            stroke={`url(#beamGrad-${gradientId})`}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Incoming Alpha Particle */}
          <circle cx={points[0][0]} cy={points[0][1]} r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={points[0][0] - 10} y={points[0][1] - 10} fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">
            α (+2e)
          </text>

          {/* Scattering Angle Visualizer */}
          <g transform={`translate(${nucleusX}, ${nucleusY})`}>
            {thetaDeg > 10 && thetaDeg < 175 && (
              <text x="50" y="-30" fill="#F43F5E" fontSize="12" fontWeight="bold" fontFamily="monospace">
                Deflection θ = {thetaDeg.toFixed(1)}°
              </text>
            )}
          </g>

          {/* Distance of closest approach marker (when b = 0) */}
          {impactParamB === 0 && (
            <g>
              <line
                x1={nucleusX}
                y1={nucleusY + 28}
                x2={nucleusX - rMinFm * scale}
                y2={nucleusY + 28}
                stroke="#10B981"
                strokeWidth="2"
              />
              <circle cx={nucleusX - rMinFm * scale} cy={nucleusY + 28} r="3" fill="#10B981" />
              <circle cx={nucleusX} cy={nucleusY + 28} r="3" fill="#10B981" />
              <text
                x={nucleusX - (rMinFm * scale) / 2}
                y={nucleusY + 44}
                textAnchor="middle"
                fill="#10B981"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                r_min = {rMinFm.toFixed(1)} fm
              </text>
            </g>
          )}
        </svg>

        {/* Floating Metrics Badge */}
        <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-xl p-3 text-xs font-mono space-y-1.5 shadow-lg">
          <div className="text-slate-400">
            Scattering Angle: <span className="text-rose-400 font-bold text-sm">{thetaDeg.toFixed(1)}°</span>
          </div>
          <div className="text-slate-400">
            Closest Approach <InlineMath math="r_{\min}" />:{' '}
            <span className="text-emerald-400 font-bold">{rMinFm.toFixed(1)} fm</span>
          </div>
          <div className="text-slate-400">
            Rel. Intensity <InlineMath math="N(\theta)" />:{' '}
            <span className="text-amber-400 font-bold">~{relProbability.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/5 p-4 rounded-xl border border-white/10 text-xs">
        {/* Slider 1: Impact Parameter b */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono">
            <span className="text-slate-300">Impact Parameter (b):</span>
            <span className="text-cyan-400 font-bold">{impactParamB} fm {impactParamB === 0 ? '(Head-on collision!)' : ''}</span>
          </div>
          <input
            type="range"
            min="0"
            max="45"
            step="1"
            value={impactParamB}
            onChange={(e) => setImpactParamB(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>0 fm (Backscatter 180°)</span>
            <span>20 fm (Large angle)</span>
            <span>45 fm (Grazing undeflected)</span>
          </div>
        </div>

        {/* Slider 2: Incident Alpha Energy */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono">
            <span className="text-slate-300">Alpha Kinetic Energy (K):</span>
            <span className="text-emerald-400 font-bold">{energyMeV.toFixed(1)} MeV</span>
          </div>
          <input
            type="range"
            min="4.0"
            max="9.0"
            step="0.2"
            value={energyMeV}
            onChange={(e) => setEnergyMeV(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>4.0 MeV (Larger r_min)</span>
            <span>5.5 MeV (Geiger-Marsden standard)</span>
            <span>9.0 MeV (Deeper probe)</span>
          </div>
        </div>
      </div>

      {/* Educational Callout */}
      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>IISER Key Takeaway:</strong> For head-on collision (<InlineMath math="b = 0" />), all kinetic energy converts into electrostatic potential energy at the turning point: <InlineMath math="K = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_{\min}} \implies r_{\min} \propto \frac{Z}{K}" />. Since <InlineMath math="N(\theta) \propto \frac{1}{\sin^4(\theta/2)}" />, deflections <InlineMath math="\theta > 90^\circ" /> are exceedingly rare (<InlineMath math="\sim 1 \text{ in } 8000" />), proving that 99.99% of atomic volume is empty space!
        </div>
      </div>
    </div>
  );
};
