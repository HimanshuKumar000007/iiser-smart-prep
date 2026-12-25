import { useState } from 'react';
import { Sliders, RefreshCw, CheckCircle2 } from 'lucide-react';

export function VernierSimulator() {
  // Reading position in mm: 0 to 15 mm
  const [readingMm, setReadingMm] = useState(2.4);
  const [zeroError, setZeroError] = useState(0.0); // mm

  const msr = Math.floor(readingMm); // Main scale reading (integer mm)
  const vsrDivision = Math.round((readingMm - msr) * 10); // Vernier division (0 to 9)
  const leastCount = 0.1; // 0.1 mm
  const observedReading = msr + vsrDivision * leastCount;
  const trueReading = observedReading - zeroError;

  return (
    <div className="rounded-xl border border-violet-500/20 bg-[#0B0F24] p-5 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-violet-400" />
          <h4 className="text-[13.5px] font-bold text-white tracking-wide">
            Interactive Vernier Caliper Simulator
          </h4>
        </div>
        <span className="text-[10.5px] uppercase tracking-wider font-semibold text-violet-400 bg-violet-950/50 px-2 py-0.5 rounded border border-violet-500/20">
          LC = 0.1 mm
        </span>
      </div>

      <p className="text-[12px] text-white/60">
        Slide the jaw to simulate an object measurement and observe how the Vernier Scale aligns with the Main Scale:
      </p>

      {/* Slider Control */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] text-white/50">
          <span>Jaw Position Slider (0 to 15 mm)</span>
          <span className="font-mono text-cyan-300 font-bold">{readingMm.toFixed(1)} mm</span>
        </div>
        <input
          type="range"
          min="0"
          max="15"
          step="0.1"
          value={readingMm}
          onChange={(e) => setReadingMm(parseFloat(e.target.value))}
          className="w-full h-2 bg-[#060814] rounded-lg appearance-none cursor-pointer accent-violet-400"
        />
      </div>

      {/* Simulated Caliper Visual Representation */}
      <div className="p-4 rounded-xl bg-[#060814] border border-white/10 space-y-4 overflow-x-auto">
        {/* Main Scale */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-white/40 uppercase font-mono">
            <span>Main Scale (1 MSD = 1 mm)</span>
            <span>0 to 15 mm</span>
          </div>
          <div className="relative h-10 bg-[#12162E] border border-white/10 rounded flex items-end px-2">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="relative flex-1 flex flex-col items-center justify-end"
                style={{ height: '100%' }}
              >
                <span className="text-[8px] font-mono text-white/40 mb-1">{i}</span>
                <div
                  className={`w-0.5 ${i % 5 === 0 ? 'h-5 bg-white/70' : 'h-3 bg-white/30'}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Vernier Scale (Sliding) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-violet-400/80 uppercase font-mono">
            <span>Vernier Scale (10 Divisions = 9 mm)</span>
            <span>Aligns at division {vsrDivision}</span>
          </div>
          <div
            className="relative h-10 bg-violet-950/40 border border-violet-500/30 rounded flex items-start px-2 transition-all duration-150"
            style={{
              marginLeft: `${(readingMm / 15) * 60}%`,
              maxWidth: '35%',
            }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="relative flex-1 flex flex-col items-center justify-start"
                style={{ height: '100%' }}
              >
                <div
                  className={`w-0.5 ${
                    i === vsrDivision
                      ? 'h-6 bg-cyan-400 shadow-[0_0_8px_rgba(0,212,255,0.8)]'
                      : i % 5 === 0
                      ? 'h-4 bg-violet-400/80'
                      : 'h-2.5 bg-violet-400/40'
                  }`}
                />
                <span
                  className={`text-[8px] font-mono mt-0.5 ${
                    i === vsrDivision ? 'text-cyan-300 font-bold' : 'text-violet-400/50'
                  }`}
                >
                  {i}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Calculation Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
        <div className="p-2.5 rounded-lg bg-[#070A18] border border-white/5">
          <span className="text-[10px] text-white/40 uppercase block">Main Scale (MSR)</span>
          <span className="text-[13px] font-mono font-bold text-white">{msr} mm</span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#070A18] border border-white/5">
          <span className="text-[10px] text-white/40 uppercase block">Vernier Coinciding</span>
          <span className="text-[13px] font-mono font-bold text-cyan-400">{vsrDivision} div</span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#070A18] border border-white/5">
          <span className="text-[10px] text-white/40 uppercase block">Observed Reading</span>
          <span className="text-[13px] font-mono font-bold text-violet-300">
            {observedReading.toFixed(2)} mm
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
          <span className="text-[10px] text-emerald-400/80 uppercase block">True Reading</span>
          <span className="text-[13px] font-mono font-bold text-emerald-300">
            {trueReading.toFixed(2)} mm
          </span>
        </div>
      </div>

      {/* Zero Error Controls */}
      <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-[11px]">
        <span className="text-white/60">Simulate Zero Error:</span>
        <div className="flex items-center gap-1.5">
          {[0.0, +0.2, -0.3].map((errVal) => (
            <button
              key={errVal}
              type="button"
              onClick={() => setZeroError(errVal)}
              className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                zeroError === errVal
                  ? 'bg-violet-600/30 text-violet-300 border border-violet-500/40 font-semibold'
                  : 'bg-white/5 text-white/40 hover:text-white border border-white/5'
              }`}
            >
              {errVal === 0 ? 'None' : `${errVal > 0 ? '+' : ''}${errVal.toFixed(1)} mm`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
