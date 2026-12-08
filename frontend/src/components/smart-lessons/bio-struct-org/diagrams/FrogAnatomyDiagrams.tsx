import React from 'react';
import type { AnatomyHotspot } from '../FloralFormulaRenderer';

export const FROG_EXTERNAL_HOTSPOTS: AnatomyHotspot[] = [
  { id: 'nostrils', label: 'External Nostrils', xPercent: 18, yPercent: 38, role: 'Paired openings just above mouth for buccopharyngeal and pulmonary air intake.' },
  { id: 'eye', label: 'Bulging Eye + Nictitating Membrane', xPercent: 30, yPercent: 25, role: 'Large protruding eyes covered by a transparent nictitating membrane protecting cornea while swimming underwater.' },
  { id: 'tympanum', label: 'Tympanum (Ear)', xPercent: 38, yPercent: 44, role: 'Circular membranous ear drum behind each eye receiving airborne sound vibrations (no external pinna).' },
  { id: 'forelimb', label: 'Forelimb (4 Digits + Male Nuptial Pad)', xPercent: 44, yPercent: 72, role: 'Shorter muscular anterior limb ending in 4 digits; breeding males carry a swollen copulatory/nuptial pad on the first digit + vocal sacs beneath throat.' },
  { id: 'hindlimb', label: 'Webbed Hindlimb (5 Digits)', xPercent: 74, yPercent: 68, role: 'Long folded muscular leg with 5 webbed digits adapted powerfully for leaping on land and swimming in water.' },
  { id: 'cloaca', label: 'Cloacal Aperture', xPercent: 86, yPercent: 48, role: 'Single posterior common exit opening for faeces, urine, and gametes (adult frog lacks tail and neck).' },
];

export const FrogExternalSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
  showMaleTraits: boolean;
}> = ({ selectedId, onSelect, showMaleTraits }) => (
  <svg viewBox="0 0 560 220" className="w-full h-auto block" role="img" aria-label="External morphology of Rana tigrina">
    <rect width="560" height="220" fill="#050814" />
    {/* Body & Head */}
    <path d="M90 108 C92 68, 175 52, 270 58 C375 62, 445 78, 468 106 C440 132, 340 142, 235 138 C155 136, 95 128, 90 108 Z" fill="#15803d" fillOpacity="0.48" stroke="#4ade80" strokeWidth="3" />
    {/* Dorsal olive spots */}
    {[220, 265, 315, 365].map((cx, i) => (
      <ellipse key={cx} cx={cx} cy={i % 2 === 0 ? 84 : 96} rx="14" ry="8" fill="#14532d" fillOpacity="0.8" />
    ))}
    {/* Vocal Sac (Male only) */}
    {showMaleTraits && (
      <ellipse cx="145" cy="134" rx="22" ry="11" fill="#f59e0b" fillOpacity="0.45" stroke="#fbbf24" strokeDasharray="3 2" />
    )}
    {/* Nostril */}
    <circle cx="106" cy="90" r="4" fill={selectedId === 'nostrils' ? '#fbbf24' : '#e2e8f0'} className="cursor-pointer" onClick={() => onSelect('nostrils')} />
    {/* Eye + Nictitating */}
    <circle cx="165" cy="64" r="14" fill="#fde047" fillOpacity="0.7" stroke={selectedId === 'eye' ? '#ffffff' : '#f59e0b'} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('eye')} />
    <circle cx="165" cy="64" r="6" fill="#050814" />
    {/* Tympanum */}
    <circle cx="208" cy="92" r="11" fill="#0d9488" fillOpacity="0.5" stroke={selectedId === 'tympanum' ? '#fbbf24' : '#2dd4bf'} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('tympanum')} />
    {/* Forelimb (4 digits) */}
    <g className="cursor-pointer" onClick={() => onSelect('forelimb')}>
      <path d="M230 134 L218 175 L192 184 M218 175 L208 188 M218 175 L224 188 M218 175 L238 184" fill="none" stroke={selectedId === 'forelimb' ? '#fbbf24' : '#4ade80'} strokeWidth="4" strokeLinecap="round" />
      {showMaleTraits && <circle cx="204" cy="180" r="5.5" fill="#f472b6" />}
    </g>
    {/* Hindlimb (5 webbed digits) */}
    <g className="cursor-pointer" onClick={() => onSelect('hindlimb')}>
      <path d="M405 118 L345 148 L412 178" fill="none" stroke={selectedId === 'hindlimb' ? '#fbbf24' : '#22c55e'} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="412,178 448,162 456,174 452,188 432,194" fill="#22c55e" fillOpacity="0.45" stroke={selectedId === 'hindlimb' ? '#fbbf24' : '#4ade80'} strokeWidth="2" />
    </g>
    {/* Cloaca */}
    <circle cx="468" cy="106" r="6" fill={selectedId === 'cloaca' ? '#fbbf24' : '#f43f5e'} className="cursor-pointer" onClick={() => onSelect('cloaca')} />
  </svg>
);

export type FrogSystemMode =
  | 'complete'
  | 'digestive'
  | 'respiratory'
  | 'circulatory'
  | 'excretory'
  | 'nervous'
  | 'endocrine'
  | 'male_repro'
  | 'female_repro'
  | 'metamorphosis';

export const FROG_SYSTEM_HOTSPOTS: Record<FrogSystemMode, AnatomyHotspot[]> = {
  complete: [
    { id: 'heart', label: '3-Chambered Heart', xPercent: 50, yPercent: 25, role: 'Mid-thoracic ventral heart (2 atria + 1 ventricle) flanked by accessory sinus venosus & conus arteriosus.' },
    { id: 'liver_gb', label: 'Bilobed Liver & Gall Bladder', xPercent: 34, yPercent: 34, role: 'Liver secretes bile; dark-green gall bladder stores and concentrates bile before releasing into duodenum.' },
    { id: 'stomach', label: 'Stomach & Pancreas', xPercent: 64, yPercent: 42, role: 'Muscular stomach churns chyme with HCl/pepsin; pancreas in mesentery secretes digestive enzymes into duodenum.' },
    { id: 'kidney', label: 'Paired Kidneys + Ureters', xPercent: 34, yPercent: 64, role: 'Elongated dark-red mesonephric kidneys filter urea (ureotelic) via ureters straight into the cloaca (urinary bladder connects via cloaca!).' },
  ],
  digestive: [
    { id: 'buccal', label: 'Sticky Bifid Tongue & Teeth', xPercent: 50, yPercent: 12, role: 'Bilobed protrusible tongue captures prey; maxillary & vomerine teeth prevent prey escape (not for chewing).' },
    { id: 'liver_gb', label: 'Liver (Makes Bile) & Gall Bladder (Stores)', xPercent: 34, yPercent: 34, role: 'Bile emulsifies fats in the duodenum; pancreatic juice digests carbohydrates, proteins & fats.' },
    { id: 'stomach', label: 'Oesophagus → Stomach → Intestine', xPercent: 62, yPercent: 42, role: 'Short alimentary canal (carnivore diet!): duodenum & coiled ileum microvilli absorb nutrients; rectum empties to cloaca.' },
  ],
  respiratory: [
    { id: 'skin_resp', label: 'Cutaneous Moist Skin', xPercent: 18, yPercent: 48, role: 'Vascularised thin skin diffuses O₂/CO₂ continuously in water and EXCLUSIVELY during hibernation/aestivation.' },
    { id: 'lungs', label: 'Paired Pink Lungs (Glottis)', xPercent: 64, yPercent: 25, role: 'Positive-pressure buccal pumping pushes air through glottis into sac-like lungs (no mammalian diaphragm!).' },
  ],
  circulatory: [
    { id: 'atria', label: 'Right & Left Atria + Sinus Venosus', xPercent: 46, yPercent: 20, role: 'Sinus venosus collects systemic venous blood into Right Atrium; pulmonary veins deliver oxygenated blood to Left Atrium.' },
    { id: 'ventricle', label: 'Single Ventricle + Conus Arteriosus', xPercent: 52, yPercent: 34, role: 'Both atria pump into ONE muscular ventricle → mixes partly (incomplete double circulation) before exiting via spiral-valved conus arteriosus!' },
    { id: 'portals', label: 'Hepatic & Renal Portal Veins', xPercent: 34, yPercent: 56, role: 'Venous portal routes channel gut blood through Liver (Hepatic Portal) and hind-body blood through Kidneys (Renal Portal); RBCs are oval & NUCLEATED.' },
  ],
  excretory: [
    { id: 'kidney', label: 'Paired Kidneys (Nephrons)', xPercent: 34, yPercent: 62, role: 'Filter blood into urea solution (adult frogs are ureotelic).' },
    { id: 'ureter_bladder', label: 'Ureters → Cloaca ↔ Urinary Bladder', xPercent: 54, yPercent: 80, role: 'Ureters open directly into the cloaca (NOT directly into the bilobed ventral urinary bladder, which stores urine backward from the cloaca!).' },
  ],
  nervous: [
    { id: 'forebrain', label: 'Forebrain (Olfactory, Cerebrum, Diencephalon)', xPercent: 50, yPercent: 22, role: 'Paired olfactory lobes, cerebral hemispheres, and unpaired diencephalon coordinate smell & integration.' },
    { id: 'mid_hind', label: 'Midbrain (Optic Lobes) & Hindbrain', xPercent: 50, yPercent: 55, role: 'Paired optic lobes + cerebellum + medulla oblongata continuing through foramen magnum into spinal cord; 10 pairs of cranial nerves.' },
  ],
  endocrine: [
    { id: 'pituitary_thyroid', label: 'Pituitary, Thyroid & Metamorphosis', xPercent: 50, yPercent: 26, role: 'Pituitary regulates endocrine axes; thyroid secretes thyroxine essential for tadpole-to-adult metamorphosis.' },
    { id: 'pancreas_adrenal', label: 'Adrenals, Pancreas & Gonads', xPercent: 50, yPercent: 58, role: 'Regulate salt/stress balance, glycaemic homeostasis, and breeding cycles.' },
  ],
  male_repro: [
    { id: 'testes', label: 'Yellowish Testes + Fat Bodies', xPercent: 35, yPercent: 52, role: 'Paired ovoid testes adhere to upper kidneys via peritoneal fold (mesorchium); 10–12 vasa efferentia enter kidneys → Bidder’s canal!' },
    { id: 'urinogenital', label: 'Shared Urinogenital Duct → Cloaca', xPercent: 55, yPercent: 78, role: 'In male frogs, the ureter serves BOTH urine AND sperm transport as a common urinogenital duct.' },
  ],
  female_repro: [
    { id: 'ovaries', label: 'Lobulated Ovaries (No Direct Tube Link!)', xPercent: 32, yPercent: 52, role: 'Ovaries sit near kidneys with NO functional or direct ductal link to them—mature ova shed into the body cavity (coelom)!' },
    { id: 'oviduct', label: 'Oviducal Funnel → Coiled Oviduct → Cloaca', xPercent: 65, yPercent: 72, role: 'Ciliated oviducal funnels sweep free coelomic ova into coiled oviducts opening separately from ureters into cloaca (2500–3000 ova laid externally).' },
  ],
  metamorphosis: [
    { id: 'tadpole', label: 'Tadpole Larva → Adult Metamorphosis', xPercent: 50, yPercent: 48, role: 'Aquatic tail-swimming tadpole breathes primarily via gills and excretes ammonia (species diets vary), transforming under thyroid hormone into tailless terrestrial/amphibious adult.' },
  ],
};

export const FrogInternalSystemSvg: React.FC<{
  mode: FrogSystemMode;
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ mode, selectedId, onSelect }) => {
  const hi = (id: string, col: string) => (selectedId === id ? '#fbbf24' : col);

  if (mode === 'nervous') {
    return (
      <svg viewBox="0 0 420 230" className="w-full max-w-md mx-auto h-auto block" role="img" aria-label="Frog brain divisions">
        <rect width="420" height="230" rx="14" fill="#050814" />
        <g className="cursor-pointer" onClick={() => onSelect('forebrain')}>
          <ellipse cx="195" cy="45" rx="18" ry="12" fill="#38bdf8" fillOpacity="0.4" stroke={hi('forebrain', '#38bdf8')} strokeWidth="2.5" />
          <ellipse cx="225" cy="45" rx="18" ry="12" fill="#38bdf8" fillOpacity="0.4" stroke={hi('forebrain', '#38bdf8')} strokeWidth="2.5" />
          <ellipse cx="192" cy="78" rx="18" ry="20" fill="#6366f1" fillOpacity="0.4" stroke={hi('forebrain', '#818cf8')} strokeWidth="2.5" />
          <ellipse cx="228" cy="78" rx="18" ry="20" fill="#6366f1" fillOpacity="0.4" stroke={hi('forebrain', '#818cf8')} strokeWidth="2.5" />
        </g>
        <g className="cursor-pointer" onClick={() => onSelect('mid_hind')}>
          <circle cx="188" cy="118" r="16" fill="#ec4899" fillOpacity="0.4" stroke={hi('mid_hind', '#f472b6')} strokeWidth="2.5" />
          <circle cx="232" cy="118" r="16" fill="#ec4899" fillOpacity="0.4" stroke={hi('mid_hind', '#f472b6')} strokeWidth="2.5" />
          <path d="M192 142 L228 142 L218 195 L202 195 Z" fill="#10b981" fillOpacity="0.4" stroke={hi('mid_hind', '#34d399')} strokeWidth="2.5" />
        </g>
        <text x="210" y="216" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Frog Brain (Dorsal): Olfactory + Cerebrum → Optic Lobes → Cerebellum &amp; Medulla</text>
      </svg>
    );
  }

  if (mode === 'circulatory') {
    return (
      <svg viewBox="0 0 460 240" className="w-full max-w-lg mx-auto h-auto block" role="img" aria-label="Frog three-chambered heart and vascular pathways">
        <rect width="460" height="240" rx="14" fill="#050814" />
        <g className="cursor-pointer" onClick={() => onSelect('atria')}>
          <ellipse cx="195" cy="72" rx="34" ry="26" fill="#0ea5e9" fillOpacity="0.35" stroke={hi('atria', '#38bdf8')} strokeWidth="2.5" />
          <text x="195" y="76" textAnchor="middle" fill="#e0f2fe" fontSize="10">Right Atrium (Deoxy)</text>
          <ellipse cx="265" cy="72" rx="34" ry="26" fill="#ef4444" fillOpacity="0.35" stroke={hi('atria', '#f87171')} strokeWidth="2.5" />
          <text x="265" y="76" textAnchor="middle" fill="#fee2e2" fontSize="10">Left Atrium (Oxy)</text>
        </g>
        <g className="cursor-pointer" onClick={() => onSelect('ventricle')}>
          <path d="M175 102 L285 102 L230 165 Z" fill="#a855f7" fillOpacity="0.45" stroke={hi('ventricle', '#c084fc')} strokeWidth="3" />
          <text x="230" y="124" textAnchor="middle" fill="#ffffff" fontSize="10.5">Single Ventricle (Partial Mix)</text>
        </g>
        <g className="cursor-pointer" onClick={() => onSelect('portals')}>
          <rect x="40" y="182" width="175" height="32" rx="8" fill="#1e293b" stroke={hi('portals', '#34d399')} />
          <text x="127" y="202" textAnchor="middle" fill="#6ee7b7" fontSize="10">Hepatic Portal (Gut → Liver)</text>
          <rect x="245" y="182" width="175" height="32" rx="8" fill="#1e293b" stroke={hi('portals', '#fbbf24')} />
          <text x="332" y="202" textAnchor="middle" fill="#fde047" fontSize="10">Renal Portal (Tail/Legs → Kidney)</text>
        </g>
      </svg>
    );
  }

  // Ventral Coelomic Layout (complete, digestive, respiratory, excretory, endocrine, male/female repro, metamorphosis)
  return (
    <svg viewBox="0 0 460 250" className="w-full max-w-lg mx-auto h-auto block" role="img" aria-label={`Frog internal anatomy — ${mode}`}>
      <rect width="460" height="250" rx="14" fill="#050814" />
      {/* Ventral Trunk Outline */}
      <ellipse cx="230" cy="128" rx="125" ry="104" fill="#0f172a" fillOpacity="0.55" stroke="#475569" strokeWidth="2.5" />

      {/* Lungs (respiratory or complete) */}
      {(mode === 'complete' || mode === 'respiratory') && (
        <g className="cursor-pointer" onClick={() => onSelect('lungs')}>
          <ellipse cx="185" cy="70" rx="22" ry="26" fill="#ec4899" fillOpacity="0.35" stroke={hi('lungs', '#f472b6')} strokeWidth="2" />
          <ellipse cx="275" cy="70" rx="22" ry="26" fill="#ec4899" fillOpacity="0.35" stroke={hi('lungs', '#f472b6')} strokeWidth="2" />
        </g>
      )}

      {/* Heart (complete) */}
      {mode === 'complete' && (
        <polygon points="230,52 246,72 230,90 214,72" fill="#ef4444" stroke={hi('heart', '#f87171')} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect('heart')} />
      )}

      {/* Liver + Gall Bladder + Stomach (complete or digestive) */}
      {(mode === 'complete' || mode === 'digestive') && (
        <g>
          <path d="M165 82 Q210 95 225 122 Q178 128 158 106 Z" fill="#92400e" stroke={hi('liver_gb', '#d97706')} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect('liver_gb')} />
          <circle cx="204" cy="112" r="8" fill="#10b981" stroke="#34d399" className="cursor-pointer" onClick={() => onSelect('liver_gb')} />
          <path d="M242 82 C288 85, 298 125, 260 138 C235 148, 225 175, 230 202" fill="none" stroke={hi('stomach', '#fb923c')} strokeWidth="10" strokeLinecap="round" className="cursor-pointer" onClick={() => onSelect('stomach')} />
        </g>
      )}

      {/* Kidneys + Cloaca + Bladder */}
      {(mode === 'complete' || mode === 'excretory' || mode === 'male_repro' || mode === 'female_repro') && (
        <g>
          <ellipse cx="186" cy="152" rx="14" ry="26" fill="#b91c1c" stroke={hi('kidney', '#ef4444')} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect(mode === 'male_repro' ? 'testes' : mode === 'female_repro' ? 'ovaries' : 'kidney')} />
          <ellipse cx="274" cy="152" rx="14" ry="26" fill="#b91c1c" stroke={hi('kidney', '#ef4444')} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect(mode === 'male_repro' ? 'testes' : mode === 'female_repro' ? 'ovaries' : 'kidney')} />
          {/* Ureters to Cloaca */}
          <path d="M192 176 L225 212 M268 176 L235 212" stroke={hi('ureter_bladder', '#38bdf8')} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect(mode === 'male_repro' ? 'urinogenital' : 'ureter_bladder')} />
          {/* Cloaca & Bladder */}
          <circle cx="230" cy="215" r="8" fill="#f43f5e" />
          <path d="M230 215 Q205 224 206 198 M230 215 Q255 224 254 198" fill="none" stroke="#eab308" strokeWidth="2.5" />
        </g>
      )}

      {/* Male Testes */}
      {mode === 'male_repro' && (
        <g className="cursor-pointer" onClick={() => onSelect('testes')}>
          <ellipse cx="202" cy="145" rx="9" ry="12" fill="#fde047" />
          <ellipse cx="258" cy="145" rx="9" ry="12" fill="#fde047" />
        </g>
      )}

      {/* Female Ovaries + Coiled Oviducts */}
      {mode === 'female_repro' && (
        <g>
          <circle cx="192" cy="136" r="14" fill="#f472b6" fillOpacity="0.55" stroke={hi('ovaries', '#f472b6')} className="cursor-pointer" onClick={() => onSelect('ovaries')} />
          <circle cx="268" cy="136" r="14" fill="#f472b6" fillOpacity="0.55" stroke={hi('ovaries', '#f472b6')} className="cursor-pointer" onClick={() => onSelect('ovaries')} />
          <path d="M160 88 Q145 140 165 182 L222 212" fill="none" stroke={hi('oviduct', '#e879f9')} strokeWidth="4" strokeDasharray="5 3" className="cursor-pointer" onClick={() => onSelect('oviduct')} />
          <path d="M300 88 Q315 140 295 182 L238 212" fill="none" stroke={hi('oviduct', '#e879f9')} strokeWidth="4" strokeDasharray="5 3" className="cursor-pointer" onClick={() => onSelect('oviduct')} />
        </g>
      )}

      <text x="230" y="242" textAnchor="middle" fill="#94a3b8" fontSize="10">
        Schematic Ventral Anatomy · Tap any highlighted organ
      </text>
    </svg>
  );
};
