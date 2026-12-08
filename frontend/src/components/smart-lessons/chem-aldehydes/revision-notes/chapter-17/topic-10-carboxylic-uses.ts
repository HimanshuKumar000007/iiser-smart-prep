import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_10_CARBOXYLIC_USES: ChemTopicData = {
  id: 'ch17-topic-10',
  number: 10,
  title: 'Uses of Carboxylic Acids',
  shortTitle: 'Uses of Carboxylic Acids',
  priority: 'Medium',
  estimatedMinutes: 6,
  recommendedModulesLabel: '2 Modules (10.1–10.2)',
  syllabusCoverage: [
    'Methanoic Acid (Rubber Coagulation, Textile/Leather Dyeing), Ethanoic Acid (Vinegar & Solvent) & **Hexanedioic (Adipic) Acid in Nylon-6,6**',
    '**Sodium Benzoate** Food Preservative, Fruity Esters in Perfumery & Higher Fatty Acid Soaps',
  ],
  overviewSummary:
    'Highlights every NCERT industrial, polymer, food-preservation, and soap application of methanoic, ethanoic, adipic, benzoic, and fatty acids.',
  modules: [
    {
      id: 'mod-17-10-1',
      code: '10.1',
      title: 'Methanoic Acid, Ethanoic Acid (Vinegar) & Adipic Acid (Nylon-6,6 Polymer)',
      shortTitle: 'Formic, Acetic & Adipic',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Methanoic (formic) acid ($\\ce{HCOOH}$)** serves broadly in rubber, textile, dyeing, leather, and electroplating industries (and note it reduces **Tollens’ reagent** cleanly!). **Ethanoic (acetic) acid ($\\ce{CH3COOH}$)** acts as an essential industrial solvent and culinary **vinegar ($5–8\\%$ aqueous ethanoic acid)**. **Hexanedioic acid (Adipic acid)** copolymerises with hexamethylene diamine ($6\\text{ C} + 6\\text{ C}$) directly into synthetic polyamide fibre **Nylon-6,6**!',
      rapidSummary: [
        'Polymer link check: **Adipic acid (hexanedioic, $6\\text{ C}$) + Hexamethylenediamine ($6\\text{ C}$) $\\to$ Nylon-6,6**!',
      ],
    },
    {
      id: 'mod-17-10-2',
      code: '10.2',
      title: 'Sodium Benzoate Food Preservative, Esters & Higher Fatty Acid Soaps',
      shortTitle: 'Benzoates, Esters & Soaps',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Esters of benzoic acid** power fine perfumery fragrances while **Sodium benzoate ($\\ce{C6H5COONa}$)** is deployed globally as an antimicrobial **food preservative** in acidic beverages/pickles. Finally, sodium and potassium salts of **higher saturated/unsaturated fatty acids** ($\\ce{C12–C18}$, e.g. stearic, palmitic, oleic acids derived by triglyceride saponification) serve chemically as commercial **soaps and detergents**.',
      rapidSummary: [
        'Classic IAT factual checks: **Sodium benzoate = food preservative**; **Higher fatty acid Na/K salts = soaps**.',
      ],
    },
  ],
  masterSummary: [
    'Hexanedioic (adipic) acid builds Nylon-6,6; methanoic acid serves leather/rubber/textile industries; sodium benzoate preserves food.',
  ],
  revisionChecklist: [
    'Match methanoic acid, ethanoic acid, adipic acid, and sodium benzoate directly to their NCERT commercial roles.',
  ],
};
