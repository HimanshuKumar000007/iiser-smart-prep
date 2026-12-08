export interface CellValidationEntry {
  structure: string;
  expectedCharacteristic: string;
}

/**
 * Developer-facing Scientific Validation Matrix (Section 37 Part A).
 * Automated tests in validate_bio_ch03.mjs verify Parts A–G rigorously.
 */
export const BIO_CH03_STRUCTURE_QA: CellValidationEntry[] = [
  { structure: 'Ribosome', expectedCharacteristic: 'Non-membranous (70S prokaryotic/organellar; 80S eukaryotic cytoplasmic)' },
  { structure: 'Nucleolus', expectedCharacteristic: 'Non-membranous nuclear site of rRNA synthesis & ribosome subunit assembly' },
  { structure: 'Lysosome', expectedCharacteristic: 'Single-membrane acidic hydrolytic degradation & recycling compartment' },
  { structure: 'Mitochondrion', expectedCharacteristic: 'Double-membrane semi-autonomous respiratory organelle with cristae' },
  { structure: 'Chloroplast', expectedCharacteristic: 'Double-membrane envelope enclosing stroma and thylakoid grana' },
  { structure: 'Tonoplast', expectedCharacteristic: 'Single vacuolar membrane maintaining osmotic turgor' },
  { structure: 'Cristae', expectedCharacteristic: 'Inner mitochondrial membrane infoldings amplifying ATP-synthase surface area' },
  { structure: 'Granum', expectedCharacteristic: 'Stack of thylakoid discs hosting light-dependent photosynthetic complexes' },
  { structure: 'Typical motile cilium', expectedCharacteristic: '9+2 microtubule doublet axoneme' },
  { structure: 'Typical centriole', expectedCharacteristic: 'Nine peripheral microtubule triplets (9+0)' },
  { structure: 'Mycoplasma', expectedCharacteristic: 'Cell wall absent (pleomorphic smallest self-replicating cells)' },
];
