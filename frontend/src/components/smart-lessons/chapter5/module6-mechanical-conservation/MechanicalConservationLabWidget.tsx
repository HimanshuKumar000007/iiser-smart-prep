import { useState } from 'react';
import { Play, RotateCcw, Zap, Sparkles, ShieldCheck } from 'lucide-react';

export function MechanicalConservationLabWidget() {
  const [releaseHeight, setReleaseHeight] = useState<number>(16.0); // meters (4 to 20)
  const [mass, setMass] = useState<number>(2.0); // kg
  const [hasFriction, setHasFriction] = useState<boolean>(false);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [trackPosition, setTrackPosition] = useState<number>(0.0); // 0 (start) to 1 (finish)

  const g = 9.8; // m/s²

  // Track profile: height h(p) as a function of track position p in [0, 1]
  // Starts at releaseHeight, dips to 0 at p = 0.5, climbs to a small hill h = 0.5 * releaseHeight at p = 0.8, ends at h = 2m
  const getHeight = (p: number): number => {
    if (p <= 0.5) {
      // Smooth descent from releaseHeight down to 0
      const theta = (p / 0.5) * (Math.PI / 2);
      return releaseHeight * Math.pow(Math.cos(theta), 2);
    } else {
      // Ascends to loop hill of height 0.45 * releaseHeight at p=0.8, then dips to 2m at p=1.0
      const norm = (p - 0.5) / 0.5;
      const hill = 0.5 * releaseHeight * Math.sin(norm * Math.PI);
      const floor = 2.0 * norm;
      return Math.max(0, hill + floor);
    }
  };

  const currentH = getHeight(trackPosition);
  const maxInitialE = mass * g * releaseHeight; // Initial potential energy at release
  
  // Dissipation factor if friction enabled: loses up to 25% of energy by end
  const dissipation = hasFriction ? 0.25 * trackPosition * maxInitialE : 0;
  const currentTotalE = Math.max(0, maxInitialE - dissipation);
  const currentU = mass * g * currentH;
  const currentK = Math.max(0, currentTotalE - currentU);
  const currentSpeed = Math.sqrt((2 * currentK) / mass);

  const handleStart = () => {
    setIsSimulating(true);
    setTrackPosition(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 0.02;
      if (p >= 1.0) {
        setTrackPosition(1.0);
        setIsSimulating(false);
        clearInterval(interval);
      } else {
        setTrackPosition(p);
      }
    }, 40);
  };

  const handleReset = () => {
    setIsSimulating(false);
    setTrackPosition(0);
  };

  // SVG dimensions: 400 x 200
  // Track geometry path
  const svgTrackPoints: string[] = [];
  for (let p = 0; p <= 1.0; p += 0.02) {
    const x = 30 + p * 340;
    const h = getHeight(p);
    const y = 175 - (h / 20) * 140;
    svgTrackPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const trackPath = 'M ' + svgTrackPoints.join(' L ');

  // Current Cart Position on Track
  const cartSvgX = 30 + trackPosition * 340;
  const cartSvgY = 175 - (currentH / 20) * 140;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Conservation Lab
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Roller Coaster Mechanical Energy Exchange
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Observe the continuous transformation between Potential Energy U_g and Kinetic Energy K as total E_mech remains conserved.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleStart}
            disabled={isSimulating}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold font-heading flex items-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Rolling...' : 'Release Cart'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Canvas Track */}
      <div className="relative w-full h-56 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-3 flex flex-col justify-between">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Ground baseline */}
          <line x1="20" y1="175" x2="385" y2="175" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <text x="385" y="190" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace" textAnchor="end">h = 0 m</text>

          {/* Shaded Under-Track Support */}
          <path
            d={`${trackPath} L 370 175 L 30 175 Z`}
            fill="url(#trackSupport)"
            opacity="0.2"
          />

          <defs>
            <linearGradient id="trackSupport" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#080c1f" />
            </linearGradient>
          </defs>

          {/* Roller Coaster Rails */}
          <path d={trackPath} fill="none" stroke="#6366f1" strokeWidth="4" />
          <path d={trackPath} fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 3" />

          {/* Moving Cart */}
          <g transform={`translate(${cartSvgX}, ${cartSvgY})`}>
            {/* Speed Badge */}
            <rect x="-24" y="-30" width="48" height="15" rx="3" fill="#000000" stroke="#38bdf8" strokeWidth="1" />
            <text x="0" y="-20" fill="#38bdf8" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {currentSpeed.toFixed(1)} m/s
            </text>

            {/* Cart Box */}
            <rect x="-10" y="-12" width="20" height="10" rx="3" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
            <circle cx="-5" cy="0" r="2.5" fill="#ffffff" />
            <circle cx="5" cy="0" r="2.5" fill="#ffffff" />
          </g>

          {/* Height marker at start */}
          <line x1="30" y1="175" x2="30" y2={175 - (releaseHeight / 20) * 140} stroke="#38bdf8" strokeDasharray="3 3" />
          <text x="34" y="35" fill="#38bdf8" fontSize="9" fontFamily="monospace">
            h₀ = {releaseHeight.toFixed(0)}m
          </text>
        </svg>

        {/* Real-time Dynamic Energy Bar Breakdown */}
        <div className="space-y-1 z-10 bg-black/60 p-2 rounded-lg border border-white/5">
          <div className="flex justify-between text-[10px] font-mono">
            <span className="text-cyan-300 font-bold">U_g (Potential): {currentU.toFixed(1)} J</span>
            <span className="text-emerald-300 font-bold">K (Kinetic): {currentK.toFixed(1)} J</span>
            <span className="text-amber-300 font-bold">E_mech (Total): {currentTotalE.toFixed(1)} J</span>
          </div>

          {/* Segmented Energy Bar */}
          <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden flex">
            <div
              className="h-full bg-cyan-400 transition-all duration-75"
              style={{ width: `${(currentU / maxInitialE) * 100}%` }}
              title="Potential Energy"
            />
            <div
              className="h-full bg-emerald-400 transition-all duration-75"
              style={{ width: `${(currentK / maxInitialE) * 100}%` }}
              title="Kinetic Energy"
            />
            {hasFriction && (
              <div
                className="h-full bg-rose-500/80 transition-all duration-75"
                style={{ width: `${(dissipation / maxInitialE) * 100}%` }}
                title="Dissipated Thermal Work"
              />
            )}
          </div>
        </div>
      </div>

      {/* Sliders & Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Release Height */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Drop Height (h₀):</span>
            <span className="text-cyan-300 font-bold">{releaseHeight.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="6.0"
            max="20.0"
            step="1.0"
            value={releaseHeight}
            onChange={(e) => setReleaseHeight(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Mass */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Cart Mass (m):</span>
            <span className="text-amber-300 font-bold">{mass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Friction Toggle */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-mono text-white/80 block font-bold">Track Friction</span>
            <span className="text-[10px] text-white/50 block">Nonconservative loss W_nc</span>
          </div>
          <button
            onClick={() => setHasFriction(!hasFriction)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              hasFriction
                ? 'bg-rose-500 text-white'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {hasFriction ? 'Friction ON (Dissipative)' : 'Frictionless (Ideal)'}
          </button>
        </div>
      </div>

      {/* Physics Validation Card */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-transparent border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-emerald-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Conservation Principle: K_i + U_i = K_f + U_f</span>
          </span>
          <p className="text-[11px] text-white/70 font-heading">
            At the bottom (h = 0), all initial potential energy is converted to speed: <strong>v_bottom = √(2gh₀) = √[2(9.8)({releaseHeight})] = {Math.sqrt(2 * g * releaseHeight).toFixed(2)} m/s</strong> (independent of mass!).
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-lg bg-black/60 border border-emerald-400/30 text-emerald-300 font-bold shrink-0 text-center">
          {hasFriction ? 'ΔE_mech = W_nc' : 'E_mech = CONSTANT'}
        </div>
      </div>
    </div>
  );
}
