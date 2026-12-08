import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Building } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { AppliedTrigonometryStudio } from './AppliedTrigonometryStudio';

export function Module09DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm9-ex-1',
      title: 'Height of a Tower with Observer Eye Level Correction',
      problem: 'An observer of height 1.6 m stands 28.4 m away from the base of a vertical tower. The angle of elevation of the top of the tower from the observer\'s eyes is $45^\\circ$. Find the total height of the tower.',
      given: ['Observer height $h_0 = 1.6$ m', 'Horizontal distance $d = 28.4$ m', 'Angle of elevation $\\alpha = 45^\\circ$'],
      concept: 'Right-angled triangle between observer\'s eye level, top of tower, and tower axis: $\\tan\\alpha = \\frac{H - h_0}{d}$. Total height $H = h_0 + d\\tan\\alpha$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Identify the vertical rise above eye level using the tangent ratio:',
          math: '\\tan(45^\\circ) = \\frac{h_1}{d} \\implies 1 = \\frac{h_1}{28.4} \\implies h_1 = 28.4 \\text{ m}'
        },
        {
          stepNumber: 2,
          explanation: 'Add the observer\'s eye-level height to obtain the full physical height:',
          math: 'H = h_1 + h_0 = 28.4 + 1.6 = 30.0 \\text{ m}'
        }
      ],
      finalAnswer: 'H = 30 \\text{ m}',
      verification: 'Eye level $1.6$ m $+$ vertical rise $28.4$ m $= 30$ m. Since $\\alpha = 45^\\circ$, horizontal distance equals vertical rise above eye level ($28.4 = 28.4$). Exact agreement.',
      trap: 'Do not forget to add the observer\'s height ($1.6$ m)! Many students calculate only $28.4$ m and lose full credit.'
    },
    {
      id: 'm9-ex-2',
      title: 'Two-Point Elevation of an Inaccessible Mountain Peak',
      problem: 'From two points $A$ and $B$ on level ground separated by a distance $d = 100$ m along a straight line towards a mountain peak, the angles of elevation to the peak are $30^\\circ$ and $60^\\circ$ respectively. Find the height of the mountain peak.',
      given: ['Separation $AB = 100$ m', 'Angle at $A$: $\\alpha = 30^\\circ$', 'Angle at $B$: $\\beta = 60^\\circ$'],
      concept: 'Let peak height be $h$, distance from closer point $B$ to base be $x$. Then $x = h\\cot\\beta$ and $x + d = h\\cot\\alpha$. Subtracting yields $h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Express the horizontal distances in terms of height $h$ and cotangents:',
          math: 'x = h\\cot 60^\\circ = \\frac{h}{\\sqrt{3}} \\\\ x + 100 = h\\cot 30^\\circ = h\\sqrt{3}'
        },
        {
          stepNumber: 2,
          explanation: 'Substitute $x = \\frac{h}{\\sqrt{3}}$ into the second equation:',
          math: '\\frac{h}{\\sqrt{3}} + 100 = h\\sqrt{3}'
        },
        {
          stepNumber: 3,
          explanation: 'Isolate $h$ on one side:',
          math: 'h\\sqrt{3} - \\frac{h}{\\sqrt{3}} = 100 \\implies h\\left(\\frac{3 - 1}{\\sqrt{3}}\\right) = 100 \\implies \\frac{2h}{\\sqrt{3}} = 100'
        },
        {
          stepNumber: 4,
          explanation: 'Solve for $h$:',
          math: 'h = \\frac{100\\sqrt{3}}{2} = 50\\sqrt{3} \\text{ m} \\approx 86.60 \\text{ m}'
        }
      ],
      finalAnswer: 'h = 50\\sqrt{3} \\text{ m} \\approx 86.60 \\text{ m}',
      verification: '$x = 50\\sqrt{3} / \\sqrt{3} = 50$ m. $x + 100 = 150$ m. At $A$: $\\tan 30^\\circ = 50\\sqrt{3} / 150 = \\sqrt{3}/3 = 1/\\sqrt{3}$. At $B$: $\\tan 60^\\circ = 50\\sqrt{3} / 50 = \\sqrt{3}$. Completely verified.',
      trap: 'The angle of elevation increases as the observer gets closer to the base. Thus the larger angle ($60^\\circ$) is at the closer point $B$, not $A$.'
    },
    {
      id: 'm9-ex-3',
      title: 'Angle of Depression from a Lighthouse to Two Ships',
      problem: 'From the top of a cliff of height 120 m, the angles of depression of two ships anchored in the ocean in the same vertical plane on the same side of the cliff are observed to be $45^\\circ$ and $30^\\circ$. Calculate the distance between the two ships.',
      given: ['Cliff height $H = 120$ m', 'Angle of depression to ship 1: $\\theta_1 = 45^\\circ$', 'Angle of depression to ship 2: $\\theta_2 = 30^\\circ$'],
      concept: 'Angle of depression equals angle of elevation from the ships by alternate interior angles. Ship distances: $d_1 = H\\cot 45^\\circ$ and $d_2 = H\\cot 30^\\circ$. Distance between ships $= d_2 - d_1$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Determine distance to the nearer ship ($45^\\circ$ depression):',
          math: 'd_1 = 120\\cot(45^\\circ) = 120(1) = 120 \\text{ m}'
        },
        {
          stepNumber: 2,
          explanation: 'Determine distance to the farther ship ($30^\\circ$ depression):',
          math: 'd_2 = 120\\cot(30^\\circ) = 120\\sqrt{3} \\approx 207.85 \\text{ m}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the horizontal separation between the two ships:',
          math: '\\Delta d = d_2 - d_1 = 120\\sqrt{3} - 120 = 120(\\sqrt{3} - 1) \\text{ m} \\approx 120(0.732) = 87.84 \\text{ m}'
        }
      ],
      finalAnswer: '\\Delta d = 120(\\sqrt{3} - 1) \\text{ m} \\approx 87.84 \\text{ m}',
      verification: '$120 / 120 = 1 = \\tan 45^\\circ$. $120 / (120\\sqrt{3}) = 1/\\sqrt{3} = \\tan 30^\\circ$. Consistent.',
      trap: 'The angle of depression is measured downward from the horizontal sightline, NOT from the vertical cliff face!'
    },
    {
      id: 'm9-ex-4',
      title: 'Harmonic Modeling of Tidal Water Depth',
      problem: 'The depth of water $D(t)$ (in meters) in a tidal harbor varies periodically according to the sinusoid: $D(t) = 4\\cos\\left(\\frac{\\pi t}{6}\\right) + 7$, where $t$ is measured in hours after high tide. Find (a) the high tide depth, (b) the low tide depth, and (c) the period of the tidal cycle.',
      given: ['Model: $D(t) = 4\\cos\\left(\\frac{\\pi t}{6}\\right) + 7$'],
      concept: 'General sinusoid $y = A\\cos(Bt) + C$. Amplitude $= |A|$, vertical shift $= C$, Maximum $= C + A$, Minimum $= C - A$, Period $T = \\frac{2\\pi}{B}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Determine maximum depth (high tide) when $\\cos(\\pi t/6) = 1$:',
          math: 'D_{\\text{max}} = 4(1) + 7 = 11 \\text{ m}'
        },
        {
          stepNumber: 2,
          explanation: 'Determine minimum depth (low tide) when $\\cos(\\pi t/6) = -1$:',
          math: 'D_{\\text{min}} = 4(-1) + 7 = 3 \\text{ m}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the period $T$ from the angular frequency $B = \\pi/6$:',
          math: 'T = \\frac{2\\pi}{B} = \\frac{2\\pi}{\\pi / 6} = 2\\pi \\times \\frac{6}{\\pi} = 12 \\text{ hours}'
        }
      ],
      finalAnswer: 'D_{\\text{max}} = 11 \\text{ m}, \\quad D_{\\text{min}} = 3 \\text{ m}, \\quad \\text{Period } T = 12 \\text{ hours}',
      verification: 'Semidiurnal ocean tides typically repeat every 12 to 12.4 hours. At $t = 0$: $D = 11$ m. At $t = 6$: $\\cos\\pi = -1 \\implies D = 3$ m. At $t = 12$: $\\cos(2\\pi) = 1 \\implies D = 11$ m. Exact cycle.',
      trap: 'Do not multiply the period by 7. The vertical shift affects water level, not cycle duration.'
    },
    {
      id: 'm9-ex-5',
      title: 'Balloon Observed from Two Orthogonal Locations',
      problem: 'A weather balloon is directly above a point $P$ on level ground. An observer at $A$ (due South of $P$) observes its elevation to be $45^\\circ$. Another observer at $B$ (due East of $P$) observes its elevation to be $30^\\circ$. If the distance $AB = 200$ m, calculate the height $h$ of the balloon.',
      given: ['$\\angle PAB = 90^\\circ$ right-angled at $P$', 'Elevation at $A$: $45^\\circ$', 'Elevation at $B$: $30^\\circ$', '$AB = 200$ m'],
      concept: 'In horizontal right triangle $\\Delta APB$, $PA^2 + PB^2 = AB^2$. From vertical triangles: $PA = h\\cot 45^\\circ$ and $PB = h\\cot 30^\\circ$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Express ground distances $PA$ and $PB$ in terms of height $h$:',
          math: 'PA = h\\cot(45^\\circ) = h(1) = h \\\\ PB = h\\cot(30^\\circ) = h\\sqrt{3}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the Pythagorean theorem to ground triangle $\\Delta APB$ (South and East are orthogonal):',
          math: 'PA^2 + PB^2 = AB^2 \\implies h^2 + (h\\sqrt{3})^2 = 200^2'
        },
        {
          stepNumber: 3,
          explanation: 'Simplify the algebraic equation:',
          math: 'h^2 + 3h^2 = 40000 \\implies 4h^2 = 40000 \\implies h^2 = 10000'
        },
        {
          stepNumber: 4,
          explanation: 'Solve for the physical height $h > 0$:',
          math: 'h = \\sqrt{10000} = 100 \\text{ m}'
        }
      ],
      finalAnswer: 'h = 100 \\text{ m}',
      verification: '$PA = 100$ m, $PB = 100\\sqrt{3}$ m. $PA^2 + PB^2 = 10000 + 30000 = 40000 = (200)^2$. Satisfies geometry perfectly.',
      trap: 'Recognize that South and East form a $90^\\circ$ angle at the base point $P$. Drawing the 3D ground projection is essential.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 09 • Applied Trigonometry &amp; Periodic Models
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Applications of Trigonometric Equations
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Bridge pure trigonometric algebra with physical reality: heights and distances, angles of elevation and depression, observer eye-level offsets, 3D orthogonal triangulations, and sinusoidal modeling of periodic phenomena.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Elevation vs. Depression Sightlines</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Angle of Elevation</span>
            <p className="text-xs text-white/70 leading-relaxed">
              The angle formed by the line of sight with the horizontal plane when the object is <strong className="text-emerald-300">ABOVE</strong> the observer's eye level:
            </p>
            <BlockMath math="\\tan\\alpha = \\frac{\\text{Height of Object } H - \\text{Eye Level } h_0}{\\text{Horizontal Distance } d}" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Angle of Depression</span>
            <p className="text-xs text-white/70 leading-relaxed">
              The angle formed by the line of sight with the horizontal plane when the object is <strong className="text-amber-300">BELOW</strong> the observer's eye level:
            </p>
            <BlockMath math="\\theta_{\\text{depression}} = \\theta_{\\text{elevation from object}} \\quad (\\text{Alternate Interior Angles})" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Modeling Periodic Waves &amp; Physical Phenomena</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Simple harmonic motion, sound waves, alternating current, and ocean tides are modeled by standard sinusoidal functions:
        </p>
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-cyan-500/10 border border-white/10 space-y-2 text-center">
          <BlockMath math="y(t) = A\\sin(\\omega t + \\phi) + D \\quad \\text{or} \\quad y(t) = A\\cos(\\omega t + \\phi) + D" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-mono">
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-amber-400 block font-bold">Amplitude</span>
              <span><InlineMath math="|A| = \\frac{y_{\\text{max}} - y_{\\text{min}}}{2}" /></span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-cyan-400 block font-bold">Midline / Shift</span>
              <span><InlineMath math="D = \\frac{y_{\\text{max}} + y_{\\text{min}}}{2}" /></span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-purple-400 block font-bold">Period</span>
              <span><InlineMath math="T = \\frac{2\\pi}{\\omega}" /></span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-emerald-400 block font-bold">Frequency</span>
              <span><InlineMath math="f = \\frac{1}{T} = \\frac{\\omega}{2\\pi}" /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Applied Trigonometry &amp; Sightline Studio</h3>
        </div>
        <AppliedTrigonometryStudio />
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h3>Worked Examples &amp; Exam Problems</h3>
        </div>
        <div className="space-y-3">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-[#0F0D1E] border border-amber-500/20 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h4>Conceptual Traps &amp; Common Exam Pitfalls</h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/80">
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 1: Depression Measured from Vertical</strong>
            <p className="text-white/60">
              The angle of depression is strictly between the <strong className="text-white">horizontal</strong> line of sight and the downward ray to the object. Measuring from the vertical tower gives the complementary angle <InlineMath math="90^\\circ - \\theta" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Ignoring Observer Stature</strong>
            <p className="text-white/60">
              When problem statements mention "an observer of height <InlineMath math="1.5" /> m", this vertical height MUST be added to the calculated vertical rise to get the total object height.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 09 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Total Height</span>
            <span><InlineMath math="H = h_0 + d\\tan\\alpha" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Two-Point Height</span>
            <span><InlineMath math="h = \\frac{d}{\\cot\\alpha - \\cot\\beta}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Tidal Period</span>
            <span><InlineMath math="T = \\frac{2\\pi}{\\omega}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Amplitude</span>
            <span><InlineMath math="\\frac{\\text{High} - \\text{Low}}{2}" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
