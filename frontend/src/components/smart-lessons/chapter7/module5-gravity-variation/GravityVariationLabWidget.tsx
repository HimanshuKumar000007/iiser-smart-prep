import { useState } from 'react';
import { ArrowUpRight, RotateCcw, AlertTriangle } from 'lucide-react';

export function GravityVariationLabWidget() {
  const [mode, setMode] = useState<'altitude' | 'depth'>('altitude');
  const [altitudeRatio, setAltitudeRatio] = useState<number>(0.5); // h in units of R (0 to 3 R)
  const [depthRatio, setDepthRatio] = useState<number>(0.5); // d in units of R (0 to 1 R)

  const g0 = 9.807; // m/s²
  const R_km = 6371; // km

  // Calculations for Altitude mode
  const h_km = altitudeRatio * R_km;
  const g_altitude_exact = g0 * Math.pow(1 / (1 + altitudeRatio), 2);
  const g_altitude_approx = g0 * (1 - 2 * altitudeRatio);
  const percent_error_approx =
    altitudeRatio > 0 ? Math.abs((g_altitude_approx - g_altitude_exact) / g_altitude_exact) * 100 : 0;

  // Calculations for Depth mode (uniform density model)
  const d_km = depthRatio * R_km;
  const g_depth_uniform = g0 * (1 - depthRatio);

  const width = 560;
  const height = 260;
  const cx = 160;
  const cy = height / 2;
  const R_pix = 80;

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-4 font-heading">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Altitude &amp; Depth Gravitational Variation Laboratory
            </h3>
            <p className="text-[11px] text-white/50">
              Comparing exact inverse-square vs binomial linear altitude approximations and uniform-density interior profiles
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setMode('altitude')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mode === 'altitude' ? 'bg-rose-500 text-white font-bold shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            Above Surface (Altitude h)
          </button>
          <button
            onClick={() => setMode('depth')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mode === 'depth' ? 'bg-indigo-500 text-white font-bold shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            Below Surface (Depth d)
          </button>
        </div>
      </div>

      {/* Interactive Visual Canvas */}
      <div className="relative w-full h-[260px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* Earth Body */}
          <circle cx={cx} cy={cy} r={R_pix} fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
          <text x={cx} y={cy + 15} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace" textAnchor="middle">
            Center (g = 0)
          </text>

          {mode === 'altitude' ? (
            <>
              {/* Altitude orbit ring */}
              <circle
                cx={cx}
                cy={cy}
                r={R_pix * (1 + altitudeRatio)}
                fill="none"
                stroke="rgba(244, 63, 94, 0.4)"
                strokeDasharray="4 3"
              />

              {/* Altitude Marker Point */}
              <circle
                cx={cx}
                cy={cy - R_pix * (1 + altitudeRatio)}
                r="6"
                fill="#f43f5e"
                filter="drop-shadow(0 0 6px #f43f5e)"
              />

              {/* Height line and label */}
              <line
                x1={cx + 15}
                y1={cy - R_pix}
                x2={cx + 15}
                y2={cy - R_pix * (1 + altitudeRatio)}
                stroke="#f43f5e"
                strokeWidth="1.5"
              />
              <text x={cx + 22} y={cy - R_pix * (1 + altitudeRatio / 2)} fill="#f43f5e" fontSize="10" fontFamily="monospace">
                h = {altitudeRatio.toFixed(2)} R
              </text>
            </>
          ) : (
            <>
              {/* Interior Enclosed Sphere */}
              <circle
                cx={cx}
                cy={cy}
                r={R_pix * (1 - depthRatio)}
                fill="rgba(99, 102, 241, 0.2)"
                stroke="#818cf8"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />

              {/* Depth Marker Point */}
              <circle
                cx={cx}
                cy={cy - R_pix * (1 - depthRatio)}
                r="6"
                fill="#818cf8"
                filter="drop-shadow(0 0 6px #818cf8)"
              />

              {/* Depth line and label */}
              <line
                x1={cx + 15}
                y1={cy - R_pix}
                x2={cx + 15}
                y2={cy - R_pix * (1 - depthRatio)}
                stroke="#818cf8"
                strokeWidth="1.5"
              />
              <text x={cx + 22} y={cy - R_pix * (1 - depthRatio / 2)} fill="#818cf8" fontSize="10" fontFamily="monospace">
                d = {depthRatio.toFixed(2)} R
              </text>
            </>
          )}

          {/* Right-side Graph: g(r) profile */}
          <g transform="translate(320, 30)">
            <rect x="0" y="0" width="220" height="190" fill="#080C1F" rx="8" stroke="rgba(255,255,255,0.08)" />
            <text x="12" y="20" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace" fontWeight="bold">
              g(r) vs Radial Distance r
            </text>

            {/* Axes */}
            <line x1="30" y1="160" x2="200" y2="160" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="30" y1="160" x2="30" y2="35" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <text x="195" y="174" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">r</text>
            <text x="15" y="38" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">g</text>

            {/* r = R boundary vertical line */}
            <line x1="85" y1="35" x2="85" y2="160" stroke="rgba(255,255,255,0.15)" strokeDasharray="2 2" />
            <text x="80" y="174" fill="#38bdf8" fontSize="9" fontFamily="monospace">R</text>

            {/* Interior linear line: (30,160) to (85,55) */}
            <line x1="30" y1="160" x2="85" y2="55" stroke="#818cf8" strokeWidth="2" />

            {/* Exterior inverse square curve from (85,55) to (200, 140) */}
            <path
              d="M 85 55 Q 115 110 200 148"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="2"
            />

            {/* Active Marker on Graph */}
            {mode === 'altitude' ? (
              <circle
                cx={Math.min(195, 85 + altitudeRatio * 38)}
                cy={160 - (g_altitude_exact / g0) * 105}
                r="4.5"
                fill="#f43f5e"
              />
            ) : (
              <circle
                cx={30 + (1 - depthRatio) * 55}
                cy={160 - (g_depth_uniform / g0) * 105}
                r="4.5"
                fill="#818cf8"
              />
            )}
          </g>
        </svg>

        {/* HUD Data Readout */}
        <div className="absolute top-2.5 left-2.5 p-2.5 rounded-xl bg-[#080C1F]/90 backdrop-blur border border-white/10 text-[11px] font-mono space-y-1">
          {mode === 'altitude' ? (
            <>
              <div className="text-rose-400 font-bold">Altitude Telemetry</div>
              <div>Altitude h = <span className="text-white font-bold">{h_km.toFixed(0)} km</span> ({altitudeRatio.toFixed(2)} R)</div>
              <div>Exact g(h) = <span className="text-emerald-400 font-bold">{g_altitude_exact.toFixed(3)} m/s²</span></div>
              <div className="text-white/60">Approx (1 - 2h/R) = <span className="text-amber-300">{g_altitude_approx.toFixed(3)} m/s²</span></div>
              {percent_error_approx > 5 && (
                <div className="text-[10px] text-rose-300 font-bold flex items-center gap-1 pt-0.5">
                  <AlertTriangle className="w-3 h-3 text-rose-400 shrink-0" />
                  <span>Approximation error: {percent_error_approx.toFixed(1)}%!</span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="text-indigo-400 font-bold">Depth Telemetry</div>
              <div>Depth d = <span className="text-white font-bold">{d_km.toFixed(0)} km</span> ({depthRatio.toFixed(2)} R)</div>
              <div>Uniform model g(d) = <span className="text-emerald-400 font-bold">{g_depth_uniform.toFixed(3)} m/s²</span></div>
              <div className="text-white/60">Ratio g/g₀ = <span className="text-amber-300">{(g_depth_uniform / g0).toFixed(3)}</span></div>
              <div className="text-[10px] text-white/40 pt-0.5">At center d = R: g = 0 m/s²</div>
            </>
          )}
        </div>
      </div>

      {/* Control Slider */}
      {mode === 'altitude' ? (
        <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Altitude h (in Earth Radii R):</span>
            <span className="text-rose-400 font-bold">{altitudeRatio.toFixed(2)} R ({h_km.toFixed(0)} km)</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="3.0"
            step="0.05"
            value={altitudeRatio}
            onChange={(e) => setAltitudeRatio(parseFloat(e.target.value))}
            className="w-full accent-rose-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>h = 0 (Surface g₀)</span>
            <span>h = 1R (g = g₀/4)</span>
            <span>h = 2R (g = g₀/9)</span>
            <span>h = 3R (g = g₀/16)</span>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Depth d (in Earth Radii R):</span>
            <span className="text-indigo-400 font-bold">{depthRatio.toFixed(2)} R ({d_km.toFixed(0)} km)</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.02"
            value={depthRatio}
            onChange={(e) => setDepthRatio(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>d = 0 (Surface g₀)</span>
            <span>d = 0.5R (g = g₀/2)</span>
            <span>d = 1.0R (Center: g = 0)</span>
          </div>
        </div>
      )}

      {/* Crucial Scientific Callout */}
      <div className="p-3 rounded-xl bg-amber-500/[0.04] border border-amber-500/20 text-xs font-mono text-amber-200/90 leading-relaxed">
        <strong className="text-amber-400 font-sans block text-[11px] mb-0.5">
          ★ Crucial Scientific Caution (IISER IAT Focus):
        </strong>
        {mode === 'altitude' ? (
          <span>
            The linear formula g ≈ g₀(1 - 2h/R) is a first-order Taylor expansion valid <strong>strictly when h &lt;&lt; R</strong> (e.g. h &lt; 300 km). At h = R, the exact value is g = g₀/4 = 0.25 g₀, whereas the linear formula absurdly gives g₀(1 - 2) = -g₀ (negative gravity!). Always use the exact formula g = g₀[R/(R+h)]² for non-negligible heights.
          </span>
        ) : (
          <span>
            The formula g(d) = g₀(1 - d/R) assumes an <strong>idealized uniform density</strong> throughout Earth. In reality, Earth has a dense iron-nickel core (PREM model), causing gravity to slightly increase down to the core-mantle boundary before falling to zero at the core.
          </span>
        )}
      </div>
    </div>
  );
}
