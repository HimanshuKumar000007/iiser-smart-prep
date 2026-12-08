import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH8_REVISION_DATA } from './revision-notes/chapter-08';
import {
  renderChapter8Diagram,
  renderChapter8Tool,
} from './revision-notes/chapter-08/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH8_REVISION_DATA}
    storagePrefix="smartprep_chem_ch8_rev_v1"
    renderDiagram={renderChapter8Diagram}
    renderTool={renderChapter8Tool}
  />
);
