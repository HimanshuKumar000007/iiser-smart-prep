import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_GENESIS } from './genesis-of-periodic-classification';
import { TOPIC_02_MODERN_TABLE } from './modern-periodic-law-and-table';
import { TOPIC_03_CONFIG_TABLE } from './electronic-configurations-and-table';
import { TOPIC_04_BLOCKS } from './spdf-blocks-and-types';
import { TOPIC_05_PERIODIC_TRENDS } from './periodic-trends-in-properties';
import { CHEM_CH3_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_GENESIS,
  TOPIC_02_MODERN_TABLE,
  TOPIC_03_CONFIG_TABLE,
  TOPIC_04_BLOCKS,
  TOPIC_05_PERIODIC_TRENDS,
  CHEM_CH3_MASTER_REVISION,
};

export const CHEM_CH3_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_periodic',
  chapterNumber: 3,
  chapterTitle: 'Classification of Elements and Periodicity in Properties',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering periodic classification history, Moseley Modern Periodic Law, IUPAC Z>100 naming, configuration-to-position algorithms, s/p/d/f block chemistry, shielding/Z_eff, every size/IE/Δ_egH/EN anomaly, inert pair effect, diagonal relationships, and oxide acid-base reactivity.',
  topics: [
    TOPIC_01_GENESIS,
    TOPIC_02_MODERN_TABLE,
    TOPIC_03_CONFIG_TABLE,
    TOPIC_04_BLOCKS,
    TOPIC_05_PERIODIC_TRENDS,
  ],
  masterRevision: CHEM_CH3_MASTER_REVISION,
};
