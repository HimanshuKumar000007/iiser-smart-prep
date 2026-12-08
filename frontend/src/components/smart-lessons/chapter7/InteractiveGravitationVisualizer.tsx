import React, { useState, useMemo, useEffect } from 'react';
import {
  Compass,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
  TrendingUp,
  Maximize2,
  Sliders,
  Scale,
  Activity,
  Layers,
  ArrowRight,
  Globe,
  Radio,
  Orbit,
  Flame,
  Info
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type VisMode =
  | 'kepler'
  | 'universal_force'
  | 'gravity_variation'
  | 'potential_energy'
  | 'escape_speed'
  | 'satellite_orbit'
  | 'orbital_energy'
  | 'geostationary';

// Scientific Physical Constants (SI)
const G_CONST = 6.67430e-11; // N m^2 / kg^2
const M_EARTH = 5.972e24;    // kg
const R_EARTH = 6.371e6;     // m (6371 km)
const G_SURFACE = (G_CONST * M_EARTH) / (R_EARTH * R_EARTH); // ~9.817 m/s^2

export function InteractiveGravitationVisualizer() {
  const [activeMode, setActiveMode] = useState<VisMode>('kepler');

  // ── Mode 1: Kepler's Laws & Elliptical Orbit ─────────────────────────────
  const [keplerE, setKeplerE] = useState(0.5); // eccentricity
  const [keplerA, setKeplerA] = useState(4.0); // semi-major axis (AU or relative units)
  const [orbitAngle, setOrbitAngle] = useState(30); // true anomaly in degrees

  const keplerResults = useMemo(() => {
    const e = Math.max(0, Math.min(0.85, keplerE));
    const a = Math.max(1, keplerA);
    const b = a * Math.sqrt(1 - e * e); // semi-minor axis
    const c = a * e; // focal distance
    const rPeri = a * (1 - e);
    const rAph = a * (1 + e);
    const speedRatio = (1 + e) / (1 - e); // v_peri / v_aph
    const period = Math.pow(a, 1.5); // T in years if a in AU

    // current distance at true anomaly theta
    const rad = (orbitAngle * Math.PI) / 180;
    const rCurrent = (a * (1 - e * e)) / (1 + e * Math.cos(rad));

    return {
      e: Number(e.toFixed(2)),
      a: Number(a.toFixed(2)),
      b: Number(b.toFixed(2)),
      c: Number(c.toFixed(2)),
      rPeri: Number(rPeri.toFixed(2)),
      rAph: Number(rAph.toFixed(2)),
      speedRatio: Number(speedRatio.toFixed(2)),
      period: Number(period.toFixed(2)),
      rCurrent: Number(rCurrent.toFixed(2)),
      areaRate: 'Constant (dA/dt = L / 2m)'
    };
  }, [keplerE, keplerA, orbitAngle]);

  // ── Mode 2: Universal Gravitational Force ─────────────────────────────────
  const [forceM1, setForceM1] = useState(2.0); // kg (or scaled)
  const [forceM2, setForceM2] = useState(3.0); // kg
  const [forceR, setForceR] = useState(2.0);   // m

  const forceResults = useMemo(() => {
    const r = Math.max(0.2, forceR);
    const force = (G_CONST * forceM1 * forceM2) / (r * r);
    return {
      m1: forceM1,
      m2: forceM2,
      r: Number(r.toFixed(2)),
      forceN: force,
      sciStr: force.toExponential(4),
      scaling: `Inverse square: doubling r reduces force to 25% (1/4)`
    };
  }, [forceM1, forceM2, forceR]);

  // ── Mode 3: Gravity Above & Below Earth ───────────────────────────────────
  const [radialRRatio, setRadialRRatio] = useState(1.5); // r / R_E (0 to 3.5)

  const gravityResults = useMemo(() => {
    const ratio = Math.max(0, radialRRatio);
    let gVal = 0;
    let zone = '';
    let approxVal: number | null = null;

    if (ratio < 1.0) {
      // Inside uniform sphere: g = g0 * (r / R_E) = g0 * (1 - d / R_E)
      gVal = G_SURFACE * ratio;
      zone = `Interior (Depth d = ${( (1 - ratio) * 6371 ).toFixed(0)} km)`;
    } else {
      // Outside Earth: g = g0 / ratio^2
      gVal = G_SURFACE / (ratio * ratio);
      const hKm = (ratio - 1) * 6371;
      zone = `Exterior (Altitude h = ${hKm.toFixed(0)} km)`;
      if (ratio <= 1.2) {
        // Linear approximation g0 * (1 - 2h/R_E)
        approxVal = G_SURFACE * (1 - 2 * (ratio - 1));
      }
    }

    return {
      ratio: Number(ratio.toFixed(2)),
      rKm: Number((ratio * 6371).toFixed(0)),
      gVal: Number(gVal.toFixed(3)),
      gPercent: Number(((gVal / G_SURFACE) * 100).toFixed(1)),
      zone,
      approxVal: approxVal !== null ? Number(approxVal.toFixed(3)) : null
    };
  }, [radialRRatio]);

  // ── Mode 4: Gravitational Potential Energy ────────────────────────────────
  const [peMass, setPeMass] = useState(2.0); // kg
  const [peAltitudeRatio, setPeAltitudeRatio] = useState(1.0); // h in units of R_E

  const peResults = useMemo(() => {
    const h = peAltitudeRatio * R_EARTH;
    const r1 = R_EARTH;
    const r2 = R_EARTH + h;

    const uSurface = -(G_CONST * M_EARTH * peMass) / r1;
    const uOrbit = -(G_CONST * M_EARTH * peMass) / r2;
    const deltaU = uOrbit - uSurface; // positive work required to elevate
    const flatEarthU = peMass * G_SURFACE * h; // m g0 h approximation
    const exactFormulaDeltaU = (peMass * G_SURFACE * h) / (1 + peAltitudeRatio);

    return {
      hKm: Number((h / 1000).toFixed(0)),
      uSurfaceSci: uSurface.toExponential(3),
      uOrbitSci: uOrbit.toExponential(3),
      deltaUSci: deltaU.toExponential(3),
      deltaUJoules: deltaU,
      exactFormulaSci: exactFormulaDeltaU.toExponential(3),
      flatEarthSci: flatEarthU.toExponential(3),
      ratioFlatVsExact: Number((flatEarthU / deltaU).toFixed(2))
    };
  }, [peMass, peAltitudeRatio]);

  // ── Mode 5: Escape Speed vs Orbital Speed ─────────────────────────────────
  const [escapeAltKm, setEscapeAltKm] = useState(0); // altitude in km (0 = surface)
  const [launchSpeedKmS, setLaunchSpeedKmS] = useState(11.2); // launch speed in km/s

  const escapeResults = useMemo(() => {
    const r = R_EARTH + escapeAltKm * 1000;
    const vc = Math.sqrt((G_CONST * M_EARTH) / r); // m/s
    const ve = Math.sqrt((2 * G_CONST * M_EARTH) / r); // m/s
    const vcKmS = vc / 1000;
    const veKmS = ve / 1000;

    let fate = '';
    let residualSpeed = 0;
    let maxAltitudeKm = 0;

    const v0 = launchSpeedKmS * 1000; // m/s

    if (v0 >= ve) {
      residualSpeed = Math.sqrt(v0 * v0 - ve * ve) / 1000;
      fate = `ESCAPES TO INFINITY! Residual speed v∞ = ${residualSpeed.toFixed(2)} km/s`;
    } else {
      // Mechanical energy: E = 0.5 * m * v0^2 - GMm/r = -GMm / (r + h_max)
      // v0^2 / 2 - GM/r = -GM / r_max => 1/r_max = 1/r - v0^2/(2GM)
      const invRmax = (1 / r) - (v0 * v0) / (2 * G_CONST * M_EARTH);
      if (invRmax > 0) {
        const rMax = 1 / invRmax;
        maxAltitudeKm = (rMax - R_EARTH) / 1000;
      }
      fate = `BOUND TRAJECTORY: Reaches peak altitude h_max = ${maxAltitudeKm.toFixed(0)} km before falling back`;
    }

    return {
      rKm: Number((r / 1000).toFixed(0)),
      vcKmS: Number(vcKmS.toFixed(2)),
      veKmS: Number(veKmS.toFixed(2)),
      ratio: Number((ve / vc).toFixed(4)), // √2 = 1.4142
      launchSpeedKmS,
      fate,
      residualSpeed: Number(residualSpeed.toFixed(2)),
      maxAltitudeKm: Number(maxAltitudeKm.toFixed(0))
    };
  }, [escapeAltKm, launchSpeedKmS]);

  // ── Mode 6: Circular Satellite Orbit ─────────────────────────────────────
  const [satAltitudeKm, setSatAltitudeKm] = useState(600); // LEO altitude km
  const [satMassKg, setSatMassKg] = useState(1000); // 1 metric ton

  const satResults = useMemo(() => {
    const r = R_EARTH + satAltitudeKm * 1000;
    const vc = Math.sqrt((G_CONST * M_EARTH) / r);
    const periodSec = (2 * Math.PI * r) / vc;
    const periodMin = periodSec / 60;
    const periodHours = periodSec / 3600;
    const omega = vc / r;
    const gLocal = (G_CONST * M_EARTH) / (r * r);

    return {
      altitudeKm: satAltitudeKm,
      rKm: Number((r / 1000).toFixed(0)),
      orbitalSpeedKmS: Number((vc / 1000).toFixed(3)),
      orbitalSpeedMS: Number(vc.toFixed(1)),
      periodMin: Number(periodMin.toFixed(1)),
      periodHours: Number(periodHours.toFixed(2)),
      periodSec: Number(periodSec.toFixed(0)),
      omegaRadS: omega.toExponential(3),
      gLocal: Number(gLocal.toFixed(3)),
      orbitClassification:
        satAltitudeKm < 2000
          ? 'Low Earth Orbit (LEO)'
          : satAltitudeKm < 35000
          ? 'Medium Earth Orbit (MEO)'
          : satAltitudeKm <= 36000
          ? 'Geostationary Orbit (GEO)'
          : 'High Earth Orbit (HEO)'
    };
  }, [satAltitudeKm, satMassKg]);

  // ── Mode 7: Satellite Energy Triad & Orbit Raising ────────────────────────
  const [orbit1RRatio, setOrbit1RRatio] = useState(1.0); // r1 = 1 RE
  const [orbit2RRatio, setOrbit2RRatio] = useState(2.0); // r2 = 2 RE
  const [satEnergyMass, setSatEnergyMass] = useState(1000); // kg

  const energyResults = useMemo(() => {
    const r1 = orbit1RRatio * R_EARTH;
    const r2 = orbit2RRatio * R_EARTH;
    const m = satEnergyMass;

    // Orbit 1
    const k1 = (G_CONST * M_EARTH * m) / (2 * r1);
    const u1 = -(G_CONST * M_EARTH * m) / r1;
    const e1 = -(G_CONST * M_EARTH * m) / (2 * r1);
    const v1 = Math.sqrt((G_CONST * M_EARTH) / r1);

    // Orbit 2
    const k2 = (G_CONST * M_EARTH * m) / (2 * r2);
    const u2 = -(G_CONST * M_EARTH * m) / r2;
    const e2 = -(G_CONST * M_EARTH * m) / (2 * r2);
    const v2 = Math.sqrt((G_CONST * M_EARTH) / r2);

    const deltaE = e2 - e1; // positive: energy required to boost
    const deltaK = k2 - k1; // negative: satellite slows down!
    const deltaU = u2 - u1; // positive: potential energy rises

    return {
      k1GJ: Number((k1 / 1e9).toFixed(2)),
      u1GJ: Number((u1 / 1e9).toFixed(2)),
      e1GJ: Number((e1 / 1e9).toFixed(2)),
      v1KmS: Number((v1 / 1000).toFixed(2)),

      k2GJ: Number((k2 / 1e9).toFixed(2)),
      u2GJ: Number((u2 / 1e9).toFixed(2)),
      e2GJ: Number((e2 / 1e9).toFixed(2)),
      v2KmS: Number((v2 / 1000).toFixed(2)),

      deltaEGJ: Number((deltaE / 1e9).toFixed(2)),
      deltaKGJ: Number((deltaK / 1e9).toFixed(2)),
      deltaUGJ: Number((deltaU / 1e9).toFixed(2)),
      paradoxSummary: `Speed decreases by ${( (1 - v2/v1) * 100 ).toFixed(1)}%, but Total Energy increases by +${(deltaE / 1e9).toFixed(2)} GJ (bound state becomes less negative)`
    };
  }, [orbit1RRatio, orbit2RRatio, satEnergyMass]);

  // ── Mode 8: Geostationary Orbit Parameters ────────────────────────────────
  const geoResults = useMemo(() => {
    // Official parameters
    const siderealDaySec = 86164.09; // 23h 56m 4.09s
    const rGeo = Math.cbrt((G_CONST * M_EARTH * siderealDaySec * siderealDaySec) / (4 * Math.PI * Math.PI));
    const hGeo = rGeo - R_EARTH;
    const vGeo = Math.sqrt((G_CONST * M_EARTH) / rGeo);

    return {
      siderealPeriod: '23 h 56 min 4 s (86,164 s)',
      solarPeriod: '24 h 00 min 0 s (86,400 s)',
      rGeoKm: Number((rGeo / 1000).toFixed(0)),
      hGeoKm: Number((hGeo / 1000).toFixed(0)),
      vGeoKmS: Number((vGeo / 1000).toFixed(3)),
      inclination: '0° (Strictly Equatorial Plane)',
      direction: 'West to East (Prograde matching Earth spin)',
      polarAltitude: '~500 - 800 km',
      polarPeriod: '~90 - 100 minutes',
      polarInclination: '≈ 90° (Passing over poles)'
    };
  }, []);

  // Animation ticker for visual simulation
  const [animTick, setAnimTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimTick((t) => (t + 1) % 360);
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 text-white space-y-6 shadow-2xl">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Orbit className="w-4 h-4" />
            <span>Interactive Laboratory</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading mt-0.5">
            Gravitational Mechanics &amp; Orbital Motion Laboratory
          </h3>
          <p className="text-xs text-white/60">
            Real-time interactive exploration of Kepler's laws, universal forces, piecewise gravity profiles, potential wells, orbital triads, and geostationary dynamics.
          </p>
        </div>

        {/* Quick Mode Badge */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            {activeMode.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      {/* Mode Selection Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { id: 'kepler', label: "1. Kepler's Laws", icon: Compass },
          { id: 'universal_force', label: '2. Universal Force', icon: Activity },
          { id: 'gravity_variation', label: '3. Earth Gravity g(r)', icon: TrendingUp },
          { id: 'potential_energy', label: '4. Potential Energy', icon: Layers },
          { id: 'escape_speed', label: '5. Escape Speed', icon: Flame },
          { id: 'satellite_orbit', label: '6. Satellite Orbit', icon: Orbit },
          { id: 'orbital_energy', label: '7. Energy Triad', icon: Scale },
          { id: 'geostationary', label: '8. GEO vs Polar', icon: Globe }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveMode(item.id as VisMode)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left cursor-pointer border ${
                isActive
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                  : 'bg-white/[0.02] text-white/70 hover:text-white border-white/5 hover:border-white/10'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-400' : 'text-white/40'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── MODE 1: KEPLER'S LAWS ────────────────────────────────────────── */}
      {activeMode === 'kepler' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* SVG Visual Canvas */}
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[300px]">
              <svg viewBox="-160 -110 320 220" className="w-full h-64 sm:h-72">
                <defs>
                  <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
                  </linearGradient>
                  <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="1" />
                    <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Major and minor axes */}
                <line x1="-140" y1="0" x2="140" y2="0" stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
                <line x1="0" y1="-90" x2="0" y2="90" stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />

                {/* Ellipse path: centered at (0, 0), semi-major = 120, semi-minor = 120 * sqrt(1-e^2) */}
                {(() => {
                  const scaleA = 120;
                  const scaleB = 120 * Math.sqrt(1 - keplerResults.e * keplerResults.e);
                  const focalX = scaleA * keplerResults.e; // focus at (+focalX, 0)
                  const periX = scaleA;
                  const aphX = -scaleA;

                  // current planet position
                  const thetaRad = ((animTick * 1.5) * Math.PI) / 180;
                  // true anomaly approximation for visual orbit:
                  const rVis = (scaleA * (1 - keplerResults.e * keplerResults.e)) / (1 + keplerResults.e * Math.cos(thetaRad));
                  const px = focalX + rVis * Math.cos(thetaRad);
                  const py = rVis * Math.sin(thetaRad);

                  return (
                    <>
                      {/* Swept Area Sector representation */}
                      <path
                        d={`M ${focalX} 0 L ${focalX + (scaleA*(1-keplerResults.e*keplerResults.e)/(1+keplerResults.e*Math.cos(0.3))) * Math.cos(0.3)} ${(scaleA*(1-keplerResults.e*keplerResults.e)/(1+keplerResults.e*Math.cos(0.3))) * Math.sin(0.3)} A ${scaleA} ${scaleB} 0 0 0 ${focalX + (scaleA*(1-keplerResults.e*keplerResults.e)/(1+keplerResults.e*Math.cos(-0.3))) * Math.cos(-0.3)} ${(scaleA*(1-keplerResults.e*keplerResults.e)/(1+keplerResults.e*Math.cos(-0.3))) * Math.sin(-0.3)} Z`}
                        fill="rgba(245, 158, 11, 0.15)"
                        stroke="rgba(245, 158, 11, 0.4)"
                      />

                      {/* Orbit Ellipse */}
                      <ellipse
                        cx={0}
                        cy={0}
                        rx={scaleA}
                        ry={scaleB}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="1.8"
                      />

                      {/* Empty Focus */}
                      <circle cx={-focalX} cy={0} r="3" fill="#64748b" />
                      <text x={-focalX} y="-8" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">
                        Empty Focus
                      </text>

                      {/* Primary Focus (Sun) */}
                      <circle cx={focalX} cy={0} r="14" fill="url(#sunGlow)" />
                      <circle cx={focalX} cy={0} r="6" fill="#f59e0b" />
                      <text x={focalX} y="16" fill="#fbbf24" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                        Sun (Focus S)
                      </text>

                      {/* Periapsis Point */}
                      <circle cx={periX} cy={0} r="3" fill="#10b981" />
                      <text x={periX + 4} y="12" fill="#10b981" fontSize="8" fontFamily="monospace">
                        Periapsis ({keplerResults.rPeri} AU)
                      </text>

                      {/* Apoapsis Point */}
                      <circle cx={aphX} cy={0} r="3" fill="#ef4444" />
                      <text x={aphX - 4} y="12" fill="#ef4444" fontSize="8" textAnchor="end" fontFamily="monospace">
                        Apoapsis ({keplerResults.rAph} AU)
                      </text>

                      {/* Orbiting Planet */}
                      <line x1={focalX} y1={0} x2={px} y2={py} stroke="rgba(255,255,255,0.4)" strokeDasharray="2,2" />
                      <circle cx={px} cy={py} r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
                      <text x={px + 7} y={py - 5} fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="monospace">
                        Planet
                      </text>
                    </>
                  );
                })()}
              </svg>

              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white/50 font-mono">
                <span>Equal areas swept in equal times: dA/dt = L / (2m)</span>
                <span className="text-amber-400 font-bold">T² = 4π²a³ / (GM)</span>
              </div>
            </div>

            {/* Controls & Metrics */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Orbital Parameters
                </h4>

                {/* Slider: Eccentricity */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Eccentricity (e):</span>
                    <span className="font-mono text-amber-300 font-bold">{keplerResults.e}</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="0.80"
                    step="0.05"
                    value={keplerE}
                    onChange={(e) => setKeplerE(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>0.0 (Circle)</span>
                    <span>0.5 (Moderate)</span>
                    <span>0.8 (Cometary)</span>
                  </div>
                </div>

                {/* Slider: Semi-major Axis */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Semi-major Axis (a):</span>
                    <span className="font-mono text-cyan-300 font-bold">{keplerResults.a} AU</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="9.0"
                    step="0.5"
                    value={keplerA}
                    onChange={(e) => setKeplerA(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>1.0 AU (Earth)</span>
                    <span>5.2 AU (Jupiter)</span>
                    <span>9.0 AU</span>
                  </div>
                </div>
              </div>

              {/* Readouts Card */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Periapsis (r_p)</span>
                  <span className="text-emerald-400 font-mono font-bold text-sm">
                    {keplerResults.rPeri} AU
                  </span>
                  <span className="text-white/40 text-[10px] block mt-0.5">a(1 - e)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Apoapsis (r_a)</span>
                  <span className="text-rose-400 font-mono font-bold text-sm">
                    {keplerResults.rAph} AU
                  </span>
                  <span className="text-white/40 text-[10px] block mt-0.5">a(1 + e)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Speed Ratio (v_p / v_a)</span>
                  <span className="text-amber-300 font-mono font-bold text-sm">
                    {keplerResults.speedRatio} : 1
                  </span>
                  <span className="text-white/40 text-[10px] block mt-0.5">(1+e) / (1-e)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Orbital Period (T)</span>
                  <span className="text-cyan-300 font-mono font-bold text-sm">
                    {keplerResults.period} yr
                  </span>
                  <span className="text-white/40 text-[10px] block mt-0.5">T = a^(3/2)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 2: UNIVERSAL FORCE ──────────────────────────────────────── */}
      {activeMode === 'universal_force' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[280px]">
              <svg viewBox="-140 -80 280 160" className="w-full h-56">
                {/* Distance Dimension Line */}
                <line x1="-70" y1="40" x2="70" y2="40" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
                <line x1="-70" y1="35" x2="-70" y2="45" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
                <line x1="70" y1="35" x2="70" y2="45" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
                <text x="0" y="55" fill="#f59e0b" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                  r = {forceResults.r} m
                </text>

                {/* Mass 1 */}
                <circle cx="-70" cy="0" r={Math.min(32, 14 + forceResults.m1 * 3)} fill="#38bdf8" />
                <text x="-70" y="-35" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">
                  m₁ = {forceResults.m1} kg
                </text>

                {/* Mass 2 */}
                <circle cx="70" cy="0" r={Math.min(32, 14 + forceResults.m2 * 3)} fill="#a855f7" />
                <text x="70" y="-35" fill="#a855f7" fontSize="11" textAnchor="middle" fontWeight="bold">
                  m₂ = {forceResults.m2} kg
                </text>

                {/* Attractive Force Arrows (Equal & Opposite) */}
                {/* Arrow from m1 toward m2 */}
                <line x1="-40" y1="0" x2="-5" y2="0" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrow)" />
                <polygon points="-5,0 -15,-4 -15,4" fill="#f59e0b" />
                <text x="-25" y="-8" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  +F₁₂
                </text>

                {/* Arrow from m2 toward m1 */}
                <line x1="40" y1="0" x2="5" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                <polygon points="5,0 15,-4 15,4" fill="#f59e0b" />
                <text x="25" y="-8" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="end">
                  -F₂₁
                </text>
              </svg>

              <div className="text-center font-mono text-xs text-white/70 mt-2">
                Action-Reaction Pair: <span className="text-amber-400 font-bold">F⃗₁₂ = -F⃗₂₁</span> (Always Attractive along line of centers)
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test A Parameters
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Mass m₁:</span>
                    <span className="font-mono text-cyan-300 font-bold">{forceM1} kg</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="10.0"
                    step="0.5"
                    value={forceM1}
                    onChange={(e) => setForceM1(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Mass m₂:</span>
                    <span className="font-mono text-purple-300 font-bold">{forceM2} kg</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="10.0"
                    step="0.5"
                    value={forceM2}
                    onChange={(e) => setForceM2(parseFloat(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Separation Distance (r):</span>
                    <span className="font-mono text-amber-300 font-bold">{forceR} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="6.0"
                    step="0.25"
                    value={forceR}
                    onChange={(e) => setForceR(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Force Value Box */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-2">
                <span className="text-[11px] font-mono text-amber-400 font-semibold block uppercase">
                  Computed Gravitational Force (F)
                </span>
                <div className="text-2xl font-mono font-bold text-white tracking-wide">
                  {forceResults.sciStr} <span className="text-amber-400 text-lg">N</span>
                </div>
                <div className="text-[11px] text-white/60">
                  {forceResults.scaling}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 3: GRAVITY VARIATION g(r) ──────────────────────────────── */}
      {activeMode === 'gravity_variation' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Piecewise Graph */}
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[300px]">
              <div className="text-xs font-mono text-amber-400 mb-2 flex justify-between">
                <span>Earth Gravity Profile g(r)</span>
                <span>g_surface = 9.817 m/s²</span>
              </div>

              <svg viewBox="0 0 340 180" className="w-full h-56">
                {/* Axes */}
                <line x1="30" y1="150" x2="320" y2="150" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                <line x1="30" y1="150" x2="30" y2="20" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

                {/* Y-axis label */}
                <text x="25" y="15" fill="#f59e0b" fontSize="9" textAnchor="end" fontFamily="monospace">g</text>
                {/* X-axis label */}
                <text x="325" y="154" fill="#f59e0b" fontSize="9" fontFamily="monospace">r</text>

                {/* Center marker (r = 0) */}
                <text x="30" y="165" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">0 (Center)</text>

                {/* Surface marker (r = RE, x = 120) */}
                <line x1="120" y1="150" x2="120" y2="40" stroke="rgba(255,255,255,0.2)" strokeDasharray="3,3" />
                <text x="120" y="165" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">R_E</text>

                {/* 2 RE marker (x = 210) */}
                <line x1="210" y1="150" x2="210" y2="120" stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
                <text x="210" y="165" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">2 R_E</text>

                {/* Linear interior curve: from (30, 150) to (120, 40) */}
                <line x1="30" y1="150" x2="120" y2="40" stroke="#10b981" strokeWidth="2.5" />

                {/* Inverse-square exterior curve: from (120, 40) to (310, 140) */}
                <path
                  d="M 120 40 Q 160 100, 210 122.5 T 310 142"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />

                {/* Surface Peak Point */}
                <circle cx="120" cy="40" r="4" fill="#f59e0b" />
                <text x="125" y="35" fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  Peak g₀ (9.8 m/s²)
                </text>

                {/* Current Active Marker on Curve */}
                {(() => {
                  let mx = 30 + radialRRatio * 90;
                  let my = 150;
                  if (radialRRatio < 1.0) {
                    my = 150 - radialRRatio * 110;
                  } else {
                    const normH = radialRRatio;
                    my = 150 - (110 / (normH * normH));
                  }
                  return (
                    <g>
                      <circle cx={mx} cy={my} r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
                      <line x1={mx} y1={my} x2={mx} y2="150" stroke="#ef4444" strokeDasharray="2,2" strokeWidth="1" />
                      <text x={mx} y={my - 8} fill="#ef4444" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                        {gravityResults.gVal} m/s²
                      </text>
                    </g>
                  );
                })()}
              </svg>

              <div className="flex justify-between items-center text-[10px] text-white/50 font-mono mt-1 px-2">
                <span className="text-emerald-400">Inside: g ∝ r (Linear)</span>
                <span className="text-cyan-400">Outside: g ∝ 1/r² (Inverse Square)</span>
              </div>
            </div>

            {/* Controls & Metrics */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Position ratio (r / R_E):</span>
                  <span className="font-mono text-amber-300 font-bold">{radialRRatio} R_E</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="3.0"
                  step="0.05"
                  value={radialRRatio}
                  onChange={(e) => setRadialRRatio(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>0 (Center)</span>
                  <span>1.0 (Surface)</span>
                  <span>2.0 (h = RE)</span>
                  <span>3.0</span>
                </div>
              </div>

              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3 text-xs">
                <div>
                  <span className="text-white/40 text-[10px] block font-mono uppercase">Current Zone:</span>
                  <span className="text-white font-semibold">{gravityResults.zone}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 bg-black/40 rounded-lg">
                    <span className="text-white/40 text-[10px] block font-mono">True Field g(r):</span>
                    <span className="text-emerald-400 font-mono font-bold text-base">
                      {gravityResults.gVal} m/s²
                    </span>
                  </div>
                  <div className="p-2.5 bg-black/40 rounded-lg">
                    <span className="text-white/40 text-[10px] block font-mono">% Surface Gravity:</span>
                    <span className="text-amber-300 font-mono font-bold text-base">
                      {gravityResults.gPercent}%
                    </span>
                  </div>
                </div>

                {gravityResults.approxVal !== null && (
                  <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-200">
                    <span className="font-bold">Linear Approx g₀(1 - 2h/R_E):</span> {gravityResults.approxVal} m/s²
                    <div className="text-[10px] text-white/50 mt-0.5">
                      Approximation valid only for h ≪ R_E (error grows at higher altitudes).
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 4: POTENTIAL ENERGY & ELEVATION WORK ────────────────────── */}
      {activeMode === 'potential_energy' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[280px]">
              <div className="text-xs font-mono text-amber-400 mb-1">
                Gravitational Potential Well U(r) = -GMm / r
              </div>
              <svg viewBox="0 -140 300 150" className="w-full h-56">
                {/* Zero Energy Reference Line at top (r -> infinity) */}
                <line x1="20" y1="0" x2="280" y2="0" stroke="rgba(255,255,255,0.4)" strokeDasharray="3,3" />
                <text x="285" y="4" fill="#94a3b8" fontSize="8" fontFamily="monospace">U = 0 (r → ∞)</text>

                {/* Axes */}
                <line x1="30" y1="-135" x2="30" y2="5" stroke="rgba(255,255,255,0.2)" />
                <text x="25" y="-130" fill="#f59e0b" fontSize="8" textAnchor="end" fontFamily="monospace">U</text>

                {/* Hyperbolic Potential Curve U(r) = -100 / r */}
                <path
                  d="M 50 -120 Q 80 -60, 140 -35 T 270 -15"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                />

                {/* Surface Point (r = RE, x = 60, U = -100) */}
                <circle cx="60" cy="-100" r="4" fill="#38bdf8" />
                <text x="65" y="-98" fill="#38bdf8" fontSize="8" fontFamily="monospace">
                  Surface (U_surface)
                </text>

                {/* Elevated Orbit Point */}
                {(() => {
                  const targetX = 60 + peAltitudeRatio * 60;
                  const targetY = -100 / (1 + peAltitudeRatio);
                  return (
                    <g>
                      <circle cx={targetX} cy={targetY} r="4" fill="#10b981" />
                      <line x1="60" y1="-100" x2={targetX} y2={targetY} stroke="#f59e0b" strokeDasharray="2,2" strokeWidth="1.5" />
                      <text x={targetX + 6} y={targetY + 3} fill="#10b981" fontSize="8" fontFamily="monospace">
                        r = {(1 + peAltitudeRatio).toFixed(1)} R_E
                      </text>
                    </g>
                  );
                })()}
              </svg>

              <div className="text-[11px] text-white/50 text-center font-mono">
                Gravitational potential energy is strictly negative everywhere for finite r.
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test F Parameters
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Body Mass (m):</span>
                    <span className="font-mono text-cyan-300 font-bold">{peMass} kg</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="10.0"
                    step="0.5"
                    value={peMass}
                    onChange={(e) => setPeMass(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Elevation Altitude (h / R_E):</span>
                    <span className="font-mono text-amber-300 font-bold">{peAltitudeRatio} R_E</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="3.0"
                    step="0.1"
                    value={peAltitudeRatio}
                    onChange={(e) => setPeAltitudeRatio(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>0.1 R_E</span>
                    <span>1.0 R_E (Test F)</span>
                    <span>3.0 R_E</span>
                  </div>
                </div>
              </div>

              {/* Exact vs Flat Comparison */}
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3 text-xs">
                <div>
                  <span className="text-white/40 text-[10px] block font-mono">Exact Work Required ΔU = GMm(1/R_E - 1/(R_E+h)):</span>
                  <span className="text-emerald-400 font-mono font-bold text-base">
                    +{peResults.deltaUSci} J
                  </span>
                </div>

                <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-white/70">Naive m g₀ h:</span>
                    <span className="text-rose-400 font-mono font-bold">{peResults.flatEarthSci} J</span>
                  </div>
                  <div className="text-[10px] text-amber-300">
                    Naive flat-earth formula overestimates true work by {peResults.ratioFlatVsExact}× at h = {peAltitudeRatio} R_E!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 5: ESCAPE SPEED ────────────────────────────────────────── */}
      {activeMode === 'escape_speed' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[280px]">
              <svg viewBox="-120 -80 240 160" className="w-full h-56">
                {/* Earth Sphere */}
                <circle cx="-60" cy="0" r="35" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
                <text x="-60" y="4" fill="#ffffff" fontSize="9" textAnchor="middle" fontWeight="bold">
                  Earth
                </text>

                {/* Trajectory */}
                {escapeResults.launchSpeedKmS >= escapeResults.veKmS ? (
                  // Hyperbolic Escape Trajectory
                  <path
                    d="M -25 0 Q 30 10, 110 -60"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="4,2"
                  />
                ) : (
                  // Bound Elliptic arc returning to surface
                  <path
                    d="M -25 0 Q 20 20, 20 -20 T -35 -20"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                )}

                {/* Launch Arrow */}
                <line x1="-25" y1="0" x2="0" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                <polygon points="0,0 -8,-3 -8,3" fill="#f59e0b" />
                <text x="-10" y="-8" fill="#f59e0b" fontSize="8" fontFamily="monospace">
                  v₀ = {escapeResults.launchSpeedKmS} km/s
                </text>
              </svg>

              <div className="text-center font-mono text-xs text-white/80 mt-1">
                Status: <span className={escapeResults.launchSpeedKmS >= escapeResults.veKmS ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                  {escapeResults.fate}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Launch Parameters
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Launch Speed (v₀):</span>
                    <span className="font-mono text-amber-300 font-bold">{launchSpeedKmS} km/s</span>
                  </div>
                  <input
                    type="range"
                    min="5.0"
                    max="18.0"
                    step="0.2"
                    value={launchSpeedKmS}
                    onChange={(e) => setLaunchSpeedKmS(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>5.0 (Bound)</span>
                    <span>11.2 (Escape v_e)</span>
                    <span>18.0 (Hyperbolic)</span>
                  </div>
                </div>
              </div>

              {/* Threshold Comparison */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Surface Circular Speed v_c</span>
                  <span className="text-cyan-400 font-mono font-bold text-sm">
                    {escapeResults.vcKmS} km/s
                  </span>
                  <span className="text-white/40 text-[10px] block">√(GM / R_E)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Surface Escape Speed v_e</span>
                  <span className="text-amber-400 font-mono font-bold text-sm">
                    {escapeResults.veKmS} km/s
                  </span>
                  <span className="text-white/40 text-[10px] block">√2 · v_c (1.414×)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 6: CIRCULAR SATELLITE ORBIT ────────────────────────────── */}
      {activeMode === 'satellite_orbit' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[300px]">
              <svg viewBox="-140 -120 280 240" className="w-full h-64">
                {/* Earth Sphere */}
                <circle cx="0" cy="0" r="40" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
                <text x="0" y="4" fill="#ffffff" fontSize="9" textAnchor="middle" fontWeight="bold">
                  Earth (R_E)
                </text>

                {/* Orbit Trajectory */}
                {(() => {
                  // Normalized visual orbit radius between 55 and 105
                  const visR = 55 + (satResults.altitudeKm / 36000) * 50;
                  const rad = (animTick * (satResults.altitudeKm < 2000 ? 3 : 1) * Math.PI) / 180;
                  const sx = visR * Math.cos(rad);
                  const sy = visR * Math.sin(rad);

                  return (
                    <>
                      <circle cx="0" cy="0" r={visR} fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" />
                      {/* Satellite Marker */}
                      <circle cx={sx} cy={sy} r="4.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
                      {/* Velocity vector */}
                      <line
                        x1={sx}
                        y1={sy}
                        x2={sx - 15 * Math.sin(rad)}
                        y2={sy + 15 * Math.cos(rad)}
                        stroke="#10b981"
                        strokeWidth="2"
                      />
                    </>
                  );
                })()}
              </svg>

              <div className="text-center font-mono text-xs text-white/70">
                Classification: <span className="text-amber-400 font-bold">{satResults.orbitClassification}</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Altitude (h):</span>
                  <span className="font-mono text-amber-300 font-bold">{satResults.altitudeKm.toLocaleString()} km</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="36000"
                  step="200"
                  value={satAltitudeKm}
                  onChange={(e) => setSatAltitudeKm(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>200 km (LEO)</span>
                  <span>20,200 km (GPS)</span>
                  <span>35,786 km (GEO)</span>
                </div>
              </div>

              {/* Readouts Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Orbital Speed v_c</span>
                  <span className="text-cyan-400 font-mono font-bold text-sm">
                    {satResults.orbitalSpeedKmS} km/s
                  </span>
                  <span className="text-white/40 text-[10px] block">√(GM / r)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Period (T)</span>
                  <span className="text-emerald-400 font-mono font-bold text-sm">
                    {satResults.periodHours} h ({satResults.periodMin} m)
                  </span>
                  <span className="text-white/40 text-[10px] block">2π √(r³ / GM)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Local Acceleration g_h</span>
                  <span className="text-amber-300 font-mono font-bold text-sm">
                    {satResults.gLocal} m/s²
                  </span>
                  <span className="text-white/40 text-[10px] block">Centripetal g</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Total Radius (r)</span>
                  <span className="text-purple-300 font-mono font-bold text-sm">
                    {satResults.rKm.toLocaleString()} km
                  </span>
                  <span className="text-white/40 text-[10px] block">R_E + h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 7: ORBITAL ENERGY TRIAD ────────────────────────────────── */}
      {activeMode === 'orbital_energy' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[300px]">
              <div className="text-xs font-mono text-amber-400 mb-2">
                Satellite Energy Triad: K = +GMm/(2r), U = -GMm/r, E = -GMm/(2r)
              </div>

              {/* Energy Bars Comparison */}
              <div className="space-y-4 py-2">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-emerald-400">Kinetic Energy (K = +GMm / 2r):</span>
                    <span className="text-emerald-400 font-bold">+{energyResults.k1GJ} GJ</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-rose-400">Potential Energy (U = -GMm / r = -2K):</span>
                    <span className="text-rose-400 font-bold">{energyResults.u1GJ} GJ</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full rounded-full" style={{ width: '90%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-cyan-400">Total Mechanical Energy (E = -K = U/2):</span>
                    <span className="text-cyan-400 font-bold">{energyResults.e1GJ} GJ</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 mt-2">
                <span className="font-bold text-amber-400 uppercase text-[10px] block font-mono">Satellite Paradox:</span>
                {energyResults.paradoxSummary}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Orbit Raising Simulator
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Initial Orbit (r₁):</span>
                    <span className="font-mono text-cyan-300 font-bold">{orbit1RRatio} R_E</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="2.0"
                    step="0.1"
                    value={orbit1RRatio}
                    onChange={(e) => setOrbit1RRatio(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Target Higher Orbit (r₂):</span>
                    <span className="font-mono text-amber-300 font-bold">{orbit2RRatio} R_E</span>
                  </div>
                  <input
                    type="range"
                    min="1.5"
                    max="4.0"
                    step="0.1"
                    value={orbit2RRatio}
                    onChange={(e) => setOrbit2RRatio(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Transfer ΔE Readout */}
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/60">Speed Change (v₂ - v₁):</span>
                  <span className="font-mono text-rose-400 font-bold">
                    {(energyResults.v2KmS - energyResults.v1KmS).toFixed(2)} km/s (Slows down)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Kinetic Energy ΔK:</span>
                  <span className="font-mono text-rose-400 font-bold">{energyResults.deltaKGJ} GJ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Potential Energy ΔU:</span>
                  <span className="font-mono text-emerald-400 font-bold">+{energyResults.deltaUGJ} GJ</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-1.5 font-bold">
                  <span className="text-amber-400">Total Energy Boost ΔE:</span>
                  <span className="font-mono text-amber-400">+{energyResults.deltaEGJ} GJ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 8: GEOSTATIONARY VS POLAR ──────────────────────────────── */}
      {activeMode === 'geostationary' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[300px]">
              <svg viewBox="-140 -120 280 240" className="w-full h-64">
                {/* Earth Sphere with Equatorial Tilt */}
                <circle cx="0" cy="0" r="35" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
                <line x1="-35" y1="0" x2="35" y2="0" stroke="#f59e0b" strokeDasharray="2,2" strokeWidth="1.5" />
                <text x="0" y="4" fill="#ffffff" fontSize="8" textAnchor="middle" fontWeight="bold">Earth</text>
                <text x="0" y="14" fill="#f59e0b" fontSize="7" textAnchor="middle" fontFamily="monospace">Equator</text>

                {/* Geostationary Orbit (Equatorial Plane, Large Radius) */}
                <ellipse cx="0" cy="0" rx="105" ry="32" fill="none" stroke="#f59e0b" strokeWidth="1.8" />
                <text x="105" y="-6" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle">
                  GEO (35,786 km)
                </text>

                {/* Polar Orbit (Vertical Plane, Low Radius) */}
                <ellipse cx="0" cy="0" rx="20" ry="70" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3,3" />
                <text x="25" y="-65" fill="#38bdf8" fontSize="8" fontFamily="monospace">
                  Polar (~600 km)
                </text>

                {/* Geo Satellite Marker */}
                {(() => {
                  const rad = (animTick * Math.PI) / 180;
                  const gx = 105 * Math.cos(rad);
                  const gy = 32 * Math.sin(rad);
                  return <circle cx={gx} cy={gy} r="4" fill="#f59e0b" />;
                })()}

                {/* Polar Satellite Marker */}
                {(() => {
                  const rad = ((animTick * 3) * Math.PI) / 180;
                  const px = 20 * Math.cos(rad);
                  const py = 70 * Math.sin(rad);
                  return <circle cx={px} cy={py} r="3.5" fill="#38bdf8" />;
                })()}
              </svg>

              <div className="flex justify-between items-center text-[10px] text-white/50 font-mono w-full px-4">
                <span className="text-amber-400">GEO: Fixed above equator (T = 24 h)</span>
                <span className="text-cyan-400">Polar: Scans entire globe (T ≈ 90 min)</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3 text-xs">
              <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1.5">
                <span className="text-amber-400 font-mono font-bold uppercase text-[10px] block">
                  Geostationary Parameters (Strict)
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div>
                    <span className="text-white/40 block">Altitude h:</span>
                    <span className="text-white font-bold">{geoResults.hGeoKm} km</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Total Radius r:</span>
                    <span className="text-white font-bold">{geoResults.rGeoKm} km</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Sidereal Period:</span>
                    <span className="text-white font-bold">86,164 s</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Orbital Speed:</span>
                    <span className="text-white font-bold">{geoResults.vGeoKmS} km/s</span>
                  </div>
                </div>
                <div className="text-[10px] text-amber-200/80 pt-1 border-t border-amber-500/20">
                  Conditions: Orbit plane MUST coincide with Earth's equatorial plane; direction MUST be West-to-East.
                </div>
              </div>

              <div className="p-3.5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl space-y-1.5">
                <span className="text-cyan-400 font-mono font-bold uppercase text-[10px] block">
                  Polar Orbit Parameters
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div>
                    <span className="text-white/40 block">Typical Altitude:</span>
                    <span className="text-white font-bold">{geoResults.polarAltitude}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Orbital Period:</span>
                    <span className="text-white font-bold">{geoResults.polarPeriod}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Inclination:</span>
                    <span className="text-white font-bold">{geoResults.polarInclination}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Earth Coverage:</span>
                    <span className="text-white font-bold">100% Surface</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
