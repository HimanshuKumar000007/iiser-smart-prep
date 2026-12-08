import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, RotateCw } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { AngleMeasurementExplorer } from './AngleMeasurementExplorer';

export function Module01DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm1-ex-1',
      title: 'Sexagesimal to Radian Conversion',
      problem: 'Convert the angle $40^\\circ 20\' 36\'\'$ into exact radian measure in terms of $\\pi$, and calculate its decimal approximation to 4 decimal places.',
      given: ['Angle $\\theta = 40^\\circ 20\' 36\'\'$'],
      concept: 'Sexagesimal subdivisions: $1^\\circ = 60\'$ and $1\' = 60\'\'$. Conversion bridge: $1^\\circ = \\frac{\\pi}{180}$ radians.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Convert seconds into minutes and simplify:',
          math: '36\'\' = \\frac{36}{60}\' = 0.6\''
        },
        {
          stepNumber: 2,
          explanation: 'Combine with the minutes and convert to degrees:',
          math: '20.6\' = \\frac{20.6}{60}^\\circ = \\frac{103}{300}^\\circ'
        },
        {
          stepNumber: 3,
          explanation: 'Add to the whole degrees:',
          math: '40^\\circ + \\frac{103}{300}^\\circ = \\frac{12103}{300}^\\circ'
        },
        {
          stepNumber: 4,
          explanation: 'Multiply by $\\frac{\\pi}{180}$ to obtain radian measure:',
          math: '\\theta = \\frac{12103}{300} \\times \\frac{\\pi}{180} = \\frac{12103\\pi}{54000} \\text{ rad} \\approx 0.7041 \\text{ rad}'
        }
      ],
      finalAnswer: '\\theta = \\frac{12103\\pi}{54000} \\text{ rad} \\approx 0.7041 \\text{ rad}',
      verification: '$40.343^\\circ \\times (3.14159 / 180) \\approx 0.7041$ rad. Matches exactly.',
      trap: 'Minutes and seconds are base-60, not base-10! Never treat $20\' 36\'\'$ as $0.2036^\\circ$.'
    },
    {
      id: 'm1-ex-2',
      title: 'Curved Railway Track & Subtended Angle',
      problem: 'A train travels along a circular curve of radius 1500 m at 66 km/h. Determine the angle in radians and sexagesimal degrees turned by the train in 20 seconds.',
      given: ['Radius $r = 1500$ m', 'Speed $v = 66$ km/h', 'Time $t = 20$ s'],
      concept: 'Circular arc length traversed is $s = v \\times t$. Central angle in radians is $\\theta = \\frac{s}{r}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Convert speed to SI units (m/s):',
          math: 'v = 66 \\times \\frac{5}{18} = \\frac{55}{3} \\text{ m/s}'
        },
        {
          stepNumber: 2,
          explanation: 'Compute distance traveled along circular track (arc length $s$):',
          math: 's = v \\times t = \\frac{55}{3} \\times 20 = \\frac{1100}{3} \\text{ m}'
        },
        {
          stepNumber: 3,
          explanation: 'Calculate subtended central angle in radians:',
          math: '\\theta = \\frac{s}{r} = \\frac{1100 / 3}{1500} = \\frac{11}{45} \\text{ rad}'
        },
        {
          stepNumber: 4,
          explanation: 'Convert radians into degrees, minutes, and seconds:',
          math: '\\theta^\\circ = \\frac{11}{45} \\times \\frac{180^\\circ}{\\pi} = \\frac{44^\\circ}{\\pi} \\approx 14.0056^\\circ = 14^\\circ 0\' 20\'\' '
        }
      ],
      finalAnswer: '\\theta = \\frac{11}{45} \\text{ rad} \\approx 14^\\circ 0\' 20\'\'',
      verification: 'Using $\\pi \\approx 3.14159$, $44 / 3.14159 = 14.0056^\\circ$. $0.0056 \\times 60 \\approx 0.336\' = 20.16\'\'$.',
      trap: 'The formula $s = r\\theta$ requires $\\theta$ to be in radians. Never insert degrees into $s = r\\theta$.'
    },
    {
      id: 'm1-ex-3',
      title: 'Circular Sector & Minor Segment Area',
      problem: 'In a circle of radius 12 cm, a chord of length 12 cm subtends a central angle $\\theta$. Find the area of the circular sector and the minor segment.',
      given: ['Radius $r = 12$ cm', 'Chord length $c = 12$ cm'],
      concept: 'Since chord equals radius, the triangle formed by the center and chord is equilateral, so $\\theta = 60^\\circ = \\frac{\\pi}{3}$ rad. Sector area $A_{\\text{sec}} = \\frac{1}{2}r^2\\theta$. Segment area $A_{\\text{seg}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Identify the central angle from triangle geometry:',
          math: 'OA = OB = AB = 12 \\implies \\theta = 60^\\circ = \\frac{\\pi}{3} \\text{ rad}'
        },
        {
          stepNumber: 2,
          explanation: 'Compute sector area:',
          math: 'A_{\\text{sec}} = \\frac{1}{2} (12)^2 \\left(\\frac{\\pi}{3}\\right) = 24\\pi \\text{ cm}^2 \\approx 75.40 \\text{ cm}^2'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the area of the equilateral triangle:',
          math: 'A_{\\Delta} = \\frac{1}{2}(12)^2 \\sin\\left(\\frac{\\pi}{3}\\right) = 72 \\left(\\frac{\\sqrt{3}}{2}\\right) = 36\\sqrt{3} \\text{ cm}^2 \\approx 62.35 \\text{ cm}^2'
        },
        {
          stepNumber: 4,
          explanation: 'Subtract triangle area from sector area to find segment area:',
          math: 'A_{\\text{seg}} = 24\\pi - 36\\sqrt{3} = 12(2\\pi - 3\\sqrt{3}) \\text{ cm}^2 \\approx 13.04 \\text{ cm}^2'
        }
      ],
      finalAnswer: 'A_{\\text{sec}} = 24\\pi \\text{ cm}^2, \quad A_{\\text{seg}} = 12(2\\pi - 3\\sqrt{3}) \\text{ cm}^2',
      verification: 'Segment area must be strictly positive and smaller than the sector area. $75.40 - 62.35 = 13.05$ cm$^2$. Consistent.',
      trap: 'Do not use $\\theta = 60$ in $A = \\frac{1}{2}r^2\\theta$; $\\theta$ must strictly be $\\frac{\\pi}{3}$.'
    },
    {
      id: 'm1-ex-4',
      title: 'Rotational Kinematics & Angular Velocity',
      problem: 'A water wheel of diameter 4 m rotates at 45 rpm. Calculate the angular velocity $\\omega$ in rad/s, the linear rim speed $v$, and the distance traveled by a point on the rim in 5 minutes.',
      given: ['Diameter $D = 4$ m $\\implies r = 2$ m', 'Rotational speed $N = 45$ rpm', 'Time $t = 5$ min = 300 s'],
      concept: '$\\omega = \\frac{2\\pi N}{60}$ rad/s, $v = r\\omega$, $s = v \\times t = r\\theta$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Compute angular velocity:',
          math: '\\omega = \\frac{2\\pi \\times 45}{60} = \\frac{3\\pi}{2} \\text{ rad/s} \\approx 4.712 \\text{ rad/s}'
        },
        {
          stepNumber: 2,
          explanation: 'Compute linear rim speed:',
          math: 'v = r\\omega = 2 \\times \\frac{3\\pi}{2} = 3\\pi \\text{ m/s} \\approx 9.425 \\text{ m/s}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute total distance in 300 seconds:',
          math: 's = v \\times t = 3\\pi \\times 300 = 900\\pi \\text{ m} \\approx 2827.43 \\text{ m}'
        }
      ],
      finalAnswer: '\\omega = \\frac{3\\pi}{2} \\text{ rad/s}, \quad v = 3\\pi \\text{ m/s}, \quad s = 900\\pi \\text{ m}',
      verification: '225 revolutions in 5 minutes $\\times$ circumference $4\\pi$ m $= 900\\pi$ m. Exact agreement.',
      trap: 'Diameter was given as 4 m, so radius $r = 2$ m. Using 4 m would double the speed and distance.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 01 • Angle Systems &amp; Circular Measurement
          </span>
          <span className="text-xs font-mono text-white/40">20 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Measurement of Angles and Unit Conversions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the geometry of angles: directed rays, sexagesimal degrees, circular radian measure, arc length, sector areas, and rotational kinematics.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Directed Angles and Rotational Sign Conventions</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In trigonometry, an angle is a dynamic quantity generated by the rotation of a ray about a fixed vertex from an initial position to a terminal position:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase font-mono">
              <RotateCw className="w-4 h-4 rotate-180" />
              <span>Positive Angles (<InlineMath math="\\theta > 0" />)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Formed when the terminal ray rotates in the <strong className="text-emerald-300">counter-clockwise</strong> direction. Standard positive orientation.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase font-mono">
              <RotateCw className="w-4 h-4" />
              <span>Negative Angles (<InlineMath math="\\theta < 0" />)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Formed when the terminal ray rotates in the <strong className="text-rose-300">clockwise</strong> direction. Used for negative trigonometric arguments.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Sexagesimal (Degree) vs. Circular (Radian) Systems</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Two primary measurement systems dominate pure and applied mathematics:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Sexagesimal System (Degrees)</span>
            <p className="text-xs text-white/70 leading-relaxed">
              One complete rotation is 360 equal parts called degrees (<InlineMath math="^\circ" />). Each degree has 60 minutes (<InlineMath math="60^\prime" />), each minute 60 seconds (<InlineMath math="60^{\prime\prime}" />):
            </p>
            <BlockMath math="1 \text{ rev} = 360^\circ, \quad 1^\circ = 60^\prime, \quad 1^\prime = 60^{\prime\prime}" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Circular System (Radians)</span>
            <p className="text-xs text-white/70 leading-relaxed">
              One radian is the angle subtended at the center of a circle by an arc whose length equals the radius:
            </p>
            <BlockMath math="\\theta = \\frac{\\text{Arc Length } s}{\\text{Radius } r} = 1 \\text{ radian}" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-cyan-500/10 border border-white/10 space-y-3">
          <h4 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
            The Fundamental Conversion Bridge
          </h4>
          <BlockMath math="2\\pi \\text{ radians} = 360^\\circ \\iff \\pi \\text{ radians} = 180^\\circ" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-2.5 rounded-lg bg-black/40 border border-amber-500/20 font-mono">
              <span className="text-amber-400 block font-bold mb-1">Degrees to Radians:</span>
              <InlineMath math="1^\\circ = \\frac{\\pi}{180} \\text{ rad} \\approx 0.017453 \\text{ rad}" />
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-cyan-500/20 font-mono">
              <span className="text-cyan-400 block font-bold mb-1">Radians to Degrees:</span>
              <InlineMath math="1 \text{ rad} = \frac{180^\circ}{\pi} \approx 57^\circ 17^\prime 45^{\prime\prime}" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Arc Length, Sector Area, and Circular Kinematics</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">Arc Length (<InlineMath math="s" />)</span>
            <BlockMath math="s = r\\theta" />
            <p className="text-[11px] text-white/50">Linear distance along curved perimeter (with <InlineMath math="\\theta" /> in radians).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">Sector Area (<InlineMath math="A" />)</span>
            <BlockMath math="A = \\frac{1}{2} r^2 \\theta = \\frac{1}{2} r s" />
            <p className="text-[11px] text-white/50">Enclosed region bounded by arc and two radii.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">Segment Area</span>
            <BlockMath math="A_{\\text{seg}} = \\frac{1}{2} r^2 (\\theta - \\sin\\theta)" />
            <p className="text-[11px] text-white/50">Region between circular arc and straight chord.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Angle Measurement &amp; Circular Geometry</h3>
        </div>
        <AngleMeasurementExplorer />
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
            <strong className="text-rose-300 block">Trap 1: Substituting Degrees in <InlineMath math="s = r\\theta" /></strong>
            <p className="text-white/60">
              <InlineMath math="s = r\\theta" /> is strictly valid only when <InlineMath math="\\theta" /> is in radians. If <InlineMath math="\\theta = 45^\\circ" />, never multiply <InlineMath math="r \\times 45" />; use <InlineMath math="r \\times \\frac{\\pi}{4}" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Base-60 Sexagesimal Errors</strong>
            <p className="text-white/60">
              <InlineMath math="30^\circ 30^\prime" /> is <InlineMath math="30.5^\circ" />, not <InlineMath math="30.3^\circ" />. Divide minutes by 60 and seconds by 3600.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 01 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Radian Bridge</span>
            <InlineMath math="\\pi \\text{ rad} = 180^\\circ" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Arc Length</span>
            <InlineMath math="s = r\\theta" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Sector Area</span>
            <InlineMath math="A = \\frac{1}{2}r^2\\theta" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Linear Speed</span>
            <InlineMath math="v = r\\omega" />
          </div>
        </div>
      </section>
    </div>
  );
}
