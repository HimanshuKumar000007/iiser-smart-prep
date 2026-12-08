import React from 'react';
import { MathSetsModuleMeta } from './mathSetsData';
import { ConceptNavigator } from './ConceptNavigator';

// Import all 12 modules
import { Module01DetailedRead } from './modules/module01-representations/Module01DetailedRead';
import { Module02DetailedRead } from './modules/module02-subsets-intervals/Module02DetailedRead';
import { Module03DetailedRead } from './modules/module03-operations/Module03DetailedRead';
import { Module04DetailedRead } from './modules/module04-laws-venn/Module04DetailedRead';
import { Module05DetailedRead } from './modules/module05-cartesian-products/Module05DetailedRead';
import { Module06DetailedRead } from './modules/module06-relations/Module06DetailedRead';
import { Module07DetailedRead } from './modules/module07-equivalence/Module07DetailedRead';
import { Module08DetailedRead } from './modules/module08-functions/Module08DetailedRead';
import { Module09DetailedRead } from './modules/module09-composition-inverse/Module09DetailedRead';
import { Module10DetailedRead } from './modules/module10-algebraic-operations/Module10DetailedRead';
import { Module11DetailedRead } from './modules/module11-special-functions/Module11DetailedRead';
import { Module12DetailedRead } from './modules/module12-graphical-representation/Module12DetailedRead';

interface ReadTabProps {
  currentConceptIndex: number;
  concept: MathSetsModuleMeta;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
  totalConcepts: number;
}

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  concept,
  isCompleted,
  onToggleComplete,
  onSelectConcept,
  totalConcepts,
}) => {
  const hasNext = currentConceptIndex < totalConcepts - 1;
  const hasPrev = currentConceptIndex > 0;

  const handleNext = () => {
    if (hasNext) onSelectConcept(currentConceptIndex + 1);
  };

  const handlePrev = () => {
    if (hasPrev) onSelectConcept(currentConceptIndex - 1);
  };

  const renderModuleContent = () => {
    switch (currentConceptIndex) {
      case 0:
        return (
          <Module01DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 1:
        return (
          <Module02DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 2:
        return (
          <Module03DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 3:
        return (
          <Module04DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 4:
        return (
          <Module05DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 5:
        return (
          <Module06DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 6:
        return (
          <Module07DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 7:
        return (
          <Module08DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 8:
        return (
          <Module09DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 9:
        return (
          <Module10DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 10:
        return (
          <Module11DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onNextConcept={handleNext}
            onPrevConcept={handlePrev}
            hasNextConcept={hasNext}
            hasPrevConcept={hasPrev}
          />
        );
      case 11:
        return (
          <Module12DetailedRead
            isCompleted={isCompleted}
            onToggleComplete={onToggleComplete}
            onPrevConcept={handlePrev}
            hasPrevConcept={hasPrev}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      {/* Top Concept Navigator */}
      <ConceptNavigator
        currentConceptIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        totalConcepts={totalConcepts}
      />

      {/* Module Content */}
      <div className="w-full">
        {renderModuleContent()}
      </div>
    </div>
  );
};
