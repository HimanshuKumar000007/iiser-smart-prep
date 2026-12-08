import { useState } from 'react';
import { RotateCcw, ArrowRight, Gauge, Activity, Compass } from 'lucide-react';
import { InlineMath } from '../MathView';

export function PistonWorkLab() {
  const [processType, setProcessType] = useState<'isobaric' | 'linear' | 'isothermal'>('isobaric');
  const [vInitial, setVInitial] = useState<number>(2.0); // Liters
  const [vFinal, setVFinal] = useState<number>(6.0); // Liters
  const [pInitialKPa, setPInitialKPa] = useState<number>(250); // kPa
  const [pFinalKPa, setPFinalKPa] = useState<number>(100); // kPa (for linear path)
  const [moles] = useState<number>(1.0); // mol

  // Conversion: 1 L·kPa = 1 J
  const v1M3 = vInitial * 1e-3;
  const v2M3 = vFinal * 1e-3;
  const deltaVL = vFinal - vInitial;
  const deltaVM3 = v2M3 - v1M3;

  // Work calculation based on process:
  let workJ = 0;
  if (processType === 'isobaric') {
    // W = P * (V_f - V_i)
    workJ = (pInitialKPa * 1e3) * deltaVM3;
  } else if (processType === 'linear') {
    // Trapezoidal area: W = ((P_i + P_f) / 2) * (V_f - V_i)
    const pAvgPa = ((pInitialKPa + pFinalKPa) / 2) * 1e3;
    workJ = pAvgPa * deltaVM3;
  } else if (processType === 'isothermal') {
    // W = n R T ln(V_f / V_i) = P_i * V_i * ln(V_f / V_i)
    if (vInitial > 0 && vFinal > 0) {
      workJ = (pInitialKPa * 1e3 * v1M3) * Math.log(vFinal / vInitial);
    }
  }

  // Curve points for P-V SVG plot (Volume: 0 to 10 L -> X: 40 to 280; Pressure: 0 to 400 kPa -> Y: 150 to 20)
  const mapX = (v: number) => 40 + (v / 10) * 240;
  const mapY = (p: number) => 150 - (Math.min(400, Math.max(0, p)) / 400) * 130;

  // Generate path points
  const steps = 30;
  const pathPoints = Array.from({ length: steps }, (_, i) => {
    const v = vInitial + (deltaVL * i) / (steps - 1);
    let p = pInitialKPa;
    if (processType === 'isobaric') {
      p = pInitialKPa;
    } else if (processType === 'linear') {
      p = pInitialKPa + ((pFinalKPa - pInitialKPa) * i) / (steps - 1);
    } else if (processType === 'isothermal') {
      p = (pInitialKPa * vInitial) / Math.max(0.1, v);
    }
    return { v, p };
  });

  const curveD = pathPoints.reduce((acc, pt, idx) => {
    const x = mapX(pt.v);
    const y = mapY(pt.p);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  // Shaded polygon under curve down to P = 0 axis (Y = 150)
  const xStart = mapX(vInitial);
  const xEnd = mapX(vFinal);
  const yAxis = mapY(0);
  const shadeD = `${curveD} L ${xEnd} ${yAxis} L ${xStart} ${yAxis} Z`;

  const handleReset = () => {
    setProcessType('isobaric');
    setVInitial(2.0);
    setVFinal(6.0);
    setPInitialKPa(250);
    setPFinalKPa(100);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Piston Work &amp; P-V Integral Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50 flex flex-wrap items-center gap-1.5">
              Interactive work calculation (<InlineMath math="W = \int P \, dV" />) with signed area under the indicator curve
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            {(['isobaric', 'linear', 'isothermal'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setProcessType(mode)}
                className={`px-3 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                  processType === mode
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Animated Piston Visual & P-V Diagram */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              P-V Indicator Diagram &amp; Signed Work Area
            </span>
            <span className={`font-mono font-bold ${workJ >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {workJ >= 0 ? 'Work Done BY Gas (W > 0)' : 'Work Done ON Gas (W < 0)'}
            </span>
          </div>

          {/* SVG P-V Graph */}
          <div className="w-full flex justify-center">
            <svg viewBox="0 0 300 170" className="w-full max-w-sm h-40 select-none">
              {/* Axes */}
              <line x1="40" y1="150" x2="280" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="40" y1="15" x2="40" y2="150" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Axis Labels */}
              <text x="275" y="165" fill="#94a3b8" fontSize="9" fontFamily="monospace">V (L)</text>
              <text x="12" y="22" fill="#94a3b8" fontSize="9" fontFamily="monospace">P (kPa)</text>

              {/* Ticks on V */}
              <text x="40" y="162" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
              <text x="100" y="162" fill="#64748b" fontSize="8" fontFamily="monospace">2.5</text>
              <text x="160" y="162" fill="#64748b" fontSize="8" fontFamily="monospace">5.0</text>
              <text x="220" y="162" fill="#64748b" fontSize="8" fontFamily="monospace">7.5</text>
              <text x="280" y="162" fill="#64748b" fontSize="8" fontFamily="monospace">10</text>

              {/* Ticks on P */}
              <text x="25" y="153" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
              <text x="20" y="118" fill="#64748b" fontSize="8" fontFamily="monospace">100</text>
              <text x="20" y="85" fill="#64748b" fontSize="8" fontFamily="monospace">200</text>
              <text x="20" y="53" fill="#64748b" fontSize="8" fontFamily="monospace">300</text>
              <text x="20" y="20" fill="#64748b" fontSize="8" fontFamily="monospace">400</text>

              {/* Shaded Work Integral Area */}
              <path
                d={shadeD}
                fill={workJ >= 0 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)'}
                stroke="none"
              />

              {/* Process Trajectory Curve */}
              <path
                d={curveD}
                fill="none"
                stroke={workJ >= 0 ? '#10b981' : '#f43f5e'}
                strokeWidth="2.5"
              />

              {/* Initial and Final State Circles */}
              <circle cx={xStart} cy={mapY(pInitialKPa)} r="4" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
              <circle
                cx={xEnd}
                cy={mapY(processType === 'isobaric' ? pInitialKPa : processType === 'linear' ? pFinalKPa : (pInitialKPa * vInitial) / vFinal)}
                r="4"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="1.5"
              />

              {/* Labels for Initial and Final */}
              <text x={xStart} y={mapY(pInitialKPa) - 7} fill="#f59e0b" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                State 1 ({vInitial}L, {pInitialKPa}kPa)
              </text>
              <text
                x={xEnd}
                y={mapY(processType === 'isobaric' ? pInitialKPa : processType === 'linear' ? pFinalKPa : (pInitialKPa * vInitial) / vFinal) - 7}
                fill="#38bdf8"
                fontSize="8"
                textAnchor="middle"
                fontFamily="monospace"
                fontWeight="bold"
              >
                State 2 ({vFinal}L)
              </text>
            </svg>
          </div>

          {/* Piston Graphical Illustration */}
          <div className="relative w-full h-16 rounded-xl border border-white/10 bg-black/40 p-2 flex items-center justify-between font-mono text-xs">
            <span className="text-white/60">Cylinder Bore:</span>
            <div className="flex-1 mx-3 h-8 rounded bg-white/5 border border-white/10 relative overflow-hidden flex items-center">
              {/* Expanding gas block */}
              <div
                className="h-full bg-gradient-to-r from-amber-500/30 to-amber-500/60 border-r-4 border-amber-400 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(10, (vFinal / 10) * 100))}%` }}
              />
              <span className="absolute left-2 text-[10px] text-amber-300 font-bold">
                Gas Volume: {vFinal.toFixed(1)} L
              </span>
            </div>
            <span className="text-cyan-300 font-bold">{deltaVL >= 0 ? `+${deltaVL.toFixed(1)} L (Exp)` : `${deltaVL.toFixed(1)} L (Comp)`}</span>
          </div>
        </div>

        {/* Sliders & Configuration */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Initial Volume */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Initial Volume (V_i):</span>
              <span className="font-mono text-amber-300 font-bold">{vInitial.toFixed(1)} L</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.2"
              value={vInitial}
              onChange={(e) => setVInitial(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Final Volume */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Final Volume (V_f):</span>
              <span className="font-mono text-cyan-300 font-bold">{vFinal.toFixed(1)} L</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="9.0"
              step="0.2"
              value={vFinal}
              onChange={(e) => setVFinal(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Initial Pressure */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Initial Pressure (P_i):</span>
              <span className="font-mono text-orange-400 font-bold">{pInitialKPa} kPa</span>
            </div>
            <input
              type="range"
              min="50"
              max="350"
              step="10"
              value={pInitialKPa}
              onChange={(e) => setPInitialKPa(parseInt(e.target.value, 10))}
              className="w-full accent-orange-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Final Pressure (if linear) */}
          {processType === 'linear' && (
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-white/80">
                <span>Final Pressure (P_f):</span>
                <span className="font-mono text-purple-400 font-bold">{pFinalKPa} kPa</span>
              </div>
              <input
                type="range"
                min="50"
                max="350"
                step="10"
                value={pFinalKPa}
                onChange={(e) => setPFinalKPa(parseInt(e.target.value, 10))}
                className="w-full accent-purple-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
            </div>
          )}

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-[11px] text-white/60 font-mono">
            {processType === 'isobaric' && 'Formula: W = P · ΔV'}
            {processType === 'linear' && 'Formula: W = ((P_i + P_f)/2) · ΔV'}
            {processType === 'isothermal' && 'Formula: W = P_i · V_i · ln(V_f / V_i)'}
          </div>
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Boundary Work Done W</span>
          <span className={`text-base sm:text-lg font-bold font-mono ${workJ >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {workJ >= 0 ? `+${workJ.toFixed(1)} J` : `${workJ.toFixed(1)} J`}
          </span>
          <span className="text-[10px] text-white/40 block">{workJ >= 0 ? 'Done BY system' : 'Done ON system'}</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Displacement ΔV</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {deltaVL >= 0 ? `+${deltaVL.toFixed(2)} L` : `${deltaVL.toFixed(2)} L`}
          </span>
          <span className="text-[10px] text-white/40 block">{(deltaVM3 * 1e3).toFixed(2)} × 10⁻³ m³</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Expansion Ratio</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {(vFinal / vInitial).toFixed(2)}×
          </span>
          <span className="text-[10px] text-white/40 block">V_f / V_i</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Sign Convention</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {deltaVL >= 0 ? 'W > 0' : 'W < 0'}
          </span>
          <span className="text-[10px] text-white/40 block">IUPAC / NCERT Standard</span>
        </div>
      </div>
    </div>
  );
}
