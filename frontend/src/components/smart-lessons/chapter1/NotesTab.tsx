import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { ConceptData } from './chapter1Data';

const EXTRA_MODULE_NOTES = [
  {
    moduleId: 6,
    badge: 'Module 06 • Error Analysis Notes',
    title: 'Measurement Errors & Error Propagation — Rapid Sheet',
    bullets: [
      'Accuracy = closeness to true value; Precision = resolution / repeatability (least count).',
      'Systematic errors shift consistently one way (+/−) and are NOT reduced by repeating trials; random errors shrink as 1/√N.',
      'Addition / Subtraction (Z = A ± B): maximum absolute error ALWAYS adds: ΔZ = ΔA + ΔB.',
      'Products, Quotients & Powers (X = Aᵖ B^q / C^r): %ΔX = p(%ΔA) + q(%ΔB) + r(%ΔC).',
      'Precision reporting: align the decimal places of (x̄ ± Δx), e.g. ρ = (3.07 ± 0.18) g/cm³.',
    ],
  },
  {
    moduleId: 7,
    badge: 'Module 07 • Measuring Instruments Notes',
    title: 'Vernier Callipers & Screw Gauge — Rapid Sheet',
    bullets: [
      'Vernier Least Count: LC = 1 MSD − 1 VSD. If N VSD = (N − k) MSD, LC = (k/N) × MSD.',
      'Observed Vernier Reading = MSR + (VSC × LC). True = Observed − (Signed Zero Error).',
      'Screw Gauge Least Count: LC = Pitch / N_CSD. Always verify 1 MSD size (e.g. 0.5 mm vs 1.0 mm) before computing LSR.',
      'Negative Zero Error on N-div drum (nth aligned above zero): ZE = −(N − n) × LC (e.g. 95th of 100 ⇒ −5 × LC).',
      'True Reading = Observed − (±Zero Error): positive ZE subtracts; negative ZE adds |ZE|.',
    ],
  },
];

export function NotesTab({ concept }: { concept?: ConceptData }) {
  const showExperimentalFirst = concept?.id === 6 || concept?.id === 7;
  const focusedCards = showExperimentalFirst
    ? EXTRA_MODULE_NOTES.filter((n) => n.moduleId === concept?.id).concat(
        EXTRA_MODULE_NOTES.filter((n) => n.moduleId !== concept?.id)
      )
    : EXTRA_MODULE_NOTES;

  const experimentalSummaryBlock = (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {focusedCards.map((note) => {
          const isActive = concept?.id === note.moduleId;
          return (
            <div
              key={note.moduleId}
              className={`p-4 sm:p-5 rounded-2xl border space-y-2.5 ${
                isActive
                  ? 'bg-[#0E1528] border-cyan-500/40 shadow-lg'
                  : 'bg-[#0A0F20] border-white/10'
              }`}
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {note.badge}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">{note.title}</h3>
              <ul className="list-disc pl-4 space-y-1 text-xs text-white/75 leading-relaxed">
                {note.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="w-full mx-auto animate-in fade-in duration-300 box-border space-y-4">
      {showExperimentalFirst && experimentalSummaryBlock}
      <RevisionNotesReader />
      {!showExperimentalFirst && experimentalSummaryBlock}
    </div>
  );
}
