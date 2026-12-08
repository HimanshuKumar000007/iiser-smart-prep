import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_WERNER } from './topic-01-werner-theory';
import { TOPIC_02_TERMS } from './topic-02-important-terms';
import { TOPIC_03_NOMENCLATURE } from './topic-03-nomenclature';
import { TOPIC_04_ISOMERISM } from './topic-04-isomerism';
import { TOPIC_05_BONDING_VBT_CFT } from './topic-05-bonding-vbt-cft';
import { TOPIC_06_METAL_CARBONYLS } from './topic-06-metal-carbonyls';
import { TOPIC_07_APPLICATIONS } from './topic-07-applications';
import { CHEM_CH6_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_WERNER,
  TOPIC_02_TERMS,
  TOPIC_03_NOMENCLATURE,
  TOPIC_04_ISOMERISM,
  TOPIC_05_BONDING_VBT_CFT,
  TOPIC_06_METAL_CARBONYLS,
  TOPIC_07_APPLICATIONS,
  CHEM_CH6_MASTER_REVISION,
};

export const CHEM_CH6_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_coord',
  chapterNumber: 6,
  chapterTitle: 'Coordination Compounds',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering Werner’s theory & electrolyte proofs, ligand denticity/chelation/ambidenticity & CN solvers, IUPAC 2005 nomenclature, structural/geometrical/optical isomerism counting, VBT & Crystal Field Theory (Δₒ, Δₜ, CFSE, Jahn–Teller, colour & βₙ), metal carbonyl synergic bonding & 18e⁻ EAN, plus analytical, metallurgical, clinical, and bio-inorganic applications.',
  topics: [
    TOPIC_01_WERNER,
    TOPIC_02_TERMS,
    TOPIC_03_NOMENCLATURE,
    TOPIC_04_ISOMERISM,
    TOPIC_05_BONDING_VBT_CFT,
    TOPIC_06_METAL_CARBONYLS,
    TOPIC_07_APPLICATIONS,
  ],
  masterRevision: CHEM_CH6_MASTER_REVISION,
};
