import { useState } from 'react';
import { Flame, RotateCcw, Droplets, Activity, Sliders, ArrowRight } from 'lucide-react';
import { InlineMath } from '../MathView';

export function HeatingCurveLab() {
  // Pressure preset: 1 atm (standard), 0.5 atm (high mountain altitude), 2.0 atm (pressure cooker)
  const [pressureAtm, setPressureAtm] = useState<number>(1.0);
  const [heatInputKj, setHeatInputKj] = useState<number>(750); // 0 to 3200 kJ for 1 kg water

  const massKg = 1.0;
  const cIce = 2.10; // kJ/(kg*K)
  const cWater = 4.184; // kJ/(kg*K)
  const cSteam = 2.01; // kJ/(kg*K)
  const Lf = 334.0; // kJ/kg
  const Lv = 2260.0; // kJ/kg

  // Pressure dependence of boiling and melting points
  // Water: boiling point shifts ~+28°C per doubling of pressure; melting point decreases slightly by ~0.0075°C/atm
  const meltingPointC = pressureAtm === 1.0 ? 0.0 : pressureAtm === 2.0 ? -0.01 : 0.005;
  const boilingPointC = pressureAtm === 1.0 ? 100.0 : pressureAtm === 0.5 ? 81.3 : 120.2;

  // Stages calculation for 1 kg starting at -20°C:
  const qStage1 = massKg * cIce * (meltingPointC - (-20)); // ~42 kJ
  const qStage2 = qStage1 + massKg * Lf; // ~42 + 334 = 376 kJ
  const qStage3 = qStage2 + massKg * cWater * (boilingPointC - meltingPointC); // ~376 + 418.4 = 794.4 kJ
  const qStage4 = qStage3 + massKg * Lv; // ~794.4 + 2260 = 3054.4 kJ

  // Compute current temperature and phase based on heatInputKj
  let currentTempC = -20;
  let phaseName = 'Solid Ice';
  let phaseColor = '#38bdf8';
  let fractionLiquid = 0;
  let fractionVapor = 0;

  if (heatInputKj <= qStage1) {
    // Stage 1: Warming ice
    currentTempC = -20 + heatInputKj / (massKg * cIce);
    phaseName = 'Stage 1: Warming Solid Ice';
    phaseColor = '#38bdf8';
  } else if (heatInputKj <= qStage2) {
    // Stage 2: Melting plateau
    currentTempC = meltingPointC;
    fractionLiquid = (heatInputKj - qStage1) / (massKg * Lf);
    phaseName = `Stage 2: Isothermal Melting (${(fractionLiquid * 100).toFixed(0)}% Liquid)`;
    phaseColor = '#06b6d4';
  } else if (heatInputKj <= qStage3) {
    // Stage 3: Warming liquid water
    fractionLiquid = 1.0;
    currentTempC = meltingPointC + (heatInputKj - qStage2) / (massKg * cWater);
    phaseName = 'Stage 3: Warming Liquid Water';
    phaseColor = '#3b82f6';
  } else if (heatInputKj <= qStage4) {
    // Stage 4: Boiling plateau
    currentTempC = boilingPointC;
    fractionLiquid = 1.0 - (heatInputKj - qStage3) / (massKg * Lv);
    fractionVapor = (heatInputKj - qStage3) / (massKg * Lv);
    phaseName = `Stage 4: Isothermal Boiling (${(fractionVapor * 100).toFixed(0)}% Steam)`;
    phaseColor = '#f59e0b';
  } else {
    // Stage 5: Superheated steam
    fractionVapor = 1.0;
    currentTempC = boilingPointC + (heatInputKj - qStage4) / (massKg * cSteam);
    phaseName = 'Stage 5: Superheated Dry Steam';
    phaseColor = '#ef4444';
  }

  // SVG coordinate map:
  // Q: 0 to 3300 kJ -> X: 40 to 360
  // T: -30 to 140°C -> Y: 180 to 20
  const mapQ = (q: number) => 40 + (Math.min(3300, q) / 3300) * 320;
  const mapT = (t: number) => 180 - ((t - (-30)) / 170) * 160;

  const currentX = mapQ(heatInputKj);
  const currentY = mapT(currentTempC);

  // Key curve points:
  const pt0 = { x: mapQ(0), y: mapT(-20) };
  const pt1 = { x: mapQ(qStage1), y: mapT(meltingPointC) };
  const pt2 = { x: mapQ(qStage2), y: mapT(meltingPointC) };
  const pt3 = { x: mapQ(qStage3), y: mapT(boilingPointC) };
  const pt4 = { x: mapQ(qStage4), y: mapT(boilingPointC) };
  const pt5 = { x: mapQ(3300), y: mapT(boilingPointC + (3300 - qStage4) / (massKg * cSteam)) };

  const curvePath = `M ${pt0.x} ${pt0.y} L ${pt1.x} ${pt1.y} L ${pt2.x} ${pt2.y} L ${pt3.x} ${pt3.y} L ${pt4.x} ${pt4.y} L ${pt5.x} ${pt5.y}`;

  const handleReset = () => {
    setPressureAtm(1.0);
    setHeatInputKj(750);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              5-Stage Water Heating Curve &amp; Phase Transition Simulator
            </h4>
            <p className="text-[11.5px] text-white/50 flex flex-wrap items-center gap-1.5">
              Interactive sensible heating (<InlineMath math="Q = mc\Delta T" />) vs latent plateaus (<InlineMath math="Q = mL_f, mL_v" />) under variable pressure
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setPressureAtm(0.5)}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                pressureAtm === 0.5 ? 'bg-cyan-500 text-black font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              0.5 atm (Everest)
            </button>
            <button
              onClick={() => setPressureAtm(1.0)}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                pressureAtm === 1.0 ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              1.0 atm (Sea Level)
            </button>
            <button
              onClick={() => setPressureAtm(2.0)}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                pressureAtm === 2.0 ? 'bg-red-500 text-white font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              2.0 atm (Pressure Cooker)
            </button>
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

      {/* Main SVG Heating Curve Display */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
          <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
            Enthalpy vs Temperature Plot (1 kg H₂O)
          </span>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-white/60">Phase:</span>
            <span className="font-bold text-white px-2 py-0.5 rounded bg-white/10" style={{ color: phaseColor }}>
              {phaseName}
            </span>
          </div>
        </div>

        {/* SVG Plot */}
        <div className="w-full flex justify-center py-2 bg-black/40 rounded-xl border border-white/5">
          <svg viewBox="0 0 380 200" className="w-full max-w-xl h-52 select-none">
            {/* Grid Lines */}
            <line x1="40" y1="180" x2="360" y2="180" stroke="#334155" strokeWidth="1" />
            <line x1="40" y1="140" x2="360" y2="140" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="40" y1="90" x2="360" y2="90" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="40" y1="40" x2="360" y2="40" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2" />

            {/* Axes */}
            <line x1="40" y1="180" x2="360" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="180" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Labels */}
            <text x="330" y="195" fill="#94a3b8" fontSize="9" fontFamily="monospace">Q (kJ)</text>
            <text x="12" y="25" fill="#94a3b8" fontSize="9" fontFamily="monospace">T (°C)</text>

            {/* Ticks on T */}
            <text x="18" y="175" fill="#64748b" fontSize="8" fontFamily="monospace">-20°</text>
            <text x="22" y="148" fill="#38bdf8" fontSize="8" fontFamily="monospace">0°</text>
            <text x="15" y="65" fill="#f59e0b" fontSize="8" fontFamily="monospace">{boilingPointC.toFixed(0)}°</text>
            <text x="12" y="30" fill="#ef4444" fontSize="8" fontFamily="monospace">140°</text>

            {/* Stage Plateaus Annotations */}
            <text x="60" y="132" fill="#06b6d4" fontSize="8" fontFamily="monospace">Melting Plateau (L_f = 334 kJ)</text>
            <text x="180" y="55" fill="#f59e0b" fontSize="8" fontFamily="monospace">Vaporization Plateau (L_v = 2260 kJ)</text>

            {/* Master Heating Curve Path */}
            <path d={curvePath} fill="none" stroke="#64748b" strokeWidth="2.5" />

            {/* Active Highlighted Segment */}
            <circle cx={currentX} cy={currentY} r="6" fill={phaseColor} stroke="#ffffff" strokeWidth="2" />
            <line x1={currentX} y1="180" x2={currentX} y2={currentY} stroke={phaseColor} strokeWidth="1" strokeDasharray="2 2" />
            <line x1="40" y1={currentY} x2={currentX} y2={currentY} stroke={phaseColor} strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        </div>

        {/* Heat Input Slider */}
        <div className="space-y-1.5 font-sans text-xs">
          <div className="flex justify-between items-center text-white/80">
            <span className="font-bold">Total Enthalpy Input Q (kJ):</span>
            <span className="font-mono text-amber-300 font-bold text-sm">{heatInputKj} kJ</span>
          </div>
          <input
            type="range"
            min="0"
            max="3250"
            step="10"
            value={heatInputKj}
            onChange={(e) => setHeatInputKj(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-2 bg-white/10 rounded cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-white/40">
            <span>0 kJ (-20°C Ice)</span>
            <span>376 kJ (Melted)</span>
            <span>794 kJ (Boiling starts)</span>
            <span>3054 kJ (Steam)</span>
            <span>3250 kJ</span>
          </div>
        </div>
      </div>

      {/* Calculated Results Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Instantaneous Temp</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {currentTempC.toFixed(1)}°C
          </span>
          <span className="text-[10px] text-white/40 block">{(currentTempC + 273.15).toFixed(1)} K</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Latent Heat Ratio</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {(Lv / Lf).toFixed(2)}×
          </span>
          <span className="text-[10px] text-white/40 block">L_v / L_f ≈ 6.77</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Boiling Point Under P</span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            {boilingPointC.toFixed(1)}°C
          </span>
          <span className="text-[10px] text-white/40 block">At {pressureAtm.toFixed(1)} atm</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Vaporization Energy %</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {((Lv / 3054) * 100).toFixed(0)}%
          </span>
          <span className="text-[10px] text-white/40 block">Dominates heating curve</span>
        </div>
      </div>
    </div>
  );
}
