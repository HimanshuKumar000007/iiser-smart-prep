import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_SUBATOMIC } from './discovery-of-subatomic-particles';
import { TOPIC_02_ATOMIC_MODELS } from './atomic-models';
import { TOPIC_03_BOHR_DEVELOPMENTS } from './developments-leading-to-bohr-model';
import { TOPIC_04_BOHR_MODEL } from './bohr-model-of-hydrogen-atom';
import { TOPIC_05_TOWARDS_QUANTUM } from './towards-quantum-mechanical-model';
import { TOPIC_06_QUANTUM_MODEL } from './quantum-mechanical-model';
import { CHEM_CH2_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_SUBATOMIC,
  TOPIC_02_ATOMIC_MODELS,
  TOPIC_03_BOHR_DEVELOPMENTS,
  TOPIC_04_BOHR_MODEL,
  TOPIC_05_TOWARDS_QUANTUM,
  TOPIC_06_QUANTUM_MODEL,
  CHEM_CH2_MASTER_REVISION,
};

export const CHEM_CH2_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_atom_structure',
  chapterNumber: 2,
  chapterTitle: 'Structure of the Atom',
  subject: 'Chemistry',
  description:
    'Complete code-based Revision Notes spanning discovery of subatomic particles, classical atomic models, EM radiation, Planck & photoelectric effect, hydrogen spectra, Bohr’s model, de Broglie waves, Heisenberg uncertainty, quantum numbers, 2D/3D atomic orbitals, radial probability distributions, electronic configurations, and spin magnetism.',
  topics: [
    TOPIC_01_SUBATOMIC,
    TOPIC_02_ATOMIC_MODELS,
    TOPIC_03_BOHR_DEVELOPMENTS,
    TOPIC_04_BOHR_MODEL,
    TOPIC_05_TOWARDS_QUANTUM,
    TOPIC_06_QUANTUM_MODEL,
  ],
  masterRevision: CHEM_CH2_MASTER_REVISION,
};
