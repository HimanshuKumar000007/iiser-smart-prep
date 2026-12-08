import React, { useState, useMemo } from 'react';
import { Box, Layers, RotateCcw, ShieldCheck, Sparkles, Activity } from 'lucide-react';

export const GaussLawLab: React.FC = () => {
  // Gaussian surface shape: 'sphere' | 'cylinder' | 'cube'
  const [surfaceShape, setSurfaceShape] = useState<'sphere' | 'cylinder' | 'cube'>('sphere');
  // Surface center x offset relative to magnet center (-80 to +80)
  const [surfaceOffsetX, setSurfaceOffsetX] = useState<number>(35);
  // Surface scale (radius/size: 30 to 80)
  const [surfaceSize, setSurfaceSize] = useState<number>(55);

  // Magnet properties: centered at (0,0), length = 70 (-35 to +35)
  // Pole N is at (+35, 0), Pole S is at (-35, 0)

  // Calculate flux in display arbitrary units (Wb)
  const { fluxOut, fluxIn, fluxNet, enclosureStatus } = useMemo(() => {
    // Since magnetic field lines form continuous closed loops, every line that enters must exit,
    // or if a pole is inside, the internal lines through the magnet cross the boundary as well.
    // Therefore, Net Flux is mathematically and physically IDENTICALLY ZERO.
    // For visual simulation, we show the absolute magnitude of flux streaming across the boundary:
    const distToCenter = Math.abs(surfaceOffsetX);
    const baseFlux = (120 / (distToCenter + 35)) * (surfaceSize / 50);

    const outVal = parseFloat(baseFlux.toFixed(2));
    const inVal = parseFloat((-baseFlux).toFixed(2));
    const netVal = 0.00;

    let status = 'Surface enclosing North Pole region';
    if (surfaceOffsetX < -20) {
      status = 'Surface enclosing South Pole region';
    } else if (Math.abs(surfaceOffsetX) <= 20 && surfaceSize > 50) {
      status = 'Surface enclosing entire Bar Magnet';
    } else if (Math.abs(surfaceOffsetX) > 65) {
      status = 'Surface located outside main magnet body';
    }

    return {
      fluxOut: outVal,
      fluxIn: inVal,
      fluxNet: netVal,
      enclosureStatus: status
    };
  }, [surfaceOffsetX, surfaceSize]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 my-6 text-slate-200">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Gaussian Surface & Magnetic Flux Laboratory
            </h3>
            <p className="text-xs text-slate-400">
              Shift and resize Gaussian closed boundaries around a bar magnet to verify that <span className="font-mono">&Phi;_{'{net}'} = &oint; \vec&#123;B&#125; \cdot d\vec&#123;A&#125; &equiv; 0.00\text&#123; Wb&#125;</span> identically.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {(['sphere', 'cylinder', 'cube'] as const).map((shape) => (
            <button
              key={shape}
              onClick={() => setSurfaceShape(shape)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize border transition cursor-pointer ${
                surfaceShape === shape
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              {shape}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* SVG Canvas */}
        <div className="lg:col-span-2 bg-[#050816] rounded-xl border border-slate-800/80 p-4 relative overflow-hidden flex flex-col items-center justify-center select-none">
          <span className="absolute top-2 left-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
            Closed Gaussian Surface Boundary in 2D Cross-Section
          </span>

          <svg viewBox="-160 -110 320 220" className="w-full h-64 sm:h-72">
            <defs>
              <linearGradient id="gaussN" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
              <linearGradient id="gaussS" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {/* Continuous closed loop field lines in background */}
            <g stroke="#38bdf8" strokeWidth="1" fill="none" opacity={0.3}>
              <path d="M 35,-10 C 70,-60 -70,-60 -35,-10" />
              <path d="M 35,10 C 70,60 -70,60 -35,10" />
              <path d="M 35,-15 C 120,-110 -120,-110 -35,-15" />
              <path d="M 35,15 C 120,110 -120,110 -35,15" />
              {/* Internal lines through the magnet S to N */}
              <line x1={-35} y1={-5} x2={35} y2={-5} stroke="#f59e0b" strokeWidth="1.5" />
              <line x1={-35} y1={5} x2={35} y2={5} stroke="#f59e0b" strokeWidth="1.5" />
            </g>

            {/* Central Bar Magnet */}
            <g>
              <rect x={-35} y={-12} width={35} height={24} rx={2} fill="url(#gaussS)" stroke="#60a5fa" strokeWidth="1" />
              <text x={-18} y={4} fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">S</text>

              <rect x={0} y={-12} width={35} height={24} rx={2} fill="url(#gaussN)" stroke="#f87171" strokeWidth="1" />
              <text x={18} y={4} fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">N</text>
            </g>

            {/* Gaussian Surface (Dashed Yellow/Emerald Boundary) */}
            <g transform={`translate(${surfaceOffsetX}, 0)`}>
              {surfaceShape === 'sphere' && (
                <circle
                  r={surfaceSize}
                  fill="#10b981"
                  fillOpacity="0.08"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}
              {surfaceShape === 'cylinder' && (
                <rect
                  x={-surfaceSize * 0.8}
                  y={-surfaceSize}
                  width={surfaceSize * 1.6}
                  height={surfaceSize * 2}
                  rx={surfaceSize * 0.3}
                  fill="#10b981"
                  fillOpacity="0.08"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}
              {surfaceShape === 'cube' && (
                <rect
                  x={-surfaceSize}
                  y={-surfaceSize}
                  width={surfaceSize * 2}
                  height={surfaceSize * 2}
                  rx={4}
                  fill="#10b981"
                  fillOpacity="0.08"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}

              {/* Center crosshair of Gaussian surface */}
              <circle cx={0} cy={0} r={3} fill="#10b981" />
              <text
                x={0}
                y={-surfaceSize - 6}
                fill="#10b981"
                fontSize="9"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                Closed Gaussian Boundary &Sscr;
              </text>
            </g>

            {/* Inward / Outward flux arrows indicator */}
            <g>
              <text x={-140} y={95} fill="#ef4444" fontSize="9" fontFamily="monospace">
                &Phi;_in (entering lines) &lt; 0
              </text>
              <text x={40} y={95} fill="#10b981" fontSize="9" fontFamily="monospace">
                &Phi;_out (exiting lines) &gt; 0
              </text>
            </g>
          </svg>
        </div>

        {/* Telemetry & Sliders */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Flux Telemetry
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                &Phi;_net = 0.00 Wb
              </span>
            </div>

            <p className="text-[11px] text-slate-400 italic font-mono">{enclosureStatus}</p>

            {/* Readouts */}
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-400">
                <span>Outward Flux (&Phi;_out):</span>
                <span className="font-mono font-bold text-emerald-400">+{fluxOut.toFixed(2)} Wb</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Inward Flux (&Phi;_in):</span>
                <span className="font-mono font-bold text-rose-400">{fluxIn.toFixed(2)} Wb</span>
              </div>
              <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                <span className="font-bold">Net Closed Flux (&Phi;_net):</span>
                <span className="font-mono font-extrabold text-amber-400">0.00 Wb (Identically)</span>
              </div>
            </div>

            {/* Slider 1: Position */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Surface Offset X:</span>
                <span className="font-mono text-amber-400 font-bold">{surfaceOffsetX} px</span>
              </div>
              <input
                type="range"
                min="-80"
                max="80"
                step="2"
                value={surfaceOffsetX}
                onChange={(e) => setSurfaceOffsetX(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Slider 2: Size */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Surface Radius/Size:</span>
                <span className="font-mono text-cyan-400 font-bold">{surfaceSize} px</span>
              </div>
              <input
                type="range"
                min="30"
                max="80"
                step="2"
                value={surfaceSize}
                onChange={(e) => setSurfaceSize(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 text-[11px] text-emerald-200/90 leading-relaxed space-y-1">
            <span className="font-bold text-emerald-400 block">Divergence Theorem Core:</span>
            <p>
              Even when the Gaussian surface tightly encloses only the North pole, the field lines inside the magnet body pass from South to North across the internal boundary, exactly balancing the external outward flux.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
