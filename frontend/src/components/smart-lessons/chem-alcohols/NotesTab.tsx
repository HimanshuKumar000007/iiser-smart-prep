import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH16_REVISION_DATA } from './revision-notes/chapter-16';
import {
  renderChapter16Diagram,
  renderChapter16Tool,
} from './revision-notes/chapter-16/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH16_REVISION_DATA}
    storagePrefix="smartprep_chem_ch16_rev_v1"
    renderDiagram={renderChapter16Diagram}
    renderTool={renderChapter16Tool}
  />
);
