import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH13_REVISION_DATA } from './revision-notes/chapter-13';
import {
  renderChapter13Diagram,
  renderChapter13Tool,
} from './revision-notes/chapter-13/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH13_REVISION_DATA}
    storagePrefix="smartprep_chem_ch13_rev_v1"
    renderDiagram={renderChapter13Diagram}
    renderTool={renderChapter13Tool}
  />
);
