'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  Atom,
  Zap,
  Sparkles,
  Waves,
  Target,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  ATOM_CONSTANTS,
  computeAtomComposition,
  computeBohrOrbitState,
  computeCathodeRayKinematics,
  computeDeBroglie,
  computeHydrogenicTransition,
  computePhotoelectricEffect,
  computeRutherfordScattering,
  computeSpinOnlyMagneticMoment,
  computeUncertaintyBound,
  countPossibleDownwardPairs,
  formatSci,
  getElectronicConfiguration,
  validateQuantumNumbers,
  visibleWavelengthToColor,
} from './atomEngine';
import {
  ORBITAL_CATALOG,
  generateRadialCurves,
  getOrbitalMeta,
  type OrbitalId,
} from './orbitalMathEngine';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <span
      className="inline-block align-baseline px-0.5 font-serif text-inherit"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathExpression({
  latex,
  display = false,
  className = '',
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// =============================================================================
// 1. Subatomic Particles, Cathode Rays & Rutherford Scattering Visualizer
// =============================================================================

export function SubatomicAndRutherfordVisualizer() {
  const [subTab, setSubTab] = useState<'rutherford' | 'subatomic' | 'cathode'>('rutherford');

  // Rutherford controls
  const [targetZ, setTargetZ] = useState<number>(79);
  const [alphaEnergyMeV, setAlphaEnergyMeV] = useState<number>(5.5);
  const [impactParamFm, setImpactParamFm] = useState<number>(22);

  // Subatomic nuclide inspector controls
  const [nuclideZ, setNuclideZ] = useState<number>(17);
  const [nuclideA, setNuclideA] = useState<number>(35);
  const [nuclideCharge, setNuclideCharge] = useState<number>(-1);

  // Thomson e/m crossed fields
  const [eFieldKvM, setEFieldKvM] = useState<number>(30);
  const [bFieldMilliT, setBFieldMilliT] = useState<number>(2.0);

  const rutherfordRes = useMemo(
    () => computeRutherfordScattering({ targetZ, alphaEnergyMeV, impactParamFm }),
    [targetZ, alphaEnergyMeV, impactParamFm]
  );

  const atomRes = useMemo(
    () => computeAtomComposition({ atomicNumber: nuclideZ, massNumber: nuclideA, charge: nuclideCharge }),
    [nuclideZ, nuclideA, nuclideCharge]
  );

  const cathodeRes = useMemo(
    () =>
      computeCathodeRayKinematics({
        electricFieldVPerM: eFieldKvM * 1000,
        magneticFieldTesla: bFieldMilliT * 1e-3,
      }),
    [eFieldKvM, bFieldMilliT]
  );

  // Compute hyperbola scatter SVG path around nucleus at (240, 120)
  const scatterPath = useMemo(() => {
    const thetaRad = (rutherfordRes.valid ? rutherfordRes.thetaDeg : 15) * (Math.PI / 180);
    const bPx = Math.min(88, Math.max(2, impactParamFm * 1.1));
    const entryY = 120 - bPx;
    const apexX = 240 - Math.max(10, 65 - Math.min(55, (rutherfordRes.rClosestFm || 40) * 0.4));
    const outDist = 180;
    const outX = apexX + Math.cos(Math.PI - thetaRad) * outDist;
    const outY = (120 - bPx * 0.45) - Math.sin(Math.PI - thetaRad) * outDist;
    return {
      pathD: `M 25 ${entryY} Q ${apexX} ${entryY - 4}, ${outX.toFixed(1)} ${outY.toFixed(1)}`,
      entryY,
    };
  }, [rutherfordRes, impactParamFm]);

  return (
    <div className="bg-[#080C1F] border border-cyan-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
            <Target className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Sub-atomic Particles, Thomson e/m &amp; Rutherford Nuclear Scattering Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Explore α-particle Coulomb trajectories, head-on closest approach r_min, and nuclide p/n/e⁻ decomposition
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'rutherford', label: 'Rutherford α-Foil' },
            { id: 'subatomic', label: 'Nuclide Counter' },
            { id: 'cathode', label: 'Thomson e/m' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                subTab === t.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'rutherford' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 space-y-3 text-xs p-4 rounded-xl bg-[#050816] border border-white/10">
            <div className="flex gap-1.5 flex-wrap">
              {[
                { label: 'Gold (Z=79)', z: 79 },
                { label: 'Silver (Z=47)', z: 47 },
                { label: 'Copper (Z=29)', z: 29 },
              ].map((m) => (
                <button
                  key={m.z}
                  onClick={() => setTargetZ(m.z)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                    targetZ === m.z
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">α-Particle Kinetic Energy (K)</span>
                <span className="text-white font-bold">{alphaEnergyMeV.toFixed(1)} MeV</span>
              </div>
              <input
                type="range"
                min={2.0}
                max={12.0}
                step={0.5}
                value={alphaEnergyMeV}
                onChange={(e) => setAlphaEnergyMeV(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-purple-300">Impact Parameter (b)</span>
                <span className="text-white font-bold">{impactParamFm.toFixed(0)} fm</span>
              </div>
              <input
                type="range"
                min={0}
                max={120}
                step={2}
                value={impactParamFm}
                onChange={(e) => setImpactParamFm(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>

            {rutherfordRes.valid && (
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-[10px] text-white/50 block">Deflection θ</span>
                  <strong className="text-emerald-300 text-sm">
                    {rutherfordRes.thetaDeg.toFixed(1)}°
                  </strong>
                </div>
                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-[10px] text-white/50 block">Closest Approach</span>
                  <strong className="text-amber-300 text-sm">
                    {rutherfordRes.rClosestFm.toFixed(1)} fm
                  </strong>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-2">
            <svg viewBox="0 0 360 220" className="w-full h-auto">
              {/* Target axis */}
              <line x1="20" y1="120" x2="340" y2="120" stroke="rgba(255,255,255,0.12)" strokeDasharray="4,4" />
              {/* Foil atom radius visual */}
              <circle cx="240" cy="120" r="95" fill="rgba(56,189,248,0.03)" stroke="rgba(56,189,248,0.15)" strokeDasharray="3,3" />
              {/* Nucleus */}
              <circle cx="240" cy="120" r="10" fill="#F59E0B" />
              <text x="240" y="146" textAnchor="middle" fill="#FCD34D" fontSize="10" fontFamily="monospace">
                Nucleus (+{targetZ}e)
              </text>
              {/* Alpha beam trajectory */}
              <path d={scatterPath.pathD} fill="none" stroke="#38BDF8" strokeWidth="2.5" />
              <circle cx="32" cy={scatterPath.entryY} r="4.5" fill="#34D399" />
              <text x="38" y={scatterPath.entryY - 8} fill="#34D399" fontSize="10" fontFamily="monospace">
                α (+2e)
              </text>
              <text x="15" y="205" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
                Head-on r_min (b=0) = {rutherfordRes.valid ? rutherfordRes.rMinHeadOnFm.toFixed(1) : '—'} fm (nuclear R ~ 7 fm)
              </text>
            </svg>
          </div>
        </div>
      )}

      {subTab === 'subatomic' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">Atomic Number Z (Protons)</span>
                <span className="text-white font-bold">{nuclideZ}</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={nuclideZ}
                onChange={(e) => {
                  const z = Number(e.target.value);
                  setNuclideZ(z);
                  if (nuclideA < z) setNuclideA(z * 2);
                }}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-amber-300">Mass Number A (p + n)</span>
                <span className="text-white font-bold">{nuclideA}</span>
              </div>
              <input
                type="range"
                min={Math.max(1, nuclideZ)}
                max={Math.min(70, nuclideZ * 2 + 12)}
                value={nuclideA}
                onChange={(e) => setNuclideA(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-purple-300">Net Ionic Charge</span>
                <span className="text-white font-bold">{nuclideCharge > 0 ? `+${nuclideCharge}` : nuclideCharge}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={4}
                step={1}
                value={nuclideCharge}
                onChange={(e) => setNuclideCharge(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>
          </div>

          <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            {atomRes.valid ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Species</span>
                  <strong className="text-sm text-amber-300">{atomRes.nuclideText}</strong>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-cyan-500/20">
                  <span className="text-[10px] text-cyan-400 block">Protons (Z)</span>
                  <strong className="text-base text-white">{atomRes.protons}</strong>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-emerald-500/20">
                  <span className="text-[10px] text-emerald-400 block">Neutrons (A−Z)</span>
                  <strong className="text-base text-white">{atomRes.neutrons}</strong>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-purple-500/20">
                  <span className="text-[10px] text-purple-400 block">Electrons (Z−q)</span>
                  <strong className="text-base text-white">{atomRes.electrons}</strong>
                </div>
              </div>
            ) : (
              <p className="text-rose-300">{atomRes.error}</p>
            )}
            <p className="text-[11px] text-white/60 leading-relaxed">
              Isotopes match <strong className="text-white">Z</strong> (same chemistry); isobars match <strong className="text-white">A</strong>; isotones match <strong className="text-white">A − Z</strong> (neutron count); isoelectronic species match electron count <strong className="text-white">Z − q</strong>.
            </p>
          </div>
        </div>
      )}

      {subTab === 'cathode' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">Electric Field |E|</span>
                <span className="text-white font-bold">{eFieldKvM} kV/m</span>
              </div>
              <input
                type="range"
                min={5}
                max={80}
                step={5}
                value={eFieldKvM}
                onChange={(e) => setEFieldKvM(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-amber-300">Magnetic Field |B|</span>
                <span className="text-white font-bold">{bFieldMilliT.toFixed(1)} mT</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={5.0}
                step={0.5}
                value={bFieldMilliT}
                onChange={(e) => setBFieldMilliT(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5 font-mono">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] text-white/50 block">Thomson Specific Charge e/mₑ</span>
                <strong className="text-cyan-300 text-sm">{formatSci(cathodeRes.eOverM, 4)} C kg⁻¹</strong>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] text-white/50 block">Crossed-Field Velocity v = E/B</span>
                <strong className="text-emerald-300 text-sm">{formatSci(cathodeRes.balancedSpeed, 3)} m s⁻¹</strong>
              </div>
            </div>
            <p className="text-[11px] text-white/65 leading-relaxed">
              Cathode ray e/m was identical regardless of cathode metal or tube gas, proving electrons are universal constituents of matter (unlike gas-dependent anode/canal ray e/m).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 2. Photoelectric Effect & Hydrogen Spectra Visualizer
// =============================================================================

const METALS = [
  { name: 'Cesium (Cs)', phi: 2.14 },
  { name: 'Potassium (K)', phi: 2.30 },
  { name: 'Sodium (Na)', phi: 2.75 },
  { name: 'Magnesium (Mg)', phi: 3.70 },
  { name: 'Zinc (Zn)', phi: 4.31 },
  { name: 'Platinum (Pt)', phi: 5.65 },
];

export function PhotoelectricAndSpectraVisualizer() {
  const [metalIdx, setMetalIdx] = useState<number>(0);
  const [wavelengthNm, setWavelengthNm] = useState<number>(350);

  const metal = METALS[metalIdx];
  const photoRes = useMemo(
    () => computePhotoelectricEffect({ wavelengthNm, workFunctionEv: metal.phi }),
    [wavelengthNm, metal.phi]
  );

  const colorInfo = useMemo(() => visibleWavelengthToColor(wavelengthNm), [wavelengthNm]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
            <Zap className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Planck Quantum, Photoelectric Threshold &amp; Photon Energy Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Sweep incident wavelength against metal work function φ to test emission, K_max, and stopping potential V₀
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {METALS.map((m, idx) => (
          <button
            key={m.name}
            onClick={() => setMetalIdx(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              metalIdx === idx
                ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {m.name} (φ = {m.phi} eV)
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
        <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-cyan-300">Incident Wavelength λ</span>
              <span className="text-white font-bold">
                {wavelengthNm} nm ({colorInfo.label})
              </span>
            </div>
            <input
              type="range"
              min={150}
              max={750}
              step={5}
              value={wavelengthNm}
              onChange={(e) => setWavelengthNm(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div
            className="h-3 rounded-full border border-white/10"
            style={{
              background: colorInfo.hex ?? 'linear-gradient(90deg, #7C3AED 0%, #38BDF8 50%, #F43F5E 100%)',
              opacity: colorInfo.hex ? 1 : 0.35,
            }}
          />

          <p className="text-[11px] text-white/60 font-mono">
            Quick shortcut: <InlineMath math="E(\mathrm{eV}) \approx \frac{1240}{\lambda(\mathrm{nm})}" />
          </p>
        </div>

        <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          {photoRes.valid && (
            <>
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-white">
                  Photon Energy hν = {photoRes.photonEnergyEv.toFixed(2)} eV
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 ${
                    photoRes.emitted
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  }`}
                >
                  {photoRes.emitted ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  {photoRes.emitted ? 'PHOTOELECTRONS EMITTED' : 'BELOW THRESHOLD (NO EMISSION)'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-center">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Threshold λ₀</span>
                  <strong className="text-amber-300 text-sm">
                    {photoRes.thresholdWavelengthNm.toFixed(0)} nm
                  </strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Max K_max</span>
                  <strong className="text-emerald-300 text-sm">
                    {photoRes.kMaxEv.toFixed(2)} eV
                  </strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Stopping V₀</span>
                  <strong className="text-cyan-300 text-sm">
                    {photoRes.stoppingPotentialV !== null ? `${photoRes.stoppingPotentialV.toFixed(2)} V` : 'N/A'}
                  </strong>
                </div>
              </div>

              <p className="text-[11px] text-white/60 leading-relaxed">
                Intensity controls <strong className="text-white">photon count per second</strong> (photocurrent when λ ≤ λ₀), while <strong className="text-white">frequency ν</strong> controls single-electron kinetic energy <InlineMath math="K_{\max} = h\nu - \phi" />.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 3. Bohr Hydrogenic Orbits, Spectra & de Broglie / Heisenberg Lab
// =============================================================================

export function BohrOrbitAndDeBroglieVisualizer() {
  const [mode, setMode] = useState<'bohr' | 'matter_waves'>('bohr');
  const [Z, setZ] = useState<number>(1);
  const [ni, setNi] = useState<number>(3);
  const [nf, setNf] = useState<number>(2);
  const [accelV, setAccelV] = useState<number>(100);
  const [deltaXPm, setDeltaXPm] = useState<number>(50);

  const orbitUpper = useMemo(() => computeBohrOrbitState({ Z, n: ni }), [Z, ni]);
  const transRes = useMemo(() => computeHydrogenicTransition({ Z, ni, nf }), [Z, ni, nf]);
  const spectralCount = useMemo(() => countPossibleDownwardPairs(Math.max(ni, nf)), [ni, nf]);
  const deBroglieRes = useMemo(
    () =>
      computeDeBroglie({
        massKg: ATOM_CONSTANTS.m_e,
        acceleratingVoltageV: accelV,
        chargeCoulombs: ATOM_CONSTANTS.e,
      }),
    [accelV]
  );
  const uncRes = useMemo(
    () => computeUncertaintyBound({ deltaXMeters: deltaXPm * 1e-12, massKg: ATOM_CONSTANTS.m_e }),
    [deltaXPm]
  );

  // Standing wave points along Bohr circle n
  const standingWavePath = useMemo(() => {
    const pts: string[] = [];
    const baseR = 54;
    const amp = 7;
    const lobes = Math.max(1, ni);
    for (let k = 0; k <= 180; k++) {
      const theta = (k / 180) * Math.PI * 2;
      const r = baseR + amp * Math.sin(lobes * theta);
      const x = 90 + r * Math.cos(theta);
      const y = 90 + r * Math.sin(theta);
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  }, [ni]);

  return (
    <div className="bg-[#080C1F] border border-emerald-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
            <Waves className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Bohr Hydrogenic Atom, Rydberg Transitions &amp; de Broglie–Heisenberg Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Compute r_n, v_n, E_n, emission lines for H-like species and inspect de Broglie standing waves (2πr = nλ)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMode('bohr')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              mode === 'bohr'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Bohr Transitions
          </button>
          <button
            onClick={() => setMode('matter_waves')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              mode === 'matter_waves'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Matter Waves &amp; Uncertainty
          </button>
        </div>
      </div>

      {mode === 'bohr' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex gap-1.5 flex-wrap">
              {[
                { label: 'H (Z=1)', z: 1 },
                { label: 'He⁺ (Z=2)', z: 2 },
                { label: 'Li²⁺ (Z=3)', z: 3 },
                { label: 'Be³⁺ (Z=4)', z: 4 },
              ].map((s) => (
                <button
                  key={s.z}
                  onClick={() => setZ(s.z)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                    Z === s.z
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-cyan-300">Initial n_i</span>
                  <strong className="text-white">{ni}</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={ni}
                  onChange={(e) => setNi(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-amber-300">Final n_f</span>
                  <strong className="text-white">{nf}</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={nf}
                  onChange={(e) => setNf(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>

            {orbitUpper.valid && (
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 font-mono text-[11px] space-y-1 text-white/75">
                <div className="flex justify-between">
                  <span>Radius r({ni}):</span>
                  <strong className="text-cyan-300">{orbitUpper.radiusAngstrom.toFixed(3)} Å</strong>
                </div>
                <div className="flex justify-between">
                  <span>Total E({ni}):</span>
                  <strong className="text-amber-300">{orbitUpper.totalEnergyEv.toFixed(2)} eV</strong>
                </div>
                <div className="flex justify-between">
                  <span>Speed v({ni}):</span>
                  <strong className="text-emerald-300">{formatSci(orbitUpper.velocityMPerS, 3)} m/s</strong>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            {transRes.valid ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-bold text-white">
                    {transRes.direction === 'emission' ? 'Emission' : 'Absorption'}: n={ni} ➔ n={nf} ({transRes.series.name} Series)
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {transRes.series.region}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 font-mono text-center">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Photon ΔE</span>
                    <strong className="text-amber-300 text-sm">{transRes.photonEnergyEv.toFixed(2)} eV</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Wavelength λ</span>
                    <strong className="text-cyan-300 text-sm">
                      {transRes.wavelengthNm > 1e4 ? `${(transRes.wavelengthNm / 1000).toFixed(2)} µm` : `${transRes.wavelengthNm.toFixed(1)} nm`}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Unique Pairs (n≤{Math.max(ni, nf)})</span>
                    <strong className="text-purple-300 text-sm">{spectralCount.count} lines</strong>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 font-mono">
                {transRes.error}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs items-center">
          <div className="lg:col-span-4 bg-[#050816] border border-white/10 rounded-xl p-3 flex flex-col items-center">
            <svg viewBox="0 0 180 180" className="w-40 h-40">
              <circle cx="90" cy="90" r="54" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
              <circle cx="90" cy="90" r="5" fill="#F59E0B" />
              <path d={standingWavePath} fill="none" stroke="#A855F7" strokeWidth="2.2" />
            </svg>
            <span className="text-[11px] font-mono text-purple-300 text-center">
              Standing wave for n = {ni}: <InlineMath math={`2\\pi r_{${ni}} = ${ni}\\lambda`} />
            </span>
          </div>

          <div className="lg:col-span-8 space-y-3 p-4 rounded-xl bg-[#050816] border border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-cyan-300">Electron Accel Voltage V</span>
                  <strong className="text-white">{accelV} V</strong>
                </div>
                <input
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={accelV}
                  onChange={(e) => setAccelV(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-purple-300">Localization Δx</span>
                  <strong className="text-white">{deltaXPm} pm</strong>
                </div>
                <input
                  type="range"
                  min={5}
                  max={500}
                  step={5}
                  value={deltaXPm}
                  onChange={(e) => setDeltaXPm(Number(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-mono">
              {deBroglieRes.valid && (
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">de Broglie λ ≈ 12.27 / √V</span>
                  <strong className="text-cyan-300 text-sm">
                    {deBroglieRes.wavelengthAngstrom.toFixed(3)} Å
                  </strong>
                </div>
              )}
              {uncRes.valid && (
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Min Velocity Uncertainty Δv_min</span>
                  <strong className="text-purple-300 text-sm">
                    {formatSci(uncRes.minDeltaV, 3)} m s⁻¹
                  </strong>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 4. Quantum Numbers, Radial Nodes & Aufbau Configuration Studio
// =============================================================================

const FEATURED_ORBITALS: OrbitalId[] = ['1s', '2s', '2pz', '3s', '3pz', '3dz2'];

export function QuantumNumbersAndOrbitalVisualizer() {
  const [subTab, setSubTab] = useState<'orbitals' | 'aufbau'>('orbitals');
  const [orbitalId, setOrbitalId] = useState<OrbitalId>('2s');
  const [elementZ, setElementZ] = useState<number>(24);
  const [ionCharge, setIonCharge] = useState<number>(0);

  const meta = useMemo(() => getOrbitalMeta(orbitalId), [orbitalId]);
  const radialData = useMemo(() => generateRadialCurves(orbitalId, 1, 90), [orbitalId]);
  const qCheck = useMemo(
    () => validateQuantumNumbers({ n: meta.n, l: meta.l, ml: 0, ms: 0.5 }),
    [meta]
  );

  const radialSvgPoints = useMemo(() => {
    const maxP = Math.max(1e-9, ...radialData.rows.map((r) => r.radialProb));
    return radialData.rows
      .map((pt, idx) => {
        const x = 16 + (idx / (radialData.rows.length - 1)) * 288;
        const y = 135 - (pt.radialProb / maxP) * 108;
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }, [radialData]);

  const configRes = useMemo(
    () => getElectronicConfiguration({ Z: elementZ, charge: ionCharge }),
    [elementZ, ionCharge]
  );

  return (
    <div className="bg-[#080C1F] border border-purple-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <Atom className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Quantum Numbers, Radial Probability &amp; Aufbau Configuration Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Plot 4πr²R² radial distribution + spherical nodes or test Cr/Cu exceptions &amp; 4s transition cation removal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('orbitals')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'orbitals'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Radial Probability &amp; Nodes
          </button>
          <button
            onClick={() => setSubTab('aufbau')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'aufbau'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Aufbau &amp; Ions
          </button>
        </div>
      </div>

      {subTab === 'orbitals' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
          <div className="lg:col-span-5 space-y-3 p-4 rounded-xl bg-[#050816] border border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {FEATURED_ORBITALS.map((id) => (
                <button
                  key={id}
                  onClick={() => setOrbitalId(id)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                    orbitalId === id
                      ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {ORBITAL_CATALOG.find((o) => o.id === id)?.label ?? id}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-center">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] text-white/50 block">Radial Nodes</span>
                <strong className="text-cyan-300 text-sm">{qCheck.radialNodes}</strong>
                <span className="text-[9px] text-white/40 block">n − l − 1</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] text-white/50 block">Angular Nodes</span>
                <strong className="text-amber-300 text-sm">{qCheck.angularNodes}</strong>
                <span className="text-[9px] text-white/40 block">l</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] text-white/50 block">Total Nodes</span>
                <strong className="text-emerald-300 text-sm">{qCheck.totalNodes}</strong>
                <span className="text-[9px] text-white/40 block">n − 1</span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 font-mono text-[11px] text-white/75 space-y-1">
              <div>Orbital L = √(l(l+1))ℏ = {qCheck.angularMomentumHbar.toFixed(2)} ℏ</div>
              <div className="text-purple-300">{meta.angularNodeDesc}</div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-2">
            <div className="flex justify-between font-mono text-[11px] text-white/60">
              <span>Radial Distribution P(r) = 4πr²|R_{meta.n}{meta.subshell}(r)|²</span>
              <span>r ∈ [0, {radialData.rMax} a₀]</span>
            </div>
            <svg viewBox="0 0 320 155" className="w-full h-auto">
              <line x1="16" y1="135" x2="306" y2="135" stroke="rgba(255,255,255,0.2)" />
              <path d={radialSvgPoints} fill="none" stroke="#A855F7" strokeWidth="2.5" />
              {radialData.radialNodesZ.map((rn, idx) => {
                const x = 16 + (rn / radialData.rMax) * 288;
                return (
                  <g key={idx}>
                    <circle cx={x} cy="135" r="4" fill="#F43F5E" />
                    <text x={x} y="149" textAnchor="middle" fill="#FDA4AF" fontSize="9" fontFamily="monospace">
                      {rn.toFixed(1)}a₀
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-5 space-y-3 p-4 rounded-xl bg-[#050816] border border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Cr (24)', z: 24, q: 0 },
                { label: 'Fe (26)', z: 26, q: 0 },
                { label: 'Fe²⁺ (26)', z: 26, q: 2 },
                { label: 'Cu (29)', z: 29, q: 0 },
                { label: 'Cu²⁺ (29)', z: 29, q: 2 },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setElementZ(p.z);
                    setIonCharge(p.q);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                    elementZ === p.z && ionCharge === p.q
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">Atomic Number Z</span>
                <strong className="text-white">{elementZ}</strong>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={elementZ}
                onChange={(e) => setElementZ(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-purple-300">Ionic Charge</span>
                <strong className="text-white">{ionCharge > 0 ? `+${ionCharge}` : ionCharge}</strong>
              </div>
              <input
                type="range"
                min={-2}
                max={3}
                step={1}
                value={ionCharge}
                onChange={(e) => setIonCharge(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            {configRes.valid ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white font-mono">
                    {configRes.element.symbol}
                    {configRes.charge !== 0 ? `(${configRes.charge > 0 ? `+${configRes.charge}` : configRes.charge})` : ''} — {configRes.shorthandConfig}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                    μ = {computeSpinOnlyMagneticMoment(configRes.unpairedElectrons).toFixed(2)} BM ({configRes.unpairedElectrons} unpaired e⁻)
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 font-mono text-[11px] text-amber-200 break-words">
                  Full: {configRes.fullConfig}
                </div>

                {(configRes.ionizationNote || configRes.exceptionNote) && (
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px] flex items-start gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{configRes.ionizationNote ?? configRes.exceptionNote}</span>
                  </div>
                )}
              </>
            ) : (
              <p className="text-rose-300">{configRes.error}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
