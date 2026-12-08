import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH4_REVISION_DATA } from './revision-notes/chapter-04';
import {
  renderChapter4Diagram,
  renderChapter4Tool,
} from './revision-notes/chapter-04/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => {
  return (
    <UniversalChemRevisionEngine
      chapterData={CHEM_CH4_REVISION_DATA}
      storagePrefix="smartprep_chem_ch4_rev_v1"
      renderDiagram={renderChapter4Diagram}
      renderTool={renderChapter4Tool}
    />
  );
};
