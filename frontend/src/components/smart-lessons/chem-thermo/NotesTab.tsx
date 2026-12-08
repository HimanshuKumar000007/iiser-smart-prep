import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH7_REVISION_DATA } from './revision-notes/chapter-07';
import {
  renderChapter7Diagram,
  renderChapter7Tool,
} from './revision-notes/chapter-07/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH7_REVISION_DATA}
    storagePrefix="smartprep_chem_ch7_rev_v1"
    renderDiagram={renderChapter7Diagram}
    renderTool={renderChapter7Tool}
  />
);
