import { useState } from 'react';
import { RotateCw, CheckCircle } from 'lucide-react';

export function ScrewGaugeSimulator() {
  const [pitch, setPitch] = useState(0.5); // mm
  const [totalDivisions, setTotalDivisions] = useState(50);
  const [psrValue, setPsrValue] = useState(2.5); // Main scale reading mm
  const [csrDiv, setCsrDiv] = useState(38); // Circular scale division
  const [zeroErrorDiv, setZeroErrorDiv] = useState(0); // in circular divisions

  const leastCount = pitch / totalDivisions; // mm
  const zeroErrorMm = zeroErrorDiv * leastCount;
  const observedReading = psrValue + csrDiv * leastCount;
  const trueReading = observedReading - zeroErrorMm;

  return (
    <div className="rounded-xl border border-cyan-500/20 bg-[#0A0E24] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-cyan-400" />
          <h4 className="text-[13.5px] font-bold text-white tracking-wide">
            Interactive Micrometer Screw Gauge Simulator
          </h4>
        </div>
        <span className="text-[10.5px] uppercase tracking-wider font-semibold text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/20">
          LC = {leastCount.toFixed(3)} mm
        </span>
      </div>

      <p className="text-[12px] text-white/60">
        Configure pitch and circular scale divisions, then adjust Linear Scale Reading (LSR/PSR) and Circular Scale Reading (CSR) with zero correction:
      </p>

      {/* Instrument Configuration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#060814] border border-white/5">
          <span className="text-white/60">Screw Pitch (1 MSD):</span>
          <div className="flex gap-1.5">
            {[0.5, 1.0].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPitch(p)}
                className={`px-2 py-0.5 rounded cursor-pointer font-mono transition-colors ${
                  pitch === p
                    ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 font-semibold'
                    : 'bg-white/5 text-white/50 hover:text-white border border-white/5'
                }`}
              >
                {p.toFixed(1)} mm
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#060814] border border-white/5">
          <span className="text-white/60">Circular Divisions (N):</span>
          <div className="flex gap-1.5">
            {[50, 100].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setTotalDivisions(n);
                  if (csrDiv >= n) setCsrDiv(Math.min(csrDiv, n - 1));
                }}
                className={`px-2 py-0.5 rounded cursor-pointer font-mono transition-colors ${
                  totalDivisions === n
                    ? 'bg-violet-600/30 text-violet-300 border border-violet-500/40 font-semibold'
                    : 'bg-white/5 text-white/50 hover:text-white border border-white/5'
                }`}
              >
                {n} div
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sliders for PSR and CSR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* PSR Slider */}
        <div className="space-y-1.5 p-3 rounded-lg bg-[#060814] border border-white/5">
          <div className="flex items-center justify-between text-[11px] text-white/50">
            <span>Pitch Scale Reading (PSR)</span>
            <span className="font-mono text-cyan-300 font-bold">{psrValue.toFixed(1)} mm</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={psrValue}
            onChange={(e) => setPsrValue(parseFloat(e.target.value))}
            className="w-full h-2 bg-[#12162E] rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>

        {/* CSR Slider */}
        <div className="space-y-1.5 p-3 rounded-lg bg-[#060814] border border-white/5">
          <div className="flex items-center justify-between text-[11px] text-white/50">
            <span>Circular Scale Division (CSR)</span>
            <span className="font-mono text-violet-300 font-bold">{csrDiv} / {totalDivisions}</span>
          </div>
          <input
            type="range"
            min="0"
            max={totalDivisions - 1}
            step="1"
            value={csrDiv}
            onChange={(e) => setCsrDiv(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-[#12162E] rounded-lg appearance-none cursor-pointer accent-violet-400"
          />
        </div>
      </div>

      {/* Zero Error Controls */}
      <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#060814] border border-white/5 text-[11px]">
        <span className="text-white/60">Zero Error:</span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { label: '0 (None)', val: 0 },
            { label: `+3 div (+${(3 * leastCount).toFixed(3)} mm)`, val: 3 },
            { label: `–5 div (–${(5 * leastCount).toFixed(3)} mm)`, val: -5 }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setZeroErrorDiv(item.val)}
              className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                zeroErrorDiv === item.val
                  ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 font-semibold'
                  : 'bg-white/5 text-white/40 hover:text-white border border-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stepped Formula Calculation */}
      <div className="p-3.5 rounded-lg bg-[#070A18] border border-white/5 space-y-2 text-[12px]">
        <div className="flex items-center justify-between text-white/70">
          <span>Least Count Calculation:</span>
          <span className="font-mono text-cyan-300">LC = {pitch} mm / {totalDivisions} = {leastCount.toFixed(3)} mm</span>
        </div>
        <div className="flex items-center justify-between text-white/70">
          <span>Observed Reading:</span>
          <span className="font-mono text-violet-300">{psrValue} mm + ({csrDiv} × {leastCount.toFixed(3)} mm) = {observedReading.toFixed(3)} mm</span>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-white/10 text-emerald-400 font-bold">
          <span>True Corrected Reading:</span>
          <span className="font-mono text-[13px] text-emerald-300">
            {observedReading.toFixed(3)} – ({zeroErrorMm > 0 ? '+' : ''}{zeroErrorMm.toFixed(3)}) = {trueReading.toFixed(3)} mm
          </span>
        </div>
      </div>
    </div>
  );
}
