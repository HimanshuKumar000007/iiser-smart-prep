import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_CLASSIFICATION } from './topic-01-classification';
import { TOPIC_02_ALKANES } from './topic-02-alkanes';
import { TOPIC_03_ALKENES } from './topic-03-alkenes';
import { TOPIC_04_ALKYNES } from './topic-04-alkynes';
import { TOPIC_05_AROMATIC_HYDROCARBONS } from './topic-05-aromatic-hydrocarbons';
import { TOPIC_06_CARCINOGENICITY_TOXICITY } from './topic-06-carcinogenicity-toxicity';
import { CHEM_CH14_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_CLASSIFICATION,
  TOPIC_02_ALKANES,
  TOPIC_03_ALKENES,
  TOPIC_04_ALKYNES,
  TOPIC_05_AROMATIC_HYDROCARBONS,
  TOPIC_06_CARCINOGENICITY_TOXICITY,
  CHEM_CH14_MASTER_REVISION,
};

export const CHEM_CH14_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_hydrocarbons',
  chapterNumber: 14,
  chapterTitle: 'Hydrocarbons',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering hydrocarbon classification, alkane preparations (Wurtz, soda-lime, Kolbe) & halogenation selectivity, ethane/butane Newman conformations, stereoselective alkene synthesis (Lindlar vs Na/NH₃) & Zaitsev eliminations, Markovnikov vs Kharasch HBr peroxide reversal, reductive ozonolysis, terminal alkyne acidity & Kucherov hydration, Hückel (4n+2)π aromaticity & EAS directing traps, and PAH CYP450 epoxide carcinogenicity.',
  topics: [
    TOPIC_01_CLASSIFICATION,
    TOPIC_02_ALKANES,
    TOPIC_03_ALKENES,
    TOPIC_04_ALKYNES,
    TOPIC_05_AROMATIC_HYDROCARBONS,
    TOPIC_06_CARCINOGENICITY_TOXICITY,
  ],
  masterRevision: CHEM_CH14_MASTER_REVISION,
};
