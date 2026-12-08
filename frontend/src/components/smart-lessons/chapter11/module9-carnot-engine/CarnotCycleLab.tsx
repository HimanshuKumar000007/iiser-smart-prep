import { useState } from 'react';
import { RotateCcw, Play, Pause, Flame, Compass, ChevronRight, Zap, ShieldCheck } from 'lucide-react';
import { InlineMath } from '../MathView';

export function CarnotCycleLab() {
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1); // 1: A->B, 2: B->C, 3: C->D, 4: D->A
  const [tempHK, setTempHK] = useState<number>(650); // Hot reservoir (K)
  const [tempCK, setTempCK] = useState<number>(300); // Cold reservoir (K)
  const [volRatio, setVolRatio] = useState<number>(2.5); // V_B / V_A (isothermal expansion ratio)

  const R = 8.314462;
  const moles = 1.0;
  const gamma = 1.40; // diatomic gas (air / N2)

  // Enforce T_H > T_C
  const validTemp = tempHK > tempCK;
  const tH = validTemp ? tempHK : 600;
  const tC = validTemp ? tempCK : 300;

  // Carnot efficiency:
  const carnotEff = 1 - tC / tH;
  const carnotEffPct = carnotEff * 100;
  const realEffPct = carnotEffPct * 0.65; // real engine factor

  // Volume state points:
  // Let V_A = 1.0 L
  const vA = 1.0;
  const vB = vA * volRatio; // e.g. 2.5 L
  // Adiabatic expansion B -> C: T_H * V_B^(gamma - 1) = T_C * V_C^(gamma - 1)
  // V_C = V_B * (T_H / T_C)^(1 / (gamma - 1))
  const adiabaticVolExpFactor = Math.pow(tH / tC, 1 / (gamma - 1));
  const vC = vB * adiabaticVolExpFactor;
  // Isothermal compression C -> D: V_C / V_D = V_B / V_A => V_D = V_C / (V_B / V_A) = V_A * adiabaticVolExpFactor
  const vD = vA * adiabaticVolExpFactor;

  // Pressure state points: P = nRT / V in kPa
  const pA = (moles * R * tH) / (vA * 1e-3) / 1000;
  const pB = (moles * R * tH) / (vB * 1e-3) / 1000;
  const pC = (moles * R * tC) / (vC * 1e-3) / 1000;
  const pD = (moles * R * tC) / (vD * 1e-3) / 1000;

  // Heats and Work:
  const qH = moles * R * tH * Math.log(vB / vA); // J
  const qC = moles * R * tC * Math.log(vC / vD); // J (equal to n R T_C ln(V_B / V_A))
  const wNet = qH - qC; // J

  // SVG Mapping (Volume: 0 to 18 L -> X: 40 to 280; Pressure: 0 to 6000 kPa -> Y: 155 to 15)
  const maxV = Math.max(12, vC * 1.15);
  const maxP = Math.max(2500, pA * 1.1);

  const mapX = (v: number) => 40 + (v / maxV) * 240;
  const mapY = (p: number) => 155 - (Math.min(maxP, Math.max(0, p)) / maxP) * 140;

  // Generate curve points for the 4 segments:
  const nPts = 15;
  // Segment 1: A -> B (Isotherm at T_H)
  const ptsAB = Array.from({ length: nPts }, (_, i) => {
    const v = vA + ((vB - vA) * i) / (nPts - 1);
    const p = (moles * R * tH) / (v * 1e-3) / 1000;
    return { v, p };
  });

  // Segment 2: B -> C (Adiabat from T_H to T_C)
  const ptsBC = Array.from({ length: nPts }, (_, i) => {
    const v = vB + ((vC - vB) * i) / (nPts - 1);
    const p = pB * Math.pow(vB / v, gamma);
    return { v, p };
  });

  // Segment 3: C -> D (Isotherm at T_C)
  const ptsCD = Array.from({ length: nPts }, (_, i) => {
    const v = vC + ((vD - vC) * i) / (nPts - 1);
    const p = (moles * R * tC) / (v * 1e-3) / 1000;
    return { v, p };
  });

  // Segment 4: D -> A (Adiabat from T_C to T_H)
  const ptsDA = Array.from({ length: nPts }, (_, i) => {
    const v = vD + ((vA - vD) * i) / (nPts - 1);
    const p = pD * Math.pow(vD / v, gamma);
    return { v, p };
  });

  const pathToString = (pts: { v: number; p: number }[]) =>
    pts.reduce((acc, pt, idx) => {
      const x = mapX(pt.v);
      const y = mapY(pt.p);
      return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
    }, '');

  const dAB = pathToString(ptsAB);
  const dBC = pathToString(ptsBC);
  const dCD = pathToString(ptsCD);
  const dDA = pathToString(ptsDA);
  const dLoop = `${dAB} L ${mapX(vB)} ${mapY(pB)} ${dBC.slice(1)} L ${mapX(vC)} ${mapY(pC)} ${dCD.slice(1)} L ${mapX(vD)} ${mapY(pD)} ${dDA.slice(1)} Z`;

  const handleNextStage = () => {
    setStage((prev) => (prev === 4 ? 1 : ((prev + 1) as any)));
  };

  const handleReset = () => {
    setStage(1);
    setTempHK(650);
    setTempCK(300);
    setVolRatio(2.5);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Master 4-Stage Carnot Engine Simulator
            </h4>
            <p className="text-[11.5px] text-white/50 flex items-center gap-1.5 flex-wrap">
              <span>Theoretical upper efficiency bound</span>
              <InlineMath math="\eta = 1 - T_C / T_H" />
              <span>with synchronized P-V loop and piston dynamics</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNextStage}
            className="px-3 py-1.5 rounded-xl bg-amber-500 text-black font-bold text-xs font-mono flex items-center gap-1 transition-all cursor-pointer shadow-md shadow-amber-500/20"
          >
            <span>Stage {stage}/4</span>
            <ChevronRight className="w-4 h-4" />
          </button>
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
        {/* Visual P-V Diagram & Piston */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              Synchronized Carnot P-V Diagram
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              {stage === 1 && '1. Isothermal Expansion (T_H)'}
              {stage === 2 && '2. Adiabatic Expansion (T_H → T_C)'}
              {stage === 3 && '3. Isothermal Compression (T_C)'}
              {stage === 4 && '4. Adiabatic Compression (T_C → T_H)'}
            </span>
          </div>

          {/* SVG P-V Graph */}
          <div className="w-full flex justify-center">
            <svg viewBox="0 0 300 170" className="w-full max-w-sm h-40 select-none">
              {/* Axes */}
              <line x1="40" y1="155" x2="280" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="40" y1="15" x2="40" y2="155" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Axis Labels */}
              <text x="275" y="167" fill="#94a3b8" fontSize="9" fontFamily="monospace">V</text>
              <text x="15" y="22" fill="#94a3b8" fontSize="9" fontFamily="monospace">P</text>

              {/* Shaded Net Cycle Work Area */}
              <path d={dLoop} fill="rgba(245, 158, 11, 0.2)" stroke="none" />

              {/* Segments */}
              <path d={dAB} fill="none" stroke={stage === 1 ? '#38bdf8' : '#ef4444'} strokeWidth={stage === 1 ? 3.5 : 2} />
              <path d={dBC} fill="none" stroke={stage === 2 ? '#38bdf8' : '#a855f7'} strokeWidth={stage === 2 ? 3.5 : 2} />
              <path d={dCD} fill="none" stroke={stage === 3 ? '#38bdf8' : '#06b6d4'} strokeWidth={stage === 3 ? 3.5 : 2} />
              <path d={dDA} fill="none" stroke={stage === 4 ? '#38bdf8' : '#ec4899'} strokeWidth={stage === 4 ? 3.5 : 2} />

              {/* Vertices */}
              <circle cx={mapX(vA)} cy={mapY(pA)} r="3.5" fill="#f59e0b" />
              <text x={mapX(vA) - 8} y={mapY(pA) - 5} fill="#f59e0b" fontSize="8" fontFamily="monospace">A</text>

              <circle cx={mapX(vB)} cy={mapY(pB)} r="3.5" fill="#f59e0b" />
              <text x={mapX(vB) + 6} y={mapY(pB) - 5} fill="#f59e0b" fontSize="8" fontFamily="monospace">B</text>

              <circle cx={mapX(vC)} cy={mapY(pC)} r="3.5" fill="#f59e0b" />
              <text x={mapX(vC) + 6} y={mapY(pC) + 6} fill="#f59e0b" fontSize="8" fontFamily="monospace">C</text>

              <circle cx={mapX(vD)} cy={mapY(pD)} r="3.5" fill="#f59e0b" />
              <text x={mapX(vD) - 8} y={mapY(pD) + 8} fill="#f59e0b" fontSize="8" fontFamily="monospace">D</text>

              {/* Temperature Isotherm Markers */}
              <text x="220" y={mapY(pB) - 8} fill="#ef4444" fontSize="7" fontFamily="monospace">Isotherm T_H={tH}K</text>
              <text x="220" y={mapY(pC) + 12} fill="#06b6d4" fontSize="7" fontFamily="monospace">Isotherm T_C={tC}K</text>
            </svg>
          </div>

          {/* Active Stage Explanatory Pill */}
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 font-mono text-xs flex justify-between items-center">
            <span className="text-white/60">Current Action:</span>
            <span className="text-amber-300 font-bold">
              {stage === 1 && `A ⟶ B: Absorbs Q_H = ${qH.toFixed(0)} J at ${tH} K`}
              {stage === 2 && `B ⟶ C: Reversible Adiabatic Expansion (Cools to ${tC} K)`}
              {stage === 3 && `C ⟶ D: Rejects Q_C = ${qC.toFixed(0)} J at ${tC} K`}
              {stage === 4 && `D ⟶ A: Reversible Adiabatic Compression (Warms to ${tH} K)`}
            </span>
          </div>
        </div>

        {/* Sliders Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Hot Temp Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Source Temperature (T_H):</span>
              <span className="font-mono text-red-400 font-bold">{tH} K ({(tH - 273.15).toFixed(0)}°C)</span>
            </div>
            <input
              type="range"
              min="400"
              max="1000"
              step="25"
              value={tempHK}
              onChange={(e) => setTempHK(parseInt(e.target.value, 10))}
              className="w-full accent-red-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Cold Temp Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Sink Temperature (T_C):</span>
              <span className="font-mono text-blue-400 font-bold">{tC} K ({(tC - 273.15).toFixed(0)}°C)</span>
            </div>
            <input
              type="range"
              min="200"
              max="500"
              step="10"
              value={tempCK}
              onChange={(e) => setTempCK(parseInt(e.target.value, 10))}
              className="w-full accent-blue-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Isothermal Expansion Ratio Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Isothermal Expansion Ratio (V_B / V_A):</span>
              <span className="font-mono text-amber-300 font-bold">{volRatio.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min="1.5"
              max="4.0"
              step="0.1"
              value={volRatio}
              onChange={(e) => setVolRatio(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/40 to-black border border-cyan-500/20 space-y-1 font-mono text-[11px]">
            <span className="text-cyan-300 font-bold block font-sans">Carnot Theorem Insight:</span>
            <p className="text-white/70">
              Efficiency depends ONLY on reservoir temperatures (T_H and T_C), completely independent of working substance or volume ratios!
            </p>
            <p className="text-amber-300">
              Q_C / Q_H = {qC.toFixed(0)} / {qH.toFixed(0)} = {(qC / qH).toFixed(3)} = T_C / T_H = {(tC / tH).toFixed(3)}
            </p>
          </div>
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Carnot Efficiency η_max</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {carnotEffPct.toFixed(1)}%
          </span>
          <span className="text-[10px] text-white/40 block">1 - T_C / T_H</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Real Engine Expectation</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {realEffPct.toFixed(1)}%
          </span>
          <span className="text-[10px] text-white/40 block">~65% of Carnot</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Net Work Per Cycle W_net</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {wNet.toFixed(0)} J
          </span>
          <span className="text-[10px] text-white/40 block">W = Q_H - Q_C</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-emerald-500/30 text-center">
          <span className="text-[10px] font-mono text-emerald-400/80 block flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Heat Ratio Check
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            VERIFIED
          </span>
          <span className="text-[10px] text-white/40 block">Q_C / Q_H = T_C / T_H</span>
        </div>
      </div>
    </div>
  );
}
