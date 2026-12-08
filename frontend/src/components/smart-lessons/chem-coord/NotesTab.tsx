import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH6_REVISION_DATA } from './revision-notes/chapter-06';
import {
  renderChapter6Diagram,
  renderChapter6Tool,
} from './revision-notes/chapter-06/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => {
  return (
    <UniversalChemRevisionEngine
      chapterData={CHEM_CH6_REVISION_DATA}
      storagePrefix="smartprep_chem_ch6_rev_v1"
      renderDiagram={renderChapter6Diagram}
      renderTool={renderChapter6Tool}
    />
  );
};
