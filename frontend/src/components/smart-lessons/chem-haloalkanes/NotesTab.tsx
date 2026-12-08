import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH15_REVISION_DATA } from './revision-notes/chapter-15';
import {
  renderChapter15Diagram,
  renderChapter15Tool,
} from './revision-notes/chapter-15/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH15_REVISION_DATA}
    storagePrefix="smartprep_chem_ch15_rev_v1"
    renderDiagram={renderChapter15Diagram}
    renderTool={renderChapter15Tool}
  />
);
