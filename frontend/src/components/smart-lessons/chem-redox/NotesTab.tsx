import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH9_REVISION_DATA } from './revision-notes/chapter-09';
import {
  renderChapter9Diagram,
  renderChapter9Tool,
} from './revision-notes/chapter-09/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH9_REVISION_DATA}
    storagePrefix="smartprep_chem_ch9_rev_v1"
    renderDiagram={renderChapter9Diagram}
    renderTool={renderChapter9Tool}
  />
);
