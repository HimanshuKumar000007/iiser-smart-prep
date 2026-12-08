import { ChemChapterData } from '../../../shared/chem-revision/types';
import { TOPIC_01_STRUCTURE } from './topic-01-structure';
import { TOPIC_02_CLASSIFICATION } from './topic-02-classification';
import { TOPIC_03_NOMENCLATURE } from './topic-03-nomenclature';
import { TOPIC_04_PREPARATIONS } from './topic-04-preparations';
import { TOPIC_05_PHYSICAL } from './topic-05-physical';
import { TOPIC_06_CHEMICAL_REACTIONS } from './topic-06-chemical-reactions';
import { TOPIC_07_DIAZONIUM_PREP } from './topic-07-diazonium-prep';
import { TOPIC_08_DIAZONIUM_PHYSICAL } from './topic-08-diazonium-physical';
import { TOPIC_09_DIAZONIUM_REACTIONS } from './topic-09-diazonium-reactions';
import { TOPIC_10_DIAZONIUM_IMPORTANCE } from './topic-10-diazonium-importance';
import { CHEM_CH18_MASTER_REVISION } from './master-revision';

export {
  TOPIC_01_STRUCTURE,
  TOPIC_02_CLASSIFICATION,
  TOPIC_03_NOMENCLATURE,
  TOPIC_04_PREPARATIONS,
  TOPIC_05_PHYSICAL,
  TOPIC_06_CHEMICAL_REACTIONS,
  TOPIC_07_DIAZONIUM_PREP,
  TOPIC_08_DIAZONIUM_PHYSICAL,
  TOPIC_09_DIAZONIUM_REACTIONS,
  TOPIC_10_DIAZONIUM_IMPORTANCE,
  CHEM_CH18_MASTER_REVISION,
};

export const CHEM_CH18_REVISION_DATA: ChemChapterData = {
  chapterId: 'chem_amines',
  chapterNumber: 18,
  chapterTitle: 'Organic Compounds Containing Nitrogen',
  subject: 'Chemistry',
  description:
    'Complete IISER IAT revision notes covering pyramidal sp³ amine structure (108°) & nitrogen inversion vs quaternary salts, 1°/2°/3° classification & IUPAC naming, Gabriel phthalimide vs Hoffmann bromamide (−1 C) & scrap Fe/HCl preparations, H-bond boiling orders & gas vs aqueous basicity crossovers (methyl 2°>1°>3° vs ethyl 2°>3°>1°), Carbylamine, HNO₂ & Hinsberg separations, aniline EAS traps (tribromination, 47% meta-nitration, acetanilide shielding, Friedel–Crafts salt, zwitterion), cold diazotisation, Sandmeyer/Gattermann/KI/Balz–Schiemann/H₃PO₂ replacements, alkaline phenol vs acidic aniline azo coupling, and multi-step aromatic synthesis (1,3,5-tribromobenzene & m-bromophenol).',
  topics: [
    TOPIC_01_STRUCTURE,
    TOPIC_02_CLASSIFICATION,
    TOPIC_03_NOMENCLATURE,
    TOPIC_04_PREPARATIONS,
    TOPIC_05_PHYSICAL,
    TOPIC_06_CHEMICAL_REACTIONS,
    TOPIC_07_DIAZONIUM_PREP,
    TOPIC_08_DIAZONIUM_PHYSICAL,
    TOPIC_09_DIAZONIUM_REACTIONS,
    TOPIC_10_DIAZONIUM_IMPORTANCE,
  ],
  masterRevision: CHEM_CH18_MASTER_REVISION,
};
