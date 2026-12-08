import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_POLYHALOGEN_COMPOUNDS: ChemTopicData = {
  id: 'ch15-topic-08',
  number: 8,
  title: 'Polyhalogen Compounds: Dichloromethane, Chloroform, Iodoform, CCl₄, Freons & DDT',
  shortTitle: 'Polyhalogens & DDT',
  priority: 'High',
  estimatedMinutes: 14,
  recommendedModulesLabel: '4 Modules (8.1–8.4)',
  syllabusCoverage: [
    'Dichloromethane ($\\ce{CH2Cl2}$) Industrial Paint-Stripper Uses & CNS Toxicity',
    'Chloroform ($\\ce{CHCl3}$): Photo-Oxidation to **Toxic Phosgene ($\\ce{COCl2}$)**, Dark Amber Bottles & $1\\%$ Ethanol Stabiliser',
    'Iodoform ($\\ce{CHI3}$) Antiseptic Free-$\\ce{I2}$ Mechanism & Carbon Tetrachloride ($\\ce{CCl4}$) Pyrolysis / Ozone Risk',
    'Freon-12 ($\\ce{CCl2F2}$) Swarts Synthesis, Catalytic $\\ce{Cl^.}$ $\\ce{O3}$ Destruction, and **$p,p\\prime$-DDT** Preparation & Biomagnification',
  ],
  overviewSummary:
    'Covers every high-yield NCERT polyhalogen compound: chloroform phosgene storage chemistry, iodoform antiseptic iodine release, CCl4 steam-to-phosgene hazard, Freon-12 ozone chain destruction, and p,p′-DDT structure and environmental persistence.',
  modules: [
    {
      id: 'mod-15-8-1',
      code: '8.1',
      title: 'Dichloromethane ($\\ce{CH2Cl2}$) & Chloroform ($\\ce{CHCl3}$) Phosgene Hazard',
      shortTitle: 'CH2Cl2 & Chloroform',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Dichloromethane (methylene chloride, $\\ce{CH2Cl2}$)** serves widely as paint remover, aerosol propellant, and pharmaceutical extraction solvent, but harms human **central nervous system** (hearing/vision impairment at moderate exposure) and causes intense skin burning. **Chloroform ($\\ce{CHCl3}$)** was historically used as an anaesthetic (now replaced by safer ethers), because air and **sunlight oxidise it slowly into deadly carbonyl chloride (phosgene, $\\ce{COCl2}$)**! Therefore lab chloroform is stored in **dark amber/brown bottles filled right up to the brim** (excluding air & UV) with **$\\sim 1\\%$ ethanol** added to convert trace phosgene into harmless **diethyl carbonate**.',
      chemicalEquations: [
        {
          id: 'eq-15-8-1',
          title: 'Light-Induced Phosgene Oxidation & Ethanol Scavenging',
          ce: '2CHCl3 + O2 ->[\\text{light}] 2COCl2 + 2HCl; \\qquad COCl2 + 2C2H5OH -> (C2H5O)2C=O + 2HCl',
        },
      ],
      traps: [
        {
          id: 'trap-15-8-1',
          trap: 'Thinking ethanol stops chloroform oxidation physically by floating on top.',
          correction: 'Amber glass/brim filling stops oxidation; **ethanol acts as a chemical scavenger** reacting with formed $\\ce{COCl2}$ to give inert **diethyl carbonate**!',
        },
      ],
      rapidSummary: [
        'Chloroform storage triad: **Dark glass + Brim-full (no air headspace) + $1\\%$ $\\ce{EtOH}$** traps lethal **$\\ce{COCl2}$ (phosgene)**!',
      ],
    },
    {
      id: 'mod-15-8-2',
      code: '8.2',
      title: 'Triiodomethane (Iodoform, $\\ce{CHI3}$) & Tetrachloromethane ($\\ce{CCl4}$)',
      shortTitle: 'Iodoform & CCl4',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Iodoform ($\\ce{CHI3}$)** is a yellow crystalline solid historically applied as an antiseptic dressing; importantly, its **antiseptic action stems NOT from intact $\\ce{CHI3}$ itself, but from free molecular iodine ($\\ce{I2}$) slowly liberated on wound contact**! **Carbon tetrachloride ($\\ce{CCl4}$)** (non-polar tetrahedral zero-dipole solvent, fire-extinguisher vapour Pyrene) poses severe liver cancer & ozone risks—and when **$\\ce{CCl4}$ hits steam/red-hot surfaces at high temperature, it hydrolyses/oxidises into deadly phosgene ($\\ce{COCl2}$)**!',
      chemicalEquations: [
        {
          id: 'eq-15-8-2',
          title: 'High-Temperature Steam Conversion of CCl4 to Phosgene',
          ce: 'CCl4 + H2O ->[\\text{high T / 773 K}] COCl2 + 2HCl',
          note: 'Explains why Pyrene (CCl4) fire extinguishers must NEVER be sprayed in closed rooms onto glowing electrical metals!',
        },
      ],
      rapidSummary: [
        '**Iodoform** heals by liberating **free $\\ce{I2}$** (odor limits clinical use today); **$\\ce{CCl4 + H2O}$** on hot surfaces generates toxic **phosgene**!',
      ],
    },
    {
      id: 'mod-15-8-3',
      code: '8.3',
      title: 'Freons (CFCs, $\\ce{CCl2F2}$): Swarts Preparation & Stratospheric Ozone Chain Loss',
      shortTitle: 'Freons & Ozone Cycle',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chlorofluorocarbon refrigerants of methane/ethane are **Freons**—notably **Freon-12 ($\\ce{CCl2F2}$, dichlorodifluoromethane)** manufactured industrially from $\\ce{CCl4}$ via **Swarts reaction** ($\\ce{3 CCl4 + 2 SbF3 ->[\\text{SbCl5}] 3 CCl2F2 + 2 SbCl3}$). Non-toxic and non-corrosive at ground level, Freons drift unchanged into the **stratosphere**, where short-wave UV ($<250\\text{ nm}$) cleaves a weak $\\ce{C-Cl}$ link creating **chlorine radicals ($\\ce{Cl^.}$)** that catalytically destroy thousands of **ozone ($\\ce{O3}$)** molecules!',
      diagrams: ['hx-polyhalogens-phosgene-ozone-ddt'],
      diagramCaptions: {
        'hx-polyhalogens-phosgene-ozone-ddt': 'Chloroform phosgene safeguard, Freon-12 catalytic Cl• ozone depletion cycle, and chloral + PhCl condensation to p,p′-DDT.',
      },
      interactiveTool: 'polyhalogen-hazards-lab',
      chemicalEquations: [
        {
          id: 'eq-15-8-3',
          title: 'Freon-12 Swarts Route & Stratospheric Catalytic O3 Cycle',
          ce: 'CCl2F2 ->[h\\nu] .CF2Cl + .Cl; \\qquad .Cl + O3 -> ClO. + O2; \\qquad ClO. + O -> .Cl + O2',
          note: 'Net catalytic reaction: O3 + O -> 2 O2 with .Cl regenerated in every cycle!',
        },
      ],
      rapidSummary: [
        'One UV-released **$\\ce{Cl^.}$ radical** destroys $>10^5$ $\\ce{O3}$ molecules via $\\ce{ClO^.}$ intermediate before terminating!',
      ],
    },
    {
      id: 'mod-15-8-4',
      code: '8.4',
      title: '$p,p\\prime$-DDT: Synthesis, Structure & Persistent Lipid Biomagnification',
      shortTitle: 'p,p′-DDT & Biomagnification',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Discovered as a potent contact insecticide (Paul Müller, 1939; Nobel Prize), **DDT (dichlorodiphenyltrichloroethane)** is synthesised in one pot by condensing **1 equiv. chloral ($\\ce{Cl3C-CHO}$) with 2 equiv. chlorobenzene** in concentrated **$\\ce{H2SO4}$**, affording **$p,p\\prime$-DDT [2,2-bis(4-chlorophenyl)-1,1,1-trichloroethane]**! Because insects/animals lack enzymes to break its aryl $\\ce{C-Cl}$ links and it is **highly fat-soluble**, DDT resists rapid metabolism, accumulates in adipose tissues, and **biomagnifies** up food chains (eggshell thinning in raptors), causing worldwide agricultural bans.',
      chemicalEquations: [
        {
          id: 'eq-15-8-4',
          title: 'Industrial Condensation Synthesis of p,p′-DDT',
          ce: 'Cl3C-CHO + 2 C6H5Cl ->[\\text{conc. H2SO4}] Cl3C-CH(p\\text{-}C6H4Cl)2 + H2O',
        },
      ],
      rapidSummary: [
        'IUPAC check: $p,p\\prime$-DDT = **2,2-bis(4-chlorophenyl)-1,1,1-trichloroethane** (**5 Cl atoms total**; fat-soluble, non-biodegradable!).',
      ],
    },
  ],
  masterSummary: [
    'CHCl₃ + O₂/UV → COCl₂ (prevented by dark glass, brim-fill, 1% ethanol → diethyl carbonate); CCl₄ + steam at high T also yields COCl₂.',
    'Iodoform works via liberated I₂; Freon-12 (CCl₂F₂) releases UV Cl• radicals depleting O₃; DDT (chloral + 2 PhCl / H₂SO₄) biomagnifies in fatty tissues.',
  ],
  revisionChecklist: [
    'Write both the IUPAC name and exact chlorine atom count (5) of p,p′-DDT.',
    'Explain chemically why 1% ethanol neutralises trace phosgene in stored chloroform.',
  ],
};
