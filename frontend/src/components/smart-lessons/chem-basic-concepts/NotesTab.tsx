import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH1_REVISION_DATA } from './revision-notes/chapter-01';
import {
  renderChapter1Diagram,
  renderChapter1Tool,
} from './revision-notes/chapter-01/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => {
  return (
    <UniversalChemRevisionEngine
      chapterData={CHEM_CH1_REVISION_DATA}
      storagePrefix="smartprep_chem_ch1_rev_v1"
      renderDiagram={renderChapter1Diagram}
      renderTool={renderChapter1Tool}
    />
  );
};
