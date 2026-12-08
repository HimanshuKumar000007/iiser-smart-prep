import React, { useState, useMemo } from 'react';
import { RotateCcw, Sparkles, Sliders, Info, Eye, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

// Helper to convert wavelength (nm) to RGB string
function wavelengthToRGB(nm: number): string {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    g = 0.0;
    b = 1.0;
  } else if (nm >= 440 && nm < 490) {
    r = 0.0;
    g = (nm - 440) / (490 - 440);
    b = 1.0;
  } else if (nm >= 490 && nm < 510) {
    r = 0.0;
    g = 1.0;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1.0;
    b = 0.0;
  } else if (nm >= 580 && nm < 645) {
    r = 1.0;
    g = -(nm - 645) / (645 - 580);
    b = 0.0;
  } else if (nm >= 645 && nm <= 750) {
    r = 1.0;
    g = 0.0;
    b = 0.0;
  } else {
    r = 0.2; g = 0.8; b = 1.0;
  }
  return `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`;
}

export const SingleSlitDiffractionLab: React.FC = () => {
  const [slitWidthMm, setSlitWidthMm] = useState<number>(0.15); // a in mm
  const [wavelengthNm, setWavelengthNm] = useState<number>(550); // nm
  const [screenDistM, setScreenDistM] = useState<number>(1.2); // D in meters
  const [showCurve, setShowCurve] = useState<boolean>(true);

  const lightColor = wavelengthToRGB(wavelengthNm);

  // Physics Calculations
  const { angularHalfWidthMrad, centralWidthMm, secondaryWidthMm, firstMinAngleDeg } = useMemo(() => {
    const lambdaM = wavelengthNm * 1e-9;
    const aM = slitWidthMm * 1e-3;

    // theta_1 = lambda / a (in radians)
    const theta1Rad = lambdaM / aM;
    const theta1Deg = (theta1Rad * 180) / Math.PI;
    const theta1Mrad = theta1Rad * 1000;

    // Linear central width W = 2 * lambda * D / a
    const wM = (2 * lambdaM * screenDistM) / aM;
    const wMm = wM * 1000;

    // Secondary maxima width = lambda * D / a = W / 2
    const secMm = wMm / 2;

    return {
      angularHalfWidthMrad: theta1Mrad,
      firstMinAngleDeg: theta1Deg,
      centralWidthMm: wMm,
      secondaryWidthMm: secMm
    };
  }, [slitWidthMm, wavelengthNm, screenDistM]);

  const handleReset = () => {
    setSlitWidthMm(0.15);
    setWavelengthNm(550);
    setScreenDistM(1.2);
    setShowCurve(true);
  };

  // SVG Geometry
  const svgWidth = 640;
  const svgHeight = 320;
  const screenCenterY = 160;

  // Screen at x = 550
  const screenX = 540;
  const graphStartX = 300;
  const graphMaxAmp = 120;

  // Generate Sinc^2 intensity curve
  // I(theta) = I0 * (sin(alpha)/alpha)^2 where alpha = pi * a * sin(theta) / lambda
  // y on screen in mm: y = D * tan(theta) approx D * theta
  // alpha = pi * a * y / (lambda * D) = 2 * pi * y / W_central
  const numSteps = 160;
  const graphPoints: string[] = [];
  const fringeSlices: { yPx: number; intensity: number }[] = [];

  const mmToPx = 7.0; // scale factor
  const yRangeMm = 20; // from -20 mm to +20 mm

  for (let i = 0; i <= numSteps; i++) {
    const yMm = -yRangeMm + (i / numSteps) * (2 * yRangeMm);
    const yPx = screenCenterY - yMm * mmToPx;

    const alpha = (Math.PI * yMm) / (secondaryWidthMm); // alpha = pi * y / (lambda*D/a)
    let sincVal = 1.0;
    if (Math.abs(alpha) > 1e-4) {
      sincVal = Math.sin(alpha) / alpha;
    }
    const intensityVal = sincVal * sincVal; // 0.0 to 1.0

    const plotX = graphStartX + intensityVal * graphMaxAmp;
    graphPoints.push(`${plotX},${yPx}`);

    if (i % 2 === 0) {
      fringeSlices.push({ yPx, intensity: intensityVal });
    }
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Lab • Simulation 24.05</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
            Single-Slit Fraunhofer Diffraction Laboratory
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Examine how secondary wavelets across a single narrow aperture synthesize the central diffraction maximum and decaying sinc² side lobes.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            onClick={() => setShowCurve(!showCurve)}
            className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
              showCurve
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-white/5 border-white/5 text-slate-500'
            }`}
          >
            Sinc² Curve: {showCurve ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Control Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
        {/* Slit Width a */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Slit Width (a):</span>
            <span className="text-rose-400 font-bold">{slitWidthMm.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min={0.06}
            max={0.35}
            step={0.01}
            value={slitWidthMm}
            onChange={(e) => setSlitWidthMm(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-rose-400"
          />
        </div>

        {/* Wavelength λ */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wavelength (λ):</span>
            <span style={{ color: lightColor }} className="font-bold">{wavelengthNm} nm</span>
          </div>
          <input
            type="range"
            min={400}
            max={700}
            step={10}
            value={wavelengthNm}
            onChange={(e) => setWavelengthNm(parseInt(e.target.value))}
            className="w-full cursor-pointer accent-rose-400"
          />
        </div>

        {/* Screen Distance D */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Screen Distance (D):</span>
            <span className="text-cyan-400 font-bold">{screenDistM.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min={0.8}
            max={2.4}
            step={0.1}
            value={screenDistM}
            onChange={(e) => setScreenDistM(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-cyan-400"
          />
        </div>
      </div>

      {/* SVG Canvas Simulator */}
      <div className="relative rounded-2xl overflow-hidden bg-[#030616] border border-white/10 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[380px] select-none"
        >
          {/* Incoming Plane Wavefronts */}
          <g stroke={lightColor} strokeWidth="1.5" strokeOpacity="0.5">
            <line x1="20" y1="40" x2="20" y2="280" />
            <line x1="45" y1="40" x2="45" y2="280" />
            <line x1="70" y1="40" x2="70" y2="280" />
          </g>

          {/* Single Slit Barrier at x = 90 */}
          {/* Slit opening from y = screenCenterY - slitHeight to + slitHeight */}
          {(() => {
            const slitHeightPx = Math.max(12, slitWidthMm * 100);
            return (
              <g>
                <line x1="90" y1="20" x2="90" y2={screenCenterY - slitHeightPx} stroke="#64748b" strokeWidth="5" />
                <line x1="90" y1={screenCenterY + slitHeightPx} x2="90" y2="300" stroke="#64748b" strokeWidth="5" />
                <rect x="87" y={screenCenterY - slitHeightPx} width="6" height={2 * slitHeightPx} fill="none" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="2,2" />
                <text x="75" y={screenCenterY - slitHeightPx - 8} fill="#f43f5e" fontSize="10" fontFamily="monospace" textAnchor="end">
                  Slit a = {slitWidthMm.toFixed(2)} mm
                </text>
              </g>
            );
          })()}

          {/* Optical Axis */}
          <line x1="90" y1={screenCenterY} x2={screenX} y2={screenCenterY} stroke="rgba(255,255,255,0.12)" strokeDasharray="3,3" />

          {/* Diffracting Ray Lines towards Central Max and 1st Minima */}
          <line x1="90" y1={screenCenterY} x2={screenX} y2={screenCenterY} stroke={lightColor} strokeWidth="1.5" strokeOpacity="0.4" />
          <line
            x1="90"
            y1={screenCenterY}
            x2={screenX}
            y2={screenCenterY - (centralWidthMm / 2) * mmToPx}
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="3,2"
            strokeOpacity="0.6"
          />
          <line
            x1="90"
            y1={screenCenterY}
            x2={screenX}
            y2={screenCenterY + (centralWidthMm / 2) * mmToPx}
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="3,2"
            strokeOpacity="0.6"
          />

          {/* Screen Wall at x = screenX */}
          <line x1={screenX} y1="20" x2={screenX} y2="300" stroke="#cbd5e1" strokeWidth="3" />
          <text x={screenX} y="15" fill="#cbd5e1" fontSize="10" fontFamily="monospace" textAnchor="middle">
            Screen (D = {screenDistM.toFixed(1)} m)
          </text>

          {/* Photorealistic Diffraction Pattern on Screen */}
          <g transform={`translate(${screenX + 5}, 0)`}>
            {fringeSlices.map((slice, idx) => (
              <line
                key={idx}
                x1="0"
                y1={slice.yPx}
                x2="35"
                y2={slice.yPx}
                stroke={lightColor}
                strokeWidth="2.5"
                strokeOpacity={slice.intensity}
              />
            ))}
            <text x="18" y="315" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
              Pattern
            </text>
          </g>

          {/* Sinc² Intensity Curve */}
          {showCurve && (
            <g>
              <line x1={graphStartX} y1="20" x2={graphStartX} y2="300" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <text x={graphStartX} y="15" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                I(θ) Sinc² Profile
              </text>
              <polyline points={graphPoints.join(' ')} fill="none" stroke="#f43f5e" strokeWidth="2.2" />

              {/* Peak Intensity Annotations */}
              <text x={graphStartX + graphMaxAmp + 8} y={screenCenterY + 4} fill="#f43f5e" fontSize="10" fontFamily="monospace" fontWeight="bold">
                I₀ (100%)
              </text>
              <text
                x={graphStartX + graphMaxAmp * 0.045 + 8}
                y={screenCenterY - (centralWidthMm * 0.75) * mmToPx}
                fill="#f43f5e"
                fontSize="9"
                fontFamily="monospace"
              >
                1st Secondary (4.5%)
              </text>
            </g>
          )}

          {/* 1st Minimum Markers on Screen */}
          <g transform={`translate(${screenX - 8}, ${screenCenterY - (centralWidthMm / 2) * mmToPx})`}>
            <polygon points="0,0 -8,-4 -8,4" fill="#f59e0b" />
            <text x="-12" y="3" fill="#f59e0b" fontSize="9" fontFamily="monospace" textAnchor="end">
              1st Min (m = +1)
            </text>
          </g>
          <g transform={`translate(${screenX - 8}, ${screenCenterY + (centralWidthMm / 2) * mmToPx})`}>
            <polygon points="0,0 -8,-4 -8,4" fill="#f59e0b" />
            <text x="-12" y="3" fill="#f59e0b" fontSize="9" fontFamily="monospace" textAnchor="end">
              1st Min (m = -1)
            </text>
          </g>
        </svg>

        {/* Real-Time Telemetry Bar */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Central Max Width W:</span>
            <span className="text-rose-400 font-bold">{centralWidthMm.toFixed(2)} mm</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Secondary Max Width:</span>
            <span className="text-amber-400 font-bold">{secondaryWidthMm.toFixed(2)} mm (W/2)</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Angular Half-Width θ₁:</span>
            <span className="text-cyan-400 font-bold">{angularHalfWidthMrad.toFixed(2)} mrad ({firstMinAngleDeg.toFixed(2)}°)</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Side-Lobe Ratios:</span>
            <span className="text-emerald-300 font-bold">1 : 0.045 : 0.016</span>
          </div>
        </div>
      </div>

      {/* Epistemological Summary Callout */}
      <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white block mb-0.5 font-heading">
            Crucial Physical Takeaways of Single-Slit Diffraction:
          </span>
          1. <strong>Inverse Width Law:</strong> Notice that making the slit <em>narrower</em> causes the central maximum on the screen to become <em>wider</em> (<InlineMath math="W_{\text{central}} \propto 1/a" />)!
          <br />2. <strong>Double Width:</strong> The central maximum is exactly twice as wide as any of the secondary maxima (<InlineMath math="W_{\text{central}} = 2\beta_{\text{diff}}" />).
          <br />3. <strong>Sinc² Decay:</strong> Unlike YDSE where all bright fringes are equally intense (<InlineMath math="4I_0" />), in diffraction the secondary maxima intensities collapse violently: the 1st secondary peak is only <InlineMath math="4.5\%" /> of the central peak, and the 2nd is a mere <InlineMath math="1.6\%" />.
        </div>
      </div>
    </div>
  );
};
