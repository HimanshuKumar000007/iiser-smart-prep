import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_PHYSICAL_PROPERTIES: ChemTopicData = {
  id: 'ch17-topic-03',
  number: 3,
  title: 'Physical Properties of Aldehydes and Ketones',
  shortTitle: 'Physical Properties (C=O)',
  priority: 'Medium',
  estimatedMinutes: 7,
  recommendedModulesLabel: '2 Modules (3.1–3.2)',
  syllabusCoverage: [
    'Boiling Point Comparison: Alkanes < Ethers < **Aldehydes $\\approx$ Ketones** < Alcohols ($370\\text{ K}$)',
    'Water Miscibility up to $4$ Carbons ($\\ce{C=O\\cdots H-OH}$ Acceptor H-Bonding) & Odor Shifts',
  ],
  overviewSummary:
    'Places aldehydes and ketones accurately in the functional boiling-point hierarchy and explains lower-member water miscibility.',
  modules: [
    {
      id: 'mod-17-3-1',
      code: '3.1',
      title: 'Boiling Point Ladder: Dipole–Dipole Attraction vs Lack of Self H-Bonding',
      shortTitle: 'Carbonyl Boiling Trends',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Aldehydes and ketones possess **higher boiling points than hydrocarbons and ethers of comparable molecular weight** because strong $\\ce{>C^+-O-}$ dipole–dipole interactions hold neighbouring molecules tightly together. Yet their boiling points remain **distinctly LOWER than corresponding alcohols** because carbonyls carry no $\\ce{O-H}$ bond and cannot form intermolecular hydrogen bonds with themselves! Exact NCERT benchmark ($M \\approx 58–60$): *n*-butane ($273\\text{ K}$) $<$ methoxyethane ($281\\text{ K}$) $<$ propanal ($322\\text{ K}$) $<$ **propanone ($329\\text{ K}$)** $<$ **propan-1-ol ($370\\text{ K}$)**.',
      rapidSummary: [
        'Propanone (**$329\\text{ K}$**) sits slightly above propanal (**$322\\text{ K}$**) due to larger two-methyl $\\mu$, yet sits **$41\\text{ K}$ below H-bonded propan-1-ol**!',
      ],
    },
    {
      id: 'mod-17-3-2',
      code: '3.2',
      title: 'Water Miscibility via H-Bond Acceptance & Fragrance Shifts',
      shortTitle: 'Solubility & Odours',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Lower carbonyls up to **4 carbons** (methanal, ethanal, propanal, propanone) are **miscible cleanly with water in all proportions** because electronegative oxygen lone pairs form strong **hydrogen bonds with water hydrogens ($\\ce{R2C=O\\cdots H-OH}$)**. As the hydrophobic alkyl chain grows past $\\ce{C4}$, water solubility drops steeply leaving higher members soluble chiefly in organic solvents (benzene, ether, chloroform). Lower aldehydes carry pungent sharp odours fading smoothly into pleasant floral fragrances (benzaldehyde bitter-almond, vanillin, cinnamaldehyde).',
      rapidSummary: [
        'Methanal is a room-temp gas ($252\\text{ K}$ bp); **propanone** dissolves infinitely in BOTH water and organic solvents!',
      ],
    },
  ],
  masterSummary: [
    'Carbonyl boiling points sit cleanly between weakly polar ethers and strongly H-bonded alcohols of matched molar mass.',
    'Lower carbonyls (≤ 4 C) accept H-bonds from water freely, becoming miscible across all ratios.',
  ],
  revisionChecklist: [
    'Rank butane, methoxyethane, propanal, acetone, propan-1-ol, and ethanoic acid in increasing boiling point.',
  ],
};
