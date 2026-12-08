import { useState } from 'react';
import { Globe, RotateCcw } from 'lucide-react';

export function EarthGravityLabWidget() {
  const [selectedPlanet, setSelectedPlanet] = useState<string>('Earth');
  const [objectMass, setObjectMass] = useState<number>(70); // kg

  const planets: Record<string, { name: string; massRatio: number; radiusRatio: number; color: string }> = {
    Earth: { name: 'Earth', massRatio: 1.0, radiusRatio: 1.0, color: '#38bdf8' },
    Moon: { name: 'Moon', massRatio: 0.0123, radiusRatio: 0.273, color: '#94a3b8' },
    Mars: { name: 'Mars', massRatio: 0.107, radiusRatio: 0.532, color: '#ef4444' },
    Venus: { name: 'Venus', massRatio: 0.815, radiusRatio: 0.949, color: '#f59e0b' },
    Jupiter: { name: 'Jupiter', massRatio: 317.8, radiusRatio: 11.21, color: '#d97706' },
  };

  const planet = planets[selectedPlanet];
  const g_earth = 9.807; // m/s²
  const g_planet = g_earth * (planet.massRatio / (planet.radiusRatio * planet.radiusRatio));
  const weight = objectMass * g_planet;

  // Free fall calculation: drop from 10 meters height
  const h_drop = 10; // meters
  const t_fall = Math.sqrt((2 * h_drop) / g_planet);
  const v_impact = g_planet * t_fall;

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-violet-500/20 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Planetary Surface Gravitational Field &amp; Free Fall Simulator
            </h3>
            <p className="text-[11px] text-white/50">
              Deriving g = GM/R² across celestial bodies and analyzing weight vs invariant inertial mass
            </p>
          </div>
        </div>

        <button
          onClick={() => { setSelectedPlanet('Earth'); setObjectMass(70); }}
          className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Planet Preset Selector Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {Object.keys(planets).map((pKey) => (
          <button
            key={pKey}
            onClick={() => setSelectedPlanet(pKey)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedPlanet === pKey
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {pKey}
          </button>
        ))}
      </div>

      {/* Main Comparison Display Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-[#040611] border border-white/10 text-center space-y-1">
          <span className="text-[10px] font-mono uppercase text-white/40 block">Surface Gravity (g)</span>
          <span className="text-2xl font-bold font-mono text-amber-400">{g_planet.toFixed(2)} m/s²</span>
          <span className="text-[11px] font-mono text-white/50 block">
            {(g_planet / g_earth).toFixed(3)} g_Earth
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#040611] border border-white/10 text-center space-y-1">
          <span className="text-[10px] font-mono uppercase text-white/40 block">Weight (W = m·g)</span>
          <span className="text-2xl font-bold font-mono text-cyan-400">{weight.toFixed(1)} N</span>
          <span className="text-[11px] font-mono text-white/50 block">
            (Equivalent on Earth: {(weight / g_earth).toFixed(1)} kg-wt)
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#040611] border border-white/10 text-center space-y-1">
          <span className="text-[10px] font-mono uppercase text-white/40 block">10 m Free-Fall Time</span>
          <span className="text-2xl font-bold font-mono text-emerald-400">{t_fall.toFixed(2)} s</span>
          <span className="text-[11px] font-mono text-white/50 block">
            Impact Speed: {v_impact.toFixed(1)} m/s
          </span>
        </div>
      </div>

      {/* Mass Slider */}
      <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/60">Test Object Mass m (Invariable):</span>
          <span className="text-amber-400 font-bold">{objectMass} kg</span>
        </div>
        <input
          type="range"
          min="10"
          max="200"
          step="5"
          value={objectMass}
          onChange={(e) => setObjectMass(parseFloat(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-white/40 font-mono">
          <span>10 kg (Light child)</span>
          <span>70 kg (Average human)</span>
          <span>200 kg (Heavy payload)</span>
        </div>
      </div>

      {/* Physics Takeaway */}
      <div className="p-3 rounded-xl bg-violet-500/[0.04] border border-violet-500/20 text-xs font-mono text-violet-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span>Mass m = {objectMass} kg is INVARIANT across the universe. Weight W = m·g varies with celestial body.</span>
        <span className="text-emerald-400 font-bold shrink-0">Falling acceleration independent of m ✓</span>
      </div>
    </div>
  );
}
