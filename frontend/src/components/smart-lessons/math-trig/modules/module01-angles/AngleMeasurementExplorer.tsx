import { useState } from 'react';
import { RotateCw, RefreshCw, Compass } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function AngleMeasurementExplorer() {
  const [angleDeg, setAngleDeg] = useState<number>(60);
  const [radius, setRadius] = useState<number>(5);
  const [direction, setDirection] = useState<'anticlockwise' | 'clockwise'>('anticlockwise');

  const signedDeg = direction === 'anticlockwise' ? angleDeg : -angleDeg;
  const radians = (signedDeg * Math.PI) / 180;
  const revolutions = Math.floor(Math.abs(angleDeg) / 360);
  const principalCoterminalDeg = ((signedDeg % 360) + 360) % 360;
  const principalCoterminalRad = (principalCoterminalDeg * Math.PI) / 180;

  // Arc length and sector area (magnitude)
  const positiveRad = (angleDeg * Math.PI) / 180;
  const arcLength = radius * positiveRad;
  const sectorArea = 0.5 * radius * radius * positiveRad;

  // Circular visualization params
  const cx = 130;
  const cy = 130;
  const rViz = 85;
  const angleRadForViz = (signedDeg * Math.PI) / 180;
  // Terminal arm endpoint (SVG y is inverted)
  const termX = cx + rViz * Math.cos(angleRadForViz);
  const termY = cy - rViz * Math.sin(angleRadForViz);

  // Large arc flag for SVG arc path
  const absMod360 = Math.abs(signedDeg) % 360;
  const largeArcFlag = absMod360 > 180 ? 1 : 0;
  const sweepFlag = direction === 'anticlockwise' ? 0 : 1;

  // Small arc indicator for the angle
  const arcIndicatorRadius = 30;
  const arcIndX = cx + arcIndicatorRadius * Math.cos(angleRadForViz);
  const arcIndY = cy - arcIndicatorRadius * Math.sin(angleRadForViz);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 01 • Geometry of Rotation
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Angle Measurement, Arc Length &amp; Sector Area Explorer
          </h4>
        </div>
        <button
          onClick={() => {
            setAngleDeg(60);
            setRadius(5);
            setDirection('anticlockwise');
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Circular Visualization */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-3 rounded-xl bg-black/40 border border-white/5">
          <svg viewBox="0 0 260 260" className="w-full max-w-[240px] aspect-square">
            {/* Background grid circles */}
            <circle cx={cx} cy={cy} r={rViz} fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r={rViz * 0.5} fill="none" stroke="rgba(255,255,255,0.05)" />

            {/* Coordinate axes */}
            <line x1={20} y1={cy} x2={240} y2={cy} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1={cx} y1={20} x2={cx} y2={240} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

            {/* Sector filled area */}
            {absMod360 > 0 && absMod360 < 360 && (
              <path
                d={`M ${cx} ${cy} L ${cx + rViz} ${cy} A ${rViz} ${rViz} 0 ${largeArcFlag} ${sweepFlag} ${termX} ${termY} Z`}
                fill="rgba(245, 158, 11, 0.15)"
                stroke="none"
              />
            )}

            {/* Initial Arm (along +x) */}
            <line x1={cx} y1={cy} x2={cx + rViz} y2={cy} stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx={cx + rViz} cy={cy} r="3" fill="#38bdf8" />

            {/* Terminal Arm */}
            <line x1={cx} y1={cy} x2={termX} y2={termY} stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx={termX} cy={termY} r="4" fill="#fbbf24" />

            {/* Arc angle indicator */}
            {absMod360 > 5 && absMod360 < 355 && (
              <path
                d={`M ${cx + arcIndicatorRadius} ${cy} A ${arcIndicatorRadius} ${arcIndicatorRadius} 0 ${largeArcFlag} ${sweepFlag} ${arcIndX} ${arcIndY}`}
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.8"
              />
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3.5" fill="#ffffff" />
            <text x={cx - 10} y={cy + 14} fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">O</text>
            <text x={242} y={cy + 3} fill="#38bdf8" fontSize="8" fontFamily="monospace">+x</text>
            <text x={cx - 3} y={15} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">+y</text>
          </svg>
          <div className="flex items-center justify-between w-full text-[11px] font-mono text-white/50 px-2 pt-2 border-t border-white/5">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8]" /> Initial Arm (0°)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]" /> Terminal Arm ({signedDeg}°)
            </span>
          </div>
        </div>

        {/* Controls & Real-Time Calculation */}
        <div className="lg:col-span-7 space-y-4">
          {/* Angle Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Rotation Angle:</span>
              <span className="text-amber-300 font-bold font-heading">{angleDeg}° ({radians.toFixed(3)} rad)</span>
            </div>
            <input
              type="range"
              min="0"
              max="720"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
            <div className="flex gap-1.5 pt-1 overflow-x-auto no-scrollbar">
              {[30, 45, 60, 90, 120, 180, 270, 360, 450].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAngleDeg(preset)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all shrink-0 cursor-pointer ${
                    angleDeg === preset ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>

          {/* Radius Slider & Direction Toggle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Circle Radius (r):</span>
                <span className="text-cyan-300 font-bold">{radius} cm</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={radius}
                onChange={(e) => setRadius(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono text-white/70 block">Rotation Sense:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setDirection('anticlockwise')}
                  className={`flex-1 py-1 px-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    direction === 'anticlockwise' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold' : 'bg-white/5 text-white/60'
                  }`}
                >
                  + Anticlockwise
                </button>
                <button
                  onClick={() => setDirection('clockwise')}
                  className={`flex-1 py-1 px-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    direction === 'clockwise' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold' : 'bg-white/5 text-white/60'
                  }`}
                >
                  - Clockwise
                </button>
              </div>
            </div>
          </div>

          {/* Readout Panels */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-white/40 block">Radians (θ)</span>
              <span className="text-amber-300 font-bold text-xs">{radians.toFixed(4)} rad</span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-white/40 block">Coterminal [0, 360°)</span>
              <span className="text-cyan-300 font-bold text-xs">{principalCoterminalDeg.toFixed(1)}°</span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-white/40 block">Arc Length (s=rθ)</span>
              <span className="text-emerald-300 font-bold text-xs">{arcLength.toFixed(2)} cm</span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[10px] text-white/40 block">Sector Area (½r²θ)</span>
              <span className="text-purple-300 font-bold text-xs">{sectorArea.toFixed(2)} cm²</span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
            <strong>Key Derivation:</strong> <InlineMath math="\theta = \frac{s}{r}" /> requires radians! One revolution is <InlineMath math="2\pi\text{ rad} = 360^\circ" />, so <InlineMath math="1\text{ rad} = \frac{180^\circ}{\pi} \approx 57.296^\circ" />. Completed full turns: <strong className="text-white">{revolutions}</strong>.
          </div>
        </div>
      </div>
    </div>
  );
}
