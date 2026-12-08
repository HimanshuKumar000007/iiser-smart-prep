import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_PHYSICAL_DYNAMIC } from './topic-01-physical-dynamic';
import { TOPIC_02_LAW_HOMO_HETERO } from './topic-02-law-homo-hetero';
import { TOPIC_03_APPS_GIBBS_LECHATELIER } from './topic-03-apps-gibbs-lechatelier';
import { TOPIC_04_IONIC_ACIDS_BASES } from './topic-04-ionic-acids-bases';
import { TOPIC_05_IONIZATION_HYDROLYSIS } from './topic-05-ionization-hydrolysis';
import { TOPIC_06_BUFFERS_TITRATIONS } from './topic-06-buffers-titrations';
import { TOPIC_07_SOLUBILITY_KSP } from './topic-07-solubility-ksp';
import { CHEM_CH8_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_PHYSICAL_DYNAMIC,
  TOPIC_02_LAW_HOMO_HETERO,
  TOPIC_03_APPS_GIBBS_LECHATELIER,
  TOPIC_04_IONIC_ACIDS_BASES,
  TOPIC_05_IONIZATION_HYDROLYSIS,
  TOPIC_06_BUFFERS_TITRATIONS,
  TOPIC_07_SOLUBILITY_KSP,
  CHEM_CH8_MASTER_REVISION,
};

export const CHEM_CH8_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_eq',
  chapterNumber: 8,
  chapterTitle: 'Equilibrium',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering physical & dynamic chemical equilibria, Law of Mass Action (Kc, Kp, heterogeneous pure-solid unity, K algebra), ICE extent & Le Chatelier inert-gas traps, Gibbs–Van ’t Hoff equilibrium links, water autoionization Kw(T), Arrhenius/Brønsted/Lewis theories, Ostwald dilution & ultra-dilute charge balance, four-class salt hydrolysis, buffers & indicators, and solubility product Ksp with Qsp precipitation checks.',
  topics: [
    TOPIC_01_PHYSICAL_DYNAMIC,
    TOPIC_02_LAW_HOMO_HETERO,
    TOPIC_03_APPS_GIBBS_LECHATELIER,
    TOPIC_04_IONIC_ACIDS_BASES,
    TOPIC_05_IONIZATION_HYDROLYSIS,
    TOPIC_06_BUFFERS_TITRATIONS,
    TOPIC_07_SOLUBILITY_KSP,
  ],
  masterRevision: CHEM_CH8_MASTER_REVISION,
};
