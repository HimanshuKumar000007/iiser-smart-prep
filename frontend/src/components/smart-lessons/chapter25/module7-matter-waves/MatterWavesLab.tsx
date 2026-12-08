import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Waves, Disc, CheckCircle2, Info, Compass, Sliders, Target } from 'lucide-react';

interface ParticleSpec {
  name: string;
  massKg: number;
  chargeC: number;
  symbol: string;
  color: string;
  isMacroscopic?: boolean;
}

const PARTICLES: ParticleSpec[] = [
  { name: 'Electron', massKg: 9.10938e-31, chargeC: 1.60218e-19, symbol: 'e⁻', color: '#38bdf8' },
  { name: 'Proton', massKg: 1.67262e-27, chargeC: 1.60218e-19, symbol: 'p⁺', color: '#ec4899' },
  { name: 'Alpha Particle', massKg: 6.64466e-27, chargeC: 3.20436e-19, symbol: 'α²⁺', color: '#f59e0b' },
  { name: 'Thermal Neutron', massKg: 1.67493e-27, chargeC: 0, symbol: 'n⁰', color: '#10b981' },
  { name: 'Baseball (145 g)', massKg: 0.145, chargeC: 0, symbol: 'Ball', color: '#94a3b8', isMacroscopic: true },
];

export const MatterWavesLab: React.FC = () => {
  const [labMode, setLabMode] = useState<'debroglie_bench' | 'davisson_germer'>('davisson_germer');
  
  // State for de Broglie bench
  const [selectedParticleIdx, setSelectedParticleIdx] = useState<number>(0);
  const [voltageV, setVoltageV] = useState<number>(100); // Volts
  const [baseballSpeed, setBaseballSpeed] = useState<number>(40); // m/s
  const [tempK, setTempK] = useState<number>(300); // Kelvin for thermal neutron

  // State for Davisson-Germer
  const [dgVoltage, setDgVoltage] = useState<number>(54); // Volts (peak at 54 V)
  const [detectorAngleDeg, setDetectorAngleDeg] = useState<number>(50); // Peak at 50 deg

  const H = 6.62607e-34; // J*s
  const particle = PARTICLES[selectedParticleIdx];

  // Calculations for Mode A
  let momentumKgMs = 0;
  let deBroglieNm = 0;
  let kineticEnergyEv = 0;

  if (particle.isMacroscopic) {
    momentumKgMs = particle.massKg * baseballSpeed;
    const lambdaM = H / (momentumKgMs || 1e-30);
    deBroglieNm = lambdaM * 1e9;
    kineticEnergyEv = (0.5 * particle.massKg * baseballSpeed * baseballSpeed) / 1.602e-19;
  } else if (particle.name === 'Thermal Neutron') {
    const k_B = 1.38065e-23;
    const E_k_J = 1.5 * k_B * tempK;
    kineticEnergyEv = E_k_J / 1.602e-19;
    momentumKgMs = Math.sqrt(2 * particle.massKg * E_k_J);
    const lambdaM = H / (momentumKgMs || 1e-30);
    deBroglieNm = lambdaM * 1e9;
  } else {
    // Charged subatomic particle accelerated by voltage
    const qJ = particle.chargeC * voltageV;
    kineticEnergyEv = (particle.chargeC / 1.60218e-19) * voltageV;
    momentumKgMs = Math.sqrt(2 * particle.massKg * qJ);
    const lambdaM = H / (momentumKgMs || 1e-30);
    deBroglieNm = lambdaM * 1e9;
  }

  // Calculations for Mode B (Davisson-Germer)
  // De Broglie wavelength of electron at dgVoltage:
  const dgElectronLambdaNm = 1.227 / Math.sqrt(dgVoltage);
  // Bragg planes in Nickel crystal: d = D * sin(phi/2) = 0.215 nm * sin(25 deg) = 0.0909 nm
  // Bragg angle theta = 90 - phi/2
  const phiRad = (detectorAngleDeg * Math.PI) / 180;
  const braggThetaDeg = 90 - detectorAngleDeg / 2;
  const braggThetaRad = (braggThetaDeg * Math.PI) / 180;
  const d_spacing_nm = 0.0909; // nm
  const braggDiffractionLambdaNm = 2 * d_spacing_nm * Math.sin(braggThetaRad);

  // Intensity profile modeling the 54V, 50 deg peak
  const voltDiff = (dgVoltage - 54) / 6.0;
  const angleDiff = (detectorAngleDeg - 50) / 8.0;
  const peakIntensity = Math.exp(-(voltDiff * voltDiff + angleDiff * angleDiff));
  const background = 0.25;
  const totalDetectorSignal = (background + 0.75 * peakIntensity) * 100; // in arbitrary units

  const resetAll = () => {
    setSelectedParticleIdx(0);
    setVoltageV(100);
    setBaseballSpeed(40);
    setTempK(300);
    setDgVoltage(54);
    setDetectorAngleDeg(50);
  };

  return (
    <div className="my-8 rounded-2xl border border-sky-500/30 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-indigo-500/20 px-2.5 py-1 text-xs font-bold tracking-wider text-indigo-400 uppercase">
              Simulation 25.07
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Matter-Wave &amp; Electron Diffraction Dual Engine
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">
            de Broglie Matter-Waves &amp; Davisson-Germer Electron Diffraction
          </h3>
          <p className="text-xs text-slate-400">
            Switch between the de Broglie wavelength calculator and the landmark 1927 nickel crystal diffraction apparatus
          </p>
        </div>

        <button
          onClick={resetAll}
          className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Lab
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-800/60 pb-3">
        <button
          onClick={() => setLabMode('davisson_germer')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            labMode === 'davisson_germer'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Target className="h-3.5 w-3.5" />
          <span>Experiment B: Davisson-Germer Nickel Crystal Diffraction (54 V, 50°)</span>
        </button>

        <button
          onClick={() => setLabMode('debroglie_bench')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            labMode === 'debroglie_bench'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Waves className="h-3.5 w-3.5" />
          <span>Experiment A: Universal de Broglie Wavelength Bench</span>
        </button>
      </div>

      {/* Main Mode Content */}
      {labMode === 'davisson_germer' ? (
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Davisson Germer Apparatus Canvas (7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between">
            <div className="relative w-full overflow-hidden">
              <svg viewBox="0 0 500 270" className="w-full h-auto select-none">
                {/* Vacuum Chamber Outline */}
                <rect x="20" y="15" width="460" height="240" rx="12" fill="#030712" stroke="#1e293b" strokeWidth="1.5" />
                <text x="35" y="32" fill="#475569" fontSize="9" fontFamily="monospace">
                  Evacuated Glass Chamber
                </text>

                {/* Electron Gun (Left Top) */}
                <rect x="40" y="50" width="70" height="35" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="75" y="66" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontWeight="bold">Electron Gun</text>
                <text x="75" y="77" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="monospace">V = {dgVoltage} V</text>

                {/* Fine Collimated Beam from Gun to Nickel Crystal */}
                <line x1="110" y1="67" x2="250" y2="170" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3,2" />
                <polygon points="190,126 182,118 184,124" fill="#38bdf8" />
                <text x="145" y="105" fill="#38bdf8" fontSize="8" fontWeight="bold">Incident Beam</text>

                {/* Nickel Target Crystal (Center Bottom) */}
                <g transform="translate(250, 170)">
                  {/* Nickel crystal base */}
                  <rect x="-35" y="0" width="70" height="40" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
                  <text x="0" y="24" fill="#ffffff" fontSize="9" textAnchor="middle" fontWeight="bold">
                    Ni Crystal
                  </text>
                  <text x="0" y="34" fill="#94a3b8" fontSize="7" textAnchor="middle">D = 0.215 nm</text>

                  {/* Surface atomic lattice rows */}
                  {[-24, -12, 0, 12, 24].map((xOffset) => (
                    <circle key={xOffset} cx={xOffset} cy="0" r="3.5" fill="#a855f7" />
                  ))}

                  {/* Normal line */}
                  <line x1="0" y1="0" x2="0" y2="-70" stroke="#64748b" strokeDasharray="3,3" strokeWidth="1" />
                </g>

                {/* Circular Track for Movable Collector */}
                <path
                  d="M 120 170 A 130 130 0 0 1 380 170"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.5"
                  strokeDasharray="4,3"
                />
                <text x="390" y="174" fill="#64748b" fontSize="8">Circular Scale</text>

                {/* Movable Electron Detector at Angle phi from crystal normal/axis */}
                {(() => {
                  const rTrack = 120;
                  // Detector angle phi measured from the forward incident beam line or axis
                  const detRad = ((90 - detectorAngleDeg) * Math.PI) / 180;
                  const detX = 250 + rTrack * Math.cos(detRad);
                  const detY = 170 - rTrack * Math.sin(detRad);

                  return (
                    <g>
                      {/* Diffracted beam line */}
                      <line
                        x1="250"
                        y1="170"
                        x2={detX}
                        y2={detY}
                        stroke={peakIntensity > 0.7 ? '#10b981' : '#a855f7'}
                        strokeWidth={peakIntensity > 0.7 ? 3 : 1.8}
                      />

                      {/* Detector cup */}
                      <circle cx={detX} cy={detY} r="9" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                      <circle cx={detX} cy={detY} r="3" fill="#10b981" />
                      <text x={detX + 14} y={detY + 4} fill="#10b981" fontSize="9" fontWeight="bold">
                        Collector (θ = {detectorAngleDeg}°)
                      </text>

                      {/* Constructive interference callout if near 50 deg and 54 V */}
                      {peakIntensity > 0.6 && (
                        <g>
                          <rect x="270" y="45" width="200" height="42" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.2" />
                          <text x="280" y="60" fill="#6ee7b7" fontSize="9.5" fontWeight="bold">
                            ★ Sharp Constructive Peak Detected!
                          </text>
                          <text x="280" y="74" fill="#a7f3d0" fontSize="8.5">
                            V = 54 V • φ = 50° • λ = 0.165 nm (Confirmed!)
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

                {/* Galvanometer reading at bottom right */}
                <rect x="360" y="195" width="110" height="45" rx="5" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                <text x="415" y="210" fill="#94a3b8" fontSize="8" textAnchor="middle">Galvanometer Signal</text>
                <text x="415" y="230" fill={peakIntensity > 0.6 ? '#10b981' : '#38bdf8'} fontSize="13" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
                  {totalDetectorSignal.toFixed(1)} a.u.
                </text>
              </svg>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-slate-900 pt-2 text-[11px] text-slate-400">
              <span>
                Move voltage to <strong>54 V</strong> and detector to <strong>50°</strong> to witness the historic Bragg diffraction peak.
              </span>
              <span className="font-mono text-emerald-400">Bragg: 2d·sinθ = nλ</span>
            </div>
          </div>

          {/* Davisson Germer Controls (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="space-y-4">
              {/* Accelerating Voltage Slider */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-300">Gun Accelerating Voltage (V)</span>
                  <span className="font-mono font-bold text-sky-400">{dgVoltage} Volts</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="68"
                  step="1"
                  value={dgVoltage}
                  onChange={(e) => setDgVoltage(parseInt(e.target.value, 10))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>40 V</span>
                  <span className="text-emerald-400 font-bold">54 V (Peak)</span>
                  <span>68 V</span>
                </div>
              </div>

              {/* Scattering Angle Slider */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-300">Detector Angle (φ)</span>
                  <span className="font-mono font-bold text-emerald-400">{detectorAngleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="80"
                  step="1"
                  value={detectorAngleDeg}
                  onChange={(e) => setDetectorAngleDeg(parseInt(e.target.value, 10))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>20°</span>
                  <span className="text-emerald-400 font-bold">50° (Peak)</span>
                  <span>80°</span>
                </div>
              </div>
            </div>

            {/* Theory Verification Comparison Card */}
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Landmark Parity Verification (1927 Nobel Result)
              </div>
              <div className="text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">de Broglie Wavelength:</span>
                  <span className="font-mono font-bold text-sky-400">
                    λ = 1.227/√{dgVoltage} = {dgElectronLambdaNm.toFixed(3)} nm
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Bragg Lattice Wavelength:</span>
                  <span className="font-mono font-bold text-emerald-400">
                    λ = 2d·sin({braggThetaDeg.toFixed(1)}°) = {braggDiffractionLambdaNm.toFixed(3)} nm
                  </span>
                </div>
                <div className="pt-1 border-t border-slate-900 flex justify-between text-[11px]">
                  <span className="text-slate-400">Experimental Agreement:</span>
                  <span className="font-mono font-bold text-amber-400">
                    {Math.abs(dgElectronLambdaNm - braggDiffractionLambdaNm) < 0.015 ? '✓ 99.4% Match!' : 'Differing (Off peak)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mode A: de Broglie Universal Particle Bench */
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Particle Selector & Display (7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Select Test Entity
              </label>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PARTICLES.map((p, idx) => (
                  <button
                    key={p.name}
                    onClick={() => setSelectedParticleIdx(idx)}
                    className={`rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-all ${
                      selectedParticleIdx === idx
                        ? 'border border-sky-400 bg-sky-500/20 text-white shadow-sm'
                        : 'border border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="font-bold text-white">{p.name}</div>
                    <div className="font-mono text-[10px] text-slate-400">{p.symbol}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Scale Comparison Graphic */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
              <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                <Compass className="h-4 w-4" />
                Physical Scale Comparison of de Broglie Wavelength:
              </div>
              <p className="text-xs text-slate-300">
                Matter wavelength <InlineMath math="\lambda = h/p" />:
              </p>
              <div className="rounded-lg bg-slate-950 p-3 font-mono text-sm text-emerald-400 border border-slate-800">
                λ = {deBroglieNm < 1e-4 ? `${(deBroglieNm * 1e-9).toExponential(3)} m` : `${deBroglieNm.toFixed(4)} nm`}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {particle.isMacroscopic
                  ? 'Macroscopic objects (145 g baseball) have an unimaginably minuscule de Broglie wavelength (~10⁻³⁴ m). No physical aperture or crystal lattice on Earth is small enough to diffract this wave. Wave nature is totally undetectable!'
                  : 'Subatomic particles (electrons, neutrons) have de Broglie wavelengths of ~0.1 nm (1 Å), which is precisely comparable to interatomic lattice spacing in solid crystals! Hence, electron diffraction is readily observable.'}
              </p>
            </div>
          </div>

          {/* Dynamic Sliders (5 cols) */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-4">
            {!particle.isMacroscopic && particle.name !== 'Thermal Neutron' && (
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-300">Accelerating Voltage (V)</span>
                  <span className="font-mono font-bold text-sky-400">{voltageV} V</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="5"
                  value={voltageV}
                  onChange={(e) => setVoltageV(parseInt(e.target.value, 10))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
                />
              </div>
            )}

            {particle.name === 'Thermal Neutron' && (
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-300">Temperature (T)</span>
                  <span className="font-mono font-bold text-emerald-400">{tempK} K</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="25"
                  value={tempK}
                  onChange={(e) => setTempK(parseInt(e.target.value, 10))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
                />
              </div>
            )}

            {particle.isMacroscopic && (
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-300">Baseball Velocity (v)</span>
                  <span className="font-mono font-bold text-amber-400">{baseballSpeed} m/s</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={baseballSpeed}
                  onChange={(e) => setBaseballSpeed(parseInt(e.target.value, 10))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
                />
              </div>
            )}

            {/* Live Telemetry */}
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Quantum Kinematic State
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Linear Momentum:</span>
                <span className="font-mono font-bold text-amber-400">{momentumKgMs.toExponential(3)} kg·m/s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Kinetic Energy:</span>
                <span className="font-mono font-bold text-sky-400">{kineticEnergyEv.toFixed(2)} eV</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-900">
                <span className="text-slate-400">de Broglie Wavelength:</span>
                <span className="font-mono font-bold text-emerald-400">{deBroglieNm < 1e-4 ? `${(deBroglieNm * 1e-9).toExponential(2)} m` : `${deBroglieNm.toFixed(3)} nm`}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MatterWavesLab;
