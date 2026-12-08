import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_THERMO_TERMS } from './topic-01-thermodynamic-terms';
import { TOPIC_02_MEASUREMENT_DU_DH } from './topic-02-measurement-du-dh';
import { TOPIC_03_CALORIMETRY } from './topic-03-calorimetry';
import { TOPIC_04_REACTION_ENTHALPY } from './topic-04-reaction-enthalpy';
import { TOPIC_05_ENTHALPY_TYPES } from './topic-05-enthalpy-types';
import { TOPIC_06_SPONTANEITY } from './topic-06-spontaneity';
import { TOPIC_07_GIBBS_EQUILIBRIUM } from './topic-07-gibbs-equilibrium';
import { CHEM_CH7_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_THERMO_TERMS,
  TOPIC_02_MEASUREMENT_DU_DH,
  TOPIC_03_CALORIMETRY,
  TOPIC_04_REACTION_ENTHALPY,
  TOPIC_05_ENTHALPY_TYPES,
  TOPIC_06_SPONTANEITY,
  TOPIC_07_GIBBS_EQUILIBRIUM,
  CHEM_CH7_MASTER_REVISION,
};

export const CHEM_CH7_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_thermo',
  chapterNumber: 7,
  chapterTitle: 'Chemical Thermodynamics',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering thermodynamic terms & IUPAC work signs, First Law & ΔH = ΔU + Δn_g RT, Bomb & Coffee-Cup calorimetry, standard reaction enthalpies & Kirchhoff’s law, Hess’s Law & specialized enthalpies (formation, combustion, bond, Born–Haber, solution & neutralization), Entropy, Second & Third Laws, and Gibbs energy quadrants with chemical equilibrium (ΔG° = −RT ln K).',
  topics: [
    TOPIC_01_THERMO_TERMS,
    TOPIC_02_MEASUREMENT_DU_DH,
    TOPIC_03_CALORIMETRY,
    TOPIC_04_REACTION_ENTHALPY,
    TOPIC_05_ENTHALPY_TYPES,
    TOPIC_06_SPONTANEITY,
    TOPIC_07_GIBBS_EQUILIBRIUM,
  ],
  masterRevision: CHEM_CH7_MASTER_REVISION,
};
