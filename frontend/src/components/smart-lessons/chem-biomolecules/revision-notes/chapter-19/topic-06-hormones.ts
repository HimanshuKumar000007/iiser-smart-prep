import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_HORMONES: ChemTopicData = {
  id: 'ch19-topic-06',
  number: 6,
  title: 'Hormones: Endocrine Chemical Classes, Glucose Homeostasis & Gland Disorders',
  shortTitle: 'Hormones',
  priority: 'High',
  estimatedMinutes: 9,
  recommendedModulesLabel: '3 Modules (6.1 – 6.3)',
  syllabusCoverage: [
    'Hormones as Trace Intercellular Endocrine Messengers Secreted Directly into Blood',
    'Chemical Classification: Steroids, Polypeptides & Amino-Acid Derivatives',
    'Pancreatic Glucose Balance (Insulin vs Glucagon) & Adrenal Medulla Stress Axis (Adrenaline)',
    'Thyroid Iodine Thyroxine (Simple Goitre / Hypo- vs Hyperthyroidism), Adrenal Cortex (Addison’s) & Gonadal Steroids',
  ],
  overviewSummary:
    'Completes NCERT Biomolecules with trace endocrine chemical messengers: structural sorting into steroid, polypeptide, and amino-acid classes plus exact physiological roles and deficiency diseases (diabetes mellitus, goitre, Addison’s disease).',
  modules: [
    {
      id: 'mod-19-6-1',
      code: '6.1',
      title: 'Intercellular Messengers & Three Structural Classes of Hormones',
      shortTitle: 'Hormone Chemical Classes',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Hormones** are bio-molecules produced in ductless **endocrine glands** and poured **directly into the bloodstream**, transporting chemical signals across the body as **intercellular messengers** active in minute trace concentrations. Chemically, NCERT classifies hormones into three distinct structural groups: **(1) Steroids** (lipid-soluble cholesterol-derived hormones such as **estrogens/estradiol, progesterone, testosterone, and adrenal cortex corticoids**), **(2) Polypeptides** (**insulin, glucagon, pituitary hormones**, endorphins), and **(3) Amino-Acid Derivatives** (synthesised from tyrosine — specifically **epinephrine/adrenaline, norepinephrine, and thyroid thyroxine**).',
      diagrams: ['bio-hormones-endocrine-axes'],
      diagramCaptions: {
        'bio-hormones-endocrine-axes': 'Three hormone chemical classes (steroid, polypeptide, amino-acid derivative) paired with pancreas, thyroid & adrenal axes.',
      },
      interactiveTool: 'endocrine-hormone-class-lab',
      tables: [
        {
          title: 'NCERT Chemical Classification of Major Human Hormones',
          headers: ['Chemical Class', 'NCERT Representative Examples', 'Solubility / Key Structural Note'],
          rows: [
            { cells: ['**Steroids**', 'Estrogens (Estradiol), Androgens (Testosterone), Progesterone, Glucocorticoids, Mineralocorticoids', 'Fused tetracyclic cholesterol core; hydrophobic'] },
            { cells: ['**Polypeptides**', '**Insulin** ($51$ amino acids), **Glucagon**, Oxytocin, Vasopressin', 'Water-soluble folded peptide chains ($2$ chains + S–S in insulin)'] },
            { cells: ['**Amino-Acid Derivatives**', '**Epinephrine (Adrenaline)**, Norepinephrine, **Thyroxine ($T_4$)**', 'Modified from L-tyrosine; thyroxine carries **4 iodine atoms**!'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-6-1',
          trap: 'Classifying **insulin** as a steroid OR classifying **thyroxine / adrenaline** as polypeptides.',
          correction: '**Insulin and Glucagon are Polypeptide hormones**; **Adrenaline (Epinephrine) and Thyroxine** are **Amino-Acid Derivatives**; ONLY **cortisol/corticoids & sex hormones (testosterone, estradiol, progesterone)** are **Steroids**!',
        },
      ],
      rapidSummary: [
        '**Steroids** = Sex & adrenal cortex hormones; **Polypeptides** = Insulin, Glucagon.',
        '**Amino-Acid Derivatives** = **Thyroxine** (iodinated!) & **Epinephrine (Adrenaline)**.',
      ],
    },
    {
      id: 'mod-19-6-2',
      code: '6.2',
      title: 'Pancreatic Glucose Regulation (Insulin vs Glucagon) & Emergency Adrenaline',
      shortTitle: 'Insulin, Glucagon & Adrenaline',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two opposing **polypeptide hormones** secreted by pancreatic islets keep **blood glucose strictly within narrow limits**: **(1) Insulin** lowers blood glucose sharply by accelerating cellular uptake and hepatic glycogenesis (deficient insulin causes hyperglycaemia and urinary glucose excretion $\\implies$ **diabetes mellitus**); **(2) Glucagon** counter-balances insulin by elevating blood glucose levels when fasting drops glycaemia. During acute danger or physiological stress, the **adrenal medulla** releases the amino-acid derivative **epinephrine (adrenaline)**, which boosts heartbeat, blood pressure, and rapid glycogenolysis into glucose (**fight-or-flight emergency hormone**).',
      rapidSummary: [
        '**Insulin** ($\\downarrow$ blood glucose; deficit $\\to$ **diabetes mellitus**) antagonises **Glucagon** ($\\uparrow$ blood glucose).',
        '**Adrenaline (Epinephrine)** surges under stress to elevate pulse & blood glucose.',
      ],
    },
    {
      id: 'mod-19-6-3',
      code: '6.3',
      title: 'Thyroid Iodine Thyroxine ($T_4$), Adrenal Cortex Corticoids & Sex Steroids',
      shortTitle: 'Thyroxine, Corticoids & Sex Steroids',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Produced by the **thyroid gland**, **thyroxine** is an **iodinated derivative of tyrosine** regulating basal growth and energy metabolism: **low thyroxine (**hypothyroidism**)** produces lethargy, obesity, and compensatory thyroid enlargement when diet lacks iodine (**simple goitre** — prevented by adding iodide salt to table salt!), whereas **excess thyroxine (**hyperthyroidism**)** drives hyperactivity and weight loss. From the **adrenal cortex** come two **steroid** families: **glucocorticoids** (modulating carbohydrate metabolism and inflammation/stress) and **mineralocorticoids** (regulating $\\ce{Na+/H2O}$ kidney salt-water retention); adrenal cortex hypofunction triggers **Addison’s disease** (hypoglycaemia, extreme weakness, and heightened susceptibility to stress, fatal without hormone therapy). Finally, gonads produce **steroid sex hormones**: **testosterone** (male secondary sex characteristics), **estradiol** (female characteristics and menstrual cycle), and **progesterone** (prepares the uterus for implantation of the fertilised egg).',
      traps: [
        {
          id: 'trap-19-6-3',
          trap: 'Confusing **Adrenal Medulla** (**Adrenaline** amino-acid derivative) with **Adrenal Cortex** (**Gluco-/Mineralocorticoid** steroids whose failure causes **Addison’s disease**).',
          correction: 'Remember **Cortex $\\to$ Corticoids (Steroids)** (`Addison’s` when underactive!); **Medulla $\\to$ Adrenaline** (emergency amine). And **Thyroxine** explicitly requires **dietary Iodine ($I^-$)**!',
        },
      ],
      rapidSummary: [
        '**Thyroxine** contains **iodine**; iodine scarcity $\\to$ **simple goitre & hypothyroidism**.',
        'Adrenal cortex failure (low gluco-/mineralocorticoids) causes **Addison’s disease**.',
        'Gonadal steroids: **Testosterone** (male), **Estradiol** (female cycle), **Progesterone** (pregnancy implantation).',
      ],
    },
  ],
  masterSummary: [
    'Hormones are endocrine blood-borne trace messengers split into Steroids (sex/corticoids), Polypeptides (insulin/glucagon), and Amino-Acid Derivatives (epinephrine/thyroxine).',
    'Insulin lowers blood glucose (deficit -> diabetes mellitus) while glucagon raises it; epinephrine mobilises stress response.',
    'Thyroxine requires dietary iodine (low -> hypothyroidism / goitre); adrenal cortex steroid hypofunction causes Addison’s disease.',
  ],
  revisionChecklist: [
    'Classify insulin, glucagon, adrenaline, thyroxine, cortisol, testosterone, estradiol, and progesterone into the 3 hormone classes.',
    'Link deficiency of insulin, dietary iodine, and adrenal cortex hormones to diabetes mellitus, simple goitre, and Addison’s disease.',
  ],
};
