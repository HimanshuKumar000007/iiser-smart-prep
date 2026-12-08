import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH18_REVISION_DATA } from './revision-notes/chapter-18';
import {
  renderChapter18Diagram,
  renderChapter18Tool,
} from './revision-notes/chapter-18/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH18_REVISION_DATA}
    storagePrefix="smartprep_chem_ch18_rev_v1"
    renderDiagram={renderChapter18Diagram}
    renderTool={renderChapter18Tool}
  />
);
