import { useState } from 'react';
import { Layers, Disc, Circle, Compass } from 'lucide-react';

interface ShapeData {
  id: string;
  name: string;
  formula: string;
  coeff: number; // fraction of M R^2
  kFrac: string;
}

const SHAPES: ShapeData[] = [
  { id: 'ring', name: 'Thin Ring / Hoop (Central Axis)', formula: 'M · R²', coeff: 1.0, kFrac: 'R' },
  { id: 'disc', name: 'Uniform Disc (Central Axis)', formula: '(1/2) M · R²', coeff: 0.5, kFrac: 'R / √2 ≈ 0.71 R' },
  { id: 'solid_sphere', name: 'Solid Sphere (Diameter Axis)', formula: '(2/5) M · R²', coeff: 0.4, kFrac: '√(2/5) R ≈ 0.63 R' },
  { id: 'hollow_sphere', name: 'Hollow Spherical Shell', formula: '(2/3) M · R²', coeff: 0.667, kFrac: '√(2/3) R ≈ 0.82 R' },
  { id: 'rod_center', name: 'Thin Rod (Center, Perp)', formula: '(1/12) M · L²', coeff: 0.0833, kFrac: 'L / √12 ≈ 0.29 L' },
  { id: 'rod_end', name: 'Thin Rod (One End, Perp)', formula: '(1/3) M · L²', coeff: 0.333, kFrac: 'L / √3 ≈ 0.58 L' }
];

export function MomentOfInertiaLabWidget() {
  const [selectedShapeId, setSelectedShapeId] = useState('disc');
  const [mass, setMass] = useState(2); // kg
  const [dim, setDim] = useState(0.5); // meters (radius R or length L)

  const activeShape = SHAPES.find((s) => s.id === selectedShapeId) || SHAPES[1];
  const momentOfInertia = activeShape.coeff * mass * dim * dim;
  const radiusOfGyration = Math.sqrt(momentOfInertia / mass);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Moment of Inertia & Mass Distribution
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 self-start sm:self-auto">
          I = Σ m_i · r_i² = M · k²
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Moment of inertia depends not merely on total mass, but fundamentally on <strong className="text-amber-300">how far mass is distributed</strong> from the rotation axis. Objects with mass placed farther out (e.g. ring) possess vastly higher rotational inertia than dense objects (e.g. solid sphere)!
      </p>

      {/* Geometry Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {SHAPES.map((shape) => (
          <button
            key={shape.id}
            onClick={() => setSelectedShapeId(shape.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
              selectedShapeId === shape.id
                ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {shape.name.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Visual Canvas */}
      <div className="relative w-full h-44 sm:h-52 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="xMidYMid meet">
          {/* Axis of rotation */}
          <line x1="250" y1="20" x2="250" y2="180" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
          <text x="250" y="15" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Rotation Axis
          </text>

          {/* Render shape according to type */}
          {selectedShapeId === 'ring' && (
            <circle cx="250" cy="100" r="60" fill="none" stroke="#06b6d4" strokeWidth="12" />
          )}

          {selectedShapeId === 'disc' && (
            <circle cx="250" cy="100" r="60" fill="#0369a1" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="3" />
          )}

          {selectedShapeId === 'solid_sphere' && (
            <g>
              <circle cx="250" cy="100" r="60" fill="url(#grad-sphere)" stroke="#10b981" strokeWidth="3" />
              <defs>
                <radialGradient id="grad-sphere" cx="40%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#065f46" />
                </radialGradient>
              </defs>
            </g>
          )}

          {selectedShapeId === 'hollow_sphere' && (
            <circle cx="250" cy="100" r="60" fill="none" stroke="#a855f7" strokeWidth="6" />
          )}

          {selectedShapeId === 'rod_center' && (
            <g>
              <rect x="150" y="94" width="200" height="12" rx="3" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
              <text x="200" y="85" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily="monospace">L/2</text>
              <text x="300" y="85" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily="monospace">L/2</text>
            </g>
          )}

          {selectedShapeId === 'rod_end' && (
            <g>
              <rect x="250" y="94" width="180" height="12" rx="3" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
              <text x="340" y="85" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily="monospace">Length L</text>
            </g>
          )}

          {/* Mass & Formula Badge */}
          <g transform="translate(340, 130)">
            <rect x="0" y="0" width="140" height="46" rx="6" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1" />
            <text x="70" y="18" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
              {activeShape.formula}
            </text>
            <text x="70" y="34" textAnchor="middle" fill="#fcd34d" fontSize="10" fontFamily="monospace">
              k = {activeShape.kFrac}
            </text>
          </g>
        </svg>
      </div>

      {/* Numerical Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Total Mass (M)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-white">{mass.toFixed(2)} kg</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Dimension (R or L)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">{dim.toFixed(2)} m</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Moment of Inertia (I)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {momentOfInertia.toFixed(4)} kg·m²
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Radius of Gyration (k)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {radiusOfGyration.toFixed(3)} m
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Mass M:</span>
            <span className="text-amber-300 font-bold">{mass} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Dimension (R / L):</span>
            <span className="text-cyan-300 font-bold">{dim} m</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="2.0"
            step="0.05"
            value={dim}
            onChange={(e) => setDim(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
