import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH17_REVISION_DATA } from './revision-notes/chapter-17';
import {
  renderChapter17Diagram,
  renderChapter17Tool,
} from './revision-notes/chapter-17/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH17_REVISION_DATA}
    storagePrefix="smartprep_chem_ch17_rev_v1"
    renderDiagram={renderChapter17Diagram}
    renderTool={renderChapter17Tool}
  />
);
