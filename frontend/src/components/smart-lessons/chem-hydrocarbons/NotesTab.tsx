import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH14_REVISION_DATA } from './revision-notes/chapter-14';
import {
  renderChapter14Diagram,
  renderChapter14Tool,
} from './revision-notes/chapter-14/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH14_REVISION_DATA}
    storagePrefix="smartprep_chem_ch14_rev_v1"
    renderDiagram={renderChapter14Diagram}
    renderTool={renderChapter14Tool}
  />
);
