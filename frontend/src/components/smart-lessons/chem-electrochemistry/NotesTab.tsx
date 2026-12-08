import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH11_REVISION_DATA } from './revision-notes/chapter-11';
import {
  renderChapter11Diagram,
  renderChapter11Tool,
} from './revision-notes/chapter-11/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH11_REVISION_DATA}
    storagePrefix="smartprep_chem_ch11_rev_v1"
    renderDiagram={renderChapter11Diagram}
    renderTool={renderChapter11Tool}
  />
);
