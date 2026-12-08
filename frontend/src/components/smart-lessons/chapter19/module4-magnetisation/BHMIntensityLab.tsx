import React, { useState, useMemo } from 'react';
import { Sliders, Cpu, Activity, Info, RefreshCw } from 'lucide-react';

interface MaterialPreset {
  name: string;
  type: 'Vacuum' | 'Diamagnetic' | 'Paramagnetic' | 'Ferromagnetic' | 'Superconductor';
  chi: number;
  description: string;
}

const PRESETS: MaterialPreset[] = [
  {
    name: 'Free Space / Vacuum',
    type: 'Vacuum',
    chi: 0.0,
    description: 'No matter present; no atomic dipoles to align. M = 0 identically.'
  },
  {
    name: 'Bismuth (Strong Diamagnet)',
    type: 'Diamagnetic',
    chi: -0.000166,
    description: 'Negative susceptibility; induces weak opposing dipole moment. chi < 0.'
  },
  {
    name: 'Aluminum (Paramagnet)',
    type: 'Paramagnetic',
    chi: 0.000022,
    description: 'Weak positive susceptibility; partial alignment of permanent dipoles along H.'
  },
  {
    name: 'Soft Iron Core (Ferromagnet)',
    type: 'Ferromagnetic',
    chi: 3500.0,
    description: 'Gigantic positive susceptibility via domain alignment. M >> H, mu_r >> 1.'
  },
  {
    name: 'Superconductor (Meissner Effect)',
    type: 'Superconductor',
    chi: -1.0,
    description: 'Perfect diamagnetism; chi = -1, mu_r = 0, expelling all magnetic flux (B = 0).'
  }
];

export const BHMIntensityLab: React.FC = () => {
  // Applied magnetic intensity H in A/m (0 to 1000)
  const [intensityH, setIntensityH] = useState<number>(400);
  // Selected material index
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(3); // Default Soft Iron

  const activePreset = PRESETS[selectedPresetIdx];

  // Mu_0 constant = 4pi * 10^-7 H/m
  const mu0 = 4 * Math.PI * 1e-7;

  // Real-time computations
  const { M, B, mu_r, mu } = useMemo(() => {
    const chi = activePreset.chi;
    // M = chi * H
    const magnetisation = chi * intensityH;
    // mu_r = 1 + chi
    const relativePerm = 1 + chi;
    // B = mu0 * (H + M) = mu0 * mu_r * H
    // For superconductor, B is identically 0 inside
    const fluxDensity = chi === -1.0 ? 0.0 : mu0 * relativePerm * intensityH;
    const absPerm = mu0 * relativePerm;

    return {
      M: magnetisation,
      B: fluxDensity,
      mu_r: relativePerm,
      mu: absPerm
    };
  }, [activePreset.chi, intensityH, mu0]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 my-6 text-slate-200">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive B, H, and M Constitutive Laboratory
            </h3>
            <p className="text-xs text-slate-400">
              Apply magnetic intensity <span className="font-mono">H</span> to diverse materials to visualize atomic magnetisation <span className="font-mono">M</span> and total flux density <span className="font-mono">B = \mu_0(H + M)</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        {PRESETS.map((p, idx) => (
          <button
            key={p.name}
            onClick={() => setSelectedPresetIdx(idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              selectedPresetIdx === idx
                ? 'bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-950/40'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {p.name.split(' (')[0]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Visual Vector Bars */}
        <div className="lg:col-span-2 bg-[#050816] rounded-xl border border-slate-800/80 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
              Vector Constitutive Breakdown: \vec&#123;B&#125; = \mu_0 (\vec&#123;H&#125; + \vec&#123;M&#125;)
            </span>
            <p className="text-xs text-slate-400">{activePreset.description}</p>
          </div>

          {/* Graphical Bars */}
          <div className="space-y-4 pt-2">
            {/* Driving Field H */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-400 font-bold">Applied Field Intensity (H) [Free Current Source]:</span>
                <span className="text-cyan-300 font-bold">{intensityH.toLocaleString()} A/m</span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-cyan-500 transition-all duration-150"
                  style={{ width: `${Math.min(100, (intensityH / 1000) * 100)}%` }}
                />
              </div>
            </div>

            {/* Response Magnetisation M */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Medium Magnetisation (M) [Bound Atomic Dipoles]:</span>
                <span className="text-amber-300 font-bold">
                  {Math.abs(M) > 1000
                    ? `${(M / 1e6).toFixed(3)} MA/m`
                    : `${M.toFixed(4)} A/m`}
                </span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full transition-all duration-150 ${
                    M < 0 ? 'bg-rose-500' : 'bg-amber-400'
                  }`}
                  style={{
                    width: `${
                      activePreset.type === 'Ferromagnetic'
                        ? 100
                        : Math.min(100, Math.max(2, (Math.abs(M) / 1000) * 100))
                    }%`
                  }}
                />
              </div>
            </div>

            {/* Total Flux Density B */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-emerald-400 font-bold">Total Magnetic Flux Density (B) [Physical Force Field]:</span>
                <span className="text-emerald-300 font-bold">
                  {B >= 1.0 ? `${B.toFixed(3)} T` : `${(B * 1000).toFixed(4)} mT`}
                </span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-emerald-500 transition-all duration-150"
                  style={{
                    width: `${
                      activePreset.type === 'Ferromagnetic'
                        ? Math.min(100, (B / 2.5) * 100)
                        : Math.min(100, Math.max(1, (B / 0.005) * 100))
                    }%`
                  }}
                />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-[11px] text-slate-300 grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono">
            <div>
              <span className="text-slate-500 block">Susceptibility (&chi;_m):</span>
              <span className="text-amber-400 font-bold">{activePreset.chi}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Rel. Permeability (&mu;_r):</span>
              <span className="text-emerald-400 font-bold">{mu_r.toFixed(4)}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Permeability (&mu;):</span>
              <span className="text-cyan-400 font-bold">{(mu * 1e4).toFixed(3)} &times; 10⁻⁴ H/m</span>
            </div>
          </div>
        </div>

        {/* Telemetry & Slider Controls */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
              Applied Field Controller
            </span>

            {/* Slider: Intensity H */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1 font-medium">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Driving Intensity (H):
                </span>
                <span className="font-mono text-cyan-400 font-bold">{intensityH} A/m</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="20"
                value={intensityH}
                onChange={(e) => setIntensityH(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 A/m</span>
                <span>500 A/m</span>
                <span>1000 A/m</span>
              </div>
            </div>

            {/* Quick H Presets */}
            <div className="grid grid-cols-3 gap-1.5 pt-2">
              {[100, 500, 1000].map((hVal) => (
                <button
                  key={hVal}
                  onClick={() => setIntensityH(hVal)}
                  className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono hover:bg-slate-800 text-slate-300"
                >
                  {hVal} A/m
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed space-y-1">
            <span className="font-bold text-amber-400 block">IISER Concept Note:</span>
            <p>
              &bull; <strong className="text-white">H (Magnetic Intensity)</strong> depends ONLY on free external currents.
              <br />
              &bull; <strong className="text-white">M (Magnetisation)</strong> represents the response of the bound atomic dipoles.
              <br />
              &bull; <strong className="text-white">B (Magnetic Flux Density)</strong> is the actual physical force-exerting field experienced inside the material.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
