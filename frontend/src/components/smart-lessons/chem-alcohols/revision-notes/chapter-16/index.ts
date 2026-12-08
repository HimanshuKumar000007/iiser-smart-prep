import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_CLASSIFICATION } from './topic-01-classification';
import { TOPIC_02_NOMENCLATURE } from './topic-02-nomenclature';
import { TOPIC_03_STRUCTURES } from './topic-03-structures';
import { TOPIC_04_ALCOHOLS_AND_PHENOLS } from './topic-04-alcohols-and-phenols';
import { TOPIC_05_COMMERCIAL_ALCOHOLS } from './topic-05-commercial-alcohols';
import { TOPIC_06_ETHERS } from './topic-06-ethers';
import { CHEM_CH16_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_CLASSIFICATION,
  TOPIC_02_NOMENCLATURE,
  TOPIC_03_STRUCTURES,
  TOPIC_04_ALCOHOLS_AND_PHENOLS,
  TOPIC_05_COMMERCIAL_ALCOHOLS,
  TOPIC_06_ETHERS,
  CHEM_CH16_MASTER_REVISION,
};

export const CHEM_CH16_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_alcohol',
  chapterNumber: 16,
  chapterTitle: 'Alcohols, Phenols and Ethers',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering alcohol/phenol/ether classification, IUPAC & common dihydric benzenediols (catechol, resorcinol, quinol), functional-group sp³ angles (108.9° vs 111.7°) & 136 pm phenol bond shortening, hydroboration–oxidation syn anti-Markovnikov synthesis, Grignard carbonyl routes, industrial cumene process, o/p-nitrophenol H-bonding, pKa acidity trends, Lucas/dehydration/Cu 573 K switches, phenol bromination, Kolbe & Reimer–Tiemann (:CCl₂), methanol syngas & ethanol fermentation, Williamson pair rules, hot HI cleavage selectivity (SN2 vs SN1 vs Anisole), and Anisole EAS.',
  topics: [
    TOPIC_01_CLASSIFICATION,
    TOPIC_02_NOMENCLATURE,
    TOPIC_03_STRUCTURES,
    TOPIC_04_ALCOHOLS_AND_PHENOLS,
    TOPIC_05_COMMERCIAL_ALCOHOLS,
    TOPIC_06_ETHERS,
  ],
  masterRevision: CHEM_CH16_MASTER_REVISION,
};
