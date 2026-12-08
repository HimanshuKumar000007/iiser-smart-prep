import { useState, useMemo } from 'react';
import { Scale, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import katex from 'katex';

interface UnitOption {
  label: string;
  symbol: string;
  meters: number;
}

const UNITS: UnitOption[] = [
  { label: 'Millimetre (mm)', symbol: 'mm', meters: 0.001 },
  { label: 'Centimetre (cm)', symbol: 'cm', meters: 0.01 },
  { label: 'Metre (m, SI base)', symbol: 'm', meters: 1 },
  { label: 'Kilometre (km)', symbol: 'km', meters: 1000 },
  { label: 'Inch (in)', symbol: 'in', meters: 0.0254 },
  { label: 'Foot (ft)', symbol: 'ft', meters: 0.3048 },
];

export function SiInvarianceWidget() {
  const [baseMeters, setBaseMeters] = useState<number>(5);
  const [unit1, setUnit1] = useState<UnitOption>(UNITS[2]); // Metre
  const [unit2, setUnit2] = useState<UnitOption>(UNITS[1]); // Centimetre

  const n1 = useMemo(() => {
    return baseMeters / unit1.meters;
  }, [baseMeters, unit1]);

  const n2 = useMemo(() => {
    return baseMeters / unit2.meters;
  }, [baseMeters, unit2]);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { displayMode: false, throwOnError: false });
    } catch {
      return latex;
    }
  };

  const formatNumber = (num: number) => {
    if (Math.abs(num) >= 1e6 || (Math.abs(num) < 0.001 && num !== 0)) {
      return num.toExponential(4);
    }
    return Number.isInteger(num) ? num.toLocaleString() : Number(num.toFixed(4)).toLocaleString();
  };

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-[#0E1528] p-4 sm:p-6 shadow-xl space-y-5 my-6">
      {/* Widget Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-[14px] sm:text-[15px] font-bold text-white font-heading">
              Interactive Invariance Visualizer: <span className="text-cyan-400 font-mono">Q = n × u</span>
            </h4>
            <p className="text-[12px] text-white/60">
              Observe how the numerical value <span className="font-mono text-cyan-300">n</span> automatically adapts when you change the unit <span className="font-mono text-violet-300">u</span> while the physical quantity <span className="font-mono text-emerald-300">Q</span> remains unchanged.
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/50 px-2.5 py-1 rounded-full border border-cyan-500/20">
          Invariance Demo
        </span>
      </div>

      {/* Preset Distance Selector */}
      <div className="space-y-2">
        <label className="text-[12px] font-semibold text-white/70 uppercase tracking-wider block font-heading">
          Select Physical Distance (Q in Reality):
        </label>
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { label: '5 metres (Room size)', value: 5 },
            { label: '100 metres (Sprint track)', value: 100 },
            { label: '1.5 kilometres (Road stretch)', value: 1500 },
            { label: '0.02 metres (Thumb width)', value: 0.02 },
          ].map((preset) => (
            <button
              key={preset.value}
              onClick={() => setBaseMeters(preset.value)}
              className={`p-2 rounded-xl text-[12px] font-medium border text-left transition-all cursor-pointer ${
                baseMeters === preset.value
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-sm shadow-cyan-500/20 font-bold'
                  : 'bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Two Systems Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {/* System 1 */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[#090D1C] border border-cyan-500/20 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
              System 1 (Reference Unit u₁)
            </span>
            <select
              value={unit1.symbol}
              onChange={(e) => {
                const found = UNITS.find((u) => u.symbol === e.target.value);
                if (found) setUnit1(found);
              }}
              className="bg-[#10182E] text-white text-[12px] px-2.5 py-1.5 rounded-lg border border-white/10 outline-none focus:border-cyan-400 cursor-pointer w-full sm:w-auto"
            >
              {UNITS.map((u) => (
                <option key={u.symbol} value={u.symbol}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>

          <div className="text-center py-3 bg-[#060914] rounded-xl border border-white/5">
            <span className="text-[11px] text-white/40 block uppercase">Measurement 1 (n₁ · u₁)</span>
            <span className="text-[18px] sm:text-[20px] font-mono font-bold text-cyan-300">
              {formatNumber(n1)} <span className="text-white/80">{unit1.symbol}</span>
            </span>
          </div>

          <div className="text-[11.5px] text-white/50 space-y-0.5">
            <div>Numerical value <span className="font-mono text-cyan-300">n₁</span> = {formatNumber(n1)}</div>
            <div>Unit size <span className="font-mono text-cyan-300">u₁</span> = {unit1.meters} m</div>
          </div>
        </div>

        {/* System 2 */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-[#090D1C] border border-violet-500/20 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-violet-400 font-heading">
              System 2 (Alternative Unit u₂)
            </span>
            <select
              value={unit2.symbol}
              onChange={(e) => {
                const found = UNITS.find((u) => u.symbol === e.target.value);
                if (found) setUnit2(found);
              }}
              className="bg-[#10182E] text-white text-[12px] px-2.5 py-1.5 rounded-lg border border-white/10 outline-none focus:border-violet-400 cursor-pointer w-full sm:w-auto"
            >
              {UNITS.map((u) => (
                <option key={u.symbol} value={u.symbol}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>

          <div className="text-center py-3 bg-[#060914] rounded-xl border border-white/5">
            <span className="text-[11px] text-white/40 block uppercase">Measurement 2 (n₂ · u₂)</span>
            <span className="text-[18px] sm:text-[20px] font-mono font-bold text-violet-300">
              {formatNumber(n2)} <span className="text-white/80">{unit2.symbol}</span>
            </span>
          </div>

          <div className="text-[11.5px] text-white/50 space-y-0.5">
            <div>Numerical value <span className="font-mono text-violet-300">n₂</span> = {formatNumber(n2)}</div>
            <div>Unit size <span className="font-mono text-violet-300">u₂</span> = {unit2.meters} m</div>
          </div>
        </div>
      </div>

      {/* Invariance Conclusion Banner */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-cyan-950/30 via-[#0B1020] to-violet-950/30 border border-white/10 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-[13px] text-white/90">
            <strong>Physical Invariance:</strong>{' '}
            <span className="font-mono text-cyan-300">{formatNumber(n1)} {unit1.symbol}</span>
            {' = '}
            <span className="font-mono text-violet-300">{formatNumber(n2)} {unit2.symbol}</span>
            {' = '}
            <span className="font-mono text-emerald-300">{baseMeters} m</span>
          </span>
        </div>
        <div className="text-[11.5px] font-mono text-white/50">
          <span>n₁ · u₁ = n₂ · u₂ = Q</span>
        </div>
      </div>
    </div>
  );
}
