import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_TYPES_SOLUTIONS } from './topic-01-types-solutions';
import { TOPIC_02_EXPRESSING_CONCENTRATION } from './topic-02-expressing-concentration';
import { TOPIC_03_SOLUBILITY } from './topic-03-solubility';
import { TOPIC_04_VAPOUR_PRESSURE } from './topic-04-vapour-pressure';
import { TOPIC_05_IDEAL_NONIDEAL } from './topic-05-ideal-nonideal';
import { TOPIC_06_COLLIGATIVE_PROPERTIES } from './topic-06-colligative-properties';
import { TOPIC_07_ABNORMAL_MOLAR_MASSES } from './topic-07-abnormal-molar-masses';
import { CHEM_CH10_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_TYPES_SOLUTIONS,
  TOPIC_02_EXPRESSING_CONCENTRATION,
  TOPIC_03_SOLUBILITY,
  TOPIC_04_VAPOUR_PRESSURE,
  TOPIC_05_IDEAL_NONIDEAL,
  TOPIC_06_COLLIGATIVE_PROPERTIES,
  TOPIC_07_ABNORMAL_MOLAR_MASSES,
  CHEM_CH10_MASTER_REVISION,
};

export const CHEM_CH10_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_solutions',
  chapterNumber: 10,
  chapterTitle: 'Solutions',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering all 9 binary solution types & dissolution thermodynamics, temperature-invariant concentration scales & density interconversions, solid/gas solubility & Henry’s law (scuba bends, anoxia), volatile Raoult/Dalton VLE curves & bubble/dew enrichment, ideal vs non-ideal mixing deviations & minimum/maximum-boiling azeotropes, all four colligative properties (exact RLVP, ΔT_b, ΔT_f, Π & reverse osmosis), and abnormal molar masses with van ’t Hoff dissociation/dimerization factors.',
  topics: [
    TOPIC_01_TYPES_SOLUTIONS,
    TOPIC_02_EXPRESSING_CONCENTRATION,
    TOPIC_03_SOLUBILITY,
    TOPIC_04_VAPOUR_PRESSURE,
    TOPIC_05_IDEAL_NONIDEAL,
    TOPIC_06_COLLIGATIVE_PROPERTIES,
    TOPIC_07_ABNORMAL_MOLAR_MASSES,
  ],
  masterRevision: CHEM_CH10_MASTER_REVISION,
};
