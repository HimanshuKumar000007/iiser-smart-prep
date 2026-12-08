import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_CLASSICAL_REDOX } from './topic-01-classical-redox';
import { TOPIC_02_ELECTRON_TRANSFER } from './topic-02-electron-transfer';
import { TOPIC_03_OXIDATION_NUMBER } from './topic-03-oxidation-number';
import { TOPIC_04_TYPES_BALANCING_STOICH } from './topic-04-types-balancing-stoich';
import { TOPIC_05_ELECTRODE_PROCESSES } from './topic-05-electrode-processes';
import { CHEM_CH9_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_CLASSICAL_REDOX,
  TOPIC_02_ELECTRON_TRANSFER,
  TOPIC_03_OXIDATION_NUMBER,
  TOPIC_04_TYPES_BALANCING_STOICH,
  TOPIC_05_ELECTRODE_PROCESSES,
  CHEM_CH9_MASTER_REVISION,
};

export const CHEM_CH9_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_redox',
  chapterNumber: 9,
  chapterTitle: 'Redox Reactions',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering classical & electronic (OIL RIG) redox concepts, competitive metal activity series, oxidation-number priority rules & structural peroxide exceptions (CrO₅, H₂SO₅, S₄O₆²⁻, CaOCl₂), disproportionation & non-redox checks, acidic/basic ion–electron balancing, n-factor stoichiometry & iodometry, and Daniell galvanic cells / electrochemical series.',
  topics: [
    TOPIC_01_CLASSICAL_REDOX,
    TOPIC_02_ELECTRON_TRANSFER,
    TOPIC_03_OXIDATION_NUMBER,
    TOPIC_04_TYPES_BALANCING_STOICH,
    TOPIC_05_ELECTRODE_PROCESSES,
  ],
  masterRevision: CHEM_CH9_MASTER_REVISION,
};
