import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_CARBOHYDRATES } from './topic-01-carbohydrates';
import { TOPIC_02_PROTEINS } from './topic-02-proteins';
import { TOPIC_03_ENZYMES } from './topic-03-enzymes';
import { TOPIC_04_VITAMINS } from './topic-04-vitamins';
import { TOPIC_05_NUCLEIC_ACIDS } from './topic-05-nucleic-acids';
import { TOPIC_06_HORMONES } from './topic-06-hormones';
import { CHEM_CH19_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_CARBOHYDRATES,
  TOPIC_02_PROTEINS,
  TOPIC_03_ENZYMES,
  TOPIC_04_VITAMINS,
  TOPIC_05_NUCLEIC_ACIDS,
  TOPIC_06_HORMONES,
  CHEM_CH19_MASTER_REVISION,
};

export const CHEM_CH19_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_biomolecules',
  chapterNumber: 19,
  chapterTitle: 'Biomolecules',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering carbohydrate classification & reducing diagnostics, D-glucose open-chain proofs vs cyclic pyranose mutarotation (+52.5°), fructose furanose enediol reducing mechanism, sucrose invert sugar (−20°), starch/glycogen/cellulose architectures, L-α-amino acids (glycine achiral exception), zwitterions & quantitative pI, planar peptides & protein 1°–4° denaturation invariance, enzyme Ea reduction (6.22 → 2.15 kJ mol⁻¹), vitamin solubility & B12 Cobalt liver-storage exception, DNA/RNA nucleotides, Chargaff double-helix H-bonds, fingerprinting, and steroid/peptide/amine endocrine hormones.',
  topics: [
    TOPIC_01_CARBOHYDRATES,
    TOPIC_02_PROTEINS,
    TOPIC_03_ENZYMES,
    TOPIC_04_VITAMINS,
    TOPIC_05_NUCLEIC_ACIDS,
    TOPIC_06_HORMONES,
  ],
  masterRevision: CHEM_CH19_MASTER_REVISION,
};
