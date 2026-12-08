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

export const YdseInterferenceLab: React.FC = () => {
  const [wavelengthNm, setWavelengthNm] = useState<number>(550); // nm
  const [slitDistMm, setSlitDistMm] = useState<number>(0.25); // d in mm
  const [screenDistM, setScreenDistM] = useState<number>(1.2); // D in meters
  const [slitRatio, setSlitRatio] = useState<number>(1.0); // I1/I2 (1.0 = equal)
  const [mediumIndex, setMediumIndex] = useState<number>(1.00); // 1.00 = air, 1.33 = water

  // Transparent Sheet Parameters
  const [hasSheet, setHasSheet] = useState<boolean>(false);
  const [sheetThicknessUm, setSheetThicknessUm] = useState<number>(4.0); // t in um
  const [sheetIndex, setSheetIndex] = useState<number>(1.50); // n_sheet

  const lightColor = wavelengthToRGB(wavelengthNm);

  // Physics Calculations
  const { effectiveLambdaNm, fringeWidthMm, fringeShiftMm, visibility } = useMemo(() => {
    const effLambda = wavelengthNm / mediumIndex; // nm
    // beta = (lambda * D) / d
    // lambda in m, D in m, d in m => beta in m
    const lambdaM = (effLambda * 1e-9);
    const dM = slitDistMm * 1e-3;
    const betaM = (lambdaM * screenDistM) / dM;
    const betaMmVal = betaM * 1000;

    // Fringe Shift: Delta y = (D / d) * (n_sheet - n_med) * t
    let shiftMmVal = 0;
    if (hasSheet) {
      const tM = sheetThicknessUm * 1e-6;
      const shiftM = (screenDistM / dM) * (sheetIndex - mediumIndex) * tM;
      shiftMmVal = shiftM * 1000;
    }

    // Visibility: V = 2*sqrt(I1*I2)/(I1 + I2)
    // Here let I2 = 1, I1 = slitRatio
    const I1 = slitRatio;
    const I2 = 1.0;
    const V = (2 * Math.sqrt(I1 * I2)) / (I1 + I2);

    return {
      effectiveLambdaNm: effLambda,
      fringeWidthMm: betaMmVal,
      fringeShiftMm: shiftMmVal,
      visibility: V
    };
  }, [wavelengthNm, mediumIndex, slitDistMm, screenDistM, hasSheet, sheetThicknessUm, sheetIndex, slitRatio]);

  const handleReset = () => {
    setWavelengthNm(550);
    setSlitDistMm(0.25);
    setScreenDistM(1.2);
    setSlitRatio(1.0);
    setMediumIndex(1.00);
    setHasSheet(false);
    setSheetThicknessUm(4.0);
    setSheetIndex(1.50);
  };

  // SVG Geometry
  const svgWidth = 640;
  const svgHeight = 320;
  const screenCenterY = 160;

  // We plot screen from y = -10mm to +10mm
  // Screen width in pixels is 140px on right
  const screenX = 550;
  const mmToPx = 10; // 1 mm = 10 px

  // Generate intensity profile points along screen
  const numSteps = 160;
  const graphPoints: string[] = [];
  const fringeSlices: { yPx: number; intensity: number }[] = [];

  const graphStartX = 340;
  const graphMaxAmp = 80;

  for (let i = 0; i <= numSteps; i++) {
    // y in mm from -14mm to +14mm
    const yMm = -14 + (i / numSteps) * 28;
    const yPx = screenCenterY - yMm * mmToPx;

    // Phase difference phi = 2*pi / beta * (y - shift)
    const effectiveY = yMm - fringeShiftMm;
    const phi = (2 * Math.PI * effectiveY) / fringeWidthMm;

    // Intensity: I = I1 + I2 + 2*sqrt(I1*I2)*cos(phi)
    // Normalized to max 1.0
    const cosVal = Math.cos(phi);
    const I1 = slitRatio;
    const I2 = 1.0;
    const maxI = (Math.sqrt(I1) + Math.sqrt(I2)) ** 2;
    const curI = (I1 + I2 + 2 * Math.sqrt(I1 * I2) * cosVal) / maxI;

    const plotX = graphStartX + curI * graphMaxAmp;
    graphPoints.push(`${plotX},${yPx}`);

    if (i % 2 === 0) {
      fringeSlices.push({ yPx, intensity: curI });
    }
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-violet-500/20 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Lab • Simulation 24.04</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
            Young's Double-Slit Experiment (YDSE) Simulator
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Test changes in wavelength, slit distance, screen distance, medium immersion, and optical path shift via transparent sheets.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setMediumIndex(mediumIndex === 1.00 ? 1.33 : 1.00)}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              mediumIndex > 1.05
                ? 'bg-cyan-500 text-black font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {mediumIndex > 1.05 ? 'Immersed in Water (n=1.33)' : 'Air Medium'}
          </button>
          <button
            onClick={() => setHasSheet(!hasSheet)}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              hasSheet
                ? 'bg-amber-500 text-black font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {hasSheet ? 'Thin Mica Sheet: ON' : 'Mica Sheet: OFF'}
          </button>
        </div>
      </div>

      {/* Control Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
        {/* Wavelength Slider */}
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
            className="w-full cursor-pointer accent-violet-400"
          />
        </div>

        {/* Slit Distance d */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Slit Distance (d):</span>
            <span className="text-cyan-400 font-bold">{slitDistMm.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min={0.10}
            max={0.50}
            step={0.02}
            value={slitDistMm}
            onChange={(e) => setSlitDistMm(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-cyan-400"
          />
        </div>

        {/* Screen Distance D */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Screen Distance (D):</span>
            <span className="text-emerald-400 font-bold">{screenDistM.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min={0.6}
            max={2.0}
            step={0.1}
            value={screenDistM}
            onChange={(e) => setScreenDistM(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-emerald-400"
          />
        </div>

        {/* Slit Intensity Ratio */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Intensity Ratio (I₁:I₂):</span>
            <span className="text-amber-400 font-bold">{slitRatio.toFixed(1)} : 1</span>
          </div>
          <input
            type="range"
            min={0.1}
            max={4.0}
            step={0.1}
            value={slitRatio}
            onChange={(e) => setSlitRatio(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-amber-400"
          />
        </div>
      </div>

      {/* Transparent Sheet Sub-controls (if active) */}
      {hasSheet && (
        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-1">
            <div className="flex justify-between text-amber-300">
              <span>Sheet Thickness (t):</span>
              <span className="font-bold">{sheetThicknessUm.toFixed(1)} μm</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={12.0}
              step={0.5}
              value={sheetThicknessUm}
              onChange={(e) => setSheetThicknessUm(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-amber-300">
              <span>Sheet Refractive Index (n):</span>
              <span className="font-bold">{sheetIndex.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.30}
              max={1.80}
              step={0.05}
              value={sheetIndex}
              onChange={(e) => setSheetIndex(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* SVG Canvas Simulator */}
      <div className="relative rounded-2xl overflow-hidden bg-[#030616] border border-white/10 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[380px] select-none"
        >
          {/* Background tint for water if immersed */}
          {mediumIndex > 1.05 && (
            <rect x="0" y="0" width={svgWidth} height={svgHeight} fill="rgba(6, 182, 212, 0.08)" />
          )}

          {/* Double Slit Barrier at x = 80 */}
          <line x1="80" y1="20" x2="80" y2="135" stroke="#64748b" strokeWidth="4" />
          <line x1="80" y1="145" x2="80" y2="175" stroke="#64748b" strokeWidth="4" />
          <line x1="80" y1="185" x2="80" y2="300" stroke="#64748b" strokeWidth="4" />

          {/* Slit Pinholes S1 and S2 */}
          <circle cx="80" cy="140" r="3" fill={lightColor} />
          <circle cx="80" cy="180" r="3" fill={lightColor} />
          <text x="55" y="143" fill="#cbd5e1" fontSize="11" fontFamily="monospace" fontWeight="bold">S₁</text>
          <text x="55" y="183" fill="#cbd5e1" fontSize="11" fontFamily="monospace" fontWeight="bold">S₂</text>

          {/* Slit separation d indicator */}
          <line x1="95" y1="140" x2="95" y2="180" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2,2" />
          <text x="105" y="164" fill="#38bdf8" fontSize="10" fontFamily="monospace">
            d = {slitDistMm.toFixed(2)} mm
          </text>

          {/* Transparent Sheet in front of S1 */}
          {hasSheet && (
            <g>
              <rect x="85" y="130" width="8" height="20" rx="1.5" fill="#f59e0b" fillOpacity="0.8" stroke="#fcd34d" strokeWidth="1" />
              <text x="96" y="128" fill="#f59e0b" fontSize="9" fontFamily="monospace">Mica Sheet</text>
            </g>
          )}

          {/* Optical Axis */}
          <line x1="80" y1={screenCenterY} x2={screenX} y2={screenCenterY} stroke="rgba(255,255,255,0.1)" strokeDasharray="3,3" />

          {/* Central Bright Fringe Line */}
          <line
            x1="80"
            y1={screenCenterY}
            x2={screenX}
            y2={screenCenterY - fringeShiftMm * mmToPx}
            stroke={lightColor}
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />

          {/* Screen Wall at x = screenX */}
          <line x1={screenX} y1="20" x2={screenX} y2="300" stroke="#cbd5e1" strokeWidth="3" />
          <text x={screenX} y="15" fill="#cbd5e1" fontSize="10" fontFamily="monospace" textAnchor="middle">
            Screen (D = {screenDistM.toFixed(1)} m)
          </text>

          {/* Screen Photorealistic Interference Fringes (Colored Stripes) */}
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
              Fringes
            </text>
          </g>

          {/* Intensity vs Position Mathematical Plot */}
          <g>
            {/* Zero axis for graph */}
            <line x1={graphStartX} y1="20" x2={graphStartX} y2="300" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x={graphStartX} y="15" fill="#94a3b8" fontSize="10" fontFamily="monospace">
              I(y) Curve
            </text>

            {/* Smooth Cosine Squared Curve */}
            <polyline
              points={graphPoints.join(' ')}
              fill="none"
              stroke="#a78bfa"
              strokeWidth="2.2"
            />
          </g>

          {/* Central Maximum Marker */}
          <g transform={`translate(${screenX - 8}, ${screenCenterY - fringeShiftMm * mmToPx})`}>
            <polygon points="0,0 -8,-4 -8,4" fill="#f59e0b" />
            <text x="-12" y="3" fill="#f59e0b" fontSize="9" fontFamily="monospace" textAnchor="end">
              Central Max {hasSheet ? `(Shift: +${fringeShiftMm.toFixed(2)} mm)` : '(y=0)'}
            </text>
          </g>
        </svg>

        {/* Real-Time Telemetry Bar */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Fringe Width β:</span>
            <span className="text-cyan-400 font-bold">{fringeWidthMm.toFixed(2)} mm</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Central Shift Δy:</span>
            <span className="text-amber-400 font-bold">{fringeShiftMm.toFixed(2)} mm</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Fringe Visibility V:</span>
            <span className="text-emerald-400 font-bold">{(visibility * 100).toFixed(0)}%</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Effective Wavelength:</span>
            <span className="text-violet-400 font-bold">{effectiveLambdaNm.toFixed(0)} nm</span>
          </div>
        </div>
      </div>

      {/* Epistemological Summary Callout */}
      <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/20 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white block mb-0.5 font-heading">
            Key YDSE Mathematical Insights:
          </span>
          1. <strong>Fringe width <InlineMath math="\beta = \frac{\lambda D}{d}" /></strong> is strictly uniform across the entire pattern under the paraxial approximation (<InlineMath math="y \ll D" />).
          <br />2. When immersed in a medium of refractive index <InlineMath math="n" />, the wavelength contracts to <InlineMath math="\lambda/n" />, causing the fringes to compress: <InlineMath math="\beta' = \beta/n" />.
          <br />3. Inserting a thin transparent sheet introduces an extra optical path <InlineMath math="(n-1)t" />. This causes the entire fringe pattern to shift upward toward the covered slit by <InlineMath math="\Delta y = \frac{D}{d}(n-1)t" /> while leaving the individual fringe width <InlineMath math="\beta" /> completely unaltered!
        </div>
      </div>
    </div>
  );
};
