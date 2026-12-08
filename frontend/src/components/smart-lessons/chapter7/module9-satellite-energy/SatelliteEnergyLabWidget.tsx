import { useState } from 'react';
import { Network, RotateCcw } from 'lucide-react';

export function SatelliteEnergyLabWidget() {
  const [satelliteMass, setSatelliteMass] = useState<number>(1000); // kg
  const [altitudeKm, setAltitudeKm] = useState<number>(1000); // km

  const G = 6.674e-11;
  const M_earth = 5.972e24; // kg
  const R_earth_km = 6371; // km

  const r_km = R_earth_km + altitudeKm;
  const r_m = r_km * 1000;

  // Kinetic energy: K = GMm / (2r) > 0 in GigaJoules
  const K_GJ = (G * M_earth * satelliteMass) / (2 * r_m * 1e9);

  // Potential energy: U = -GMm / r < 0 in GigaJoules
  const U_GJ = (-G * M_earth * satelliteMass) / (r_m * 1e9);

  // Total energy: E = -GMm / (2r) < 0 in GigaJoules
  const E_GJ = K_GJ + U_GJ;

  // Binding energy: E_b = -E = +K
  const Eb_GJ = -E_GJ;

  // Orbital speed: v = √(GM/r) in km/s
  const v_kms = Math.sqrt((G * M_earth) / r_m) / 1000;

  const width = 560;
  const height = 240;

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-violet-500/20 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Circular Orbit Mechanical Energy Triad Laboratory
            </h3>
            <p className="text-[11px] text-white/50">
              Interactive visualization of K = +GMm/(2r), U = -GMm/r, E = -GMm/(2r) and the universal identities K = -E, U = 2E, U = -2K
            </p>
          </div>
        </div>

        <button
          onClick={() => { setSatelliteMass(1000); setAltitudeKm(1000); }}
          className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Energy Level Diagram (Zero Reference at Horizontal Axis) */}
      <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* Zero Energy Line (Unbound Threshold E = 0) */}
          <line x1="50" y1="90" x2="510" y2="90" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="515" y="94" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
            E = 0 (Infinity)
          </text>

          {/* Region Annotations */}
          <text x="55" y="70" fill="rgba(16,185,129,0.7)" fontSize="9" fontFamily="monospace">
            ▲ POSITIVE ENERGY (Unbound Trajectories)
          </text>
          <text x="55" y="112" fill="rgba(244,63,94,0.7)" fontSize="9" fontFamily="monospace">
            ▼ NEGATIVE ENERGY (Bound Gravitational Systems)
          </text>

          {/* Scale factor for bars: 35 GJ corresponds to ~60px */}
          {(() => {
            const maxEnergy = 35; // GJ
            const kHeight = Math.min(65, (K_GJ / maxEnergy) * 60);
            const uDepth = Math.min(130, (Math.abs(U_GJ) / maxEnergy) * 60);
            const eDepth = Math.min(65, (Math.abs(E_GJ) / maxEnergy) * 60);

            return (
              <>
                {/* Bar 1: Kinetic Energy K > 0 (extends upward from y = 90) */}
                <rect x="130" y={90 - kHeight} width="55" height={kHeight} fill="#10b981" rx="4" filter="drop-shadow(0 0 6px rgba(16,185,129,0.5))" />
                <text x="157" y={80 - kHeight} fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  K &gt; 0
                </text>
                <text x="157" y={90 - kHeight / 2 + 4} fill="#000000" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  +{K_GJ.toFixed(1)} GJ
                </text>

                {/* Bar 2: Potential Energy U < 0 (extends downward from y = 90) */}
                <rect x="250" y={90} width="55" height={uDepth} fill="#f43f5e" rx="4" filter="drop-shadow(0 0 6px rgba(244,63,94,0.5))" />
                <text x="277" y={105 + uDepth} fill="#f43f5e" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  U &lt; 0
                </text>
                <text x="277" y={90 + uDepth / 2 + 4} fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  {U_GJ.toFixed(1)} GJ
                </text>

                {/* Bar 3: Total Energy E = K + U < 0 (extends downward from y = 90) */}
                <rect x="370" y={90} width="55" height={eDepth} fill="#fbbf24" rx="4" filter="drop-shadow(0 0 6px rgba(251,191,36,0.5))" />
                <text x="397" y={105 + eDepth} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  E &lt; 0
                </text>
                <text x="397" y={90 + eDepth / 2 + 4} fill="#000000" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  {E_GJ.toFixed(1)} GJ
                </text>
              </>
            );
          })()}
        </svg>

        {/* Live Telemetry Panel */}
        <div className="absolute top-2.5 right-2.5 p-2 rounded-lg bg-[#080C1F]/90 backdrop-blur border border-white/10 text-[10.5px] font-mono text-right space-y-0.5">
          <div className="text-amber-400 font-bold">Energy Verification</div>
          <div>K = <span className="text-emerald-400 font-bold">+{K_GJ.toFixed(2)} GJ</span></div>
          <div>U = <span className="text-rose-400 font-bold">{U_GJ.toFixed(2)} GJ</span></div>
          <div>E = <span className="text-amber-300 font-bold">{E_GJ.toFixed(2)} GJ</span></div>
          <div className="border-t border-white/10 pt-0.5 text-cyan-300">
            v_orbit = {v_kms.toFixed(2)} km/s
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Satellite Mass m:</span>
            <span className="text-amber-400 font-bold">{satelliteMass.toLocaleString()} kg</span>
          </div>
          <input
            type="range"
            min="200"
            max="5000"
            step="100"
            value={satelliteMass}
            onChange={(e) => setSatelliteMass(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Orbital Altitude h:</span>
            <span className="text-cyan-400 font-bold">{altitudeKm.toLocaleString()} km (r = {r_km.toLocaleString()} km)</span>
          </div>
          <input
            type="range"
            min="300"
            max="36000"
            step="200"
            value={altitudeKm}
            onChange={(e) => setAltitudeKm(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>

      {/* The Crucial Triad Identity Strip */}
      <div className="p-3 rounded-xl bg-violet-500/[0.04] border border-violet-500/20 text-xs font-mono text-white/90 grid grid-cols-1 sm:grid-cols-4 gap-2 text-center">
        <div className="p-2 rounded bg-black/40 border border-emerald-500/30">
          <span className="text-emerald-400 font-bold block text-[11px]">K = -E</span>
          <span>{K_GJ.toFixed(1)} = -({E_GJ.toFixed(1)}) ✓</span>
        </div>
        <div className="p-2 rounded bg-black/40 border border-rose-500/30">
          <span className="text-rose-400 font-bold block text-[11px]">U = 2E</span>
          <span>{U_GJ.toFixed(1)} = 2 × ({E_GJ.toFixed(1)}) ✓</span>
        </div>
        <div className="p-2 rounded bg-black/40 border border-amber-500/30">
          <span className="text-amber-400 font-bold block text-[11px]">U = -2K</span>
          <span>{U_GJ.toFixed(1)} = -2 × (+{K_GJ.toFixed(1)}) ✓</span>
        </div>
        <div className="p-2 rounded bg-black/40 border border-cyan-500/30">
          <span className="text-cyan-300 font-bold block text-[11px]">Binding E_b = -E</span>
          <span>+{Eb_GJ.toFixed(1)} GJ ✓</span>
        </div>
      </div>
    </div>
  );
}
