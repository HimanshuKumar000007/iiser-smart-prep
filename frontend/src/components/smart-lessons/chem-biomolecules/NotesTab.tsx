import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH19_REVISION_DATA } from './revision-notes/chapter-19';
import {
  renderChapter19Diagram,
  renderChapter19Tool,
} from './revision-notes/chapter-19/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH19_REVISION_DATA}
    storagePrefix="smartprep_chem_ch19_rev_v1"
    renderDiagram={renderChapter19Diagram}
    renderTool={renderChapter19Tool}
  />
);
