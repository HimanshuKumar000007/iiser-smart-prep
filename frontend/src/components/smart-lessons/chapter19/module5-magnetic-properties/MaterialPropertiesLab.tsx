import React, { useState, useMemo } from 'react';
import { Layers, Flame, Magnet, Compass, Sliders, CheckCircle2 } from 'lucide-react';

export const MaterialPropertiesLab: React.FC = () => {
  // Material category: 'dia' | 'para' | 'ferro'
  const [materialType, setMaterialType] = useState<'dia' | 'para' | 'ferro'>('para');
  // Temperature in Kelvin (20 K to 1000 K)
  const [tempK, setTempK] = useState<number>(300);
  // External field B in Tesla (0.1 to 2.0 T)
  const [fieldB, setFieldB] = useState<number>(0.8);

  // Constants
  const curieTempFerro = 770; // Curie temperature of Iron in K (~1043 K in reality, here simplified to 770 K)

  // Calculations
  const { susceptibility, netMagnetisation, forceDescription, forceType, alignmentPercent } = useMemo(() => {
    let chi = 0;
    let align = 0;
    let forceDesc = '';
    let fType: 'repulsion' | 'attraction' | 'massive' = 'attraction';

    if (materialType === 'dia') {
      // Diamagnetic: chi is negative and virtually temperature-independent
      chi = -0.00015;
      align = 10; // opposed
      forceDesc = 'Weak repulsion away from high-field pole tips';
      fType = 'repulsion';
    } else if (materialType === 'para') {
      // Paramagnetic: Curie's law chi = C / T
      const C = 0.05; // Curie constant
      chi = C / tempK;
      // Alignment is proportional to B / T
      align = Math.min(95, Math.round((fieldB / tempK) * 15000));
      forceDesc = 'Weak attraction toward high-field pole tips';
      fType = 'attraction';
    } else {
      // Ferromagnetic: Domain alignment below Tc, Curie-Weiss law above Tc
      if (tempK < curieTempFerro) {
        chi = 2500 * (1 - (tempK / curieTempFerro) * 0.4);
        align = Math.min(100, Math.round(75 + fieldB * 15));
        forceDesc = 'Massive, intense attraction (Spontaneous Domain Coupling)';
        fType = 'massive';
      } else {
        // Above Tc: transforms to paramagnet via Curie-Weiss law
        const C_ferro = 800;
        chi = C_ferro / (tempK - curieTempFerro + 10);
        align = Math.min(60, Math.round((fieldB / (tempK - curieTempFerro + 10)) * 50));
        forceDesc = 'Paramagnetic regime (Above Curie Temperature Tc = 770 K)';
        fType = 'attraction';
      }
    }

    const M = chi * (fieldB / (4 * Math.PI * 1e-7));

    return {
      susceptibility: chi,
      netMagnetisation: M,
      forceDescription: forceDesc,
      forceType: fType,
      alignmentPercent: align
    };
  }, [materialType, tempK, fieldB]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 my-6 text-slate-200">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Magnet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive 3-Material Physics & Thermal Disorder Lab
            </h3>
            <p className="text-xs text-slate-400">
              Observe how temperature <span className="font-mono">T</span> and external field <span className="font-mono">B</span> govern atomic dipole alignment in Diamagnets, Paramagnets, and Ferromagnets.
            </p>
          </div>
        </div>

        {/* Material Selector Buttons */}
        <div className="flex items-center gap-1.5">
          {(
            [
              { id: 'dia', label: 'Diamagnetic' },
              { id: 'para', label: 'Paramagnetic' },
              { id: 'ferro', label: 'Ferromagnetic' }
            ] as const
          ).map((mat) => (
            <button
              key={mat.id}
              onClick={() => setMaterialType(mat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                materialType === mat.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-950/40'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {mat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Visual Lattice / Pole Tips */}
        <div className="lg:col-span-2 bg-[#050816] rounded-xl border border-slate-800/80 p-4 relative overflow-hidden flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800/60 pb-2">
            <span>External Field B = {fieldB.toFixed(2)} T &rarr;</span>
            <span
              className={`font-bold px-2 py-0.5 rounded border ${
                forceType === 'repulsion'
                  ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                  : forceType === 'massive'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              }`}
            >
              {forceDescription}
            </span>
          </div>

          {/* Microscopic Dipole Array Visualizer */}
          <div className="py-6 px-3 flex flex-col items-center justify-center">
            <div className="grid grid-cols-6 gap-3 sm:gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              {Array.from({ length: 18 }).map((_, i) => {
                // Angle variation based on alignment percent and material
                let angle = 0;
                if (materialType === 'dia') {
                  // Induced opposite to field (+180 deg)
                  angle = 180 + (Math.sin(i) * 5);
                } else if (materialType === 'para') {
                  // Random jitter moderated by alignment percent
                  const jitter = (100 - alignmentPercent) * 0.9;
                  angle = (Math.sin(i * 1.7) * jitter);
                } else {
                  // Ferromagnet
                  if (tempK < curieTempFerro) {
                    const jitter = (100 - alignmentPercent) * 0.2;
                    angle = (Math.sin(i * 2.3) * jitter);
                  } else {
                    // Disordered paramagnet above Tc
                    angle = (Math.sin(i * 3.1) * 80);
                  }
                }

                return (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center relative shadow-inner"
                    title={`Microscopic dipole #${i + 1}`}
                  >
                    <div
                      className="w-5 h-1 rounded-full transition-transform duration-200"
                      style={{
                        transform: `rotate(${angle}deg)`,
                        backgroundColor:
                          materialType === 'dia'
                            ? '#f43f5e'
                            : materialType === 'ferro' && tempK < curieTempFerro
                            ? '#fbbf24'
                            : '#38bdf8'
                      }}
                    >
                      {/* North arrowhead */}
                      <div className="w-1.5 h-1.5 rounded-full bg-white absolute -right-0.5 -top-0.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alignment progress */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Net Magnetic Alignment Degree:</span>
              <span className="font-bold text-amber-400">{alignmentPercent}% Alignment</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-200"
                style={{ width: `${alignmentPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Telemetry & Controls */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
              Physical Quantities
            </span>

            {/* Readouts */}
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1.5 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Susceptibility (&chi;_m):</span>
                <span className={`font-bold ${susceptibility < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {susceptibility < 0.001
                    ? susceptibility.toExponential(3)
                    : susceptibility.toFixed(1)}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Relative Perm. (&mu;_r):</span>
                <span className="text-white font-bold">
                  {(1 + susceptibility) < 0.001
                    ? (1 + susceptibility).toExponential(3)
                    : (1 + susceptibility).toFixed(4)}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Curie Temp (T_c):</span>
                <span className="text-amber-400">
                  {materialType === 'ferro' ? `${curieTempFerro} K` : 'N/A'}
                </span>
              </div>
            </div>

            {/* Slider 1: Temperature */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1 font-medium">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  Temperature (T):
                </span>
                <span className="font-mono text-rose-400 font-bold">{tempK} K</span>
              </div>
              <input
                type="range"
                min="20"
                max="1000"
                step="10"
                value={tempK}
                onChange={(e) => setTempK(parseInt(e.target.value, 10))}
                className="w-full accent-rose-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>20 K</span>
                <span>300 K (Room)</span>
                <span>1000 K</span>
              </div>
            </div>

            {/* Slider 2: External Field B */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1 font-medium">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Applied Field (B):
                </span>
                <span className="font-mono text-cyan-400 font-bold">{fieldB.toFixed(2)} T</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="2.0"
                step="0.05"
                value={fieldB}
                onChange={(e) => setFieldB(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
            <span className="font-bold text-amber-400">Curie’s Law:</span> Notice that warming a paramagnet increases thermal agitation, reducing dipole alignment and susceptibility (<span className="font-mono">&chi; &prop; 1/T</span>). Diamagnetism remains unaffected by thermal changes.
          </div>
        </div>
      </div>
    </div>
  );
};
