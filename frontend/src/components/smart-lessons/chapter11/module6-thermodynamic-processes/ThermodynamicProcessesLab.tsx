import { useState } from 'react';
import { RotateCcw, Activity, ArrowRight, Layers, Sliders } from 'lucide-react';

export function ThermodynamicProcessesLab() {
  const [mode, setMode] = useState<'isothermal' | 'isobaric' | 'isochoric' | 'adiabatic' | 'cyclic'>('isothermal');
  const [gasType, setGasType] = useState<'monatomic' | 'diatomic'>('diatomic');
  const [vInitial, setVInitial] = useState<number>(2.0); // L
  const [vFinal, setVFinal] = useState<number>(6.0); // L
  const [pInitialKPa, setPInitialKPa] = useState<number>(300); // kPa
  const [moles] = useState<number>(1.0); // mol

  const R = 8.314462; // J/(mol·K)
  const gamma = gasType === 'monatomic' ? 5 / 3 : 7 / 5;
  const cv = gasType === 'monatomic' ? 1.5 * R : 2.5 * R;
  const cp = cv + R;

  const v1M3 = vInitial * 1e-3;
  const p1Pa = pInitialKPa * 1e3;
  const tInitialK = (p1Pa * v1M3) / (moles * R);

  // Calculate final state based on selected process:
  let v2M3 = vFinal * 1e-3;
  let p2Pa = p1Pa;
  let tFinalK = tInitialK;
  let workJ = 0;
  let heatJ = 0;
  let deltaUJ = 0;

  if (mode === 'isothermal') {
    // T = const => P_f = P_i * (V_i / V_f)
    tFinalK = tInitialK;
    p2Pa = (p1Pa * v1M3) / Math.max(1e-5, v2M3);
    workJ = p1Pa * v1M3 * Math.log(v2M3 / v1M3);
    deltaUJ = 0;
    heatJ = workJ;
  } else if (mode === 'isobaric') {
    // P = const => T_f = T_i * (V_f / V_i)
    p2Pa = p1Pa;
    tFinalK = (p2Pa * v2M3) / (moles * R);
    workJ = p1Pa * (v2M3 - v1M3);
    deltaUJ = moles * cv * (tFinalK - tInitialK);
    heatJ = moles * cp * (tFinalK - tInitialK);
  } else if (mode === 'isochoric') {
    // V = const => V_f = V_i, T_f = T_i * (P_f / P_i)
    v2M3 = v1M3;
    // We simulate a pressure change: say final pressure is halved or modified by slider
    const pTargetPa = 150 * 1e3;
    p2Pa = pTargetPa;
    tFinalK = (p2Pa * v2M3) / (moles * R);
    workJ = 0;
    deltaUJ = moles * cv * (tFinalK - tInitialK);
    heatJ = deltaUJ;
  } else if (mode === 'adiabatic') {
    // P V^gamma = const => P_f = P_i * (V_i / V_f)^gamma
    p2Pa = p1Pa * Math.pow(v1M3 / v2M3, gamma);
    tFinalK = (p2Pa * v2M3) / (moles * R);
    workJ = (p1Pa * v1M3 - p2Pa * v2M3) / (gamma - 1);
    deltaUJ = -workJ;
    heatJ = 0;
  } else if (mode === 'cyclic') {
    // Closed triangular cycle: A(2L, 100kPa) -> B(2L, 300kPa) -> C(6L, 100kPa) -> A
    const baseM3 = (6.0 - 2.0) * 1e-3;
    const heightPa = (300 - 100) * 1e3;
    workJ = 0.5 * baseM3 * heightPa; // 400 J
    deltaUJ = 0;
    heatJ = workJ;
  }

  // SVG Mapping (Volume: 0 to 10 L -> X: 40 to 280; Pressure: 0 to 450 kPa -> Y: 155 to 15)
  const mapX = (vL: number) => 40 + (vL / 10) * 240;
  const mapY = (pKPa: number) => 155 - (Math.min(450, Math.max(0, pKPa)) / 450) * 140;

  // Generate curve points for SVG
  const steps = 30;
  let pathPoints: { v: number; p: number }[] = [];

  if (mode === 'cyclic') {
    // Triangular vertices: A(2, 100), B(2, 300), C(6, 100), A
    pathPoints = [
      { v: 2.0, p: 100 },
      { v: 2.0, p: 300 },
      { v: 6.0, p: 100 },
      { v: 2.0, p: 100 }
    ];
  } else if (mode === 'isochoric') {
    pathPoints = [
      { v: vInitial, p: pInitialKPa },
      { v: vInitial, p: p2Pa / 1000 }
    ];
  } else {
    pathPoints = Array.from({ length: steps }, (_, i) => {
      const v = vInitial + ((vFinal - vInitial) * i) / (steps - 1);
      let p = pInitialKPa;
      if (mode === 'isothermal') {
        p = (pInitialKPa * vInitial) / Math.max(0.1, v);
      } else if (mode === 'isobaric') {
        p = pInitialKPa;
      } else if (mode === 'adiabatic') {
        p = pInitialKPa * Math.pow(vInitial / v, gamma);
      }
      return { v, p };
    });
  }

  const curveD = pathPoints.reduce((acc, pt, idx) => {
    const x = mapX(pt.v);
    const y = mapY(pt.p);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  // Shaded polygon under curve
  let shadeD = '';
  if (mode === 'cyclic') {
    shadeD = curveD + ' Z';
  } else {
    const xStart = mapX(pathPoints[0].v);
    const xEnd = mapX(pathPoints[pathPoints.length - 1].v);
    const yAxis = mapY(0);
    shadeD = `${curveD} L ${xEnd} ${yAxis} L ${xStart} ${yAxis} Z`;
  }

  const handleReset = () => {
    setMode('isothermal');
    setGasType('diatomic');
    setVInitial(2.0);
    setVFinal(6.0);
    setPInitialKPa(300);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              5-Mode Interactive P-V Process Explorer
            </h4>
            <p className="text-[11.5px] text-white/50">
              Live thermodynamic trajectories: Isothermal, Isobaric, Isochoric, Reversible Adiabatic &amp; Closed Cycles
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-wrap rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            {(['isothermal', 'isobaric', 'isochoric', 'adiabatic', 'cyclic'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {m}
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
        {/* Visual P-V Indicator Graph */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              P-V Indicator Diagram • Trajectory &amp; Area
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              {mode === 'cyclic' ? 'Clockwise Engine Cycle' : `Path: ${mode.toUpperCase()}`}
            </span>
          </div>

          {/* SVG P-V Graph */}
          <div className="w-full flex justify-center">
            <svg viewBox="0 0 300 170" className="w-full max-w-sm h-40 select-none">
              {/* Axes */}
              <line x1="40" y1="155" x2="280" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="40" y1="15" x2="40" y2="155" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Axis Labels */}
              <text x="275" y="167" fill="#94a3b8" fontSize="9" fontFamily="monospace">V (L)</text>
              <text x="12" y="22" fill="#94a3b8" fontSize="9" fontFamily="monospace">P (kPa)</text>

              {/* Ticks on V */}
              <text x="40" y="166" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
              <text x="100" y="166" fill="#64748b" fontSize="8" fontFamily="monospace">2.5</text>
              <text x="160" y="166" fill="#64748b" fontSize="8" fontFamily="monospace">5.0</text>
              <text x="220" y="166" fill="#64748b" fontSize="8" fontFamily="monospace">7.5</text>
              <text x="280" y="166" fill="#64748b" fontSize="8" fontFamily="monospace">10</text>

              {/* Ticks on P */}
              <text x="25" y="157" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
              <text x="20" y="122" fill="#64748b" fontSize="8" fontFamily="monospace">100</text>
              <text x="20" y="90" fill="#64748b" fontSize="8" fontFamily="monospace">200</text>
              <text x="20" y="58" fill="#64748b" fontSize="8" fontFamily="monospace">300</text>
              <text x="20" y="26" fill="#64748b" fontSize="8" fontFamily="monospace">400</text>

              {/* Shaded Work Integral Area */}
              <path
                d={shadeD}
                fill={mode === 'cyclic' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(245, 158, 11, 0.2)'}
                stroke="none"
              />

              {/* Process Curve */}
              <path
                d={curveD}
                fill="none"
                stroke={mode === 'adiabatic' ? '#ec4899' : mode === 'cyclic' ? '#38bdf8' : '#f59e0b'}
                strokeWidth="2.5"
              />

              {/* State Points */}
              {mode !== 'cyclic' ? (
                <>
                  <circle cx={mapX(pathPoints[0].v)} cy={mapY(pathPoints[0].p)} r="4" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx={mapX(pathPoints[pathPoints.length - 1].v)} cy={mapY(pathPoints[pathPoints.length - 1].p)} r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                  <text x={mapX(pathPoints[0].v)} y={mapY(pathPoints[0].p) - 7} fill="#f59e0b" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                    State 1
                  </text>
                  <text x={mapX(pathPoints[pathPoints.length - 1].v)} y={mapY(pathPoints[pathPoints.length - 1].p) - 7} fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                    State 2
                  </text>
                </>
              ) : (
                <>
                  <circle cx={mapX(2.0)} cy={mapY(100)} r="3.5" fill="#f59e0b" />
                  <circle cx={mapX(2.0)} cy={mapY(300)} r="3.5" fill="#f59e0b" />
                  <circle cx={mapX(6.0)} cy={mapY(100)} r="3.5" fill="#f59e0b" />
                  <text x={mapX(2.0) - 10} y={mapY(300) - 4} fill="#f59e0b" fontSize="8" fontFamily="monospace">B</text>
                  <text x={mapX(6.0) + 6} y={mapY(100) + 4} fill="#f59e0b" fontSize="8" fontFamily="monospace">C</text>
                  <text x={mapX(2.0) - 10} y={mapY(100) + 8} fill="#f59e0b" fontSize="8" fontFamily="monospace">A</text>
                </>
              )}
            </svg>
          </div>

          <div className="flex justify-between items-center text-[11px] font-mono text-white/60 px-2">
            <span>Slope dP/dV: <span className="text-amber-300 font-bold">{mode === 'adiabatic' ? 'γ · (P/V) (Steeper)' : mode === 'isothermal' ? '-(P/V)' : mode === 'isobaric' ? '0' : '∞'}</span></span>
            <span>γ = {gamma.toFixed(2)} ({gasType})</span>
          </div>
        </div>

        {/* Controls Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Gas Model */}
          <div className="space-y-1">
            <span className="text-white/80 font-bold block">Gas Model:</span>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <button
                onClick={() => setGasType('monatomic')}
                className={`py-1 rounded-lg text-center transition-all cursor-pointer ${
                  gasType === 'monatomic' ? 'bg-amber-500/20 border border-amber-500 text-amber-300 font-bold' : 'bg-white/5 border border-white/10 text-white/60'
                }`}
              >
                Monatomic (γ=1.67)
              </button>
              <button
                onClick={() => setGasType('diatomic')}
                className={`py-1 rounded-lg text-center transition-all cursor-pointer ${
                  gasType === 'diatomic' ? 'bg-amber-500/20 border border-amber-500 text-amber-300 font-bold' : 'bg-white/5 border border-white/10 text-white/60'
                }`}
              >
                Diatomic (γ=1.40)
              </button>
            </div>
          </div>

          {/* Volume Expansion Slider */}
          {mode !== 'isochoric' && mode !== 'cyclic' && (
            <div className="space-y-1">
              <div className="flex justify-between text-white/80">
                <span>Final Volume (V_f):</span>
                <span className="font-mono text-cyan-300 font-bold">{vFinal.toFixed(1)} L</span>
              </div>
              <input
                type="range"
                min="2.5"
                max="9.0"
                step="0.5"
                value={vFinal}
                onChange={(e) => setVFinal(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
            </div>
          )}

          {/* Initial Pressure Slider */}
          {mode !== 'cyclic' && (
            <div className="space-y-1">
              <div className="flex justify-between text-white/80">
                <span>Initial Pressure (P_i):</span>
                <span className="font-mono text-amber-300 font-bold">{pInitialKPa} kPa</span>
              </div>
              <input
                type="range"
                min="100"
                max="400"
                step="20"
                value={pInitialKPa}
                onChange={(e) => setPInitialKPa(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
            </div>
          )}

          {/* Process Explanatory Note */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1 text-[11px] text-white/70 font-sans">
            <span className="font-bold text-amber-300 block font-heading">Thermodynamic Law:</span>
            {mode === 'isothermal' && <p>T = const ⟹ ΔU = 0 ⟹ Q = W = nRT ln(V_f / V_i). Heat absorbed equals expansion work.</p>}
            {mode === 'isobaric' && <p>P = const ⟹ W = PΔV, Q = n C_p ΔT. Fraction of heat into work is 1 - 1/γ.</p>}
            {mode === 'isochoric' && <p>V = const ⟹ dV = 0 ⟹ W = 0, Q = ΔU = n C_v ΔT. Zero mechanical work.</p>}
            {mode === 'adiabatic' && <p>Q = 0 ⟹ W = -ΔU = (P_i V_i - P_f V_f)/(γ - 1). Gas cools dramatically on expansion!</p>}
            {mode === 'cyclic' && <p>ΔU_cycle = 0 ⟹ W_net = Area = 1/2 · (4.0 L) · (200 kPa) = +400 J.</p>}
          </div>
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Work Done W</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {workJ.toFixed(1)} J
          </span>
          <span className="text-[10px] text-white/40 block">Signed area under path</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Heat Exchanged Q</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {heatJ.toFixed(1)} J
          </span>
          <span className="text-[10px] text-white/40 block">{heatJ === 0 ? 'Q = 0 (Adiabatic)' : 'Boundary heat'}</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Internal Energy ΔU</span>
          <span className={`text-base sm:text-lg font-bold font-mono ${deltaUJ >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {deltaUJ.toFixed(1)} J
          </span>
          <span className="text-[10px] text-white/40 block">ΔU = n C_v ΔT</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Final Temperature T_f</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {tFinalK.toFixed(1)} K
          </span>
          <span className="text-[10px] text-white/40 block">{(tFinalK - 273.15).toFixed(1)}°C</span>
        </div>
      </div>
    </div>
  );
}
