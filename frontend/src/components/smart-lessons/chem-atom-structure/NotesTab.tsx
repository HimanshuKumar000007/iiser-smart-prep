import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH2_REVISION_DATA } from './revision-notes/chapter-02';
import {
  renderChapter2Diagram,
  renderChapter2Tool,
} from './revision-notes/chapter-02/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => {
  return (
    <UniversalChemRevisionEngine
      chapterData={CHEM_CH2_REVISION_DATA}
      storagePrefix="smartprep_chem_ch2_rev_v1"
      renderDiagram={renderChapter2Diagram}
      renderTool={renderChapter2Tool}
    />
  );
};
