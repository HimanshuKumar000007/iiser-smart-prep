import React from 'react';
import { UniversalChemRevisionEngine } from '../shared/chem-revision/UniversalChemRevisionEngine';
import { CHEM_CH10_REVISION_DATA } from './revision-notes/chapter-10';
import {
  renderChapter10Diagram,
  renderChapter10Tool,
} from './revision-notes/chapter-10/visuals';

export const NotesTab: React.FC<{ onBackToRead?: () => void }> = () => (
  <UniversalChemRevisionEngine
    chapterData={CHEM_CH10_REVISION_DATA}
    storagePrefix="smartprep_chem_ch10_rev_v1"
    renderDiagram={renderChapter10Diagram}
    renderTool={renderChapter10Tool}
  />
);
