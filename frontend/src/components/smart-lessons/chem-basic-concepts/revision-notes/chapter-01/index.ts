import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_MATTER } from './matter-and-its-nature';
import { TOPIC_02_DALTON } from './daltons-atomic-theory';
import { TOPIC_03_LAWS } from './laws-of-chemical-combination';
import { TOPIC_04_MASSES } from './atomic-and-molecular-masses';
import { TOPIC_05_MOLE } from './mole-concept-and-molar-mass';
import { TOPIC_06_PERCENTAGE } from './percentage-composition';
import { TOPIC_07_FORMULAE } from './empirical-and-molecular-formulae';
import { TOPIC_08_EQUATIONS } from './chemical-equations';
import { TOPIC_09_STOICHIOMETRY } from './stoichiometry';
import { CHEM_CH1_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_MATTER,
  TOPIC_02_DALTON,
  TOPIC_03_LAWS,
  TOPIC_04_MASSES,
  TOPIC_05_MOLE,
  TOPIC_06_PERCENTAGE,
  TOPIC_07_FORMULAE,
  TOPIC_08_EQUATIONS,
  TOPIC_09_STOICHIOMETRY,
  CHEM_CH1_MASTER_REVISION,
};

export const CHEM_CH1_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_basic_concepts',
  chapterNumber: 1,
  chapterTitle: 'Some Basic Concepts of Chemistry',
  subject: 'Chemistry',
  description:
    'Complete code-based Revision Notes spanning particulate matter, Dalton atomic theory, combination laws, isotopic/formula masses, mole conversions, percentage composition, empirical/molecular formulae, equation balancing, and advanced IISER stoichiometry.',
  topics: [
    TOPIC_01_MATTER,
    TOPIC_02_DALTON,
    TOPIC_03_LAWS,
    TOPIC_04_MASSES,
    TOPIC_05_MOLE,
    TOPIC_06_PERCENTAGE,
    TOPIC_07_FORMULAE,
    TOPIC_08_EQUATIONS,
    TOPIC_09_STOICHIOMETRY,
  ],
  masterRevision: CHEM_CH1_MASTER_REVISION,
};
