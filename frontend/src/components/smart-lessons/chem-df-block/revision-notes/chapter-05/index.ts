import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_POSITION } from './topic-01-position-periodic-table';
import { TOPIC_02_ELECTRONIC_CONFIG } from './topic-02-electronic-configurations';
import { TOPIC_03_GENERAL_PROPERTIES } from './topic-03-general-properties';
import { TOPIC_04_IMPORTANT_COMPOUNDS } from './topic-04-important-compounds';
import { TOPIC_05_LANTHANOIDS } from './topic-05-lanthanoids';
import { TOPIC_06_ACTINOIDS } from './topic-06-actinoids';
import { TOPIC_07_APPLICATIONS } from './topic-07-applications';
import { CHEM_CH5_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_POSITION,
  TOPIC_02_ELECTRONIC_CONFIG,
  TOPIC_03_GENERAL_PROPERTIES,
  TOPIC_04_IMPORTANT_COMPOUNDS,
  TOPIC_05_LANTHANOIDS,
  TOPIC_06_ACTINOIDS,
  TOPIC_07_APPLICATIONS,
  CHEM_CH5_MASTER_REVISION,
};

export const CHEM_CH5_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_df_block',
  chapterNumber: 5,
  chapterTitle: 'The d- & f-Block Elements',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering d/f periodic positioning & IUPAC transition rules, anomalous 3d/4d/5d configurations & 4s-first ionization, melting/atomization/radii/IE/E° trends, spin-only magnetism & LMCT colours, K₂Cr₂O₇ & KMnO₄ equilibria & equivalent stoichiometry, 4f Lanthanoids & contraction, 5f Actinoids & 4f vs 5f comparison, plus industrial catalysts, alloys, and bio/high-tech applications.',
  topics: [
    TOPIC_01_POSITION,
    TOPIC_02_ELECTRONIC_CONFIG,
    TOPIC_03_GENERAL_PROPERTIES,
    TOPIC_04_IMPORTANT_COMPOUNDS,
    TOPIC_05_LANTHANOIDS,
    TOPIC_06_ACTINOIDS,
    TOPIC_07_APPLICATIONS,
  ],
  masterRevision: CHEM_CH5_MASTER_REVISION,
};
