import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_KOSSEL_LEWIS } from './kossel-lewis-approach';
import { TOPIC_02_IONIC_FAJANS } from './ionic-and-fajans';
import { TOPIC_03_BOND_PARAMS_DIPOLE } from './bond-parameters-polarity';
import { TOPIC_04_VSEPR } from './vsepr-theory';
import { TOPIC_05_VBT } from './valence-bond-theory';
import { TOPIC_06_HYBRIDISATION } from './hybridisation';
import { TOPIC_07_MOT } from './molecular-orbital-theory';
import { TOPIC_08_HOMONUCLEAR } from './homonuclear-diatomics';
import { TOPIC_09_HYDROGEN_BONDING } from './hydrogen-bonding';
import { CHEM_CH4_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_KOSSEL_LEWIS,
  TOPIC_02_IONIC_FAJANS,
  TOPIC_03_BOND_PARAMS_DIPOLE,
  TOPIC_04_VSEPR,
  TOPIC_05_VBT,
  TOPIC_06_HYBRIDISATION,
  TOPIC_07_MOT,
  TOPIC_08_HOMONUCLEAR,
  TOPIC_09_HYDROGEN_BONDING,
  CHEM_CH4_MASTER_REVISION,
};

export const CHEM_CH4_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_bonding',
  chapterNumber: 4,
  chapterTitle: 'Chemical Bonding and Molecular Structure',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT topper revision notes covering Kössel–Lewis structures & resonance, Born–Haber lattice energetics & Fajans rules, bond parameters & vector dipoles, 3D VSEPR & Bent’s rule, VBT orbital overlap, hybridisation & self-ionization crystals, MOT s–p mixing crossover, homonuclear diatomics (B₂, C₂, N₂, O₂), and H-bonded networks.',
  topics: [
    TOPIC_01_KOSSEL_LEWIS,
    TOPIC_02_IONIC_FAJANS,
    TOPIC_03_BOND_PARAMS_DIPOLE,
    TOPIC_04_VSEPR,
    TOPIC_05_VBT,
    TOPIC_06_HYBRIDISATION,
    TOPIC_07_MOT,
    TOPIC_08_HOMONUCLEAR,
    TOPIC_09_HYDROGEN_BONDING,
  ],
  masterRevision: CHEM_CH4_MASTER_REVISION,
};
