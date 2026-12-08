import {
  RevisionPage,
  RevisionTopic,
  ChapterRevisionNotes,
  PHYSICS_CH1_REVISION_NOTES
} from '../../../data/revisionNotes/physicsChapter1Notes';
import { PHYSICS_CH2_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter2Notes';
import { PHYSICS_CH3_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter3Notes';
import { PHYSICS_CH4_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter4Notes';
import { PHYSICS_CH5_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter5Notes';
import { PHYSICS_CH6_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter6Notes';
import { PHYSICS_CH7_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter7Notes';
import { PHYSICS_CH8_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter8Notes';
import { PHYSICS_CH9_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter9Notes';
import { PHYSICS_CH10_REVISION_NOTES } from '../../../data/revisionNotes/physicsChapter10Notes';

export type { RevisionPage, RevisionTopic, ChapterRevisionNotes };
export {
  PHYSICS_CH1_REVISION_NOTES,
  PHYSICS_CH2_REVISION_NOTES,
  PHYSICS_CH3_REVISION_NOTES,
  PHYSICS_CH4_REVISION_NOTES,
  PHYSICS_CH5_REVISION_NOTES,
  PHYSICS_CH6_REVISION_NOTES,
  PHYSICS_CH7_REVISION_NOTES,
  PHYSICS_CH8_REVISION_NOTES,
  PHYSICS_CH9_REVISION_NOTES,
  PHYSICS_CH10_REVISION_NOTES
};

export type ReadingMode = 'continuous' | 'single';
export type FitMode = 'fit-width' | 'fit-page' | 'manual';

export interface ReadingProgressState {
  lastTopicId: string;
  lastPageByTopic: Record<string, number>;
  viewedPagesByTopic: Record<string, number[]>;
  completedTopics: string[];
  totalTimeSpentSeconds: number;
  lastReadTimestamp: string;
}
