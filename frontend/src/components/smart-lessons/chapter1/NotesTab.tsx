import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { ConceptData } from './chapter1Data';

export function NotesTab({ concept }: { concept?: ConceptData }) {
  return (
    <div className="w-full mx-auto animate-in fade-in duration-300 box-border">
      <RevisionNotesReader />
    </div>
  );
}
