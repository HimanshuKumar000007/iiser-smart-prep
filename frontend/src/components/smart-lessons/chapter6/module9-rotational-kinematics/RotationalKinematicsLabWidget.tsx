import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Gauge } from 'lucide-react';

export function RotationalKinematicsLabWidget() {
  const [initRpm, setInitRpm] = useState(120); // RPM
  const [alpha, setAlpha] = useState(-2.0); // rad/s^2 (retardation or acceleration)
  const [timeT, setTimeT] = useState(4.0); // seconds
  const [isPlaying, setIsPlaying] = useState(false);
  const [animAngle, setAnimAngle] = useState(0);

  // Convert initial RPM to rad/s: omega0 = (2 * pi * N) / 60
  const omega0 = (initRpm * 2 * Math.PI) / 60;

  // Stopping time if alpha is negative: t_stop = -omega0 / alpha
  const t_stop = alpha < 0 ? -omega0 / alpha : Infinity;
  const effectiveT = Math.min(timeT, t_stop);

  // Current omega at time t
  const currentOmega = Math.max(0, omega0 + alpha * effectiveT);
  const currentRpm = (currentOmega * 60) / (2 * Math.PI);

  // Total angular displacement: theta = omega0 * t + 0.5 * alpha * t^2
  const thetaRad = omega0 * effectiveT + 0.5 * alpha * effectiveT * effectiveT;
  const totalRevs = thetaRad / (2 * Math.PI);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAnimAngle((prev) => (prev + (currentOmega * 0.03)) % (2 * Math.PI));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying, currentOmega]);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Constant Angular Acceleration Simulator
          </h3>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
            ω = ω₀ + α·t
          </span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Simulate flywheel acceleration or braking. Observe the correspondence between linear kinematic variables and rotational counterparts <code className="text-cyan-300">θ, ω, α</code>.
      </p>

      {/* SVG Spinning Spoke Wheel Canvas */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 500 240" preserveAspectRatio="xMidYMid meet">
          {/* Wheel Center at (160, 120) */}
          {(() => {
            const wx = 160;
            const wy = 120;
            const wr = 75;

            return (
              <g>
                {/* Outer Rim */}
                <circle cx={wx} cy={wy} r={wr} fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
                <circle cx={wx} cy={wy} r={wr - 8} fill="none" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 3" />

                {/* Rotating Spokes */}
                <g transform={`rotate(${(animAngle * 180) / Math.PI}, ${wx}, ${wy})`}>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <line
                      key={deg}
                      x1={wx}
                      y1={wy}
                      x2={wx + wr * Math.cos((deg * Math.PI) / 180)}
                      y2={wy + wr * Math.sin((deg * Math.PI) / 180)}
                      stroke="#94a3b8"
                      strokeWidth="2"
                    />
                  ))}
                  {/* Marker Dot on Rim */}
                  <circle cx={wx + wr} cy={wy} r="6" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                </g>

                {/* Hub */}
                <circle cx={wx} cy={wy} r="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                <circle cx={wx} cy={wy} r="4" fill="#ffffff" />
              </g>
            );
          })()}

          {/* Kinematic Gauge & Status Card */}
          <g transform="translate(290, 30)">
            <rect x="0" y="0" width="180" height="180" rx="12" fill="#080C1F" stroke="#334155" strokeWidth="1.5" />
            <text x="90" y="26" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
              Kinematic Readout
            </text>

            <text x="20" y="55" fill="#94a3b8" fontSize="11" fontFamily="monospace">Initial ω₀:</text>
            <text x="160" y="55" textAnchor="end" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {omega0.toFixed(2)} rad/s
            </text>

            <text x="20" y="80" fill="#94a3b8" fontSize="11" fontFamily="monospace">Final ω(t):</text>
            <text x="160" y="80" textAnchor="end" fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {currentOmega.toFixed(2)} rad/s
            </text>

            <text x="20" y="105" fill="#94a3b8" fontSize="11" fontFamily="monospace">Final RPM:</text>
            <text x="160" y="105" textAnchor="end" fill="#fcd34d" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {currentRpm.toFixed(1)} RPM
            </text>

            <line x1="15" y1="120" x2="165" y2="120" stroke="#334155" strokeWidth="1" />

            <text x="20" y="142" fill="#94a3b8" fontSize="11" fontFamily="monospace">Total Angle θ:</text>
            <text x="160" y="142" textAnchor="end" fill="#a78bfa" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {thetaRad.toFixed(1)} rad
            </text>

            <text x="20" y="165" fill="#94a3b8" fontSize="11" fontFamily="monospace">Revolutions:</text>
            <text x="160" y="165" textAnchor="end" fill="#f43f5e" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {totalRevs.toFixed(2)} revs
            </text>
          </g>
        </svg>
      </div>

      {/* Numerical Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Initial RPM</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">{initRpm} RPM</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Angular Accel (α)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {alpha.toFixed(2)} rad/s²
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Elapsed Time (t)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {effectiveT.toFixed(2)} s
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-purple-300/80">Revolutions Swept</div>
          <div className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {totalRevs.toFixed(2)} rev
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Initial Speed:</span>
            <span className="text-cyan-300 font-bold">{initRpm} RPM</span>
          </div>
          <input
            type="range"
            min="0"
            max="300"
            step="10"
            value={initRpm}
            onChange={(e) => setInitRpm(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Angular Accel α:</span>
            <span className="text-amber-300 font-bold">{alpha} rad/s²</span>
          </div>
          <input
            type="range"
            min="-5"
            max="5"
            step="0.5"
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Time Interval t:</span>
            <span className="text-emerald-300 font-bold">{timeT} s</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={timeT}
            onChange={(e) => setTimeT(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
