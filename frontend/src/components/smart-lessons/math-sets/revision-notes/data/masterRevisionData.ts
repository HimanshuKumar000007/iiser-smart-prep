import { FormulaItem, ConceptTrapItem, GraphTransformationRow } from '../types';

export const CHEAT_SHEET_SETS: FormulaItem[] = [
  { id: 'cs-1', title: 'Total Subsets & Power Set', latex: '|\\mathcal{P}(A)| = 2^n,\\quad |\\mathcal{P}(\\mathcal{P}(A))| = 2^{2^n}' },
  { id: 'cs-2', title: 'Proper & Non-Empty Proper Subsets', latex: '\\text{Proper} = 2^n - 1,\\quad \\text{Non-empty Proper} = 2^n - 2 \\; (n \\ge 1)' },
  { id: 'cs-3', title: 'Subsets with k Fixed Elements', latex: '\\text{Count} = 2^{n - k}, \\qquad \\text{Size-}r \\text{ subsets} = \\binom{n}{r}' },
  { id: 'cs-4', title: "De Morgan's Laws", latex: '(A \\cup B)^c = A^c \\cap B^c, \\qquad (A \\cap B)^c = A^c \\cup B^c' },
  { id: 'cs-5', title: 'Set Difference & Symmetric Diff', latex: 'A - B = A \\cap B^c, \\quad A \\Delta B = (A-B)\\cup(B-A) = (A\\cup B)-(A\\cap B)' },
  { id: 'cs-6', title: 'Inclusion-Exclusion (2 Sets)', latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)' },
  { id: 'cs-7', title: 'Inclusion-Exclusion (3 Sets)', latex: 'n(A\\cup B\\cup C) = \\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)' },
  { id: 'cs-8', title: 'Cartesian Product Counting', latex: 'n(A \\times B) = n(A)n(B), \\quad n((A\\times B)\\cap(B\\times A)) = [n(A\\cap B)]^2' },
];

export const CHEAT_SHEET_REL_FUNC: FormulaItem[] = [
  { id: 'rf-1', title: 'Total & Reflexive Relations (|A| = n)', latex: 'N_{\\text{rel}}(A\\to B) = 2^{mn}, \\quad N_{\\text{rel}}(A) = 2^{n^2}, \\quad N_{\\text{ref}} = 2^{n^2 - n}' },
  { id: 'rf-2', title: 'Symmetric & Ref-Sym Relations', latex: 'N_{\\text{sym}} = 2^{\\frac{n(n+1)}{2}}, \\qquad N_{\\text{ref \\& sym}} = 2^{\\frac{n(n-1)}{2}}' },
  { id: 'rf-3', title: 'Antisymmetric Relations', latex: 'N_{\\text{antisym}} = 2^n \\cdot 3^{\\frac{n(n-1)}{2}}' },
  { id: 'rf-4', title: 'Equivalence Partition Criterion', latex: 'R \\text{ is Equivalence} \\iff \\text{Ref} + \\text{Sym} + \\text{Trans};\\quad [a]=[b] \\text{ or } [a]\\cap[b]=\\emptyset' },
  { id: 'rf-5', title: 'Total & Injective Functions (|A|=m, |B|=n)', latex: 'N_{\\text{func}} = n^m, \\qquad N_{\\text{1-1}} = \\frac{n!}{(n-m)!}\\; (n \\ge m), \\qquad N_{\\text{bij}} = n!\\; (m=n)' },
  { id: 'rf-6', title: 'Surjective (Onto) Functions Count', latex: 'N_{\\text{onto}} = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n - k)^m \\; (m \\ge n)' },
  { id: 'rf-7', title: 'Composition & Inverse Identities', latex: '(f \\circ g)(x) = f(g(x)), \\quad (f \\circ g)^{-1} = g^{-1} \\circ f^{-1}, \\quad (f^{-1})^{-1} = f' },
];

export const TRANSFORMATION_CHEAT_ROWS: GraphTransformationRow[] = [
  { expression: 'y = f(x) + a', effect: 'Vertical shift ↑ by a (↓ if a < 0)', domainImpact: 'Unchanged', rangeImpact: 'Shifts by +a', mistake: 'Applying shift horizontally' },
  { expression: 'y = f(x - a)', effect: 'Horizontal shift → by a (← if a < 0)', domainImpact: 'Shifts by +a', rangeImpact: 'Unchanged', mistake: 'Shifting left for x − a' },
  { expression: 'y = -f(x)', effect: 'Reflection across x-axis', domainImpact: 'Unchanged', rangeImpact: 'Negated (−Range)', mistake: 'Reflecting across y-axis' },
  { expression: 'y = f(-x)', effect: 'Reflection across y-axis', domainImpact: 'Negated (−Dom)', rangeImpact: 'Unchanged', mistake: 'Flipping vertically' },
  { expression: 'y = af(x)', effect: 'Vertical stretch (|a|>1) / shrink (0<|a|<1); flip x if a<0', domainImpact: 'Unchanged', rangeImpact: 'Multiplied by a', mistake: 'Forgetting interval flips if a < 0' },
  { expression: 'y = f(ax)', effect: 'Horizontal shrink (|a|>1) / stretch (0<|a|<1); flip y if a<0', domainImpact: 'Divided by a', rangeImpact: 'Unchanged', mistake: 'Stretching when |a| > 1' },
  { expression: 'y = |f(x)|', effect: 'Fold below-x-axis parts upward', domainImpact: 'Unchanged', rangeImpact: '{|y| : y ∈ Range(f)}', mistake: 'Deleting y < 0 branch' },
  { expression: 'y = f(|x|)', effect: 'Drop x < 0; mirror x ≥ 0 over y-axis', domainImpact: 'Symmetric from Dom∩[0,∞)', rangeImpact: 'f(Dom ∩ [0, ∞))', mistake: 'Mirroring x < 0 side' },
];

export const HIGH_PRIORITY_TRAPS_28: ConceptTrapItem[] = [
  { id: 't1', trap: 'Equating ∅ with {0} or {∅}.', correction: 'n(∅) = 0, while n({0}) = n({∅}) = 1.' },
  { id: 't2', trap: 'Confusing x ∈ A with x ⊆ A.', correction: '∈ denotes element membership; ⊆ denotes subset inclusion between sets.' },
  { id: 't3', trap: 'Including 0 in natural numbers ℕ.', correction: 'NCERT/IAT defines ℕ = {1, 2, 3, …}; Whole numbers 𝕎 = {0, 1, 2, …}.' },
  { id: 't4', trap: 'Counting duplicate entries inside roster braces.', correction: '{a, a, b} = {a, b} has cardinality 2, not 3.' },
  { id: 't5', trap: 'Applying 2ⁿ − 2 non-empty proper subsets formula when n = 0.', correction: 'Formula 2ⁿ − 2 requires n ≥ 1; for ∅, count is 0.' },
  { id: 't6', trap: 'Assuming 𝒫(A) ∪ 𝒫(B) = 𝒫(A ∪ B).', correction: 'Only holds if A ⊆ B or B ⊆ A (equality fails whenever elements come from both A\\B and B\\A).' },
  { id: 't7', trap: 'Enclosing +∞ or −∞ in square brackets [ ].', correction: 'Infinity is never a real number; always use open parentheses (-∞, ∞).' },
  { id: 't8', trap: 'Assuming intersection of two intervals cannot be a single point.', correction: '[1, 3] ∩ [3, 5] = {3}, a closed singleton.' },
  { id: 't9', trap: 'Forgetting to flip ∪ and ∩ under De Morgan’s complement.', correction: '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.' },
  { id: 't10', trap: 'Assuming A − B = B − A or A − (B − C) = (A − B) − C.', correction: 'Set difference is neither commutative nor associative.' },
  { id: 't11', trap: 'Cancelling A from A ∪ B = A ∪ C to infer B = C.', correction: 'Needs BOTH A ∪ B = A ∪ C AND A ∩ B = A ∩ C.' },
  { id: 't12', trap: 'Reading "A and B" in Venn word problems as "ONLY A and B".', correction: '"A and B" is n(A ∩ B), which still contains n(A ∩ B ∩ C).' },
  { id: 't13', trap: 'Assuming A × B = B × A for unequal non-empty sets.', correction: 'Order matters: (1, 2) ≠ (2, 1), so A × B ≠ B × A.' },
  { id: 't14', trap: 'Thinking A × ∅ equals A.', correction: 'A × ∅ = ∅ always.' },
  { id: 't15', trap: 'Assuming "antisymmetric" means "not symmetric".', correction: 'Identity I_A and ∅ are BOTH symmetric and antisymmetric!' },
  { id: 't16', trap: 'Marking ∅ on a non-empty set A as reflexive.', correction: '∅ lacks (a, a), so it is NOT reflexive, though vacuously symmetric & transitive.' },
  { id: 't17', trap: 'Using inverse-pair flips in transitivity proofs without proving symmetry first.', correction: '(a, b) ∈ R and (c, b) ∈ R gives (a, c) only if symmetry turns (c, b) into (b, c).' },
  { id: 't18', trap: 'Confusing Codomain with Range.', correction: 'Range(f) ⊆ Codomain(f); equality holds iff f is onto (surjective).' },
  { id: 't19', trap: 'Declaring f = g solely from identical simplified algebraic rules.', correction: '(x²−1)/(x−1) and x+1 differ at x = 1; domains must match completely.' },
  { id: 't20', trap: 'Thinking odd-root √[3]{x} requires x ≥ 0.', correction: 'Only even-order roots require radicand ≥ 0; ∛(−8) = −2.' },
  { id: 't21', trap: 'Omitting leading-ratio edge cases in rational quadratic discriminant range.', correction: 'Always test y = a/p directly where (py − a)x² vanishes.' },
  { id: 't22', trap: 'Claiming f(x) = x² is inherently non-invertible without checking domain/codomain.', correction: 'f: [0, ∞) → [0, ∞) IS bijective with inverse √x.' },
  { id: 't23', trap: 'Reading f⁻¹(x) as 1/f(x).', correction: 'f⁻¹ denotes inverse function under composition, not multiplicative reciprocal.' },
  { id: 't24', trap: 'Forgetting order reversal in (f ∘ g)⁻¹.', correction: '(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹.' },
  { id: 't25', trap: 'Writing √(x²) = x instead of |x|.', correction: 'For negative x, √(x²) = −x = |x|.' },
  { id: 't26', trap: 'Writing ⌊−1.2⌋ = −1 and {−1.2} = 0.2.', correction: '⌊−1.2⌋ = −2 and {−1.2} = −1.2 − (−2) = +0.8 ∈ [0, 1).' },
  { id: 't27', trap: 'Thinking sgn(x) and |x|/x are identical everywhere.', correction: '|x|/x is undefined at x = 0, whereas sgn(0) = 0.' },
  { id: 't28', trap: 'Reading y = f(2x − 6) as a right shift by 6 and horizontal stretch by 2.', correction: 'Factor f(2(x − 3)): horizontal COMPRESSION by 1/2, shifted right by 3!' },
];

export const FINAL_RAPID_RECALL: string[] = [
  'Set basics: well-definedness, ℕ = {1,2,3,…}, repetition ignored, ∅ ≠ {0} ≠ {∅}.',
  'Subsets: 2ⁿ total, 2ⁿ−1 proper, 2ⁿ−2 non-empty proper (n ≥ 1), 2ⁿ⁻ᵏ fixing k elements.',
  'Intervals: ∞ is always open (); complement flips [ ] ↔ ( ); check boundary points individually.',
  'De Morgan + Absorption simplify multi-set algebra; set operations mirror OR, AND, NOT, XOR.',
  'Three-set PIE: add singles, subtract pairs, add triples; fill Venn regions innermost → outermost.',
  'Relations on n items: 2^(n²) total, 2^(n²−n) reflexive, 2^(n(n+1)/2) symmetric, 2ⁿ·3^(n(n−1)/2) antisymmetric.',
  'Equivalence relation (Ref+Sym+Trans) ⇔ mutually disjoint equivalence classes partitioning A.',
  'Functions: Vertical Line Test (validity), Horizontal Line Test (injectivity); Range = Codomain (surjectivity).',
  'Counts (|A|=m, |B|=n): nᵐ functions, P(n,m) injections, n! bijections (m=n), PIE for surjections.',
  'Inverse exists iff bijective; swaps Dom/Range; reflects over y = x; (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹.',
  'Algebra: simplify domains BEFORE algebraic cancellation; Quotient also drops g(x) = 0.',
  'Special curves: √(x²) = |x|; sgn(0) = 0; ⌊−1.2⌋ = −2; {x} = x − ⌊x⌋ ∈ [0, 1) periodic with T = 1.',
  'Transformations: inner x-ops reverse (f(x−h) right, f(ax) shrinks); |f(x)| flips bottom up; f(|x|) mirrors x ≥ 0.',
];
