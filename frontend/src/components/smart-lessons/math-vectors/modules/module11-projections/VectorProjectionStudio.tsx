import { useState } from 'react';
import { Compass, RotateCcw, ArrowRightLeft, Check, Layers, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function VectorProjectionStudio() {
  const [direction, setDirection] = useState<'a_on_b' | 'b_on_a'>('a_on_b');

  // Vector A components
  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(2);
  const [az, setAz] = useState(3);

  // Vector B components
  const [bx, setBx] = useState(4);
  const [by, setBy] = useState(-1);
  const [bz, setBz] = useState(2);

  // Active projection math
  // If a_on_b: target = a, base = b
  // If b_on_a: target = b, base = a
  const target = direction === 'a_on_b' ? { x: ax, y: ay, z: az, name: 'a', color: '#FBBF24' } : { x: bx, y: by, z: bz, name: 'b', color: '#22D3EE' };
  const base = direction === 'a_on_b' ? { x: bx, y: by, z: bz, name: 'b', color: '#22D3EE' } : { x: ax, y: ay, z: az, name: 'a', color: '#FBBF24' };

  const dot = target.x * base.x + target.y * base.y + target.z * base.z;
  const baseMagSq = base.x * base.x + base.y * base.y + base.z * base.z;
  const baseMag = Math.sqrt(baseMagSq);
  const targetMag = Math.sqrt(target.x * target.x + target.y * target.y + target.z * target.z);

  // Scalar projection
  const scalarProj = baseMag > 0 ? dot / baseMag : 0;

  // Vector projection: (dot / baseMagSq) * base
  const scaleFactor = baseMagSq > 0 ? dot / baseMagSq : 0;
  const parX = scaleFactor * base.x;
  const parY = scaleFactor * base.y;
  const parZ = scaleFactor * base.z;
  const parMag = Math.sqrt(parX * parX + parY * parY + parZ * parZ);

  // Perpendicular component: target - par
  const perpX = target.x - parX;
  const perpY = target.y - parY;
  const perpZ = target.z - parZ;
  const perpMag = Math.sqrt(perpX * perpX + perpY * perpY + perpZ * perpZ);

  // Orthogonality check: perp . base
  const orthoDot = perpX * base.x + perpY * base.y + perpZ * base.z;

  const resetAll = () => {
    setDirection('a_on_b');
    setAx(1);
    setAy(2);
    setAz(3);
    setBx(4);
    setBy(-1);
    setBz(2);
  };

  // 2D Projection onto the plane containing both vectors for clean visualization
  // Base vector lies horizontally along X axis of screen
  const cx = 80;
  const cy = 170;
  const svgScale = 24;

  const baseScreenLen = Math.max(2, baseMag) * svgScale;
  const baseEnd = { x: cx + baseScreenLen, y: cy };

  // Angle between target and base
  const cosTheta = (targetMag > 0 && baseMag > 0) ? Math.max(-1, Math.min(1, dot / (targetMag * baseMag))) : 1;
  const angleRad = Math.acos(cosTheta);
  const sinTheta = Math.sin(angleRad);

  const targetScreenX = cx + targetMag * Math.cos(angleRad) * svgScale;
  const targetScreenY = cy - targetMag * sinTheta * svgScale;

  const projScreenX = cx + scalarProj * svgScale;
  const projScreenY = cy;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-300">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-semibold text-white text-base">
              Laboratory 11: Vector Projection &amp; Orthogonal Decomposition Studio
            </h4>
            <p className="text-xs text-white/50">
              Interactive shadow projection, scalar length, vector projection, and orthogonal residual decomposition.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDirection(direction === 'a_on_b' ? 'b_on_a' : 'a_on_b')}
            className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>{direction === 'a_on_b' ? 'Project b on a' : 'Project a on b'}</span>
          </button>
          <button
            onClick={resetAll}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            title="Reset to Benchmark values"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* Active Direction Banner */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-xs font-mono">
            <span className="text-white/60">Active Projection:</span>
            <span className="font-bold text-amber-300">
              {direction === 'a_on_b' ? (
                <>Projection of <InlineMath math="\vec a" /> on <InlineMath math="\vec b" /></>
              ) : (
                <>Projection of <InlineMath math="\vec b" /> on <InlineMath math="\vec a" /></>
              )}
            </span>
          </div>

          {/* Vector A Input Card */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-xs font-mono text-amber-300 font-bold block">
              Vector A: <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" />
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'X', val: ax, set: setAx },
                { label: 'Y', val: ay, set: setAy },
                { label: 'Z', val: az, set: setAz },
              ].map(({ label, val, set }) => (
                <div key={label} className="space-y-1">
                  <span className="text-[10px] text-white/40 font-mono block">a_{label.toLowerCase()}</span>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-amber-300 font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Vector B Input Card */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-xs font-mono text-cyan-300 font-bold block">
              Vector B: <InlineMath math="\vec b = b_x\hat i + b_y\hat j + b_z\hat k" />
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'X', val: bx, set: setBx },
                { label: 'Y', val: by, set: setBy },
                { label: 'Z', val: bz, set: setBz },
              ].map(({ label, val, set }) => (
                <div key={label} className="space-y-1">
                  <span className="text-[10px] text-white/40 font-mono block">b_{label.toLowerCase()}</span>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-cyan-300 font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                setAx(1); setAy(2); setAz(3);
                setBx(4); setBy(-1); setBz(2);
                setDirection('a_on_b');
              }}
              className="flex-1 py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold"
            >
              Benchmark 25 &amp; 26 (a on b)
            </button>
            <button
              onClick={() => {
                setAx(1); setAy(2); setAz(3);
                setBx(4); setBy(-1); setBz(2);
                setDirection('b_on_a');
              }}
              className="flex-1 py-1.5 px-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold"
            >
              Benchmark 27 (b on a)
            </button>
          </div>
        </div>

        {/* Visual 2D Projection Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-xl bg-black/40 border border-white/5 p-4 flex flex-col items-center justify-center min-h-[260px]">
            <svg viewBox="0 0 320 220" className="w-full max-w-[360px] h-auto overflow-visible">
              <defs>
                <marker id="arrowTarget" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={target.color} />
                </marker>
                <marker id="arrowBase" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={base.color} />
                </marker>
                <marker id="arrowPar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#10B981" />
                </marker>
                <marker id="arrowPerp" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#A855F7" />
                </marker>
              </defs>

              {/* Collinear Axis of Base */}
              <line x1="20" y1={cy} x2="300" y2={cy} stroke="rgba(255,255,255,0.12)" strokeDasharray="3,3" />

              {/* Base Vector Line */}
              <line
                x1={cx}
                y1={cy}
                x2={baseEnd.x}
                y2={baseEnd.y}
                stroke={base.color}
                strokeWidth="3.5"
                markerEnd="url(#arrowBase)"
              />

              {/* Target Vector */}
              <line
                x1={cx}
                y1={cy}
                x2={targetScreenX}
                y2={targetScreenY}
                stroke={target.color}
                strokeWidth="3"
                markerEnd="url(#arrowTarget)"
              />

              {/* Parallel Projection Shadow Vector (Green) */}
              <line
                x1={cx}
                y1={cy}
                x2={projScreenX}
                y2={projScreenY}
                stroke="#10B981"
                strokeWidth="4"
                markerEnd="url(#arrowPar)"
              />

              {/* Dropped Perpendicular (Dashed Purple) */}
              <line
                x1={targetScreenX}
                y1={targetScreenY}
                x2={projScreenX}
                y2={projScreenY}
                stroke="#A855F7"
                strokeWidth="2"
                strokeDasharray="4,4"
              />

              {/* Perpendicular Component Vector starting from proj to target */}
              <line
                x1={projScreenX}
                y1={projScreenY}
                x2={targetScreenX}
                y2={targetScreenY}
                stroke="#A855F7"
                strokeWidth="2.5"
                markerEnd="url(#arrowPerp)"
              />

              {/* Right Angle Symbol at (projScreenX, projScreenY) */}
              {(() => {
                const s = 10;
                return (
                  <path
                    d={`M ${projScreenX} ${projScreenY - s} L ${projScreenX + (scalarProj >= 0 ? -s : s)} ${projScreenY - s} L ${projScreenX + (scalarProj >= 0 ? -s : s)} ${projScreenY}`}
                    fill="none"
                    stroke="#A855F7"
                    strokeWidth="1.2"
                  />
                );
              })()}

              {/* Labels */}
              <text x={targetScreenX + 6} y={targetScreenY - 4} fill={target.color} fontSize="12" fontFamily="monospace" fontWeight="bold">
                {target.name}
              </text>
              <text x={baseEnd.x + 6} y={baseEnd.y + 4} fill={base.color} fontSize="12" fontFamily="monospace" fontWeight="bold">
                {base.name} (Base)
              </text>
              <text x={cx + (projScreenX - cx) / 2} y={cy + 18} fill="#10B981" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                proj = {scalarProj.toFixed(2)}
              </text>
              <text x={targetScreenX + 8} y={targetScreenY + (projScreenY - targetScreenY) / 2} fill="#A855F7" fontSize="11" fontFamily="monospace">
                perp
              </text>

              {/* Origin Circle */}
              <circle cx={cx} cy={cy} r="3" fill="#FFFFFF" />
            </svg>

            {/* Decomposition Equation Pill */}
            <div className="w-full mt-2 p-2 rounded-lg bg-white/[0.02] border border-white/5 text-center text-xs font-mono text-white/80">
              Orthogonal Decomposition:{' '}
              <span className="text-amber-300 font-bold">{target.name}</span> ={' '}
              <span className="text-emerald-400 font-bold">{target.name}_parallel</span> +{' '}
              <span className="text-purple-400 font-bold">{target.name}_perp</span>
            </div>
          </div>

          {/* Mathematical Quantities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            {/* Scalar Projection */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
              <span className="text-[10px] text-amber-400 font-bold block uppercase">
                1. Scalar Projection (Signed Length)
              </span>
              <div className="text-sm font-bold text-white">
                <InlineMath math={`p = \\frac{${target.name} \\cdot ${base.name}}{|${base.name}|} = `} />
                <span className="text-amber-300">{scalarProj.toFixed(4)}</span>
              </div>
              <span className="text-[10px] text-white/50 block">
                Radical: <InlineMath math={`\\frac{${dot}}{\\sqrt{${baseMagSq}}} = ${direction === 'a_on_b' ? '\\frac{8}{\\sqrt{21}}' : '\\frac{8}{\\sqrt{14}}'}`} />
              </span>
            </div>

            {/* Vector Projection */}
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold block uppercase">
                2. Vector Projection (Parallel Component)
              </span>
              <div className="text-xs font-bold text-white break-all">
                {parX.toFixed(3)}î {parY >= 0 ? `+ ${parY.toFixed(3)}` : `- ${Math.abs(parY).toFixed(3)}`}ĵ {parZ >= 0 ? `+ ${parZ.toFixed(3)}` : `- ${Math.abs(parZ).toFixed(3)}`}k̂
              </div>
              <span className="text-[10px] text-white/50 block">
                Fraction: {direction === 'a_on_b' ? '(32/21)i - (8/21)j + (16/21)k' : '(8/14)i + (16/14)j + (24/14)k'}
              </span>
            </div>

            {/* Perpendicular Residual */}
            <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-1">
              <span className="text-[10px] text-purple-400 font-bold block uppercase">
                3. Perpendicular Component
              </span>
              <div className="text-xs font-bold text-white break-all">
                {perpX.toFixed(3)}î {perpY >= 0 ? `+ ${perpY.toFixed(3)}` : `- ${Math.abs(perpY).toFixed(3)}`}ĵ {perpZ >= 0 ? `+ ${perpZ.toFixed(3)}` : `- ${Math.abs(perpZ).toFixed(3)}`}k̂
              </div>
              <span className="text-[10px] text-white/50 block">
                Fraction: {direction === 'a_on_b' ? '(-11/21)i + (50/21)j + (47/21)k' : '—'}
              </span>
            </div>

            {/* Verification */}
            <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-1">
              <span className="text-[10px] text-cyan-400 font-bold block uppercase flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                4. Orthogonality &amp; Pythagoras
              </span>
              <div className="text-xs text-white">
                <span className="text-white/60">Perp · Base: </span>
                <span className="font-bold text-emerald-300">{Math.abs(orthoDot) < 1e-6 ? '0.000 (Strictly ⊥)' : orthoDot.toFixed(4)}</span>
              </div>
              <div className="text-[10px] text-white/60">
                Pythagoras: <InlineMath math={`|${target.name}|^2 = `} />{(parMag * parMag + perpMag * perpMag).toFixed(2)} = {(targetMag * targetMag).toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
