import { useState } from 'react';
import { Zap, RotateCcw } from 'lucide-react';

export function PotentialEnergyLabWidget() {
  const [testMassM, setTestMassM] = useState<number>(100); // kg
  const [r1Ratio, setR1Ratio] = useState<number>(1.0); // r1 in Earth Radii (initial position)
  const [r2Ratio, setR2Ratio] = useState<number>(2.0); // r2 in Earth Radii (final position)

  const G = 6.674e-11;
  const M_earth = 5.972e24; // kg
  const R_earth = 6.371e6; // m

  const r1_m = r1Ratio * R_earth;
  const r2_m = r2Ratio * R_earth;

  // Potential energies in Joules and MegaJoules
  const U1 = (-G * M_earth * testMassM) / r1_m;
  const U2 = (-G * M_earth * testMassM) / r2_m;

  // External work required to move from r1 to r2
  const workRequired = U2 - U1;

  // Near surface mgh comparison if r1 = 1R
  const h_diff = r2_m - r1_m;
  const g0 = 9.807;
  const work_mgh = testMassM * g0 * h_diff;

  const width = 560;
  const height = 240;

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Gravitational Potential Well U(r) &amp; Work Integrator
            </h3>
            <p className="text-[11px] text-white/50">
              Interactive U(r) = -GMm/r curve, bound negative potential energy, and work against gravity
            </p>
          </div>
        </div>

        <button
          onClick={() => { setTestMassM(100); setR1Ratio(1.0); setR2Ratio(2.0); }}
          className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Interactive U(r) Potential Curve Canvas */}
      <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* U = 0 asymptote horizontal line at y = 40 */}
          <line x1="40" y1="40" x2="520" y2="40" stroke="rgba(255,255,255,0.3)" strokeDasharray="4 3" />
          <text x="525" y="44" fill="#38bdf8" fontSize="10" fontFamily="monospace">
            U(∞) = 0
          </text>

          {/* Vertical axis: Potential Energy U */}
          <line x1="80" y1="30" x2="80" y2="220" stroke="rgba(255,255,255,0.2)" />
          <text x="35" y="35" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">U &lt; 0 (Bound)</text>

          {/* r = R_earth boundary vertical dashed line at x = 150 */}
          <line x1="150" y1="40" x2="150" y2="220" stroke="rgba(56,189,248,0.2)" strokeDasharray="2 2" />
          <text x="145" y="232" fill="#38bdf8" fontSize="10" fontFamily="monospace">1R</text>

          {/* Potential Curve U(r) = -1/r */}
          {/* x ranges from 150 (1R) to 500 (4.5R) */}
          <path
            d="M 150 200 C 180 140, 260 80, 500 52"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.5"
          />

          {/* Point 1 (r1) */}
          {(() => {
            const px1 = 150 + ((r1Ratio - 1) / 3.5) * 350;
            const py1 = 40 + (160 / r1Ratio);
            return (
              <>
                <line x1={px1} y1="40" x2={px1} y2={py1} stroke="#38bdf8" strokeDasharray="2 2" />
                <circle cx={px1} cy={py1} r="5" fill="#38bdf8" />
                <text x={px1 - 10} y={py1 + 16} fill="#38bdf8" fontSize="10" fontFamily="monospace">
                  r₁ ({r1Ratio.toFixed(1)}R)
                </text>
              </>
            );
          })()}

          {/* Point 2 (r2) */}
          {(() => {
            const px2 = 150 + ((r2Ratio - 1) / 3.5) * 350;
            const py2 = 40 + (160 / r2Ratio);
            return (
              <>
                <line x1={px2} y1="40" x2={px2} y2={py2} stroke="#c084fc" strokeDasharray="2 2" />
                <circle cx={px2} cy={py2} r="5" fill="#c084fc" />
                <text x={px2 - 10} y={py2 + 16} fill="#c084fc" fontSize="10" fontFamily="monospace">
                  r₂ ({r2Ratio.toFixed(1)}R)
                </text>
              </>
            );
          })()}

          {/* Work Delta U Arrow */}
          <text x="280" y="115" fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
            ΔU = W_ext &gt; 0
          </text>
        </svg>

        {/* Live HUD Readout */}
        <div className="absolute top-2.5 right-2.5 p-2.5 rounded-xl bg-[#080C1F]/90 backdrop-blur border border-white/10 text-[11px] font-mono text-right space-y-1">
          <div>U(r₁) = <span className="text-cyan-400 font-bold">{(U1 / 1e9).toFixed(3)} GJ</span></div>
          <div>U(r₂) = <span className="text-purple-400 font-bold">{(U2 / 1e9).toFixed(3)} GJ</span></div>
          <div className="border-t border-white/10 pt-1 text-emerald-400 font-bold">
            Work W = ΔU = +{(workRequired / 1e9).toFixed(3)} GJ
          </div>
          {r1Ratio === 1.0 && (
            <div className="text-[10px] text-white/40">
              Near-surface mgh = {(work_mgh / 1e9).toFixed(3)} GJ
            </div>
          )}
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass m:</span>
            <span className="text-amber-400 font-bold">{testMassM} kg</span>
          </div>
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={testMassM}
            onChange={(e) => setTestMassM(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Initial Radius r₁:</span>
            <span className="text-cyan-400 font-bold">{r1Ratio.toFixed(1)} R</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="3.0"
            step="0.1"
            value={r1Ratio}
            onChange={(e) => setR1Ratio(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Final Radius r₂:</span>
            <span className="text-purple-400 font-bold">{r2Ratio.toFixed(1)} R</span>
          </div>
          <input
            type="range"
            min="1.1"
            max="4.0"
            step="0.1"
            value={r2Ratio}
            onChange={(e) => setR2Ratio(parseFloat(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Physical Note */}
      <div className="p-3 rounded-xl bg-amber-500/[0.04] border border-amber-500/20 text-xs font-mono text-amber-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span>U(r) = -GMm/r is negative everywhere outside Earth. As r increases, U becomes less negative (increases).</span>
        <span className="text-emerald-400 font-bold shrink-0">W_gravity = -ΔU ✓</span>
      </div>
    </div>
  );
}
