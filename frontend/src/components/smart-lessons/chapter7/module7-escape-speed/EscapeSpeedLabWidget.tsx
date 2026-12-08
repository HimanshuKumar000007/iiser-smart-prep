import { useState } from 'react';
import { Shield, RotateCcw } from 'lucide-react';

export function EscapeSpeedLabWidget() {
  const [vLaunch, setVLaunch] = useState<number>(11.2); // km/s
  const [planetMassRatio, setPlanetMassRatio] = useState<number>(1.0); // M/M_E
  const [planetRadiusRatio, setPlanetRadiusRatio] = useState<number>(1.0); // R/R_E

  const v_esc_earth = 11.186; // km/s
  const v_esc = v_esc_earth * Math.sqrt(planetMassRatio / planetRadiusRatio);

  // Status classification
  let status: 'bound' | 'parabolic' | 'hyperbolic';
  if (Math.abs(vLaunch - v_esc) < 0.1) {
    status = 'parabolic';
  } else if (vLaunch < v_esc) {
    status = 'bound';
  } else {
    status = 'hyperbolic';
  }

  // Hyperbolic excess speed v_infinity = √(v_0² - v_esc²)
  const v_infinity = vLaunch > v_esc ? Math.sqrt(vLaunch * vLaunch - v_esc * v_esc) : 0;

  // Maximum height for sub-orbital launch: r_max = R / (1 - v_0² / v_esc²)
  const r_max_ratio = vLaunch < v_esc ? 1 / (1 - (vLaunch * vLaunch) / (v_esc * v_esc)) : Infinity;
  const h_max_km = vLaunch < v_esc ? (r_max_ratio - 1) * 6371 * planetRadiusRatio : Infinity;

  const width = 560;
  const height = 250;
  const cx = 140;
  const cy = height - 20;
  const R_pix = 90;

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Ballistic Planetary Escape Speed &amp; Trajectory Simulator
            </h3>
            <p className="text-[11px] text-white/50">
              Deriving v_esc = √(2GM/R) = √(2gR) and analyzing bound, parabolic, and hyperbolic escape regimes
            </p>
          </div>
        </div>

        <button
          onClick={() => { setVLaunch(11.2); setPlanetMassRatio(1.0); setPlanetRadiusRatio(1.0); }}
          className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Trajectory Canvas */}
      <div className="relative w-full h-[250px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* Planet Surface Arc */}
          <circle cx={cx} cy={cy + R_pix * 0.7} r={R_pix} fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x={cx} y={cy + 15} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">
            Planet Surface
          </text>

          {/* Launch Point */}
          <circle cx={cx} cy={cy - R_pix * 0.3} r="4" fill="#fbbf24" />

          {/* Dynamic Trajectory Path */}
          {status === 'bound' && (
            <>
              {/* Elliptical/ballistic arc falling back or closed */}
              <path
                d={`M ${cx} ${cy - R_pix * 0.3} Q ${cx + 70} ${cy - R_pix * 0.3 - Math.min(130, (vLaunch / v_esc) * 120)} ${cx + 140} ${cy - R_pix * 0.2}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="4 2"
              />
              <circle
                cx={cx + 140}
                cy={cy - R_pix * 0.2}
                r="4"
                fill="#f59e0b"
              />
              <text x={cx + 70} y={cy - R_pix * 0.3 - Math.min(130, (vLaunch / v_esc) * 120) - 8} fill="#f59e0b" fontSize="10" fontFamily="monospace">
                Bound Orbit (E &lt; 0)
              </text>
            </>
          )}

          {status === 'parabolic' && (
            <>
              {/* Parabolic escape curve escaping to right */}
              <path
                d={`M ${cx} ${cy - R_pix * 0.3} Q ${cx + 100} ${cy - R_pix * 0.3 - 110} ${width - 30} 40`}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />
              <text x={width - 150} y="35" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold">
                Parabolic Escape (E = 0)
              </text>
            </>
          )}

          {status === 'hyperbolic' && (
            <>
              {/* Hyperbolic unbound trajectory escaping with asymptotic excess speed */}
              <path
                d={`M ${cx} ${cy - R_pix * 0.3} Q ${cx + 80} ${cy - R_pix * 0.3 - 130} ${width - 30} 25`}
                fill="none"
                stroke="#c084fc"
                strokeWidth="2.5"
              />
              <text x={width - 200} y="22" fill="#c084fc" fontSize="10" fontFamily="monospace" fontWeight="bold">
                Hyperbolic Escape (v_∞ = {v_infinity.toFixed(1)} km/s)
              </text>
            </>
          )}
        </svg>

        {/* HUD Data Readout */}
        <div className="absolute top-2.5 right-2.5 p-2.5 rounded-xl bg-[#080C1F]/90 backdrop-blur border border-white/10 text-[11px] font-mono text-right space-y-1">
          <div>Escape Threshold v_esc = <span className="text-emerald-400 font-bold">{v_esc.toFixed(2)} km/s</span></div>
          <div>Launch Speed v₀ = <span className="text-white font-bold">{vLaunch.toFixed(1)} km/s</span></div>
          <div className="border-t border-white/10 pt-1 font-bold">
            {status === 'bound' && <span className="text-amber-400">Bound: Max Alt h = {h_max_km < 1e5 ? h_max_km.toFixed(0) + ' km' : 'Very High'}</span>}
            {status === 'parabolic' && <span className="text-emerald-400">Critical Parabolic Escape (v_∞ = 0)</span>}
            {status === 'hyperbolic' && <span className="text-purple-400">Hyperbolic Unbound (E &gt; 0, v_∞ = {v_infinity.toFixed(2)} km/s)</span>}
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Launch Speed v₀:</span>
            <span className="text-emerald-400 font-bold">{vLaunch.toFixed(1)} km/s</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="20.0"
            step="0.2"
            value={vLaunch}
            onChange={(e) => setVLaunch(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Planet Mass (M/M_E):</span>
            <span className="text-cyan-400 font-bold">{planetMassRatio.toFixed(2)} M_E</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="3.0"
            step="0.05"
            value={planetMassRatio}
            onChange={(e) => setPlanetMassRatio(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Planet Radius (R/R_E):</span>
            <span className="text-purple-400 font-bold">{planetRadiusRatio.toFixed(2)} R_E</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.05"
            value={planetRadiusRatio}
            onChange={(e) => setPlanetRadiusRatio(parseFloat(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Physical Rule */}
      <div className="p-3 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20 text-xs font-mono text-emerald-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span>v_esc = √(2GM/R) = √(2g₀R). Completely independent of projectile mass m and projection angle θ!</span>
        <span className="text-amber-400 font-bold shrink-0">Earth v_esc ≈ 11.2 km/s ✓</span>
      </div>
    </div>
  );
}
