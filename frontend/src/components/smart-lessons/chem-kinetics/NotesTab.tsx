import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH12_REVISION_DATA } from './revision-notes/chapter-12';
import {
  renderChapter12Diagram,
  renderChapter12Tool,
} from './revision-notes/chapter-12/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH12_REVISION_DATA}
    storagePrefix="smartprep_chem_ch12_rev_v1"
    renderDiagram={renderChapter12Diagram}
    renderTool={renderChapter12Tool}
  />
);
