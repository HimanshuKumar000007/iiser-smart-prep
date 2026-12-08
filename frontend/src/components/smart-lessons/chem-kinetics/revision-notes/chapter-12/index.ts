import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_RATE_OF_REACTION } from './topic-01-rate-of-reaction';
import { TOPIC_02_FACTORS_RATE_LAW } from './topic-02-factors-rate-law';
import { TOPIC_03_INTEGRATED_RATE_EQUATIONS } from './topic-03-integrated-rate-equations';
import { TOPIC_04_TEMPERATURE_ARRHENIUS_CATALYSIS } from './topic-04-temperature-arrhenius-catalysis';
import { TOPIC_05_COLLISION_THEORY } from './topic-05-collision-theory';
import { CHEM_CH12_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_RATE_OF_REACTION,
  TOPIC_02_FACTORS_RATE_LAW,
  TOPIC_03_INTEGRATED_RATE_EQUATIONS,
  TOPIC_04_TEMPERATURE_ARRHENIUS_CATALYSIS,
  TOPIC_05_COLLISION_THEORY,
  CHEM_CH12_MASTER_REVISION,
};

export const CHEM_CH12_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_kinetics',
  chapterNumber: 12,
  chapterTitle: 'Chemical Kinetics',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering average/instantaneous rates & stoichiometric normalization, rate law orders vs molecularity, rate-determining steps & initial-rates methods, zero/first/second/nth-order integrated rate equations, constant-volume gas pressure kinetics, pseudo-first-order & parallel pathways, Maxwell-Boltzmann tail shifts, Arrhenius plots, catalysis energy profiles, and steric collision theory.',
  topics: [
    TOPIC_01_RATE_OF_REACTION,
    TOPIC_02_FACTORS_RATE_LAW,
    TOPIC_03_INTEGRATED_RATE_EQUATIONS,
    TOPIC_04_TEMPERATURE_ARRHENIUS_CATALYSIS,
    TOPIC_05_COLLISION_THEORY,
  ],
  masterRevision: CHEM_CH12_MASTER_REVISION,
};
