import { useState } from 'react';
import { Compass, RotateCcw, Check, Sparkles, HelpCircle, Triangle, ChevronRight } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function VectorGeometryStudio() {
  const [tab, setTab] = useState<'collinear' | 'triangle' | 'decision'>('collinear');

  // Point A
  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(2);
  const [az, setAz] = useState(3);

  // Point B
  const [bx, setBx] = useState(2);
  const [by, setBy] = useState(4);
  const [bz, setBz] = useState(6);

  // Point C
  const [cx, setCx] = useState(3);
  const [cy, setCy] = useState(6);
  const [cz, setCz] = useState(9);

  // Vector AB = B - A
  const abX = bx - ax;
  const abY = by - ay;
  const abZ = bz - az;
  const abMag = Math.sqrt(abX * abX + abY * abY + abZ * abZ);

  // Vector AC = C - A
  const acX = cx - ax;
  const acY = cy - ay;
  const acZ = cz - az;
  const acMag = Math.sqrt(acX * acX + acY * acY + acZ * acZ);

  // Vector BC = C - B
  const bcX = cx - bx;
  const bcY = cy - by;
  const bcZ = cz - bz;
  const bcMag = Math.sqrt(bcX * bcX + bcY * bcY + bcZ * bcZ);

  // Cross product AB x AC
  const crossX = abY * acZ - abZ * acY;
  const crossY = -(abX * acZ - abZ * acX);
  const crossZ = abX * acY - abY * acX;
  const crossMag = Math.sqrt(crossX * crossX + crossY * crossY + crossZ * crossZ);

  // Collinearity check
  const isCollinear = crossMag < 1e-5;

  // Triangle area
  const triArea = crossMag / 2;

  // Centroid
  const gx = ((ax + bx + cx) / 3).toFixed(2);
  const gy = ((ay + by + cy) / 3).toFixed(2);
  const gz = ((az + bz + cz) / 3).toFixed(2);

  // Decision Tree selected goal
  const [selectedGoal, setSelectedGoal] = useState<'angle' | 'normal' | 'area' | 'work' | 'collinear' | 'perp'>('angle');

  const DECISION_GUIDE = {
    angle: {
      title: 'Find Angle Between Two Lines or Vectors',
      operation: 'Scalar Dot Product (\\vec u \\cdot \\vec v)',
      formula: '\\cos\\theta = \\frac{|\\vec u \\cdot \\vec v|}{|\\vec u||\\vec v|}',
      why: 'Dot product encodes the cosine of the included angle directly. For unoriented geometric lines, always take the absolute value |cos(theta)| to get the acute angle.',
      pitfall: 'Do not forget to divide by both magnitudes (|u| and |v|).'
    },
    normal: {
      title: 'Find a Normal / Perpendicular Vector to a Plane',
      operation: 'Vector Cross Product (\\vec a \\times \\vec b)',
      formula: '\\hat n = \\pm \\frac{\\vec a \\times \\vec b}{|\\vec a \\times \\vec b|}',
      why: 'The cross product of any two non-parallel vectors in a plane is inherently perpendicular to the plane by the Right-Hand Rule.',
      pitfall: 'Remember that cross product is anticommutative: swapping order flips the normal direction.'
    },
    area: {
      title: 'Calculate Area of Parallelogram or Triangle',
      operation: 'Magnitude of Cross Product',
      formula: '\\text{Area}_{\\text{parallelogram}} = |\\vec a \\times \\vec b|, \\quad \\text{Area}_{\\triangle} = \\frac{1}{2}|\\vec a \\times \\vec b|',
      why: '|a x b| = |a||b|sin(theta) is exactly base * height for a parallelogram.',
      pitfall: 'If given diagonals d1, d2 of a parallelogram, Area = (1/2)|d1 x d2|!'
    },
    work: {
      title: 'Work Done by Force or Physical Flux',
      operation: 'Scalar Dot Product (W = \\vec F \\cdot \\vec d)',
      formula: 'W = \\vec F \\cdot \\Delta\\vec r = F_x \\Delta x + F_y \\Delta y + F_z \\Delta z',
      why: 'Work is a scalar physical quantity representing energy transfer along the displacement path.',
      pitfall: 'Displacement is Delta r = r_final - r_initial. Do not use position vectors directly.'
    },
    collinear: {
      title: 'Test if 3 Points A, B, C are Collinear',
      operation: 'Cross Product or Scalar Multiplicity',
      formula: '\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\vec 0 \\iff \\overrightarrow{AC} = \\lambda\\overrightarrow{AB}',
      why: 'Collinear points form a degenerate triangle with zero area: (1/2)|AB x AC| = 0.',
      pitfall: 'Ensure both vectors share a common point (e.g. AB and AC).'
    },
    perp: {
      title: 'Test if Two Vectors are Orthogonal (Perpendicular)',
      operation: 'Scalar Dot Product Equals Zero',
      formula: '\\vec a \\cdot \\vec b = 0 \\iff a_x b_x + a_y b_y + a_z b_z = 0',
      why: 'When theta = 90°, cos(90°) = 0, so the dot product vanishes completely.',
      pitfall: 'Zero dot product for non-zero vectors proves 90° angle. Zero cross product proves 0° or 180°.'
    }
  };

  const resetAll = () => {
    setTab('collinear');
    setAx(1); setAy(2); setAz(3);
    setBx(2); setBy(4); setBz(6);
    setCx(3); setCy(6); setCz(9);
    setSelectedGoal('angle');
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-300">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-semibold text-white text-base">
              Laboratory 12: Geometrical Applications &amp; Decision Studio
            </h4>
            <p className="text-xs text-white/50">
              3-point collinearity analysis, spatial triangle geometry, and the master vector operation decision tree.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-white/5 p-0.5 border border-white/10">
            <button
              onClick={() => setTab('collinear')}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                tab === 'collinear' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              Collinearity Test
            </button>
            <button
              onClick={() => setTab('triangle')}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                tab === 'triangle' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              Spatial Triangle
            </button>
            <button
              onClick={() => setTab('decision')}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                tab === 'decision' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              Decision Matrix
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

      {tab !== 'decision' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-3">
            {/* Point A */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
              <span className="text-xs font-mono text-amber-300 font-bold block">Point A (x, y, z)</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'x', val: ax, set: setAx },
                  { label: 'y', val: ay, set: setAy },
                  { label: 'z', val: az, set: setAz },
                ].map(({ label, val, set }) => (
                  <input
                    key={label}
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-amber-300 font-mono"
                  />
                ))}
              </div>
            </div>

            {/* Point B */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
              <span className="text-xs font-mono text-cyan-300 font-bold block">Point B (x, y, z)</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'x', val: bx, set: setBx },
                  { label: 'y', val: by, set: setBy },
                  { label: 'z', val: bz, set: setBz },
                ].map(({ label, val, set }) => (
                  <input
                    key={label}
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-cyan-300 font-mono"
                  />
                ))}
              </div>
            </div>

            {/* Point C */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
              <span className="text-xs font-mono text-purple-300 font-bold block">Point C (x, y, z)</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'x', val: cx, set: setCx },
                  { label: 'y', val: cy, set: setCy },
                  { label: 'z', val: cz, set: setCz },
                ].map(({ label, val, set }) => (
                  <input
                    key={label}
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-purple-300 font-mono"
                  />
                ))}
              </div>
            </div>

            {/* Presets */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setAx(1); setAy(2); setAz(3);
                  setBx(2); setBy(4); setBz(6);
                  setCx(3); setCy(6); setCz(9);
                }}
                className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono"
              >
                Benchmark 29 (Collinear)
              </button>
              <button
                onClick={() => {
                  setAx(1); setAy(1); setAz(1);
                  setBx(1); setBy(2); setBz(3);
                  setCx(2); setCy(3); setCz(1);
                }}
                className="flex-1 py-1.5 px-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono"
              >
                Triangle Preset
              </button>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7 space-y-4">
            {tab === 'collinear' ? (
              <div className="space-y-4">
                <div className={`p-4 rounded-xl border text-center space-y-2 ${
                  isCollinear
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                    : 'bg-amber-950/20 border-amber-500/30 text-amber-300'
                }`}>
                  <span className="text-xs uppercase font-mono tracking-wider font-bold block">
                    Collinearity Verdict
                  </span>
                  <div className="text-base sm:text-lg font-heading font-bold">
                    {isCollinear
                      ? 'Points A, B, and C are Strictly Collinear'
                      : 'Points A, B, and C are NOT Collinear (Form a Non-Degenerate Triangle)'}
                  </div>
                  <p className="text-xs text-white/70 max-w-md mx-auto">
                    {isCollinear
                      ? 'The cross product AB x AC is exactly zero. The points lie on one single straight line in 3D space.'
                      : 'The cross product AB x AC is non-zero. They define a unique plane and form a valid spatial triangle.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-white/40 block text-[10px]">Vector AB</span>
                    <span className="text-white font-bold">{abX}î + {abY}ĵ + {abZ}k̂</span>
                    <span className="text-[10px] text-white/50 block">|AB| = {abMag.toFixed(3)}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                    <span className="text-white/40 block text-[10px]">Vector AC</span>
                    <span className="text-white font-bold">{acX}î + {acY}ĵ + {acZ}k̂</span>
                    <span className="text-[10px] text-white/50 block">|AC| = {acMag.toFixed(3)}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1 text-xs font-mono text-center">
                  <span className="text-white/50 block text-[10px] uppercase">
                    Cross Product AB × AC
                  </span>
                  <div className="text-amber-300 font-bold">
                    ({crossX})î + ({crossY})ĵ + ({crossZ})k̂
                  </div>
                  <div className="text-[11px] text-white/60">
                    Magnitude: <InlineMath math="|\overrightarrow{AB} \times \overrightarrow{AC}| = " />{crossMag.toFixed(4)}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-xs font-mono text-center">
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-white/40 block text-[10px]">Side c = |AB|</span>
                    <span className="text-amber-300 font-bold">{abMag.toFixed(3)}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-white/40 block text-[10px]">Side a = |BC|</span>
                    <span className="text-cyan-300 font-bold">{bcMag.toFixed(3)}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-white/40 block text-[10px]">Side b = |AC|</span>
                    <span className="text-purple-300 font-bold">{acMag.toFixed(3)}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/25 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
                      Spatial Triangle Area
                    </span>
                    <div className="text-base font-mono font-bold text-white mt-0.5">
                      <InlineMath math="\text{Area}(\triangle ABC) = \frac{1}{2}|\overrightarrow{AB} \times \overrightarrow{AC}| = " />
                      <span className="text-cyan-300 font-bold">{triArea.toFixed(4)} sq. units</span>
                    </div>
                  </div>
                  <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-300">
                    <Triangle className="w-6 h-6" />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="text-white/60">Triangle Centroid G:</span>
                  <span className="font-bold text-amber-300">
                    G({gx}, {gy}, {gz})
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Master Decision Tree Tab */
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {[
              { id: 'angle', label: 'Angle', icon: Compass },
              { id: 'normal', label: 'Normal / Plane', icon: Sparkles },
              { id: 'area', label: 'Area', icon: Triangle },
              { id: 'work', label: 'Work / Flux', icon: ChevronRight },
              { id: 'collinear', label: 'Collinearity', icon: Check },
              { id: 'perp', label: 'Orthogonality', icon: HelpCircle },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSelectedGoal(id as any)}
                className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center gap-1.5 transition-all ${
                  selectedGoal === id
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                    : 'bg-white/[0.02] border-white/5 text-white/60 hover:text-white hover:border-white/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                  IISER Problem Type
                </span>
                <h5 className="font-heading font-bold text-white text-base">
                  {DECISION_GUIDE[selectedGoal].title}
                </h5>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/25 text-xs font-mono font-bold">
                {DECISION_GUIDE[selectedGoal].operation}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 text-center">
              <span className="text-[10px] uppercase font-mono text-white/40 block mb-1">
                Executive Formula
              </span>
              <div className="text-amber-300 font-mono text-sm sm:text-base font-bold">
                <InlineMath math={DECISION_GUIDE[selectedGoal].formula} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-200 space-y-1">
                <strong className="text-emerald-300 block font-heading">Why this operation?</strong>
                <p className="text-emerald-100/80 leading-relaxed font-sans">{DECISION_GUIDE[selectedGoal].why}</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-200 space-y-1">
                <strong className="text-rose-300 block font-heading">Critical Exam Trap:</strong>
                <p className="text-rose-100/80 leading-relaxed font-sans">{DECISION_GUIDE[selectedGoal].pitfall}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
