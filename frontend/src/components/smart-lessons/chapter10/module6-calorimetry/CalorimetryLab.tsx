import { useState, useEffect } from 'react';
import { Droplets, RotateCcw, Play, Activity, Sparkles, Check, Info } from 'lucide-react';

interface CalMaterial {
  name: string;
  specificHeat: number; // J/(kg*K)
  color: string;
}

const CAL_SPECIMENS: Record<string, CalMaterial> = {
  lead: { name: 'Lead Pellet (Pb)', specificHeat: 128, color: '#a855f7' },
  copper: { name: 'Copper Cylinder (Cu)', specificHeat: 385, color: '#f59e0b' },
  aluminum: { name: 'Aluminum Block (Al)', specificHeat: 900, color: '#38bdf8' },
  iron: { name: 'Iron Rod (Fe)', specificHeat: 450, color: '#94a3b8' },
  unknown: { name: 'Unknown Metal X', specificHeat: 250, color: '#10b981' }
};

export function CalorimetryLab() {
  // Vessel State
  const [calVesselMat, setCalVesselMat] = useState<'copper' | 'aluminum'>('copper');
  const [vesselMassG, setVesselMassG] = useState<number>(120); // 120 g
  const [waterMassG, setWaterMassG] = useState<number>(200); // 200 g
  const [waterInitialTempC, setWaterInitialTempC] = useState<number>(20.0); // 20°C

  // Hot Specimen State
  const [specimenKey, setSpecimenKey] = useState<string>('lead');
  const [specimenMassG, setSpecimenMassG] = useState<number>(150); // 150 g
  const [specimenInitialTempC, setSpecimenInitialTempC] = useState<number>(100.0); // 100°C

  // Simulation Animation
  const [isDropped, setIsDropped] = useState<boolean>(false);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const cWater = 4184; // J/(kg*K)
  const cVessel = calVesselMat === 'copper' ? 385 : 900;
  const cSpecimen = CAL_SPECIMENS[specimenKey].specificHeat;

  // Mass in kg
  const mW = waterMassG * 1e-3;
  const mCal = vesselMassG * 1e-3;
  const mS = specimenMassG * 1e-3;

  // Water Equivalent of Calorimeter: W = m_cal * (c_cal / c_w) in kg
  const waterEquivalentKg = mCal * (cVessel / cWater);
  const waterEquivalentG = waterEquivalentKg * 1000;

  // Heat capacities:
  const capWater = mW * cWater;
  const capVessel = mCal * cVessel;
  const capLiquidAndCup = capWater + capVessel;
  const capSpecimen = mS * cSpecimen;

  // Equilibrium Temperature:
  // m_s c_s (T_s - T_f) = (m_w c_w + m_cal c_cal) (T_f - T_w)
  // T_f = (capSpecimen * T_s + capLiquidAndCup * T_w) / (capSpecimen + capLiquidAndCup)
  const equilibriumTempC = (capSpecimen * specimenInitialTempC + capLiquidAndCup * waterInitialTempC) / (capSpecimen + capLiquidAndCup);
  const totalHeatTransferredJoules = capSpecimen * (specimenInitialTempC - equilibriumTempC);

  // Live animated temperatures
  const currentWaterTemp = waterInitialTempC + (equilibriumTempC - waterInitialTempC) * animProgress;
  const currentSpecimenTemp = specimenInitialTempC - (specimenInitialTempC - equilibriumTempC) * animProgress;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isDropped && animProgress < 1) {
      timer = setInterval(() => {
        setAnimProgress((prev) => {
          if (prev >= 1) return 1;
          return Math.min(1, prev + 0.05);
        });
      }, 50);
    }
    return () => clearInterval(timer);
  }, [isDropped, animProgress]);

  const handleDrop = () => {
    setIsDropped(true);
    setAnimProgress(0);
  };

  const handleReset = () => {
    setIsDropped(false);
    setAnimProgress(0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Droplets className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Virtual Calorimeter &amp; Method of Mixtures Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Calculate equilibrium temperature and water equivalent: {'m_s c_s (T_s - T_f) = (m_w c_w + W c_w)(T_f - T_w)'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDrop}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              !isDropped
                ? 'bg-amber-500 text-black hover:bg-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-emerald-500 text-black'
            }`}
          >
            <span>{isDropped ? 'Specimen Immersed' : 'Drop Specimen into Water'}</span>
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

      {/* Main Simulation Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Calorimeter Vessel Visual */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22]/90 border border-white/10 flex flex-col items-center justify-between space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 self-start">
            Insulated Calorimeter Vessel
          </span>

          {/* Insulated Dewar / Cup Visual */}
          <div className="relative w-48 h-56 rounded-2xl border-4 border-slate-700 bg-black/60 overflow-hidden flex flex-col justify-end p-2 shadow-2xl">
            {/* Outer Styrofoam Insulation Jacket */}
            <div className="absolute inset-0 border-8 border-slate-800/80 pointer-events-none rounded-xl" />

            {/* Inner Metallic Cup */}
            <div
              className="w-full rounded-b-xl border-2 transition-all duration-300 relative flex flex-col justify-end overflow-hidden"
              style={{
                borderColor: calVesselMat === 'copper' ? '#f59e0b' : '#38bdf8',
                backgroundColor: `${calVesselMat === 'copper' ? '#f59e0b' : '#38bdf8'}10`,
                height: '75%'
              }}
            >
              {/* Water Liquid */}
              <div
                className="w-full bg-cyan-500/40 border-t-2 border-cyan-300 transition-all duration-200 flex items-center justify-center relative overflow-hidden"
                style={{ height: '70%' }}
              >
                {/* Immersed Specimen if dropped */}
                {isDropped && (
                  <div
                    className="w-10 h-10 rounded-lg shadow-lg border border-white/40 flex items-center justify-center transition-all duration-500 absolute"
                    style={{
                      backgroundColor: CAL_SPECIMENS[specimenKey].color,
                      bottom: '8px'
                    }}
                  >
                    <span className="text-[8px] font-mono font-bold text-black uppercase">SOLID</span>
                  </div>
                )}
              </div>
            </div>

            {/* Suspended Specimen above water if not dropped */}
            {!isDropped && (
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-lg shadow-lg border border-white/40 flex items-center justify-center animate-bounce"
                style={{ backgroundColor: CAL_SPECIMENS[specimenKey].color }}
              >
                <span className="text-[8px] font-mono font-bold text-black uppercase">SOLID</span>
              </div>
            )}
          </div>

          <div className="text-center font-mono text-xs">
            <span className="text-white font-bold block text-sm">
              Mixture Temp: {currentWaterTemp.toFixed(2)}°C
            </span>
            <span className="text-[11px] text-white/50">
              {isDropped ? (animProgress >= 1 ? 'Thermal Equilibrium Reached' : 'Heat Exchange in Progress...') : 'Awaiting Specimen Immersion'}
            </span>
          </div>
        </div>

        {/* Configuration Controls */}
        <div className="lg:col-span-7 space-y-3 font-sans text-xs">
          {/* Hot Specimen Config */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 font-mono">Hot Specimen Parameters:</span>
              <span className="font-mono text-white/60">{currentSpecimenTemp.toFixed(1)}°C</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <span className="text-white/60 block text-[11px]">Material:</span>
                <select
                  value={specimenKey}
                  onChange={(e) => { setSpecimenKey(e.target.value); setIsDropped(false); }}
                  className="w-full bg-white/10 text-white border border-white/10 rounded px-2 py-1 text-xs font-mono"
                >
                  {Object.entries(CAL_SPECIMENS).map(([key, s]) => (
                    <option key={key} value={key} className="bg-[#090D22] text-white">
                      {s.name} ({s.specificHeat} J/(kg·K))
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <span className="text-white/60 block text-[11px]">Mass: {specimenMassG} g</span>
                <input
                  type="range"
                  min="50"
                  max="400"
                  step="10"
                  value={specimenMassG}
                  onChange={(e) => { setSpecimenMassG(parseInt(e.target.value, 10)); setIsDropped(false); }}
                  className="w-full accent-amber-500 h-1 bg-white/10 rounded cursor-pointer"
                />
              </div>
              <div>
                <span className="text-white/60 block text-[11px]">Temp: {specimenInitialTempC}°C</span>
                <input
                  type="range"
                  min="50"
                  max="150"
                  step="5"
                  value={specimenInitialTempC}
                  onChange={(e) => { setSpecimenInitialTempC(parseInt(e.target.value, 10)); setIsDropped(false); }}
                  className="w-full accent-amber-500 h-1 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Calorimeter Vessel & Water Config */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-400 font-mono">Vessel &amp; Water Parameters:</span>
              <span className="font-mono text-white/60">T_initial = {waterInitialTempC}°C</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <span className="text-white/60 block text-[11px]">Calorimeter Cup:</span>
                <select
                  value={calVesselMat}
                  onChange={(e) => { setCalVesselMat(e.target.value as any); setIsDropped(false); }}
                  className="w-full bg-white/10 text-white border border-white/10 rounded px-2 py-1 text-xs font-mono"
                >
                  <option value="copper" className="bg-[#090D22] text-white">Copper Cup (385 J/kg·K)</option>
                  <option value="aluminum" className="bg-[#090D22] text-white">Aluminum Cup (900 J/kg·K)</option>
                </select>
              </div>
              <div>
                <span className="text-white/60 block text-[11px]">Cup Mass: {vesselMassG} g</span>
                <input
                  type="range"
                  min="50"
                  max="300"
                  step="10"
                  value={vesselMassG}
                  onChange={(e) => { setVesselMassG(parseInt(e.target.value, 10)); setIsDropped(false); }}
                  className="w-full accent-cyan-500 h-1 bg-white/10 rounded cursor-pointer"
                />
              </div>
              <div>
                <span className="text-white/60 block text-[11px]">Water Mass: {waterMassG} g</span>
                <input
                  type="range"
                  min="100"
                  max="500"
                  step="20"
                  value={waterMassG}
                  onChange={(e) => { setWaterMassG(parseInt(e.target.value, 10)); setIsDropped(false); }}
                  className="w-full accent-cyan-500 h-1 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calculated Results Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Equilibrium Temp T_f</span>
          <span className="text-sm sm:text-base font-bold font-mono text-amber-300">
            {equilibriumTempC.toFixed(2)}°C
          </span>
          <span className="text-[10px] text-white/40 block">Rise: +{(equilibriumTempC - waterInitialTempC).toFixed(2)}°C</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Water Equivalent W</span>
          <span className="text-sm sm:text-base font-bold font-mono text-cyan-300">
            {waterEquivalentG.toFixed(1)} g
          </span>
          <span className="text-[10px] text-white/40 block">W = m_cal(c_cal/c_w)</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Heat Exchanged Q</span>
          <span className="text-sm sm:text-base font-bold font-mono text-emerald-400">
            {(totalHeatTransferredJoules / 1000).toFixed(2)} kJ
          </span>
          <span className="text-[10px] text-white/40 block">{(totalHeatTransferredJoules / 4.184).toFixed(0)} cal</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Specific Heat Tested</span>
          <span className="text-sm sm:text-base font-bold font-mono text-purple-300">
            {cSpecimen} J/(kg·K)
          </span>
          <span className="text-[10px] text-white/40 block">{CAL_SPECIMENS[specimenKey].name}</span>
        </div>
      </div>
    </div>
  );
}
