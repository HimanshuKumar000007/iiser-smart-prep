import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_CARBONYL_STRUCTURE } from './topic-01-carbonyl-structure';
import { TOPIC_02_CARBONYL_PREPS } from './topic-02-carbonyl-preps';
import { TOPIC_03_PHYSICAL_PROPERTIES } from './topic-03-physical-properties';
import { TOPIC_04_CHEMICAL_REACTIONS } from './topic-04-chemical-reactions';
import { TOPIC_05_CARBONYL_USES } from './topic-05-carbonyl-uses';
import { TOPIC_06_CARBOXYL_STRUCTURE } from './topic-06-carboxyl-structure';
import { TOPIC_07_CARBOXYLIC_PREPS } from './topic-07-carboxylic-preps';
import { TOPIC_08_CARBOXYLIC_PHYSICAL } from './topic-08-carboxylic-physical';
import { TOPIC_09_CARBOXYLIC_REACTIONS } from './topic-09-carboxylic-reactions';
import { TOPIC_10_CARBOXYLIC_USES } from './topic-10-carboxylic-uses';
import { CHEM_CH17_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_CARBONYL_STRUCTURE,
  TOPIC_02_CARBONYL_PREPS,
  TOPIC_03_PHYSICAL_PROPERTIES,
  TOPIC_04_CHEMICAL_REACTIONS,
  TOPIC_05_CARBONYL_USES,
  TOPIC_06_CARBOXYL_STRUCTURE,
  TOPIC_07_CARBOXYLIC_PREPS,
  TOPIC_08_CARBOXYLIC_PHYSICAL,
  TOPIC_09_CARBOXYLIC_REACTIONS,
  TOPIC_10_CARBOXYLIC_USES,
  CHEM_CH17_MASTER_REVISION,
};

export const CHEM_CH17_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_aldehyde',
  chapterNumber: 17,
  chapterTitle: 'Aldehydes, Ketones and Carboxylic Acids',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering carbonyl sp² polarity, IUPAC & common benchmarks, selective aldehyde/ketone syntheses (Rosenmund, Stephen, DIBAL-H, Etard, Gattermann–Koch, R₂Cd), nucleophilic addition reactivity & optimal pH ~3.5 condensation, Clemmensen vs Wolff–Kishner switches, Tollens’/Fehling’s/iodoform tests, Aldol vs Cannizzaro, formalin/acetone uses, O-M-S-G-A dicarboxylic acids, vapour-phase cyclic carboxylic dimers, equivalent carboxylate resonance & substituent pKa orders, B2H6 chemoselectivity, soda-lime vs Kolbe decarboxylation, HVZ α-halogenation, and commercial carboxylic uses.',
  topics: [
    TOPIC_01_CARBONYL_STRUCTURE,
    TOPIC_02_CARBONYL_PREPS,
    TOPIC_03_PHYSICAL_PROPERTIES,
    TOPIC_04_CHEMICAL_REACTIONS,
    TOPIC_05_CARBONYL_USES,
    TOPIC_06_CARBOXYL_STRUCTURE,
    TOPIC_07_CARBOXYLIC_PREPS,
    TOPIC_08_CARBOXYLIC_PHYSICAL,
    TOPIC_09_CARBOXYLIC_REACTIONS,
    TOPIC_10_CARBOXYLIC_USES,
  ],
  masterRevision: CHEM_CH17_MASTER_REVISION,
};
