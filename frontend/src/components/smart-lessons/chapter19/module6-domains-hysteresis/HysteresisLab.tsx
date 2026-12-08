import React, { useState, useMemo } from 'react';
import { Activity, Sliders, RefreshCw, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface MaterialConfig {
  name: string;
  type: 'soft' | 'hard';
  Bs: number; // Saturation flux density in Tesla
  Br: number; // Remanence / Retentivity in Tesla
  Hc: number; // Coercivity in A/m
  loopArea: number; // J/m^3 per cycle
  description: string;
}

const MATERIALS: MaterialConfig[] = [
  {
    name: 'Soft Iron / Silicon Steel',
    type: 'soft',
    Bs: 1.6,
    Br: 1.2,
    Hc: 80,
    loopArea: 250,
    description: 'High retentivity, very low coercivity (80 A/m), narrow loop. Ideal for transformer cores & electromagnets.'
  },
  {
    name: 'Alnico / Hard Carbon Steel',
    type: 'hard',
    Bs: 1.3,
    Br: 0.9,
    Hc: 550,
    loopArea: 1950,
    description: 'Moderate retentivity, very high coercivity (550 A/m), broad loop. Ideal for permanent magnets.'
  }
];

export const HysteresisLab: React.FC = () => {
  const [selectedMatIdx, setSelectedMatIdx] = useState<number>(0);
  // Applied magnetic intensity H in A/m (-1000 to +1000)
  const [currentH, setCurrentH] = useState<number>(300);
  // Branch direction: 'increasing' (from -H to +H) or 'decreasing' (from +H to -H)
  const [branchDir, setBranchDir] = useState<'increasing' | 'decreasing'>('increasing');

  const mat = MATERIALS[selectedMatIdx];

  // Calculate current B on the hysteresis loop
  const currentB = useMemo(() => {
    const { Bs, Br, Hc } = mat;
    // Normalized tanh-based hysteresis curve model
    if (branchDir === 'increasing') {
      // Lower branch: passing through (-Hc, 0) and (0, -Br)
      const effectiveH = currentH - Hc;
      const bNorm = Math.tanh(effectiveH / 200);
      return bNorm * Bs;
    } else {
      // Upper branch: passing through (+Hc, 0) and (0, +Br)
      const effectiveH = currentH + Hc;
      const bNorm = Math.tanh(effectiveH / 200);
      return bNorm * Bs;
    }
  }, [mat, currentH, branchDir]);

  // Points for drawing the B-H curve in SVG
  const curvePoints = useMemo(() => {
    const { Bs, Hc } = mat;
    const hRange = [-1000, -800, -600, -400, -200, 0, 200, 400, 600, 800, 1000];

    // Upper branch (decreasing H)
    const upper = hRange.map((h) => {
      const b = Math.tanh((h + Hc) / 200) * Bs;
      const svgX = (h / 1000) * 110;
      const svgY = -(b / 2.0) * 80;
      return `${svgX.toFixed(1)},${svgY.toFixed(1)}`;
    });

    // Lower branch (increasing H)
    const lower = [...hRange].reverse().map((h) => {
      const b = Math.tanh((h - Hc) / 200) * Bs;
      const svgX = (h / 1000) * 110;
      const svgY = -(b / 2.0) * 80;
      return `${svgX.toFixed(1)},${svgY.toFixed(1)}`;
    });

    return {
      upperPath: `M ${upper.join(' L ')}`,
      lowerPath: `M ${lower.join(' L ')}`,
      fullLoop: `M ${upper.join(' L ')} L ${lower.join(' L ')} Z`
    };
  }, [mat]);

  // Current SVG point
  const currentSvgX = (currentH / 1000) * 110;
  const currentSvgY = -(currentB / 2.0) * 80;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 my-6 text-slate-200">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive B-H Hysteresis Loop & Energy Loss Laboratory
            </h3>
            <p className="text-xs text-slate-400">
              Cycle the applied magnetic intensity <span className="font-mono">H</span> to explore remanence, coercivity, and thermal dissipation <span className="font-mono">W = \oint H\,dB</span>.
            </p>
          </div>
        </div>

        {/* Material selector */}
        <div className="flex items-center gap-1.5">
          {MATERIALS.map((m, idx) => (
            <button
              key={m.name}
              onClick={() => setSelectedMatIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                selectedMatIdx === idx
                  ? 'bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-950/40'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {m.name.split(' / ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* SVG B-H Plot Canvas */}
        <div className="lg:col-span-2 bg-[#050816] rounded-xl border border-slate-800/80 p-4 relative overflow-hidden flex flex-col items-center justify-center select-none">
          <span className="absolute top-2 left-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
            B-H Hysteresis Graph (B in Tesla vs H in A/m)
          </span>

          <svg viewBox="-140 -100 280 200" className="w-full h-64 sm:h-72">
            {/* Grid & Axes */}
            <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1">
              <line x1={-130} y1={0} x2={130} y2={0} stroke="#94a3b8" strokeOpacity="0.3" strokeWidth="1.2" />
              <line x1={0} y1={-90} x2={0} y2={90} stroke="#94a3b8" strokeOpacity="0.3" strokeWidth="1.2" />
            </g>

            {/* Axis Labels */}
            <text x={125} y={-4} fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="monospace">
              +H (A/m)
            </text>
            <text x={-130} y={-4} fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="monospace">
              -H
            </text>
            <text x={6} y={-82} fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
              +B (T)
            </text>
            <text x={6} y={88} fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
              -B
            </text>

            {/* Filled Loop Area (represents energy loss per cycle) */}
            <path
              d={curvePoints.fullLoop}
              fill="#f59e0b"
              fillOpacity={mat.type === 'soft' ? 0.08 : 0.16}
              stroke="#f59e0b"
              strokeWidth="2"
            />

            {/* Key feature markers */}
            {/* Retentivity Br point (0, Br) */}
            <circle cx={0} cy={-(mat.Br / 2.0) * 80} r={3.5} fill="#10b981" />
            <text x={6} y={-(mat.Br / 2.0) * 80 + 3} fill="#10b981" fontSize="8" fontFamily="monospace">
              B_r ({mat.Br} T)
            </text>

            {/* Coercivity Hc point (-Hc, 0) */}
            <circle cx={-(mat.Hc / 1000) * 110} cy={0} r={3.5} fill="#f43f5e" />
            <text x={-(mat.Hc / 1000) * 110 - 24} y={-5} fill="#f43f5e" fontSize="8" fontFamily="monospace">
              -H_c ({mat.Hc})
            </text>

            {/* Current operating point on the curve */}
            <circle cx={currentSvgX} cy={currentSvgY} r={6} fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
            <text
              x={currentSvgX + 8}
              y={currentSvgY - 4}
              fill="#fbbf24"
              fontSize="9"
              fontWeight="bold"
              fontFamily="monospace"
            >
              ({currentH}, {currentB.toFixed(2)}T)
            </text>
          </svg>

          {/* Direction toggle */}
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-slate-400 font-mono">Cycle Branch:</span>
            <button
              onClick={() => setBranchDir('increasing')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-semibold border ${
                branchDir === 'increasing'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              Increasing H (- &rarr; +)
            </button>
            <button
              onClick={() => setBranchDir('decreasing')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-semibold border ${
                branchDir === 'decreasing'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              Decreasing H (+ &rarr; -)
            </button>
          </div>
        </div>

        {/* Telemetry & Controller */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
              Hysteresis Parameters
            </span>

            <p className="text-[11px] text-slate-400 leading-relaxed">{mat.description}</p>

            {/* Readouts */}
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1.5 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Saturation Flux (B_s):</span>
                <span className="text-white font-bold">{mat.Bs} T</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Retentivity (B_r):</span>
                <span className="text-emerald-400 font-bold">{mat.Br} T</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Coercivity (H_c):</span>
                <span className="text-rose-400 font-bold">{mat.Hc} A/m</span>
              </div>
              <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                <span className="font-bold text-amber-400">Loop Energy Loss:</span>
                <span className="text-amber-300 font-bold">{mat.loopArea} J/m&sup3;/cycle</span>
              </div>
            </div>

            {/* Slider: Driving Field H */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1 font-medium">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Driving Intensity (H):
                </span>
                <span className="font-mono text-cyan-400 font-bold">{currentH} A/m</span>
              </div>
              <input
                type="range"
                min="-1000"
                max="1000"
                step="25"
                value={currentH}
                onChange={(e) => setCurrentH(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>-1000 A/m</span>
                <span>0</span>
                <span>+1000 A/m</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
            <span className="font-bold text-amber-400">Engineering Distinction:</span>
            <br />
            &bull; <strong className="text-white">Transformer core:</strong> requires Soft Iron (low <span className="font-mono">H_c</span>, thin loop, low heat dissipation).
            <br />
            &bull; <strong className="text-white">Permanent magnet:</strong> requires Alnico (high <span className="font-mono">H_c</span>, cannot be accidentally demagnetized).
          </div>
        </div>
      </div>
    </div>
  );
};
