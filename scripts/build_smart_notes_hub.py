"""Generate upgraded frontend/smart_notes/smart_notes_home.html preserving all 79 verified public URLs."""

from __future__ import annotations

import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(r"C:\Users\human\.codex\worktrees\smartprep-v3\IISER_MISSION_MILLIONAIRE_AT_THE_AGE_OF_22")
HUB_PATH = ROOT / "frontend" / "smart_notes" / "smart_notes_home.html"
LESSONS_TS = ROOT / "frontend" / "src" / "data" / "lessons.ts"

# Verified chapterId mapping keyed by exact public URL slug tail
URL_TO_CHAPTER_ID: dict[str, str] = {
    # Physics (28)
    "iat-units-and-measurements-short-notes": "phy_units",
    "iat-motion-in-straight-line-short-notes": "phy_motion_straight",
    "iat-motion-in-plane-short-notes": "phy_motion_plane",
    "iat-laws-of-motion-short-notes": "phy_mechanics",
    "iat-work-energy-and-power-short-notes": "phy_work_energy",
    "iat-system-of-particles-and-rotational-motion": "phy_rotation",
    "iat-gravitation-short-notes": "phy_gravitation",
    "iat-mechanical-properties-of-solids-short-notes": "phy_mech_solid",
    "iat-mechanical-properties-of-fluids-short-notes": "phy_mech_fluid",
    "iat-thermal-properties-of-matter-short-notes": "phy_thermal",
    "iat-thermodynamics-short-notes": "phy_thermo",
    "iat-kinetic-theory-short-notes": "phy_kinetic_theory",
    "iat-oscillations-short-notes": "phy_oscillations",
    "iat-waves-short-notes": "phy_waves",
    "iat-electric-charges-and-fields-short-notes": "phy_electrostatics",
    "iat-electrostatic-potential-and-capacitance-short-notes": "phy_potential_cap",
    "iat-current-electricity-short-notes": "phy_current_elec",
    "iat-moving-charges-and-magnetism-short-notes": "phy_moving_charges",
    "iat-magnetism-and-matter-short-notes": "phy_mag_matter",
    "iat-electromagnetic-induction-short-notes": "phy_em_induction",
    "iat-alternating-current-short-notes": "phy_ac",
    "iat-electromagnetic-waves-short-notes": "phy_em_waves",
    "iat-ray-optics-and-optical-instruments-short-notes": "phy_ray_optics",
    "iat-wave-optics-short-notes": "phy_wave_optics",
    "iat-dual-nature-of-radiation-and-matter-short-notes": "phy_dual_nature",
    "iat-atoms-short-notes": "phy_atoms",
    "iat-nuclei-short-notes": "phy_nuclei",
    "iat-semiconductor-electronics-short-notes": "phy_semiconductor",
    # Chemistry (19)
    "iat-chemistry-some-basic-concepts-of-chemistry-short-notes": "chem_basic_concepts",
    "iat-chemistry-structure-of-the-atom-short-notes": "chem_atom_struct",
    "iat-chemistry-classification-of-elements-and-periodicity-in-properties-short-notes": "chem_periodic",
    "iat-chemistry-chemical-bonding-and-modecular-structure-short-notes": "chem_bonding",
    "iat-chemistry-the-d-&-f-block-elements-short-notes": "chem_df_block",
    "iat-chemistry-coordinate-compounds-short-notes": "chem_coord",
    "iat-chemistry-thermodynamics-short-notes": "chem_thermo",
    "iat-chemistry-equilibrium-short-notes": "chem_eq",
    "iat-redox-reactions-short-notes": "chem_redox",
    "iat-chemistry-solutions-short-notes": "chem_solutions",
    "iat-chemistry-electrochemistry-short-notes": "chem_electrochemistry",
    "iat-chemistry-chemical-kinetics-short-notes": "chem_kinetics",
    "iat-chemistry-organic-chemistry-basic-principles-&-techniques-short-notes": "chem_org_basics",
    "iat-chemistry-hydrocarbons-short-notes": "chem_hydrocarbons",
    "iat-chemistry-haloalkanes-and-haloarenes-short-notes": "chem_haloalkanes",
    "iat-chemistry-alcohols,-phenols,-and-ethers": "chem_alcohol",
    "iat-chemistry-aldehydes,-ketones,-and-carboxylic-acids-short-notes": "chem_aldehyde",
    "iat-chemistry-nitrogen-containing-organic-compounds-amines-&-diazonium-salts-short-notes": "chem_amines",
    "iat-chemistry-biomolecules-short-notes": "chem_biomolecules",
    # Mathematics (14)
    "iat-mathematics-sets-and-logic-short-notes": "math_sets",
    "iat-mathematics-basic-counting-techniques-short-notes": "math_perm_comb",
    "iat-matahematics-complex-numbers,-quadratic-equations-and-linear-inequalities-short-notes": "math_complex",
    "iat-trignometric-function-short-notes": "math_trig",
    "iat-mathematics-vectors-short-notes": "math_vec",
    "iat-matrices-&-determinants-short-notes": "math_matrices",
    "iat-mathematics-coordinate-geometry-short-notes": "math_straight_lines",
    "iat-mathematics-three-dimensional-geometry-short-notes": "math_3d_geo",
    "iat-mathematics-sequences-&-series-short-notes": "math_seq_series",
    "iat-mathematics-limit-&-continuity-short-notes": "math_limits_deriv",
    "iat-mathematics-differentiation-short-notes": "math_diff",
    "iat-mathematics-integration-short-notes": "math_integ_basics",
    "iat-mathematics-differential-equations": "math_diff_eq",
    "iat-mathematics-statistics,-robability-&-Llnear-programming": "math_prob",
    # Biology unit short notes (10)
    "iat-biology-diversity-in-the-living-world-short-notes": "bio_diversity",
    "iat-biology-structural-organisation-in-plants-and-animals-short-notes": "bio_struct_org",
    "iat-biology-cell-structure-and-functions-short-notes": "bio_cell",
    "iat-biology-plant-physiology-short-notes": "bio_plant_physio",
    "iat-biology-human-physiology-short-notes": "bio_human_physio",
    "iat-biology-reproduction-short-notes": "bio_reproduction",
    "iat-biology-genetics-and-evolution-short-notes": "bio_genetics",
    "iat-biology-biology-in-human-welfare-short-notes": "bio_human_welfare",
    "iat-biology-biotechnology-short-notes": "bio_biotech",
    "iat-biology-ecology-short-notes": "bio_ecology",
}

# Verified syllabus unit / Class groupings
UNIT_GROUPS: dict[str, list[tuple[str, list[str]]]] = {
    "physics": [
        ("Class 11 · Mechanics & Properties of Matter", [
            "phy_units", "phy_motion_straight", "phy_motion_plane", "phy_mechanics",
            "phy_work_energy", "phy_rotation", "phy_gravitation", "phy_mech_solid", "phy_mech_fluid",
        ]),
        ("Class 11 · Thermal Physics, Oscillations & Waves", [
            "phy_thermal", "phy_thermo", "phy_kinetic_theory", "phy_oscillations", "phy_waves",
        ]),
        ("Class 12 · Electromagnetism", [
            "phy_electrostatics", "phy_potential_cap", "phy_current_elec", "phy_moving_charges",
            "phy_mag_matter", "phy_em_induction", "phy_ac", "phy_em_waves",
        ]),
        ("Class 12 · Optics & Modern Physics", [
            "phy_ray_optics", "phy_wave_optics", "phy_dual_nature", "phy_atoms", "phy_nuclei", "phy_semiconductor",
        ]),
    ],
    "chemistry": [
        ("Class 11 · Physical & Inorganic Foundations", [
            "chem_basic_concepts", "chem_atom_struct", "chem_periodic", "chem_bonding",
            "chem_thermo", "chem_eq", "chem_redox",
        ]),
        ("Class 11 · Organic Chemistry Foundations", [
            "chem_org_basics", "chem_hydrocarbons",
        ]),
        ("Class 12 · Physical Chemistry", [
            "chem_solutions", "chem_electrochemistry", "chem_kinetics",
        ]),
        ("Class 12 · Inorganic & Coordination Chemistry", [
            "chem_df_block", "chem_coord",
        ]),
        ("Class 12 · Organic Chemistry & Biomolecules", [
            "chem_haloalkanes", "chem_alcohol", "chem_aldehyde", "chem_amines", "chem_biomolecules",
        ]),
    ],
    "maths": [
        ("Algebra, Counting & Trigonometry", [
            "math_sets", "math_perm_comb", "math_complex", "math_trig", "math_seq_series",
        ]),
        ("Coordinate Geometry, Vectors & 3D", [
            "math_straight_lines", "math_vec", "math_3d_geo",
        ]),
        ("Calculus & Differential Equations", [
            "math_limits_deriv", "math_diff", "math_integ_basics", "math_diff_eq",
        ]),
        ("Matrices, Statistics, Probability & LPP", [
            "math_matrices", "math_prob",
        ]),
    ],
    "biology": [
        ("Class 11 · Unit Revision Notes", [
            "bio_diversity", "bio_struct_org", "bio_cell", "bio_plant_physio", "bio_human_physio",
        ]),
        ("Class 12 · Unit Revision Notes", [
            "bio_reproduction", "bio_genetics", "bio_human_welfare", "bio_biotech", "bio_ecology",
        ]),
    ],
}

# Non-sensitive student search keywords per chapterId (and slug tail fallback)
SEARCH_KEYWORDS: dict[str, str] = {
    "phy_units": "dimensional analysis, significant figures, error propagation, vernier calliper, screw gauge, si units, parallax, homogeneity, least count, round half to even",
    "phy_motion_straight": "1d kinematics, acceleration, velocity time graph, position time graph, free fall, relative velocity, nth second, galileo",
    "phy_motion_plane": "projectile motion, vectors, range, time of flight, peak height, river boat, rain man, circular motion, centripetal acceleration",
    "phy_mechanics": "newton laws, friction, free body diagram, fbd, tension, pulley, atwood machine, banking of roads, pseudo force, impulse, momentum",
    "phy_work_energy": "work energy theorem, conservation of energy, collisions, elastic, inelastic, coefficient of restitution, spring potential energy, power",
    "phy_rotation": "centre of mass, torque, angular momentum, moment of inertia, parallel axis, perpendicular axis, rolling motion, toppling",
    "phy_gravitation": "kepler laws, escape velocity, orbital velocity, gravitational potential, satellite energy, geostationary, variation of g",
    "phy_mech_solid": "young modulus, hooke law, stress strain curve, bulk modulus, poisson ratio, elasticity, wire extension",
    "phy_mech_fluid": "bernoulli theorem, bernoulli, continuity equation, viscosity, stokes law, terminal velocity, surface tension, capillary rise, archimedes, buoyancy, pascal law, torricelli",
    "phy_thermal": "calorimetry, specific heat, latent heat, thermal expansion, conduction, newton law of cooling, stefan boltzmann, wien displacement law",
    "phy_thermo": "first law, second law, isothermal, adiabatic, carnot engine, efficiency, entropy, mayer relation, internal energy, pv diagram",
    "phy_kinetic_theory": "ideal gas, rms speed, degrees of freedom, equipartition, mean free path, pressure of gas, monatomic, diatomic, gamma",
    "phy_oscillations": "shm, simple harmonic motion, simple pendulum, spring mass, phase, time period, kinetic potential energy shm",
    "phy_waves": "doppler effect, standing waves, organ pipe, beats, wave speed, laplace correction, superposition, harmonics",
    "phy_electrostatics": "coulomb law, electric field, gauss law, dipole, flux, superposition, infinite sheet",
    "phy_potential_cap": "electric potential, equipotential, capacitor, capacitance, dielectric, energy density, parallel plate, charge redistribution",
    "phy_current_elec": "ohm law, kirchhoff, kcl, kvl, drift velocity, resistivity, wheatstone bridge, meter bridge, potentiometer, internal resistance",
    "phy_moving_charges": "biot savart, ampere law, lorentz force, cyclotron, solenoid, toroid, galvanometer, ammeter, voltmeter, magnetic torque",
    "phy_mag_matter": "bar magnet, magnetic dipole, diamagnetic, paramagnetic, ferromagnetic, hysteresis, earth magnetism, susceptibility",
    "phy_em_induction": "faraday law, lenz law, motional emf, eddy currents, self inductance, mutual inductance, ac generator, magnetic flux",
    "phy_ac": "lcr circuit, impedance, resonance, power factor, transformer, rms current, phase angle, lc oscillations",
    "phy_em_waves": "displacement current, maxwell equations, electromagnetic spectrum, wavelength, frequency, poynting, speed of light",
    "phy_ray_optics": "snell law, snell's law, refraction, reflection, total internal reflection, tir, prism, lens maker, mirror formula, microscope, telescope",
    "phy_wave_optics": "ydse, young double slit, interference, diffraction, polarization, brewster law, huygens, fringe width, single slit",
    "phy_dual_nature": "photoelectric effect, work function, stopping potential, de broglie wavelength, einstein equation, photon, threshold frequency",
    "phy_atoms": "bohr model, hydrogen spectrum, lyman, balmer, paschen, rutherford scattering, energy levels, ionization energy, rydberg",
    "phy_nuclei": "binding energy, mass defect, nuclear fission, nuclear fusion, radioactivity, half life, decay law, nuclear density, q value",
    "phy_semiconductor": "p n junction, diode, rectifier, zener diode, logic gates, band gap, n type, p type, intrinsic, extrinsic, truth table",
    "chem_basic_concepts": "mole concept, stoichiometry, limiting reagent, empirical formula, molarity, molality, significant figures, Avogadro",
    "chem_atom_struct": "quantum numbers, bohr atom, orbitals, aufbau, pauli, hund rule, electronic configuration, photoelectric, heisenberg",
    "chem_periodic": "atomic radius, ionization enthalpy, electron gain enthalpy, electronegativity, periodic trends, s p d f block",
    "chem_bonding": "chemical bonding, vsepr, hybridization, molecular orbital theory, mot, bond order, dipole moment, hydrogen bonding, formal charge, lewis structure",
    "chem_df_block": "transition elements, lanthanoid contraction, oxidation states, magnetic moment, kmno4, k2cr2o7, coloured ions, actinoids",
    "chem_coord": "coordination compounds, crystal field theory, cft, vbt, ligands, iupac naming, spectrochemical series, isomerism, chelate",
    "chem_thermo": "enthalpy, entropy, gibbs free energy, hess law, spontaneity, work, internal energy, born haber, calorimetry",
    "chem_eq": "chemical equilibrium, ionic equilibrium, kp kc, le chatelier, ph, buffer, solubility product, ksp, common ion, henderson",
    "chem_redox": "oxidation number, balancing redox, reducing agent, oxidizing agent, disproportionation, n factor, titration",
    "chem_solutions": "raoult law, raoult, henry law, colligative properties, osmotic pressure, elevation boiling point, depression freezing point, vant hoff, azeotrope",
    "chem_electrochemistry": "nernst equation, nernst, conductance, kohlrausch law, faraday electrolysis, emf, gibbs energy, fuel cell, batteries",
    "chem_kinetics": "rate law, order of reaction, half life, first order, zero order, arrhenius equation, activation energy, pseudo first order",
    "chem_org_basics": "goc, iupac, isomerism, inductive effect, resonance, mesomeric, hyperconjugation, carbocation, electrophile, nucleophile, lassaigne",
    "chem_hydrocarbons": "alkanes, alkenes, alkynes, markovnikov, anti markovnikov, ozonolysis, friedel crafts, aromaticity, huckel rule, benzene, conformations",
    "chem_haloalkanes": "sn1, sn2, substitution, elimination, e1, e2, aryl halides, grignard, chirality, optical activity, racemic, wurtz",
    "chem_alcohol": "alcohols, phenols, ethers, lucas test, kolbe, reimer tiemann, williamson synthesis, acidic strength phenol, esterification",
    "chem_aldehyde": "aldehydes, ketones, carboxylic acids, aldol, cannizzaro, tollens, fehling, nucleophilic addition, wolf kishner, clemmensen",
    "chem_amines": "amines, basicity, diazonium salts, gabriel phthalimide, hoffmann bromamide, carbylamine, sandmeyer, coupling reaction",
    "chem_biomolecules": "carbohydrates, glucose, proteins, amino acids, peptide bond, enzymes, vitamins, dna, rna, nucleic acids, denaturation",
    "math_sets": "sets, relations, functions, equivalence, domain, range, injective, surjective, bijective, venn diagram, logic, truth table",
    "math_perm_comb": "permutation, combination, counting, ncr, npr, binomial theorem, pigeonhole, circular permutation",
    "math_complex": "complex numbers, argand plane, quadratic equations, discriminant, roots, linear inequalities, modulus, argument, de moivre",
    "math_trig": "trigonometric identities, inverse trigonometry, graphs, period, amplitude, principal value, sine rule, cosine rule",
    "math_vec": "vectors, dot product, cross product, scalar triple product, projection, collinear, coplanar, unit vector",
    "math_matrices": "matrices, determinants, inverse matrix, adjoint, cramer rule, rank, eigen, system of linear equations, symmetric, skew",
    "math_straight_lines": "coordinate geometry, straight line, circle, parabola, ellipse, hyperbola, conic section, slope, tangent, focus, eccentricity",
    "math_3d_geo": "three dimensional geometry, direction cosines, direction ratios, line in 3d, shortest distance, skew lines, plane",
    "math_seq_series": "ap, gp, hp, arithmetic progression, geometric progression, am gm inequality, sum of series, telescoping",
    "math_limits_deriv": "limits, continuity, l'hopital, lhopital, sandwich theorem, standard limits, removable discontinuity",
    "math_diff": "differentiation, chain rule, implicit, derivatives, maxima minima, monotonicity, tangent normal, rolle theorem, mvt, aod",
    "math_integ_basics": "integration, definite integral, indefinite integral, substitution, integration by parts, partial fractions, area under curve, king property",
    "math_diff_eq": "differential equations, variable separable, homogeneous, linear differential equation, integrating factor, order, degree",
    "math_prob": "probability, bayes theorem, bayes, conditional probability, binomial distribution, variance, mean, standard deviation, statistics, linear programming, lpp",
    "bio_diversity": "taxonomy, binomial nomenclature, five kingdom, monera, protista, fungi, plant kingdom, animal kingdom, algae, bryophytes, chordata",
    "bio_struct_org": "morphology flowering plants, anatomy, tissues, root, stem, leaf, flower, frog anatomy, epithelial, connective, vascular bundle",
    "bio_cell": "cell organelle, mitochondria, chloroplast, ribosome, cell cycle, mitosis, meiosis, crossing over, pachytene, biomolecules",
    "bio_plant_physio": "photosynthesis, calvin cycle, c3 c4, light reaction, glycolysis, krebs cycle, respiration, plant hormones, auxin, gibberellin, ethylene",
    "bio_human_physio": "breathing, gas exchange, circulation, cardiac cycle, nephron, excretion, urine, muscle contraction, sarcomere, neuron, action potential, hormones, endocrine",
    "bio_reproduction": "pollination, double fertilization, gametogenesis, spermatogenesis, oogenesis, menstrual cycle, embryology, placenta, contraception",
    "bio_genetics": "mendelian genetics, mendel, dihybrid, linkage, crossing over, dna replication, transcription, translation, lac operon, genetic code, hardy weinberg, evolution, pedigree",
    "bio_human_welfare": "immunity, innate, acquired, antibody, vaccines, aids, cancer, malaria, microbes, sewage, biogas, antibiotics",
    "bio_biotech": "biotechnology, pcr, gel electrophoresis, restriction enzymes, plasmid, vector, recombinant dna, bt cotton, gene therapy, insulin",
    "bio_ecology": "population growth, logistic, exponential, mutualism, predation, food web, productivity, ecological pyramid, biodiversity, conservation, species area",
}

FAQS = [
    (
        "Are IISER IAT Smart Notes free to access?",
        "Yes, the public revision notes and interactive previews in this library are free to read without signing in. Creating a free account unlocks the first complete dashboard lesson in each subject (Units and Measurements, Some Basic Concepts of Chemistry, Sets, Relations and Functions, and Diversity in the Living World) along with progress tracking. The remaining full dashboard lessons are covered by the Pro Pass.",
    ),
    (
        "What is the difference between revision notes and full dashboard lessons?",
        "Public revision notes are concise static summaries designed for fast review and concept lookup. Full dashboard lessons vary by chapter and can include structured Detailed Read modules, interactive simulators, expanded Formula Vaults, Concept Maps, solved examples and scored chapter quizzes.",
    ),
    (
        "Which subjects are covered?",
        "The library covers all four IISER Aptitude Test subjects: Physics (28 chapter notes), Chemistry (19 chapter notes), Mathematics (14 chapter notes) and Biology (10 unit-level notes plus 8 focused detailed guides).",
    ),
    (
        "Can I access chapter-wise formulas?",
        "Yes. Key equations appear directly inside the public revision notes and the interactive sample showcase above, and chapters with Formula Vaults provide deeper variable definitions and conditions inside the dashboard. You can also open the free master IAT Formula Sheet linked below.",
    ),
    (
        "Are the notes aligned with the IAT syllabus?",
        "All notes follow the NCERT Class 11 and Class 12 chapters commonly tested in the IISER Aptitude Test. Because IISER SmartPrep is an independent platform, always verify final exam-year syllabus notices against official IISER admissions announcements.",
    ),
    (
        "How do I combine revision notes with previous-year questions?",
        "Review one chapter summary or preview, close it, and write down the core definitions and equations from memory. Then attempt matching questions in the PYQ library or a quick chapter test. Revisit only the concept, sign convention or formula behind each mistake.",
    ),
    (
        "Do I need an account to access complete lessons?",
        "You do not need an account for the public revision notes or the interactive sample previews on this page. You do need a free account to open complete dashboard lessons, save progress or attempt tracked chapter quizzes. Access beyond the first lesson in each subject requires a Pro Pass.",
    ),
]


def esc(val: str) -> str:
    return html.escape(val, quote=True)


def parse_existing_links() -> tuple[dict[str, list[dict]], list[dict]]:
    raw = HUB_PATH.read_text(encoding="utf-8")
    by_group: dict[str, list[dict]] = {}
    all_links: list[dict] = []

    for sec in re.finditer(r'<section class="sn-group" id="([^"]+)"(.*?)</section>', raw, re.S):
        gid, body = sec.group(1), sec.group(2)
        items = []
        for m in re.finditer(r'<a href="([^"]+)"><span>([^<]+)<small>([^<]*)</small></span>', body):
            href = html.unescape(m.group(1))
            title = html.unescape(m.group(2)).strip()
            desc = html.unescape(m.group(3)).strip()
            tail = href.rstrip("/").split("/")[-1]
            cid = URL_TO_CHAPTER_ID.get(tail)
            is_bio_guide = gid == "biology" and cid is None
            entry = {
                "group": gid,
                "href": href,
                "title": title,
                "desc": desc,
                "tail": tail,
                "chapterId": cid,
                "isBioGuide": is_bio_guide,
            }
            items.append(entry)
            all_links.append(entry)
        if not items:
            for m in re.finditer(r'<a class="sn-row-title" href="([^"]+)">([^<]+)</a>\s*<p class="sn-row-desc">([^<]*)</p>', body):
                href = html.unescape(m.group(1))
                title = html.unescape(m.group(2)).strip()
                desc = html.unescape(m.group(3)).strip()
                tail = href.rstrip("/").split("/")[-1]
                cid = URL_TO_CHAPTER_ID.get(tail)
                is_bio_guide = gid == "biology" and cid is None
                entry = {
                    "group": gid,
                    "href": href,
                    "title": title,
                    "desc": desc,
                    "tail": tail,
                    "chapterId": cid,
                    "isBioGuide": is_bio_guide,
                }
                items.append(entry)
                all_links.append(entry)
        by_group[gid] = items
    return by_group, all_links


def verify_chapter_ids(all_links: list[dict]) -> None:
    lessons_raw = LESSONS_TS.read_text(encoding="utf-8")
    valid_ids = set(re.findall(r"id:\s*'([^']+)'", lessons_raw))
    assert len(all_links) == 79, f"Expected 79 public links, found {len(all_links)}"
    for item in all_links:
        cid = item["chapterId"]
        if cid is not None:
            assert cid in valid_ids, f"Invalid chapterId {cid} for {item['href']}"
            assert re.fullmatch(r"(phy|chem|math|bio)_[a-z0-9_]+", cid)
    print(f"Verified all 79 public links ({sum(1 for x in all_links if x['chapterId'])} mapped to LESSONS_DATA IDs).")


def render_chapter_row(item: dict) -> str:
    cid = item["chapterId"]
    kw = SEARCH_KEYWORDS.get(cid, "") if cid else ""
    if item["isBioGuide"] and not kw:
        if "animal" in item["tail"]:
            kw = "porifera, cnidaria, arthropoda, mollusca, chordata, symmetry, coelom"
        elif "biological-classification" in item["tail"]:
            kw = "monera, protista, fungi, viruses, viroids, lichens, whittaker"
        elif "plant-kingdom" in item["tail"]:
            kw = "algae, bryophytes, pteridophytes, gymnosperms, angiosperms"
        elif "living-world" in item["tail"]:
            kw = "taxonomy, binomial nomenclature, species, genus, family, order"
        elif "morphology" in item["tail"]:
            kw = "root, stem, leaf, inflorescence, flower, fruit, seed, floral formula"
    kw_attr = f' data-keywords="{esc(kw)}"' if kw else ""
    cid_attr = f' data-chapter-id="{esc(cid)}"' if cid else ""
    title_html = esc(item["title"])
    desc_html = esc(item["desc"])
    href_html = esc(item["href"])

    actions = [
        f'<a class="sn-act-notes" href="{href_html}">Free revision notes</a>'
    ]
    if cid:
        login_dest = f"/login?redirect=%2Fdashboard-react%2Findex.html%3Fchapter%3D{cid}"
        free_note = " · Free after login" if cid in ("phy_units", "chem_basic_concepts", "math_sets", "bio_diversity") else ""
        actions.insert(
            0,
            f'<a class="sn-act-lesson" data-complete-lesson="{esc(cid)}" href="{login_dest}" rel="nofollow">Complete lesson <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>',
        )
        meta_line = f'<span class="sn-item-meta">Public preview + dashboard lesson{free_note}</span>'
    else:
        meta_line = '<span class="sn-item-meta">Free detailed public guide</span>'

    return f"""                  <li class="sn-row"{cid_attr}{kw_attr}>
                    <div class="sn-row-info">
                      <a class="sn-row-title" href="{href_html}">{title_html}</a>
                      <p class="sn-row-desc">{desc_html}</p>
                      <p class="sn-match-topic" hidden></p>
                      {meta_line}
                    </div>
                    <div class="sn-row-actions">
                      {' '.join(actions)}
                    </div>
                  </li>"""


def render_subject_section(gid: str, heading: str, lead: str, items: list[dict]) -> str:
    by_cid = {i["chapterId"]: i for i in items if i["chapterId"]}
    bio_guides = [i for i in items if i["isBioGuide"]]

    units_html_parts = []
    used_cids = set()
    for unit_title, cid_list in UNIT_GROUPS[gid]:
        rows = []
        for cid in cid_list:
            if cid in by_cid:
                rows.append(render_chapter_row(by_cid[cid]))
                used_cids.add(cid)
        if rows:
            units_html_parts.append(
                f"""              <div class="sn-unit">
                <h4>{esc(unit_title)}</h4>
                <ul class="sn-links">
{chr(10).join(rows)}
                </ul>
              </div>"""
            )

    # Ensure zero accidental drop
    missing = [i for i in items if i["chapterId"] and i["chapterId"] not in used_cids]
    assert not missing, f"Unassigned chapters in {gid}: {[m['chapterId'] for m in missing]}"

    if bio_guides:
        guide_rows = [render_chapter_row(g) for g in bio_guides]
        units_html_parts.append(
            f"""              <div class="sn-unit">
                <h4>Free detailed biology guides</h4>
                <ul class="sn-links">
{chr(10).join(guide_rows)}
                </ul>
              </div>"""
        )

    return f"""            <section class="sn-group" id="{gid}" aria-labelledby="{gid}-title">
              <div class="sn-group-head">
                <h3 id="{gid}-title">{esc(heading)}</h3>
                <p class="sn-group-lead">{esc(lead)}</p>
              </div>
{chr(10).join(units_html_parts)}
            </section>"""


def build_json_ld(all_links: list[dict]) -> str:
    list_elements = [
        {
            "@type": "ListItem",
            "position": idx + 1,
            "name": item["title"],
            "url": f"https://iisersmartprep.space{item['href']}",
        }
        for idx, item in enumerate(all_links)
    ]
    faq_entities = [
        {
            "@type": "Question",
            "name": q,
            "acceptedAnswer": {"@type": "Answer", "text": a},
        }
        for q, a in FAQS
    ]
    graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": "https://iisersmartprep.space/smart_notes/smart_notes_home#page",
                "url": "https://iisersmartprep.space/smart_notes/smart_notes_home",
                "name": "IISER IAT 2027 Smart Notes | Chapter-wise PCMB Revision",
                "description": "Revise Physics, Chemistry, Mathematics and Biology for IISER IAT 2027. Read free chapter notes, explore a visual lesson and practise a question with feedback.",
                "inLanguage": "en-IN",
                "dateModified": "2026-12-16",
                "author": {
                    "@type": "Organization",
                    "name": "IISER SmartPrep Editorial Team",
                    "url": "https://iisersmartprep.space/about",
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "IISER SmartPrep",
                    "url": "https://iisersmartprep.space/",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://iisersmartprep.space/apple-touch-icon.png",
                        "width": 180,
                        "height": 180,
                    },
                },
                "about": {"@type": "Thing", "name": "IISER Aptitude Test preparation"},
                "breadcrumb": {"@id": "https://iisersmartprep.space/smart_notes/smart_notes_home#breadcrumbs"},
                "mainEntity": {
                    "@type": "ItemList",
                    "name": "IISER IAT 2027 chapter-wise PCMB revision notes",
                    "numberOfItems": len(list_elements),
                    "itemListElement": list_elements,
                },
                "educationalLevel": "Class 11-12",
                "isAccessibleForFree": True,
            },
            {
                "@type": "BreadcrumbList",
                "@id": "https://iisersmartprep.space/smart_notes/smart_notes_home#breadcrumbs",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "IISER SmartPrep", "item": "https://iisersmartprep.space/"},
                    {"@type": "ListItem", "position": 2, "name": "Smart Notes", "item": "https://iisersmartprep.space/smart_notes/smart_notes_home"},
                ],
            },
            {
                "@type": "FAQPage",
                "@id": "https://iisersmartprep.space/smart_notes/smart_notes_home#faqs",
                "mainEntity": faq_entities,
            },
        ],
    }
    return json.dumps(graph, indent=6, ensure_ascii=False)


def render_faqs() -> str:
    return "\n".join(
        f"""            <details class="faq-item">
              <summary class="faq-question">{esc(q)}</summary>
              <p>{esc(a)}</p>
            </details>"""
        for q, a in FAQS
    )


def main() -> int:
    by_group, all_links = parse_existing_links()
    verify_chapter_ids(all_links)

    subjects_html = "\n".join([
        render_subject_section(
            "physics",
            "Physics chapters",
            "28 Class 11 and 12 chapters across mechanics, thermal physics, oscillations, electromagnetism, optics and modern physics.",
            by_group["physics"],
        ),
        render_subject_section(
            "chemistry",
            "Chemistry chapters",
            "19 NCERT-aligned chapters spanning physical, inorganic and organic chemistry foundations.",
            by_group["chemistry"],
        ),
        render_subject_section(
            "maths",
            "Mathematics chapters",
            "14 chapters covering algebra, trigonometry, coordinate and 3D geometry, calculus, matrices and probability.",
            by_group["maths"],
        ),
        render_subject_section(
            "biology",
            "Biology units & guides",
            "10 unit-wise short notes plus 8 free detailed guides for Diversity in the Living World and Structural Organisation.",
            by_group["biology"],
        ),
    ])

    ld_json = build_json_ld(all_links)
    faqs_html = render_faqs()

    # Keep exact head, masthead, dialogs, hero notebook, and footer aesthetic while upgrading Phases B–L.
    doc = f"""<!doctype html>
<html class="sp-home light" lang="en" data-type="software">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="page-type" content="software" />
    <meta name="site-kind" content="software" />
    <link rel="icon" href="/favicon-96x96.png" type="image/png" />
    <script>
      (() => {{
        const root = document.documentElement;
        let savedTheme;
        try {{ savedTheme = localStorage.getItem('theme'); }} catch {{}}
        const theme = savedTheme === 'dark' ? 'dark' : 'light';
        root.classList.toggle('light', theme === 'light');
        root.classList.toggle('dark', theme === 'dark');
        root.dataset.theme = theme === 'light' ? 'light_homepage' : 'dark_premium';
      }})();
    </script>
    <title>IISER IAT 2027 Smart Notes | Chapter-wise PCMB Revision</title>
    <meta name="description" content="Revise Physics, Chemistry, Mathematics and Biology for IISER IAT 2027. Read free chapter notes, explore a visual lesson and practise a question with feedback." />
    <meta name="author" content="IISER SmartPrep" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="https://iisersmartprep.space/smart_notes/smart_notes_home" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="IISER SmartPrep" />
    <meta property="og:title" content="IISER IAT 2027 Smart Notes | Chapter-wise PCMB Revision" />
    <meta property="og:description" content="Revise Physics, Chemistry, Mathematics and Biology for IISER IAT 2027. Read free chapter notes, explore a visual lesson and practise a question with feedback." />
    <meta property="og:url" content="https://iisersmartprep.space/smart_notes/smart_notes_home" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:image" content="https://iisersmartprep.space/assets/smart-notes-og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="IISER SmartPrep IAT 2027 chapter-wise PCMB Smart Notes" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="IISER IAT 2027 Smart Notes | Chapter-wise PCMB Revision" />
    <meta name="twitter:description" content="Revise Physics, Chemistry, Mathematics and Biology for IISER IAT 2027. Read free chapter notes, explore a visual lesson and practise a question with feedback." />
    <meta name="twitter:image" content="https://iisersmartprep.space/assets/smart-notes-og.jpg" />
    <meta name="twitter:image:alt" content="IISER SmartPrep IAT 2027 chapter-wise PCMB Smart Notes" />
    <script type="application/ld+json">
{ld_json}
    </script>
    <link rel="preload" href="/assets/fonts/poppins-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/assets/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/assets/fonts/instrument-serif-italic.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/assets/css/smart-notes-shell.css" />
    <link rel="stylesheet" href="/assets/css/smart-notes.css" />
    <script defer src="/config.js"></script>
    <script defer src="/assets/js/smart-notes.js"></script>
  </head>
  <body id="top">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <svg class="sp-symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="sp-mark" viewBox="0 0 32 32">
          <path d="M14 1.6a4 4 0 0 1 4 0l10 5.7a4 4 0 0 1 2 3.5v10.4a4 4 0 0 1-2 3.5l-10 5.7a4 4 0 0 1-4 0l-10-5.7a4 4 0 0 1-2-3.5V10.8a4 4 0 0 1 2-3.5z" fill="currentColor" stroke="none"/>
          <path d="M6 12q6-.4 10 3.3Q20 11.6 26 12v9q-6-.5-10 3-4-3.5-10-3Z" fill="#fff" stroke="none"/>
          <path d="M16 16v7" stroke="currentColor" stroke-width="1.5"/>
          <path d="M16 4q.7 4 4.5 4.5Q16.7 9 16 13q-.7-4-4.5-4.5Q15.3 8 16 4Z" stroke="none" fill="#fff"/>
        </symbol>
        <symbol id="sp-arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
        <symbol id="sp-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
      </defs>
    </svg>

    <header class="masthead">
      <div class="sp-head sp-wrap">
        <a class="sp-brand" href="/"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></a>
        <a class="sp-login sp-mobile" href="/login">Log in</a>
        <button class="sp-icon sp-mobile" id="open-menu" type="button" hidden aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" aria-haspopup="dialog">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        <nav class="sp-nav" aria-label="Main navigation">
          <a class="sp-button sp-mobile" href="/onboarding">Start preparing <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          <details>
            <summary>Learn <svg aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <div class="sp-list">
              <a href="#chapters">Smart Notes</a>
              <a href="/#dashboard">Dashboard preview</a>
              <span>Subject formula sheets</span>
              <a href="/news/iiser-iat-formula-sheet?subject=physics#physics-formulas">Physics</a>
              <a href="/news/iiser-iat-formula-sheet?subject=chemistry#chemistry-formulas">Chemistry</a>
              <a href="/news/iiser-iat-formula-sheet?subject=math#mathematics-formulas">Mathematics</a>
              <a href="/news/iiser-iat-formula-sheet?subject=biology#biology-formulas">Biology</a>
            </div>
          </details>
          <details>
            <summary>Mock Tests <svg aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <div class="sp-list">
              <a href="/#mock-tests">Exam preview</a>
              <a href="/mock_test/full_mock_test_homepage">Full-length mock tests</a>
              <a href="/mock_test/quick_mock_homepage?filter=misc#library-workspace">Quick mocks</a>
              <a href="/mock_test/quick_mock_homepage#topicsList">Chapter-wise practice</a>
              <a data-free-mock href="/login?mode=signup&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1">Free Mock Test 01 <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
          </details>
          <a href="/pyqs/pyq">PYQs</a>
          <details>
            <summary>Resources <svg aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <div class="sp-list">
              <a href="/iiser-iat-college-predictor">College Predictor</a>
              <a href="/news/iiser-iat-marks-vs-rank-2026">Marks vs Rank</a>
              <a href="/news/iiser-iat-formula-sheet">Formula Sheet</a>
              <a href="/news/iat-syllabus-2026-checklist">Syllabus Checklist</a>
              <a href="/news/iiser-iat-2027-preparation-strategy">Preparation Strategy</a>
              <a href="/#blog-announcements">Preparation guides</a>
            </div>
          </details>
          <a href="/#pricing">Pricing</a>
          <div class="sp-actions">
            <button class="sp-icon" id="themeToggleBtn" type="button" aria-label="Switch to dark theme" hidden>
              <svg class="sp-moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.8 14.2A8.8 8.8 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z"/></svg>
              <svg class="sp-sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>
              <span class="sp-mobile">Dark theme</span>
            </button>
            <a class="sp-login" href="/login">Log in</a>
            <a class="sp-button sp-desktop" id="roadmap-btn" href="/onboarding">Get started <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          </div>
        </nav>
      </div>
    </header>
    <dialog id="mobile-menu" aria-labelledby="menu-title">
      <div class="sp-menu-top">
        <strong id="menu-title">Menu</strong>
        <button type="button" class="sp-icon" aria-label="Close menu" autofocus><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button>
      </div>
    </dialog>
    <dialog id="mock-notice" aria-labelledby="notice-title" aria-describedby="notice-reason">
      <strong id="notice-title">Before you start Mock 01</strong>
      <p id="notice-reason"></p>
      <form method="dialog"><button class="sp-button" autofocus>Back to preparation</button></form>
    </dialog>

    <main id="main-content" tabindex="-1">
      <section class="sn-demo" aria-labelledby="sn-title">
        <div class="sn-sky">
          <div class="sp-wrap sn-opening">
            <div class="sn-copy">
              <p class="edition">IISER Aptitude Test <span>2027</span></p>
              <h1 id="sn-title">IAT Smart Notes, <span><em>chapter by chapter.<svg class="swash" aria-hidden="true" viewBox="0 0 360 28" preserveAspectRatio="none"><path d="M3 17Q84 2 192 4C246 4 333 9 357 21Q360 24 355 23C255 5 129 10 9 25C5 26 -1 20 3 17Z"/><path d="M45 24Q105 13 198 14Q144 15 48 26Z"/></svg></em></span></h1>
              <p class="lead">Understand difficult concepts, revise important formulas and practise IAT-level questions across Physics, Chemistry, Mathematics and Biology.</p>
              <div class="sp-ctas">
                <a class="sp-button" href="#chapters">Explore chapters <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
                <a class="text-link" href="#format-showcase" id="sn-try"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.4v7.2l5.7-3.6z" fill="currentColor" stroke="none"/></svg>Try a sample lesson</a>
              </div>
              <p class="start-note"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12l6 6L21 6"/></svg>Free revision previews. No sign-in required.</p>
            </div>
            <div class="sn-stack" id="sample" role="region" aria-roledescription="carousel" aria-label="Interactive notebook preview of Motion in a Plane" tabindex="0">
              <svg class="sn-doodle" viewBox="0 0 65 64" fill="none" aria-hidden="true">
                <path d="M36 38 13 15M51 31 47 5M28 52 3 47" stroke="currentColor" stroke-linecap="round" stroke-width="5"/>
              </svg>
              <svg class="sn-star" viewBox="0 0 50 54" aria-hidden="true"><path fill="#ffac17" d="M25 0q2 24 25 27-23 2-25 27Q23 29 0 27 23 24 25 0Z"/></svg>
              <article class="sn-paper">
                <div class="sn-binder" aria-hidden="true"></div>
                <div class="sn-tag">
                  <span>Physics</span> Motion in a Plane
                  <svg aria-hidden="true" viewBox="0 0 40 48"><path d="M11 22V6q0-9 10-9 9 0 9 9v28a12 12 0 0 1-24 0V12M15 12v21a3 3 0 1 0 6 0V7"/></svg>
                </div>
                <div class="sn-pages">
                  <div class="sn-page" id="nb-read">
                    <h2>Projectile motion</h2>
                    <svg class="sn-plot" viewBox="0 0 464 188" role="img" aria-label="Parabolic projectile path showing zero vertical velocity and constant horizontal velocity at peak height">
                      <defs>
                        <linearGradient id="arc-fill" x2="0" y2="1"><stop stop-color="#2498ff" stop-opacity=".18"/><stop stop-color="#2498ff" offset="1" stop-opacity=".02"/></linearGradient>
                        <radialGradient id="orb" cx=".35" cy=".25" r=".75"><stop stop-color="#ffe28a"/><stop offset=".63" stop-color="#ffb015"/><stop offset="1" stop-color="#f58609"/></radialGradient>
                      </defs>
                      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M29 158Q229 -60 429 158Z" fill="url(#arc-fill)"/>
                        <path d="M229 50v108M29 81h71v77" stroke="currentColor" opacity=".42" stroke-width="1.5" stroke-dasharray="4 5"/>
                        <path d="M29 17v141h420m-426-134 6-8 6 8m407 128 8 6-8 6" stroke="currentColor" stroke-width="1.9"/>
                        <path d="M29 158Q229 -60 429 158" stroke="var(--blue)" stroke-width="3.3" stroke-dasharray="6 7"/>
                        <path d="M29 158 100 81l-15 4m15-4-2 15M229 49h83l-11-6m11 6-11 6" stroke="var(--blue)" stroke-width="3.2"/>
                        <path d="M66 158q0-16-12-27" stroke="var(--sn-green)" stroke-width="2.5"/>
                        <path d="M394 34v43m-6-10 6 10 6-10" stroke="var(--sn-green)" stroke-width="3"/>
                        <path d="M193 78q38-5 72-3l-3 21-70 1Z" fill="var(--sn-spot)" transform="rotate(-3 228 84)"/>
                        <g fill="var(--blue)">
                          <circle cx="29" cy="158" r="4"/><circle cx="429" cy="158" r="4"/>
                        </g>
                        <circle class="sn-ball" cx="229" cy="49" r="11" fill="url(#orb)" stroke="#ce6b0d" stroke-width="1.25"/>
                      </g>
                      <g font-family="Georgia,serif" font-size="22" font-style="italic" fill="currentColor">
                        <text x="8" y="25">y</text><text x="442" y="181">x</text>
                        <text x="61" y="87" fill="var(--blue)">u</text><text x="258" y="37" fill="var(--blue)">vₓ</text>
                        <text x="203" y="91">v<tspan font-size="15" dy="4">y</tspan><tspan dy="-4"> = 0</tspan></text>
                        <text x="74" y="150" fill="var(--sn-green)">θ</text><text x="404" y="57" fill="var(--sn-green)">g</text>
                      </g>
                    </svg>
                    <p>At the highest point, <strong>vertical velocity is zero.</strong> Horizontal velocity stays constant if air resistance is ignored.</p>
                  </div>
                  <div class="sn-page" id="nb-revise" hidden>
                    <h2>Three things to remember</h2>
                    <ul class="sn-tips">
                      <li><strong>Horizontal motion</strong>Without air resistance, horizontal velocity remains constant throughout flight.</li>
                      <li><strong>Vertical motion</strong>Gravity decelerates the climb and accelerates the descent at 9.8 m/s².</li>
                      <li><strong>At the peak</strong>Vertical velocity vanishes, yet downward acceleration g is unchanged.</li>
                    </ul>
                  </div>
                  <div class="sn-page" id="nb-formula" hidden>
                    <h2>Projectile formulas</h2>
                    <p>For launch speed <i>u</i> at angle <i>θ</i> above level ground (no air resistance, uniform <i>g</i>):</p>
                    <dl class="sn-equations">
                      <div><dt>Time of flight</dt><dd>T = 2u sin θ / g</dd></div>
                      <div><dt>Peak height</dt><dd>H = u² sin² θ / (2g)</dd></div>
                      <div><dt>Range</dt><dd>R = u² sin(2θ) / g</dd></div>
                    </dl>
                  </div>
                  <div class="sn-page" id="nb-map" hidden>
                    <h2>One launch, two motions</h2>
                    <div class="sn-tree">
                      <strong>Initial velocity u</strong>
                      <div><b>Horizontal</b><i>u cos θ</i><span>Constant velocity</span></div>
                      <div><b>Vertical</b><i>u sin θ</i><span>Gravity acts here</span></div>
                    </div>
                    <p>Combine independent components at each instant to trace the parabolic trajectory.</p>
                  </div>
                  <div class="sn-page" id="nb-quiz" hidden>
                    <h2>Quick recall check</h2>
                    <p id="nb-prompt">A ball is thrown at 20 m/s, 60° above horizontal. Without air resistance, what is its speed at the peak?</p>
                    <div class="sn-answers" role="group" aria-labelledby="nb-prompt" data-quiz="notebook">
                      <button type="button" value="a">0 m/s</button>
                      <button type="button" value="b">10 m/s</button>
                      <button type="button" value="c">10√3 m/s</button>
                      <button type="button" value="d">20 m/s</button>
                    </div>
                    <p class="sn-fb" id="sn-feedback" role="status">Choose an answer to check your reasoning.</p>
                  </div>
                </div>
                <div class="sn-end">
                  <a href="/smart_notes/subjects/short-notes/physics/iat-motion-in-plane-short-notes">Read Motion in a Plane notes <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
                  <div class="sn-pager" hidden>
                    <button type="button" aria-label="Previous notebook slide" data-shift="-1"><svg aria-hidden="true"><use href="#sp-arrow"/></svg></button>
                    <span aria-live="polite" aria-atomic="true"><span class="sr-only">Slide </span>1 / 5</span>
                    <button type="button" aria-label="Next notebook slide" data-shift="1"><svg aria-hidden="true"><use href="#sp-arrow"/></svg></button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div class="sn-tray">
          <div class="sp-wrap sn-modes" role="tablist" aria-label="Explore the five SmartPrep learning formats">
            <button type="button" role="tab" id="tab-read" data-format="read" aria-selected="true" aria-controls="panel-read" tabindex="0">
              <span class="sn-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15M5.5 9l3 .6m-3 3 3 .6"/></svg></span><span>Detailed Read<small>See how it works</small></span>
            </button>
            <button type="button" role="tab" id="tab-revise" data-format="revise" aria-selected="false" aria-controls="panel-revise" tabindex="-1">
              <span class="sn-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h4"/></svg></span><span>Revision Notes<small>Recall key ideas</small></span>
            </button>
            <button type="button" role="tab" id="tab-formula" data-format="formula" aria-selected="false" aria-controls="panel-formula" tabindex="-1">
              <span class="sn-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 7V4H5l8 8-8 8h14v-3"/></svg></span><span>Formulas<small>Know when to apply</small></span>
            </button>
            <button type="button" role="tab" id="tab-map" data-format="map" aria-selected="false" aria-controls="panel-map" tabindex="-1">
              <span class="sn-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="2" width="8" height="6" rx="1.5"/><rect x="2" y="16" width="7" height="6" rx="1.5"/><rect x="15" y="16" width="7" height="6" rx="1.5"/><path d="M12 8v4M5.5 16v-4h13v4"/></svg></span><span>Concept Map<small>Connect the dots</small></span>
            </button>
            <button type="button" role="tab" id="tab-quiz" data-format="quiz" aria-selected="false" aria-controls="panel-quiz" tabindex="-1">
              <span class="sn-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3"/><rect x="9" y="2" width="6" height="5" rx="1.4"/><path d="m8 14 3 3 5-6"/></svg></span><span>Practice Questions<small>Check your recall</small></span>
            </button>
          </div>
        </div>
      </section>

      <section id="format-showcase" class="sn-showcase" aria-labelledby="showcase-title">
        <div class="sp-wrap">
          <div class="sn-showcase-head">
            <div>
              <p class="kicker">Sample chapter &middot; Physics &middot; Units and Measurements</p>
              <h2 id="showcase-title">One chapter. <em>Five ways</em> to master it.</h2>
              <p class="sn-showcase-lead">Understand a concept, revise what matters and practise applying your knowledge &mdash; all within one connected learning experience.</p>
            </div>
            <div class="sn-showcase-links">
              <a class="text-link" href="/smart_notes/subjects/short-notes/physics/iat-units-and-measurements-short-notes">Read free chapter preview <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
          </div>

          <div class="sn-stage">
            <div role="tabpanel" id="panel-read" aria-labelledby="tab-read" class="sn-panel">
              <div class="sn-panel-split">
                <div class="sn-panel-copy">
                  <h3>Dimensions &amp; the Principle of Homogeneity</h3>
                  <p>Every mechanical quantity decomposes into mass <b>[M]</b>, length <b>[L]</b> and time <b>[T]</b>. Dimensions never depend on the unit system you choose.</p>
                  <p class="sn-principle"><strong>Key principle:</strong> Only quantities with identical dimensions can be added, subtracted or equated: for A + B = C, always verify [A] = [B] = [C].</p>
                  <div class="sn-worked">
                    <strong>Worked example &mdash; van der Waals constants:</strong>
                    <span>In (P + a/V&sup2;)(V &minus; b) = RT (for 1 mol), [b] = [V] = [L&sup3;] and [a] = [P][V]&sup2; = [M L&#8309; T&#8315;&sup2;].</span>
                  </div>
                </div>
                <figure class="sn-panel-visual">
                  <svg viewBox="0 0 460 198" role="img" aria-label="Base dimensions M, L and T combine into Force, Work and Pressure">
                    <defs>
                      <marker id="sc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 1l8 4-8 4z" fill="currentColor"/>
                      </marker>
                    </defs>
                    <g font-family="Poppins, sans-serif" font-size="12" text-anchor="middle">
                      <rect x="8" y="14" width="90" height="38" rx="9" class="diag-base"/>
                      <text x="53" y="38" font-weight="600" fill="currentColor">[M] Mass</text>
                      <rect x="8" y="79" width="90" height="38" rx="9" class="diag-base"/>
                      <text x="53" y="103" font-weight="600" fill="currentColor">[L] Length</text>
                      <rect x="8" y="144" width="90" height="38" rx="9" class="diag-base"/>
                      <text x="53" y="168" font-weight="600" fill="currentColor">[T] Time</text>
                      <path d="M98 33h40v65h22m-62 0h62m-62 65h40v-65" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>
                      <path d="M138 98h22" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#sc-arr)"/>
                      <rect x="166" y="64" width="118" height="68" rx="11" class="diag-mid"/>
                      <text x="225" y="93" font-weight="600" fill="var(--blue)">Force = m &times; a</text>
                      <text x="225" y="114" font-family="Georgia, serif" font-style="italic" font-size="13.5" fill="currentColor">[M L T&#8315;&sup2;]</text>
                      <path d="M284 82h28V46h22m-50 68h28v38h22" fill="none" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#sc-arr)"/>
                      <rect x="338" y="16" width="114" height="58" rx="9" class="diag-out"/>
                      <text x="395" y="40" font-weight="600" fill="currentColor">Work (F&middot;d)</text>
                      <text x="395" y="60" font-family="Georgia, serif" font-style="italic" font-size="12.5" fill="var(--blue)">[M L&sup2; T&#8315;&sup2;]</text>
                      <rect x="338" y="122" width="114" height="58" rx="9" class="diag-out"/>
                      <text x="395" y="146" font-weight="600" fill="currentColor">Pressure (F/A)</text>
                      <text x="395" y="166" font-family="Georgia, serif" font-style="italic" font-size="12.5" fill="var(--blue)">[M L&#8315;&sup1; T&#8315;&sup2;]</text>
                    </g>
                  </svg>
                </figure>
              </div>
            </div>

            <div role="tabpanel" id="panel-revise" aria-labelledby="tab-revise" class="sn-panel" hidden>
              <div class="sn-revise-grid">
                <div>
                  <h3>Core concepts to recall</h3>
                  <ul class="sn-clean-list">
                    <li><strong>2019 SI base anchor:</strong> Metre (c), kilogram (h), second (&Delta;&nu;<sub>Cs</sub>), ampere (e), kelvin (k<sub>B</sub>), mole (N<sub>A</sub>) and candela (K<sub>cd</sub>) are fixed by fundamental constants.</li>
                    <li><strong>Dimensionless with SI units:</strong> Plane angle (radian) and solid angle (steradian) have dimension [M&#8304; L&#8304; T&#8304;].</li>
                    <li><strong>Round-half-to-even:</strong> An exact trailing 5 rounds to the nearest even digit (2.345 &rarr; 2.34; 2.355 &rarr; 2.36).</li>
                  </ul>
                </div>
                <div class="sn-mistake-col">
                  <h3>Common conceptual mistakes</h3>
                  <ul class="sn-clean-list">
                    <li><strong>Subtracting errors in quotients:</strong> For Z = A/B, worst-case relative errors always <em>add</em> (&Delta;Z/Z = &Delta;A/A + &Delta;B/B).</li>
                    <li><strong>Matching dimensions = same quantity:</strong> Work and torque share [M L&sup2; T&#8315;&sup2;] yet represent distinct physics.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div role="tabpanel" id="panel-formula" aria-labelledby="tab-formula" class="sn-panel" hidden>
              <dl class="sn-vault-list">
                <div>
                  <dt>Principle of Homogeneity</dt>
                  <dd class="sn-math">[LHS] = [RHS]</dd>
                  <dd class="sn-vars">Valid for every term in an additive physical equation; cannot determine pure constants.</dd>
                </div>
                <div>
                  <dt>Power-law error propagation</dt>
                  <dd class="sn-math">&Delta;Z/Z = p(&Delta;A/A) + q(&Delta;B/B) + r(&Delta;C/C)</dd>
                  <dd class="sn-vars">For Z = A<sup>p</sup>B<sup>q</sup>/C<sup>r</sup> (small errors). Multiply by 100 for percentage error.</dd>
                </div>
                <div>
                  <dt>Vernier calliper least count</dt>
                  <dd class="sn-math">LC = 1 MSD &minus; 1 VSD = 1 MSD / n</dd>
                  <dd class="sn-vars">Reading = (MSR + VSR &times; LC) &minus; zero error (keep sign). Units match MSD (usually mm or cm).</dd>
                </div>
                <div>
                  <dt>Screw gauge least count</dt>
                  <dd class="sn-math">LC = Pitch / N</dd>
                  <dd class="sn-vars">Pitch = distance per full turn; N = circular scale divisions. Subtract signed zero error.</dd>
                </div>
              </dl>
            </div>

            <div role="tabpanel" id="panel-map" aria-labelledby="tab-map" class="sn-panel" hidden>
              <div class="sn-cmap">
                <p class="sn-cmap-hint">Select any topic node to inspect its core idea (public summary preview).</p>
                <div class="sn-cmap-root">Units &amp; Measurements</div>
                <div class="sn-cmap-nodes" role="group" aria-label="Units and Measurements concept map nodes">
                  <button type="button" aria-pressed="true" data-node="si">SI Base Units</button>
                  <button type="button" aria-pressed="false" data-node="sig">Significant Figures</button>
                  <button type="button" aria-pressed="false" data-node="dim">Dimensions</button>
                  <button type="button" aria-pressed="false" data-node="err">Error Analysis</button>
                  <button type="button" aria-pressed="false" data-node="inst">Instruments</button>
                </div>
                <div class="sn-cmap-detail" id="cmap-detail" role="status">
                  <strong>SI Base Units:</strong> 7 base units anchored to invariant constants (c, h, &Delta;&nu;<sub>Cs</sub>, e, k<sub>B</sub>, N<sub>A</sub>, K<sub>cd</sub>), plus radian and steradian as dimensionless supplementary units.
                </div>
              </div>
            </div>

            <div role="tabpanel" id="panel-quiz" aria-labelledby="tab-quiz" class="sn-panel" hidden>
              <div class="sn-showcase-quiz">
                <p class="sn-q-label">Physics &middot; Units &amp; Measurements &middot; Concept Check</p>
                <h3 id="sc-q-prompt">Which pair of quantities have units in SI but are completely dimensionless?</h3>
                <div class="sn-answers" role="group" aria-labelledby="sc-q-prompt" data-quiz="showcase">
                  <button type="button" value="a">Frequency and angular velocity</button>
                  <button type="button" value="b">Plane angle and solid angle</button>
                  <button type="button" value="c">Strain and refractive index</button>
                  <button type="button" value="d">Relative density and dielectric constant</button>
                </div>
                <p class="sn-fb" id="sc-feedback" role="status">Choose an option to check your reasoning. No sign-in required.</p>
              </div>
            </div>

            <div class="sn-stage-foot">
              <p>Showing a free preview from <strong>Units and Measurements</strong>. Full interactive chapters live inside the SmartPrep dashboard.</p>
              <a class="sp-button sn-btn-sm" data-complete-lesson="phy_units" href="/login?redirect=%2Fdashboard-react%2Findex.html%3Fchapter%3Dphy_units" rel="nofollow">Open complete lesson <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
          </div>
        </div>
      </section>

      <section id="chapters" class="sn-library" aria-labelledby="library-title">
        <div class="sp-wrap">
          <div class="sn-find">
            <div>
              <p class="kicker">Chapter library</p>
              <h2 id="library-title">Find your <em>chapter.</em></h2>
              <p class="sn-meta-note">NCERT Class 11 &amp; 12 aligned &middot; Updated for IAT 2027 (Dec 2026) &middot; <a href="/about">Editorial methodology</a> &middot; <a href="/contact-us">Report a correction</a></p>
            </div>
            <label class="sn-search" hidden>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
              <input type="search" id="searchInput" aria-label="Search chapters, subjects or topics" aria-controls="results" placeholder="Search chapter or topic (e.g. Bernoulli)" autocomplete="off" />
              <button type="button" id="sn-search-clear" class="sn-clear-icon" aria-label="Clear search" hidden>&times;</button>
              <kbd>/</kbd>
            </label>
          </div>
          <nav class="sn-subjects" aria-label="Browse notes by subject">
            <a class="sn-subject physics" href="#physics" aria-controls="physics">
              <svg class="subject-icon" viewBox="0 0 40 40" aria-hidden="true">
                <g class="shells">
                  <ellipse cx="20" cy="20" rx="16" ry="6.4"/>
                  <ellipse cx="20" cy="20" rx="16" ry="6.4" transform="rotate(60 20 20)"/>
                  <ellipse cx="20" cy="20" rx="16" ry="6.4" transform="rotate(120 20 20)"/>
                  <circle cx="36" cy="20" r="2" fill="currentColor" stroke="none"/>
                </g>
                <circle cx="20" cy="20" r="3.1" fill="currentColor" stroke="none"/>
              </svg>
              <span>Physics<small>28 chapters &middot; Motion, circuits &amp; optics</small></span>
              <svg aria-hidden="true"><use href="#sp-chevron"/></svg>
            </a>
            <a class="sn-subject chemistry" href="#chemistry" aria-controls="chemistry">
              <svg class="subject-icon" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M14 5h12M16 5v12L7 31q-2 4 3 4h20q5 0 3-4l-9-14V5"/>
                <path d="M13 23c5-4 9 3 14 0l6 8q2 4-3 4H10q-5 0-3-4Z" fill="currentColor" fill-opacity=".23"/>
                <g fill="currentColor" stroke="none"><circle cx="16" cy="29" r="1.8"/><circle cx="23" cy="27" r="1.5"/><circle cx="20" cy="15" r="1.6"/></g>
              </svg>
              <span>Chemistry<small>19 chapters &middot; Bonding &amp; reactions</small></span>
              <svg aria-hidden="true"><use href="#sp-chevron"/></svg>
            </a>
            <a class="sn-subject maths" href="#maths" aria-controls="maths">
              <svg class="subject-icon" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M5 14q2-5 8-5h21M15 10c0 12-1 18-6 22m17-22-1 16q0 9 8 4" stroke-width="4.2"/>
              </svg>
              <span>Mathematics<small>14 chapters &middot; Algebra &amp; calculus</small></span>
              <svg aria-hidden="true"><use href="#sp-chevron"/></svg>
            </a>
            <a class="sn-subject biology" href="#biology" aria-controls="biology">
              <svg class="subject-icon" viewBox="0 0 40 40" aria-hidden="true">
                <g transform="rotate(32 20 20)">
                  <path d="M11 4c0 15 18 17 18 32M29 4c0 15-18 17-18 32" stroke-width="2.7"/>
                  <path d="M12 8h16M15 14h10M15 26h10m-13 6h16"/>
                </g>
              </svg>
              <span>Biology<small>10 units + 8 guides &middot; Cells &amp; genetics</small></span>
              <svg aria-hidden="true"><use href="#sp-chevron"/></svg>
            </a>
          </nav>

          <div class="sn-tools" hidden>
            <p role="status" id="sn-summary"></p>
            <button type="button" class="text-link" id="sn-reset">Clear</button>
          </div>
          <p class="sn-empty" id="sn-empty" role="status" hidden>No matching chapters found. Try a subject name or a topic such as <em>Bernoulli</em>, <em>VSEPR</em>, <em>integration</em> or <em>Mendelian genetics</em>.</p>

          <div id="results">
{subjects_html}
          </div>
        </div>
      </section>

      <section class="sn-dashboard" aria-labelledby="dashboard-notes">
        <div class="sp-wrap sn-dash-grid">
          <div class="sn-dash-copy">
            <p class="kicker">Smart Notes in your dashboard</p>
            <h2 id="dashboard-notes">Go beyond <em>short notes.</em></h2>
            <p>Explore complete chapter lessons, visual revision notes, formula collections, concept maps and practice questions inside your personal IAT preparation dashboard.</p>
            <div class="sp-ctas">
              <a class="sp-button" data-lessons data-signup-cta="dashboard_band" href="/login?mode=signup&amp;redirect=%2Fdashboard-react%2Findex.html%3FreturnTo%3Dsmart_lessons" rel="nofollow">Start learning for free <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
              <a class="text-link" href="#chapters">Explore available lessons <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
            <p class="sn-dash-note">The first lesson in each subject is free after sign-in. Remaining lessons require a Pro Pass. Study formats vary by chapter.</p>
          </div>
          <div class="sn-dash-mock" role="img" aria-label="Sample layout of a SmartPrep dashboard chapter lesson showing Detailed Read, Revision Notes, Formulas, Concept Map and Practice tabs">
            <div class="sn-mock-bar">
              <span>Physics &middot; Chapter 1</span>
              <span class="sn-mock-sample">Sample preview</span>
            </div>
            <h3>Units and Measurements</h3>
            <ul class="sn-mock-tabs" aria-hidden="true">
              <li class="is-on">Detailed Read</li>
              <li>Revision Notes</li>
              <li>Formulas</li>
              <li>Concept Map</li>
              <li>Practice</li>
            </ul>
            <div class="sn-mock-items" aria-hidden="true">
              <div><strong>Module 1</strong><span>The International System of Units (SI)</span></div>
              <div><strong>Module 2</strong><span>Significant figures &amp; rounding rules</span></div>
              <div><strong>Module 3</strong><span>Dimensions &amp; homogeneity checks</span></div>
              <div><strong>Module 4</strong><span>Interactive Vernier &amp; screw gauge labs</span></div>
            </div>
          </div>
        </div>
      </section>

      <section class="sn-prep" aria-labelledby="prep-title">
        <div class="sp-wrap">
          <div class="sn-prep-head">
            <p class="kicker">Next steps</p>
            <h2 id="prep-title">Complete your IAT preparation</h2>
          </div>
          <ul class="sn-prep-grid">
            <li><a href="/news/iiser-iat-formula-sheet"><strong>IAT master formula sheet</strong><span>Quick equation reference across PCMB</span></a></li>
            <li><a href="/pyqs/pyq"><strong>IAT previous-year questions</strong><span>Practise official past-paper questions</span></a></li>
            <li><a href="/mock_test/full_mock_test_homepage"><strong>Full-length mock tests</strong><span>Timed 180-minute IAT simulations</span></a></li>
            <li><a href="/mock_test/quick_mock_homepage"><strong>Subject-wise mock tests</strong><span>Focused chapter &amp; quick practice drills</span></a></li>
            <li><a href="/news/iat-syllabus-2026-checklist"><strong>Interactive syllabus checklist</strong><span>Track coverage chapter by chapter</span></a></li>
            <li><a href="/news/iiser-iat-2027-preparation-strategy"><strong>IAT preparation strategy</strong><span>Plan weekly study and revision cycles</span></a></li>
          </ul>
        </div>
      </section>

      <section id="faqs" class="faq" aria-labelledby="faq-title">
        <div class="sp-wrap faq-layout">
          <div class="faq-intro">
            <p class="kicker">IISER IAT 2027</p>
            <h2 id="faq-title">Questions about <em>Smart Notes?</em></h2>
            <a class="text-link" href="/pyqs/pyq">Practise previous year questions <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          </div>
          <div>
{faqs_html}
          </div>
        </div>
      </section>
    </main>

    <footer class="sp-footer">
      <div class="sp-wrap">
        <div class="foot-links">
          <div class="foot-brand">
            <a class="sp-brand" href="/"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></a>
            <p>IISER SmartPrep is an independent learning platform built to help curious minds prepare for the IISER Aptitude Test through structured learning, revision and examination practice.</p>
            <p><a href="/news/sciprep-nest-study-material-launch">Explore NEST resources</a> or visit <a href="https://sciprep.in">SciPrep.in ↗</a>.</p>
          </div>
          <nav aria-labelledby="foot-group-0">
            <h2 id="foot-group-0">Learn</h2>
            <a href="#chapters">Smart Notes</a>
            <a href="/news/iiser-iat-formula-sheet?subject=physics#physics-formulas">Physics</a>
            <a href="/news/iiser-iat-formula-sheet?subject=chemistry#chemistry-formulas">Chemistry</a>
            <a href="/news/iiser-iat-formula-sheet?subject=math#mathematics-formulas">Mathematics</a>
            <a href="/news/iiser-iat-formula-sheet?subject=biology#biology-formulas">Biology</a>
          </nav>
          <nav aria-labelledby="foot-group-1">
            <h2 id="foot-group-1">Practise</h2>
            <a href="/mock_test/full_mock_test_homepage">Full Mock Tests</a>
            <a href="/mock_test/quick_mock_homepage">Quick Mock Tests</a>
            <a href="/pyqs/pyq">Previous Year Questions</a>
            <a href="/pyqs/pyq-download">Download Past Papers</a>
            <a href="/#mock-tests">Exam Preview</a>
            <a href="/news/iiser-iat-mock-test">Free IAT Mock Guide</a>
          </nav>
          <nav aria-labelledby="foot-group-2">
            <h2 id="foot-group-2">Preparation Resources</h2>
            <a href="/news/iiser-iat-formula-sheet">Master Formula Sheet</a>
            <a href="/iiser-iat-college-predictor">IISER College Predictor</a>
            <a href="/news/iiser-iat-marks-vs-rank-2026">Marks vs Rank</a>
            <a href="/news/iat-syllabus-2026-checklist">Syllabus Checklist</a>
            <a href="/news/iiser-iat-2027-preparation-strategy">Preparation Strategy</a>
            <a href="/news-and-announcements">All Preparation Guides</a>
          </nav>
          <nav aria-labelledby="foot-group-3">
            <h2 id="foot-group-3">Company &amp; Support</h2>
            <a href="/#pricing">Pricing</a>
            <a href="/about">About Us</a>
            <a href="/contact-us">Contact</a>
            <a href="/#faqs">Preparation FAQs</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Refund Policy</a>
          </nav>
        </div>
        <div class="foot-legal">
          <p>&copy; <span id="copyright-year">2026</span> IISER SmartPrep. All rights reserved.</p>
          <p>SmartPrep is an independent preparation platform and is not officially affiliated with IISER institutions or their admissions authorities.</p>
          <a href="#top">Back to top &uarr;</a>
        </div>
      </div>
    </footer>
  </body>
</html>
"""
    HUB_PATH.write_text(doc, encoding="utf-8")
    print(f"Wrote {HUB_PATH} ({len(doc.encode('utf-8'))} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
