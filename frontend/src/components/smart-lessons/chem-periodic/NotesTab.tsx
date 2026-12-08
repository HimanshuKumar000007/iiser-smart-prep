import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH3_REVISION_DATA } from './revision-notes/chapter-03';
import {
  renderChapter3Diagram,
  renderChapter3Tool,
} from './revision-notes/chapter-03/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => {
  return (
    <UniversalChemRevisionEngine
      chapterData={CHEM_CH3_REVISION_DATA}
      storagePrefix="smartprep_chem_ch3_rev_v1"
      renderDiagram={renderChapter3Diagram}
      renderTool={renderChapter3Tool}
    />
  );
};
