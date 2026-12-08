export interface StructValidationEntry {
  entity: string;
  expectedTrait: string;
  moduleRef: number;
}

/**
 * Developer-facing scientific accuracy baseline (Section 34).
 * Checked programmatically by validate_bio_ch02.mjs.
 */
export const BIO_CH02_VALIDATION_DATASET: StructValidationEntry[] = [
  { entity: 'Mustard', expectedTrait: 'Typical taproot & Parietal placentation (Brassicaceae)', moduleRef: 1 },
  { entity: 'Wheat', expectedTrait: 'Fibrous root system', moduleRef: 1 },
  { entity: 'Banyan', expectedTrait: 'Prop roots for mechanical support', moduleRef: 1 },
  { entity: 'Maize', expectedTrait: 'Stilt roots; caryopsis monocot grain', moduleRef: 1 },
  { entity: 'Sweet potato', expectedTrait: 'Modified adventitious storage root', moduleRef: 1 },
  { entity: 'Potato', expectedTrait: 'Underground stem tuber with axillary eyes/buds', moduleRef: 2 },
  { entity: 'Ginger', expectedTrait: 'Underground stem rhizome', moduleRef: 2 },
  { entity: 'Onion', expectedTrait: 'Underground bulb (short disc stem + fleshy storage leaves)', moduleRef: 2 },
  { entity: 'Bougainvillea', expectedTrait: 'Axillary stem thorn', moduleRef: 2 },
  { entity: 'Pea', expectedTrait: 'Leaf tendril; vexillary aestivation; marginal placentation; papilionaceous Fabaceae', moduleRef: 3 },
  { entity: 'Neem', expectedTrait: 'Pinnately compound leaf', moduleRef: 3 },
  { entity: 'Alstonia', expectedTrait: 'Whorled phyllotaxy', moduleRef: 3 },
  { entity: 'Calotropis', expectedTrait: 'Valvate aestivation & opposite phyllotaxy', moduleRef: 5 },
  { entity: 'China rose', expectedTrait: 'Twisted aestivation & monadelphous stamens', moduleRef: 5 },
  { entity: 'Tomato', expectedTrait: 'Axile placentation & berry (Solanaceae)', moduleRef: 5 },
  { entity: 'Dianthus', expectedTrait: 'Free-central placentation', moduleRef: 5 },
  { entity: 'Sunflower', expectedTrait: 'Basal placentation & epigynous capitulum', moduleRef: 5 },
  { entity: 'Mango', expectedTrait: 'True drupe with fleshy edible mesocarp', moduleRef: 6 },
  { entity: 'Coconut', expectedTrait: 'Fibrous drupe (fibrous mesocarp; edible endosperm)', moduleRef: 6 },
  { entity: 'Maize grain', expectedTrait: 'Caryopsis (fused pericarp + seed coat, scutellum, aleurone)', moduleRef: 7 },
  { entity: 'Castor seed', expectedTrait: 'Endospermic (albuminous) dicot seed', moduleRef: 7 },
  { entity: 'Bean seed', expectedTrait: 'Typically non-endospermic (exalbuminous) dicot seed', moduleRef: 7 },
  { entity: 'Fabaceae representative pea', expectedTrait: 'Papilionaceous corolla (1+2+(2)), diadelphous A(9)+1, superior G1', moduleRef: 9 },
  { entity: 'Solanaceae', expectedTrait: 'Typically epipetalous stamens C(5) bridged to A5, superior G(2)', moduleRef: 9 },
  { entity: 'Brassicaceae', expectedTrait: 'Tetradynamous stamens A2+4 & cruciform petals', moduleRef: 9 },
  { entity: 'Representative lily', expectedTrait: 'Trimerous floral organisation P(3+3) epiphyllous A3+3, superior G(3)', moduleRef: 9 },
  { entity: 'Parenchyma', expectedTrait: 'Living thin-walled fundamental tissue', moduleRef: 10 },
  { entity: 'Collenchyma', expectedTrait: 'Living mechanical tissue with uneven pectin/cellulose primary-wall corners', moduleRef: 10 },
  { entity: 'Sclerenchyma', expectedTrait: 'Commonly dead at maturity with thick lignified secondary walls', moduleRef: 10 },
  { entity: 'Root xylem', expectedTrait: 'Exarch maturation (protoxylem outer) in radial bundles', moduleRef: 12 },
  { entity: 'Stem xylem', expectedTrait: 'Endarch maturation (protoxylem inner) in conjoint bundles', moduleRef: 13 },
  { entity: 'Dicot stem', expectedTrait: 'Conjoint open vascular bundles arranged in a ring', moduleRef: 13 },
  { entity: 'Monocot stem', expectedTrait: 'Conjoint closed vascular bundles scattered in ground tissue', moduleRef: 13 },
  { entity: 'Dicot leaf', expectedTrait: 'Dorsiventral mesophyll (palisade + spongy)', moduleRef: 14 },
  { entity: 'Grass leaf', expectedTrait: 'Representative isobilateral anatomy with bulliform cells', moduleRef: 14 },
  { entity: 'Frog heart', expectedTrait: 'Three principal chambers (2 atria + 1 ventricle; incomplete double circulation)', moduleRef: 17 },
  { entity: 'Frog erythrocytes', expectedTrait: 'Oval, biconvex, nucleated haemoglobin-bearing RBCs', moduleRef: 17 },
  { entity: 'Adult frog', expectedTrait: 'Ureotelic (excretes urea; urinary bladder opens into cloaca)', moduleRef: 17 },
];
