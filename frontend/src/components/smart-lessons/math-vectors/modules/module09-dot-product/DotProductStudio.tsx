import { useState } from 'react';
import { Compass, RotateCcw, Activity, Check, HelpCircle } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function DotProductStudio() {
  const [mode, setMode] = useState<'angle' | 'components'>('angle');
  
  // Angle mode state
  const [magA, setMagA] = useState(4);
  const [magB, setMagB] = useState(5);
  const [angleDeg, setAngleDeg] = useState(60);

  // Components mode state
  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(2);
  const [az, setAz] = useState(3);
  const [bx, setBx] = useState(4);
  const [by, setBy] = useState(-1);
  const [bz, setBz] = useState(2);

  // Computations for Angle Mode
  const angleRad = (angleDeg * Math.PI) / 180;
  const cosTheta = Math.cos(angleRad);
  const dotFromAngle = magA * magB * cosTheta;

  // Computations for Component Mode
  const dotFromComp = ax * bx + ay * by + az * bz;
  const magAComp = Math.sqrt(ax * ax + ay * ay + az * az);
  const magBComp = Math.sqrt(bx * bx + by * by + bz * bz);
  const cosThetaComp = (magAComp > 0 && magBComp > 0) ? dotFromComp / (magAComp * magBComp) : 0;
  const angleDegComp = Math.acos(Math.max(-1, Math.min(1, cosThetaComp))) * (180 / Math.PI);

  const resetAll = () => {
    setMode('angle');
    setMagA(4);
    setMagB(5);
    setAngleDeg(60);
    setAx(1);
    setAy(2);
    setAz(3);
    setBx(4);
    setBy(-1);
    setBz(2);
  };

  // SVG representation for 2D visual
  const cx = 150;
  const cy = 150;
  const scale = 18;

  // Vector A along positive X axis in Angle mode
  const axEnd = cx + magA * scale;
  const ayEnd = cy;

  // Vector B at angleDeg
  const bxEnd = cx + magB * scale * Math.cos(angleRad);
  const byEnd = cy - magB * scale * Math.sin(angleRad); // SVG y is inverted

  // Projection of B on A
  const projLen = magB * cosTheta;
  const projX = cx + projLen * scale;
  const projY = cy;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-300">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-semibold text-white text-base">
              Laboratory 09: Dot Product &amp; Orthogonality Studio
            </h4>
            <p className="text-xs text-white/50">
              Explore geometric alignment, cosine projection, Cartesian dot product, and perpendicularity test.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-white/5 p-0.5 border border-white/10">
            <button
              onClick={() => setMode('angle')}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                mode === 'angle' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              Angle &amp; Projection
            </button>
            <button
              onClick={() => setMode('components')}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                mode === 'components' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              3D Components
            </button>
          </div>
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
          {mode === 'angle' ? (
            <>
              <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/70">Angle between Vectors (<InlineMath math="\theta" />)</span>
                  <span className="font-mono text-amber-300 font-bold">{angleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="180"
                  step="1"
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-white/40">
                  <span>0° (Parallel)</span>
                  <span>90° (Orthogonal)</span>
                  <span>180° (Antiparallel)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Magnitude <InlineMath math="|\vec a|" /></span>
                    <span className="font-mono text-amber-300 font-bold">{magA}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="6"
                    step="0.5"
                    value={magA}
                    onChange={(e) => setMagA(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Magnitude <InlineMath math="|\vec b|" /></span>
                    <span className="font-mono text-cyan-300 font-bold">{magB}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="6"
                    step="0.5"
                    value={magB}
                    onChange={(e) => setMagB(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
              </div>

              {/* Quick Angle Presets */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[0, 30, 45, 60, 90, 120, 135, 180].map((deg) => (
                  <button
                    key={deg}
                    onClick={() => setAngleDeg(deg)}
                    className={`px-2 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                      angleDeg === deg
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                        : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* 3D Component Inputs */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2.5">
                <span className="text-xs font-mono text-amber-300 font-bold block">
                  Vector A: <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" />
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['x', 'y', 'z'] as const).map((comp) => {
                    const val = comp === 'x' ? ax : comp === 'y' ? ay : az;
                    const setter = comp === 'x' ? setAx : comp === 'y' ? setAy : setAz;
                    return (
                      <div key={comp} className="space-y-1">
                        <span className="text-[10px] text-white/50 uppercase font-mono">{comp}</span>
                        <input
                          type="number"
                          value={val}
                          onChange={(e) => setter(Number(e.target.value))}
                          className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-amber-300 font-mono"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2.5">
                <span className="text-xs font-mono text-cyan-300 font-bold block">
                  Vector B: <InlineMath math="\vec b = b_x\hat i + b_y\hat j + b_z\hat k" />
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['x', 'y', 'z'] as const).map((comp) => {
                    const val = comp === 'x' ? bx : comp === 'y' ? by : bz;
                    const setter = comp === 'x' ? setBx : comp === 'y' ? setBy : setBz;
                    return (
                      <div key={comp} className="space-y-1">
                        <span className="text-[10px] text-white/50 uppercase font-mono">{comp}</span>
                        <input
                          type="number"
                          value={val}
                          onChange={(e) => setter(Number(e.target.value))}
                          className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-cyan-300 font-mono"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Benchmark Presets */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setAx(1); setAy(2); setAz(3);
                    setBx(4); setBy(-1); setBz(2);
                  }}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono"
                >
                  Benchmark 18 &amp; 19
                </button>
                <button
                  onClick={() => {
                    setAx(2); setAy(-3); setAz(1);
                    setBx(3); setBy(2); setBz(0);
                  }}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono"
                >
                  Orthogonal Test
                </button>
              </div>
            </>
          )}

          {/* Alignment Status Card */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
              Vector Orientation Classification
            </span>
            {mode === 'angle' ? (
              <div className="flex items-center gap-2">
                {angleDeg === 90 ? (
                  <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Orthogonal (<InlineMath math="\vec a \perp \vec b" />)
                  </span>
                ) : angleDeg < 90 ? (
                  <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                    Acute Alignment (<InlineMath math="\theta < 90^\circ \implies \vec a \cdot \vec b > 0" />)
                  </span>
                ) : (
                  <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
                    Obtuse Opposed (<InlineMath math="\theta > 90^\circ \implies \vec a \cdot \vec b < 0" />)
                  </span>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {dotFromComp === 0 ? (
                  <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Orthogonal: <InlineMath math="\vec a \cdot \vec b = 0" />
                  </span>
                ) : dotFromComp > 0 ? (
                  <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                    Acute: <InlineMath math="\vec a \cdot \vec b > 0" /> (<InlineMath math={`\\theta \\approx ${angleDegComp.toFixed(1)}^\\circ`} />)
                  </span>
                ) : (
                  <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
                    Obtuse: <InlineMath math="\vec a \cdot \vec b < 0" /> (<InlineMath math={`\\theta \\approx ${angleDegComp.toFixed(1)}^\\circ`} />)
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Visual Canvas Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-xl bg-black/40 border border-white/5 p-4 flex flex-col items-center justify-center min-h-[280px]">
            {mode === 'angle' ? (
              <svg viewBox="0 0 300 240" className="w-full max-w-[340px] h-auto overflow-visible">
                <defs>
                  <marker id="arrowA" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L6,3 z" fill="#FBBF24" />
                  </marker>
                  <marker id="arrowB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L6,3 z" fill="#22D3EE" />
                  </marker>
                  <marker id="arrowProj" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L6,3 z" fill="#10B981" />
                  </marker>
                </defs>

                {/* Grid & Axis */}
                <line x1="20" y1={cy} x2="280" y2={cy} stroke="rgba(255,255,255,0.1)" strokeDasharray="3,3" />
                <line x1={cx} y1="20" x2={cx} y2="220" stroke="rgba(255,255,255,0.06)" strokeDasharray="3,3" />

                {/* Perpendicular drop line from B to A */}
                <line
                  x1={bxEnd}
                  y1={byEnd}
                  x2={projX}
                  y2={projY}
                  stroke="rgba(255,255,255,0.25)"
                  strokeDasharray="4,4"
                  strokeWidth="1.5"
                />

                {/* Projection vector along A */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={projX}
                  y2={projY}
                  stroke="#10B981"
                  strokeWidth="3.5"
                  markerEnd="url(#arrowProj)"
                  opacity="0.85"
                />

                {/* Vector A */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={axEnd}
                  y2={ayEnd}
                  stroke="#FBBF24"
                  strokeWidth="3"
                  markerEnd="url(#arrowA)"
                />

                {/* Vector B */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={bxEnd}
                  y2={byEnd}
                  stroke="#22D3EE"
                  strokeWidth="3"
                  markerEnd="url(#arrowB)"
                />

                {/* Angle Arc */}
                <path
                  d={`M ${cx + 30} ${cy} A 30 30 0 ${angleDeg > 180 ? 1 : 0} 0 ${cx + 30 * Math.cos(angleRad)} ${cy - 30 * Math.sin(angleRad)}`}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="1.5"
                />

                {/* Labels */}
                <text x={axEnd + 8} y={ayEnd + 4} fill="#FBBF24" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  a (|a|={magA})
                </text>
                <text x={bxEnd + 6} y={byEnd - 6} fill="#22D3EE" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  b (|b|={magB})
                </text>
                <text x={cx + 36} y={cy - 12} fill="#FBBF24" fontSize="11" fontFamily="monospace">
                  {angleDeg}°
                </text>
                <text x={Math.min(cx + 10, projX - 20)} y={cy + 18} fill="#10B981" fontSize="10" fontFamily="monospace">
                  proj = {projLen.toFixed(2)}
                </text>
              </svg>
            ) : (
              <div className="w-full space-y-4 py-3">
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-white/40 block text-[10px]">Component Product X</span>
                    <span className="text-amber-300 font-bold">{ax} × {bx} = {ax * bx}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-white/40 block text-[10px]">Component Product Y</span>
                    <span className="text-amber-300 font-bold">{ay} × {by} = {ay * by}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-white/40 block text-[10px]">Component Product Z</span>
                    <span className="text-amber-300 font-bold">{az} × {bz} = {az * bz}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/60 border border-white/10 text-center space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/50">
                    Algebraic Dot Product Sum
                  </span>
                  <div className="text-sm font-mono text-amber-300 font-bold">
                    <InlineMath math="\vec a \cdot \vec b = a_x b_x + a_y b_y + a_z b_z" />
                  </div>
                  <div className="text-xs font-mono text-white/80">
                    = ({ax})({bx}) + ({ay})({by}) + ({az})({bz}) = {ax * bx} + {ay * by} + {az * bz} = <span className="text-emerald-400 font-bold">{dotFromComp}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-center">
                    <span className="text-white/40 block text-[10px]">|a| Magnitude</span>
                    <span className="text-white font-bold">{magAComp.toFixed(3)}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-center">
                    <span className="text-white/40 block text-[10px]">|b| Magnitude</span>
                    <span className="text-white font-bold">{magBComp.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mathematical Result Card */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Calculated Scalar Dot Product
              </span>
              <div className="text-sm sm:text-base font-mono font-bold text-white mt-0.5">
                {mode === 'angle' ? (
                  <>
                    <InlineMath math="\vec a \cdot \vec b = |\vec a||\vec b|\cos\theta = " />
                    <span className="text-amber-300">
                      ({magA})({magB})\cos({angleDeg}°) = {dotFromAngle.toFixed(3)}
                    </span>
                  </>
                ) : (
                  <>
                    <InlineMath math="\vec a \cdot \vec b = " />
                    <span className="text-amber-300">{dotFromComp}</span>
                    <span className="text-xs text-white/60 ml-2">
                      (<InlineMath math="\cos\theta = " />{cosThetaComp.toFixed(4)}, <InlineMath math="\theta \approx " />{angleDegComp.toFixed(2)}°)
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-white/50 block">Result Type</span>
              <span className="text-xs font-mono font-bold text-emerald-400">Pure Scalar Number (No direction)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
