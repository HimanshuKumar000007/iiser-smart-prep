import React from 'react';
import { MathCountingModuleMeta } from './mathCountingData';
import { ConceptNavigator } from './ConceptNavigator';

import { Module01DetailedRead } from './modules/module01-counting-principles/Module01DetailedRead';
import { Module02DetailedRead } from './modules/module02-factorials/Module02DetailedRead';
import { Module03DetailedRead } from './modules/module03-permutations/Module03DetailedRead';
import { Module04DetailedRead } from './modules/module04-restricted-permutations/Module04DetailedRead';
import { Module05DetailedRead } from './modules/module05-combinations/Module05DetailedRead';
import { Module06DetailedRead } from './modules/module06-connections/Module06DetailedRead';
import { Module07DetailedRead } from './modules/module07-binomial-theorem/Module07DetailedRead';
import { Module08DetailedRead } from './modules/module08-pascals-triangle/Module08DetailedRead';
import { Module09DetailedRead } from './modules/module09-general-term/Module09DetailedRead';
import { Module10DetailedRead } from './modules/module10-applications/Module10DetailedRead';

interface ReadTabProps {
  currentConceptIndex: number;
  concept: MathCountingModuleMeta;
  onSelectConcept: (index: number) => void;
  completedConcepts: boolean[];
  onToggleComplete: (index: number) => void;
}

export function ReadTab({
  currentConceptIndex,
  onSelectConcept,
  completedConcepts,
  onToggleComplete,
}: ReadTabProps) {
  const isCurrentCompleted = completedConcepts[currentConceptIndex];

  const handleNext = () => {
    if (currentConceptIndex < 9) {
      onSelectConcept(currentConceptIndex + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentConceptIndex > 0) {
      onSelectConcept(currentConceptIndex - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleToggle = () => {
    onToggleComplete(currentConceptIndex);
  };

  return (
    <div className="space-y-6">
      {/* Top Concept Navigator */}
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        completedConcepts={completedConcepts}
      />

      {/* Dynamic Module Component */}
      {currentConceptIndex === 0 && (
        <Module01DetailedRead
          onNext={handleNext}
          onPrev={undefined}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 1 && (
        <Module02DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 2 && (
        <Module03DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 3 && (
        <Module04DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 4 && (
        <Module05DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 5 && (
        <Module06DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 6 && (
        <Module07DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 7 && (
        <Module08DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 8 && (
        <Module09DetailedRead
          onNext={handleNext}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
      {currentConceptIndex === 9 && (
        <Module10DetailedRead
          onNext={undefined}
          onPrev={handlePrev}
          isCompleted={isCurrentCompleted}
          onToggleComplete={handleToggle}
        />
      )}
    </div>
  );
}
