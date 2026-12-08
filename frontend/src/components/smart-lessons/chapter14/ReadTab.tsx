import { ConceptMeta } from './chapter14Data';
import { TransverseLongitudinalDetailedRead } from './module1-transverse-longitudinal/TransverseLongitudinalDetailedRead';
import { ProgressiveWaveDetailedRead } from './module2-progressive-wave/ProgressiveWaveDetailedRead';
import { WaveSpeedDetailedRead } from './module3-wave-speed/WaveSpeedDetailedRead';
import { SuperpositionDetailedRead } from './module4-superposition/SuperpositionDetailedRead';
import { WaveReflectionDetailedRead } from './module5-reflection/WaveReflectionDetailedRead';
import { BeatsDetailedRead } from './module6-beats/BeatsDetailedRead';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface ReadTabProps {
  concept: ConceptMeta;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ReadTab({
  concept,
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: ReadTabProps) {
  const renderModuleContent = () => {
    switch (concept.id) {
      case 'transverse-longitudinal':
        return <TransverseLongitudinalDetailedRead onNext={onNextConcept} />;
      case 'progressive-wave':
        return <ProgressiveWaveDetailedRead onNext={onNextConcept} />;
      case 'wave-speed':
        return <WaveSpeedDetailedRead onNext={onNextConcept} />;
      case 'superposition':
        return <SuperpositionDetailedRead onNext={onNextConcept} />;
      case 'reflection':
        return <WaveReflectionDetailedRead onNext={onNextConcept} />;
      case 'beats':
        return <BeatsDetailedRead onComplete={onToggleComplete} />;
      default:
        return <TransverseLongitudinalDetailedRead onNext={onNextConcept} />;
    }
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-300">
      {/* Module Content */}
      {renderModuleContent()}

      {/* Bottom Module Completion & Navigation Bar */}
      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-heading">
        <button
          onClick={onPrevConcept}
          disabled={!hasPrevConcept}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            hasPrevConcept
              ? 'bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10'
              : 'text-white/20 border border-transparent cursor-not-allowed opacity-30'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Module</span>
        </button>

        <button
          onClick={onToggleComplete}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-md ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              : 'bg-white/5 text-white/80 border border-white/10 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Check className={`w-4 h-4 ${isCompleted ? 'text-emerald-400 stroke-[3]' : 'text-white/40'}`} />
          <span>{isCompleted ? 'Module Completed ✓' : 'Mark Module Complete'}</span>
        </button>

        <button
          onClick={onNextConcept}
          disabled={!hasNextConcept}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            hasNextConcept
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-lg shadow-amber-950/40'
              : 'text-white/20 border border-transparent cursor-not-allowed opacity-30'
          }`}
        >
          <span>Next Module</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
