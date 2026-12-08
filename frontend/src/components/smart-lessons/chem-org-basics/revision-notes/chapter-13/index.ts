import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_GENERAL_INTRO_TETRAVALENCE } from './topic-01-general-intro-tetravalence';
import { TOPIC_02_STRUCTURAL_REPRESENTATIONS } from './topic-02-structural-representations';
import { TOPIC_03_CLASSIFICATION_FUNCTIONAL_GROUPS } from './topic-03-classification-functional-groups';
import { TOPIC_04_IUPAC_NOMENCLATURE } from './topic-04-iupac-nomenclature';
import { TOPIC_05_ISOMERISM } from './topic-05-isomerism';
import { TOPIC_06_FISSION_REAGENTS_INTERMEDIATES } from './topic-06-fission-reagents-intermediates';
import { TOPIC_07_ELECTRONIC_EFFECTS_REACTIONS } from './topic-07-electronic-effects-reactions';
import { TOPIC_08_PURIFICATION_CHROMATOGRAPHY } from './topic-08-purification-chromatography';
import { TOPIC_09_QUALITATIVE_ANALYSIS } from './topic-09-qualitative-analysis';
import { TOPIC_10_QUANTITATIVE_ANALYSIS } from './topic-10-quantitative-analysis';
import { CHEM_CH13_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_GENERAL_INTRO_TETRAVALENCE,
  TOPIC_02_STRUCTURAL_REPRESENTATIONS,
  TOPIC_03_CLASSIFICATION_FUNCTIONAL_GROUPS,
  TOPIC_04_IUPAC_NOMENCLATURE,
  TOPIC_05_ISOMERISM,
  TOPIC_06_FISSION_REAGENTS_INTERMEDIATES,
  TOPIC_07_ELECTRONIC_EFFECTS_REACTIONS,
  TOPIC_08_PURIFICATION_CHROMATOGRAPHY,
  TOPIC_09_QUALITATIVE_ANALYSIS,
  TOPIC_10_QUANTITATIVE_ANALYSIS,
  CHEM_CH13_MASTER_REVISION,
};

export const CHEM_CH13_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_org_basics',
  chapterNumber: 13,
  chapterTitle: 'Organic Chemistry – Some Basic Principles and Techniques',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering Wöhler synthesis & carbon tetravalence, sp³/sp²/sp hybrid shapes, structural formulas & IHD/DBE, organic ring/functional classification & non-benzenoid aromaticity, IUPAC nomenclature & priority rules, structural & stereoisomerism (CIP E/Z, chirality, meso, conformations), bond fission & reactive intermediates, permanent/temporary electronic effects (I, E, R, H) & pKa/pKb trends, purification & chromatography Rf, Lassaigne qualitative analysis, and quantitative Liebig/Dumas/Kjeldahl/Carius analysis.',
  topics: [
    TOPIC_01_GENERAL_INTRO_TETRAVALENCE,
    TOPIC_02_STRUCTURAL_REPRESENTATIONS,
    TOPIC_03_CLASSIFICATION_FUNCTIONAL_GROUPS,
    TOPIC_04_IUPAC_NOMENCLATURE,
    TOPIC_05_ISOMERISM,
    TOPIC_06_FISSION_REAGENTS_INTERMEDIATES,
    TOPIC_07_ELECTRONIC_EFFECTS_REACTIONS,
    TOPIC_08_PURIFICATION_CHROMATOGRAPHY,
    TOPIC_09_QUALITATIVE_ANALYSIS,
    TOPIC_10_QUANTITATIVE_ANALYSIS,
  ],
  masterRevision: CHEM_CH13_MASTER_REVISION,
};
