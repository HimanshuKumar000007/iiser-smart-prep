import React from 'react';
import { MathTrigModuleMeta } from './mathTrigData';
import { ConceptNavigator } from './ConceptNavigator';
import { Module01DetailedRead } from './modules/module01-angles/Module01DetailedRead';
import { Module02DetailedRead } from './modules/module02-unit-circle/Module02DetailedRead';
import { Module03DetailedRead } from './modules/module03-signs-values/Module03DetailedRead';
import { Module04DetailedRead } from './modules/module04-identities/Module04DetailedRead';
import { Module05DetailedRead } from './modules/module05-compound-angles/Module05DetailedRead';
import { Module06DetailedRead } from './modules/module06-multiple-angles/Module06DetailedRead';
import { Module07DetailedRead } from './modules/module07-transformations/Module07DetailedRead';
import { Module08DetailedRead } from './modules/module08-trig-equations/Module08DetailedRead';
import { Module09DetailedRead } from './modules/module09-applications/Module09DetailedRead';
import { Module10DetailedRead } from './modules/module10-inverse-trig/Module10DetailedRead';
import { Module11DetailedRead } from './modules/module11-inverse-properties/Module11DetailedRead';
import { Module12DetailedRead } from './modules/module12-graphing/Module12DetailedRead';

interface ReadTabProps {
  currentConceptIndex: number;
  concept: MathTrigModuleMeta;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
  totalConcepts: number;
}

export function ReadTab({
  currentConceptIndex,
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: ReadTabProps) {
  const renderModuleContent = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01DetailedRead />;
      case 1:
        return <Module02DetailedRead />;
      case 2:
        return <Module03DetailedRead />;
      case 3:
        return <Module04DetailedRead />;
      case 4:
        return <Module05DetailedRead />;
      case 5:
        return <Module06DetailedRead />;
      case 6:
        return <Module07DetailedRead />;
      case 7:
        return <Module08DetailedRead />;
      case 8:
        return <Module09DetailedRead />;
      case 9:
        return <Module10DetailedRead />;
      case 10:
        return <Module11DetailedRead />;
      case 11:
        return <Module12DetailedRead />;
      default:
        return <Module01DetailedRead />;
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Concept Navigator */}
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        isCompleted={isCompleted}
        onSelectConcept={onSelectConcept}
        onToggleComplete={onToggleComplete}
      />

      {/* Active Module Detailed Read */}
      <div className="w-full">
        {renderModuleContent()}
      </div>

      {/* Bottom Concept Navigator */}
      <div className="pt-6 border-t border-white/10">
        <ConceptNavigator
          currentIndex={currentConceptIndex}
          isCompleted={isCompleted}
          onSelectConcept={onSelectConcept}
          onToggleComplete={onToggleComplete}
        />
      </div>
    </div>
  );
}
