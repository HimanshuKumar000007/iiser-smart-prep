import { useState, useMemo } from 'react';
import { RotateCcw, Sigma, BarChart2 } from 'lucide-react';

type ForceType = 'linear' | 'quadratic' | 'harmonic';

export function VariableForceLabWidget() {
  const [forceType, setForceType] = useState<ForceType>('linear');
  const [xi, setXi] = useState<number>(0.0); // m
  const [xf, setXf] = useState<number>(6.0); // m
  const [kParam, setKParam] = useState<number>(4.0); // N/m or coefficient

  // Force function F(x)
  const getF = (x: number): number => {
    switch (forceType) {
      case 'linear':
        // F(x) = k * x - 8 (shows both negative and positive regions)
        return kParam * x - 8;
      case 'quadratic':
        // F(x) = 0.5 * kParam * x^2 - 12
        return 0.5 * kParam * (x * x) - 12;
      case 'harmonic':
        // F(x) = 15 * sin(0.8 * x)
        return 15 * Math.sin(0.8 * x);
      default:
        return 0;
    }
  };

  // Definite Integral Calculation (Numerical via trapezoidal rule with 100 slices)
  const { netWork, posWork, negWork, curvePoints } = useMemo(() => {
    const N = 120;
    const step = (xf - xi) / N;
    let net = 0;
    let pos = 0;
    let neg = 0;

    for (let i = 0; i < N; i++) {
      const x1 = xi + i * step;
      const x2 = x1 + step;
      const f1 = getF(x1);
      const f2 = getF(x2);
      const area = 0.5 * (f1 + f2) * step;
      net += area;
      if (area >= 0) pos += area;
      else neg += Math.abs(area);
    }

    // Generate points for SVG display across fixed domain [0, 8]
    const pts: { x: number; f: number }[] = [];
    for (let x = 0; x <= 8; x += 0.1) {
      pts.push({ x, f: getF(x) });
    }

    return {
      netWork: net,
      posWork: pos,
      negWork: neg,
      curvePoints: pts
    };
  }, [forceType, xi, xf, kParam]);

  // Coordinate transforms for SVG canvas (Width 400, Height 200, Origin at x=40, y=100)
  // x: 0 to 8 -> 40 to 380
  // F: -25 to +25 -> 180 to 20
  const toSvgX = (x: number) => 40 + (x / 8) * 340;
  const toSvgY = (f: number) => 100 - (f / 25) * 80;

  // Path data for the curve
  const curvePath = curvePoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.f).toFixed(1)}`)
    .join(' ');

  // Shaded polygon points for the definite integral from xi to xf
  const shadedPts: string[] = [];
  const startX = toSvgX(xi);
  const endX = toSvgX(xf);
  const zeroY = toSvgY(0);

  shadedPts.push(`${startX.toFixed(1)},${zeroY.toFixed(1)}`);
  for (let x = xi; x <= xf; x += 0.1) {
    shadedPts.push(`${toSvgX(x).toFixed(1)},${toSvgY(getF(x)).toFixed(1)}`);
  }
  shadedPts.push(`${toSvgX(xf).toFixed(1)},${toSvgY(getF(xf)).toFixed(1)}`);
  shadedPts.push(`${endX.toFixed(1)},${zeroY.toFixed(1)}`);
  const shadedPolygon = shadedPts.join(' ');

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Visual Simulator
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Work Done as the Area Under F(x) – x Curve
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Observe how the definite integral W = ∫ F_x(x) dx corresponds to the signed geometric area between the curve and the x-axis.
          </p>
        </div>

        {/* Function selector pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setForceType('linear')}
            className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
              forceType === 'linear' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Linear
          </button>
          <button
            onClick={() => setForceType('quadratic')}
            className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
              forceType === 'quadratic' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Quadratic
          </button>
          <button
            onClick={() => setForceType('harmonic')}
            className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
              forceType === 'harmonic' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Harmonic
          </button>
        </div>
      </div>

      {/* SVG Plot of F(x) vs x */}
      <div className="relative w-full h-56 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-2 flex flex-col justify-between">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Grid lines */}
          <line x1="40" y1="20" x2="380" y2="20" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="40" y1="60" x2="380" y2="60" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="40" y1="140" x2="380" y2="140" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="40" y1="180" x2="380" y2="180" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

          {/* Axes */}
          <line x1="40" y1="100" x2="390" y2="100" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="40" y1="10" x2="40" y2="190" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

          {/* Axis Labels */}
          <text x="390" y="96" fill="#818cf8" fontSize="10" fontFamily="monospace" textAnchor="end">x (m)</text>
          <text x="44" y="22" fill="#fbbf24" fontSize="10" fontFamily="monospace">F(x) (N)</text>
          <text x="24" y="103" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">0</text>
          <text x="18" y="24" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">+25</text>
          <text x="18" y="184" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">-25</text>

          {/* Shaded Area between curve and x-axis */}
          <polygon
            points={shadedPolygon}
            fill="url(#workGradient)"
            opacity="0.55"
          />

          <defs>
            <linearGradient id="workGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>

          {/* Continuous Curve F(x) */}
          <path d={curvePath} fill="none" stroke="#fbbf24" strokeWidth="2.5" />

          {/* Integration limits vertical lines */}
          <line
            x1={toSvgX(xi)}
            y1="20"
            x2={toSvgX(xi)}
            y2="180"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text x={toSvgX(xi)} y="195" fill="#38bdf8" fontSize="9" fontFamily="monospace" textAnchor="middle">
            x_i={xi.toFixed(1)}
          </text>

          <line
            x1={toSvgX(xf)}
            y1="20"
            x2={toSvgX(xf)}
            y2="180"
            stroke="#a855f7"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text x={toSvgX(xf)} y="195" fill="#a855f7" fontSize="9" fontFamily="monospace" textAnchor="middle">
            x_f={xf.toFixed(1)}
          </text>
        </svg>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] font-mono text-white/60 px-2 pt-1 border-t border-white/5">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500/80 inline-block" />
            <span>Positive Area (F &gt; 0, W &gt; 0)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-rose-500/80 inline-block" />
            <span>Negative Area (F &lt; 0, W &lt; 0)</span>
          </span>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* xi Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Lower Limit (x_i):</span>
            <span className="text-cyan-300 font-bold">{xi.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="6.0"
            step="0.2"
            value={xi}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setXi(val);
              if (val >= xf) setXf(Math.min(8.0, val + 1.0));
            }}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* xf Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Upper Limit (x_f):</span>
            <span className="text-purple-300 font-bold">{xf.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.2"
            value={xf}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setXf(val);
              if (val <= xi) setXi(Math.max(0.0, val - 1.0));
            }}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>

        {/* Force Coefficient Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Force Parameter:</span>
            <span className="text-amber-300 font-bold">{kParam.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.5"
            value={kParam}
            onChange={(e) => setKParam(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Integral Area Breakdown Output */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-emerald-500/5 to-transparent border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-amber-300 font-bold flex items-center gap-1.5">
            <Sigma className="w-4 h-4 text-amber-400" />
            <span>Definite Integral Output: W = ∫_{'{'}x_i{'}'}^{'{'}x_f{'}'} F(x) dx</span>
          </span>
          <p className="text-[11px] text-white/70 font-heading">
            Net Work Done = (+{posWork.toFixed(2)} J) - ({negWork.toFixed(2)} J) = <strong>{netWork.toFixed(2)} J</strong>
          </p>
        </div>

        <div className="px-4 py-2 rounded-xl bg-black/60 border border-amber-400/30 text-amber-300 font-bold text-sm text-center shrink-0">
          W_net = {netWork >= 0 ? `+${netWork.toFixed(2)}` : netWork.toFixed(2)} Joules
        </div>
      </div>
    </div>
  );
}
