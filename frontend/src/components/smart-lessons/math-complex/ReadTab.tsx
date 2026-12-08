import React from 'react';
import { MathComplexModuleMeta } from './mathComplexData';
import { ConceptNavigator } from './ConceptNavigator';
import { Module01DetailedRead } from './modules/module01-motivation/Module01DetailedRead';
import { Module02DetailedRead } from './modules/module02-argand-plane/Module02DetailedRead';
import { Module03DetailedRead } from './modules/module03-algebra/Module03DetailedRead';
import { Module04DetailedRead } from './modules/module04-modulus-conjugate/Module04DetailedRead';
import { Module05DetailedRead } from './modules/module05-polar-argument/Module05DetailedRead';
import { Module06DetailedRead } from './modules/module06-geometry/Module06DetailedRead';
import { Module07DetailedRead } from './modules/module07-fundamental-theorem/Module07DetailedRead';
import { Module08DetailedRead } from './modules/module08-quadratic-equations/Module08DetailedRead';
import { Module09DetailedRead } from './modules/module09-discriminant/Module09DetailedRead';
import { Module10DetailedRead } from './modules/module10-roots-coefficients/Module10DetailedRead';
import { Module11DetailedRead } from './modules/module11-linear-inequalities/Module11DetailedRead';
import { Module12DetailedRead } from './modules/module12-graphical-inequalities/Module12DetailedRead';

interface ReadTabProps {
  currentConceptIndex: number;
  concept: MathComplexModuleMeta;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
  totalConcepts: number;
}

export function ReadTab({
  currentConceptIndex,
  concept,
  isCompleted,
  onToggleComplete,
  onSelectConcept,
  totalConcepts,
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
        totalCount={totalConcepts}
        currentConcept={concept}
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
          totalCount={totalConcepts}
          currentConcept={concept}
          isCompleted={isCompleted}
          onSelectConcept={onSelectConcept}
          onToggleComplete={onToggleComplete}
        />
      </div>
    </div>
  );
}
