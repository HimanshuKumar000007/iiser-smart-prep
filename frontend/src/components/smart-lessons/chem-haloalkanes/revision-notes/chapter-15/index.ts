import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_CLASSIFICATION } from './topic-01-classification';
import { TOPIC_02_NOMENCLATURE } from './topic-02-nomenclature';
import { TOPIC_03_CX_BOND } from './topic-03-cx-bond';
import { TOPIC_04_PREP_HALOALKANES } from './topic-04-prep-haloalkanes';
import { TOPIC_05_PREP_HALOARENES } from './topic-05-prep-haloarenes';
import { TOPIC_06_PHYSICAL_PROPERTIES } from './topic-06-physical-properties';
import { TOPIC_07_CHEMICAL_REACTIONS } from './topic-07-chemical-reactions';
import { TOPIC_08_POLYHALOGEN_COMPOUNDS } from './topic-08-polyhalogen-compounds';
import { CHEM_CH15_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_CLASSIFICATION,
  TOPIC_02_NOMENCLATURE,
  TOPIC_03_CX_BOND,
  TOPIC_04_PREP_HALOALKANES,
  TOPIC_05_PREP_HALOARENES,
  TOPIC_06_PHYSICAL_PROPERTIES,
  TOPIC_07_CHEMICAL_REACTIONS,
  TOPIC_08_POLYHALOGEN_COMPOUNDS,
  CHEM_CH15_MASTER_REVISION,
};

export const CHEM_CH15_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_haloalkanes',
  chapterNumber: 15,
  chapterTitle: 'Haloalkanes and Haloarenes',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering organohalide classification (sp³ alkyl/allylic/benzylic vs sp² vinylic/aryl & gem/vic dihalides), IUPAC vs common naming, C–X dipole anomaly (CH₃Cl > CH₃F) & Ph–Cl bond shortening, haloalkane/haloarene synthesis (Darzens SOCl₂, Finkelstein, Swarts, Sandmeyer, warm KI, Balz–Schiemann), boiling/density trends & para-dichlorobenzene 325 K crystal jump, SN1 vs SN2 kinetics, ambident KCN/AgCN & KNO₂/AgNO₂ switches, chirality & polarimetry, Zaitsev E2 eliminations, moisture-free Grignard & Fittig couplings, o/p-NO₂ SNAr activation, halogen −I/+R EAS directing, and CH₂Cl₂, CHCl₃ phosgene, CHI₃, CCl₄, Freon-12 & p,p′-DDT.',
  topics: [
    TOPIC_01_CLASSIFICATION,
    TOPIC_02_NOMENCLATURE,
    TOPIC_03_CX_BOND,
    TOPIC_04_PREP_HALOALKANES,
    TOPIC_05_PREP_HALOARENES,
    TOPIC_06_PHYSICAL_PROPERTIES,
    TOPIC_07_CHEMICAL_REACTIONS,
    TOPIC_08_POLYHALOGEN_COMPOUNDS,
  ],
  masterRevision: CHEM_CH15_MASTER_REVISION,
};
