import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_ELECTROCHEMICAL_CELLS } from './topic-01-electrochemical-cells';
import { TOPIC_02_GALVANIC_CELLS } from './topic-02-galvanic-cells';
import { TOPIC_03_NERNST_EQUATION } from './topic-03-nernst-equation';
import { TOPIC_04_CONDUCTANCE_SOLUTIONS } from './topic-04-conductance-solutions';
import { TOPIC_05_ELECTROLYTIC_CELLS_ELECTROLYSIS } from './topic-05-electrolytic-cells-electrolysis';
import { TOPIC_06_BATTERIES } from './topic-06-batteries';
import { TOPIC_07_FUEL_CELLS } from './topic-07-fuel-cells';
import { TOPIC_08_CORROSION } from './topic-08-corrosion';
import { CHEM_CH11_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_ELECTROCHEMICAL_CELLS,
  TOPIC_02_GALVANIC_CELLS,
  TOPIC_03_NERNST_EQUATION,
  TOPIC_04_CONDUCTANCE_SOLUTIONS,
  TOPIC_05_ELECTROLYTIC_CELLS_ELECTROLYSIS,
  TOPIC_06_BATTERIES,
  TOPIC_07_FUEL_CELLS,
  TOPIC_08_CORROSION,
  CHEM_CH11_MASTER_REVISION,
};

export const CHEM_CH11_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_electrochemistry',
  chapterNumber: 11,
  chapterTitle: 'Electrochemistry',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering galvanic vs electrolytic cells & external opposing voltage regimes, LOAN Daniell cells, SHE & intensive E° vs Gibbs Latimer additivity, Nernst equation (0.0591/n), concentration cells & equilibrium K, conductance, AC bridges, SI/cgs Λ_m conversions & Kohlrausch’s Law (α, K_a, K_sp), electrolytic product predictions & Faraday’s laws, primary/secondary batteries, H₂–O₂ fuel cells, and electrochemical corrosion + sacrificial Zn vs scratched Sn protection.',
  topics: [
    TOPIC_01_ELECTROCHEMICAL_CELLS,
    TOPIC_02_GALVANIC_CELLS,
    TOPIC_03_NERNST_EQUATION,
    TOPIC_04_CONDUCTANCE_SOLUTIONS,
    TOPIC_05_ELECTROLYTIC_CELLS_ELECTROLYSIS,
    TOPIC_06_BATTERIES,
    TOPIC_07_FUEL_CELLS,
    TOPIC_08_CORROSION,
  ],
  masterRevision: CHEM_CH11_MASTER_REVISION,
};
