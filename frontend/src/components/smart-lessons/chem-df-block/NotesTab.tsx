import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH5_REVISION_DATA } from './revision-notes/chapter-05';
import {
  renderChapter5Diagram,
  renderChapter5Tool,
} from './revision-notes/chapter-05/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => {
  return (
    <UniversalChemRevisionEngine
      chapterData={CHEM_CH5_REVISION_DATA}
      storagePrefix="smartprep_chem_ch5_rev_v1"
      renderDiagram={renderChapter5Diagram}
      renderTool={renderChapter5Tool}
    />
  );
};
