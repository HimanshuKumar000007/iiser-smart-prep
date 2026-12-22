import katex from 'katex';
import { latexToReadableText } from './katexAccessibility';

export interface QuizMathSegment {
  type: 'text' | 'inline-math' | 'block-math';
  content: string;
  readable?: string;
}

const DELIMITER_SPLIT_RE = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g;

const BARE_CALCULUS_OR_LATEX_RE = new RegExp(
  [
    // Explicit calculus sequences in plain text, e.g. "lim_{x->inf}", "sum_{r=1}^{10}", "integral_0^{pi/2}", "integral_1_to_3"
    String.raw`lim_\{[^}]+\}(?:\s*\([^)]+\))?`,
    String.raw`sum_\{[^}]+\}(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)?`,
    String.raw`integral_(?:\{[^}]+\}|[0-9A-Za-z¹-]+)(?:_to_(?:\{[^}]+\}|[0-9A-Za-z¹-]+)|(?:\^\{[^}]+\}|\^[0-9A-Za-z¹]+)?)`,
    // Bare TeX expressions like \frac{1}{2} F \Delta L or \sqrt{M^2 - m^2} or \mu_0 \pi r^2
    String.raw`\\(?:frac|dfrac|tfrac|sqrt|overline|bar|Delta|theta|phi|Phi|rho|omega|Omega|sigma|mu|lambda|pi|alpha|beta|gamma|epsilon|tau|times|cdot|approx|leq|geq|neq|to|implies|pm|div)\b(?:\s*(?:\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}|\[[^\]]+\]|[_^](?:\{[^}]+\}|[A-Za-z0-9]+)|[+\-*/=<>()0-9A-Za-z.,]*))*`,
  ].join('|'),
  'g'
);

/**
 * Formats plain-text mathematical operators, set symbols, powers, and Greek identifiers
 * into crisp Unicode without corrupting chemical formulas, units, or ordinary words.
 */
export function formatPlainMathProse(raw: string): string {
  if (!raw) return '';
  let text = raw;

  // Set intersection / union / symmetric difference / composition in unambiguous set/function contexts
  // Handles subscripted relation/set identifiers like R₁ ∪ R₂, R₁ ∩ R₂, R₁ ∘ R₂ without corrupting English words
  text = text.replace(/\bphi\b/g, '∅');
  text = text.replace(/(?:(?<![A-Za-z0-9])([A-Z](?:['′]|[\u2080-\u2089])?)|([)'\}\]]))\s+n\s+([A-Z({\[]|[A-Z]['′])/g, '$1$2 ∩ $3');
  text = text.replace(/(?:(?<![A-Za-z0-9])([A-Z](?:['′]|[\u2080-\u2089])?)|([)'\}\]]))\s+U\s+([A-Z({\[]|[A-Z]['′])/g, '$1$2 ∪ $3');
  text = text.replace(/\b([A-Z][\u2080-\u2089]?)\s+Delta\s+([A-Z][\u2080-\u2089]?)\b/g, '$1 Δ $2');
  text = text.replace(/(?<![A-Za-z0-9])([fghRST](?:['′]|[\u2080-\u2089])?)\s+o\s+([fghRST](?:['′]|[\u2080-\u2089])?)(?![A-Za-z])/g, '$1 ∘ $2');

  // Function mappings & domains (e.g. "f: R -> R", "A -> B") and limit arrows
  text = text.replace(/<->|<=>/g, '↔');
  text = text.replace(/=>/g, '⇒');
  text = text.replace(/->/g, '→');
  text = text.replace(/>=/g, '≥');
  text = text.replace(/<=/g, '≤');
  text = text.replace(/!=/g, '≠');

  // Square roots in prose like sqrt(1 + x), sqrt(2) -> √(1 + x), √2
  text = text.replace(/\bsqrt\(([^()\n]+)\)/g, (_, inner: string) => {
    const trimmed = inner.trim();
    return /^[A-Za-z0-9]$/.test(trimmed) ? `√${trimmed}` : `√(${trimmed})`;
  });

  // Exponents like 2^12, x^2, (1+x)^2, e^(2x), 10^{-5} -> clean superscripts when simple digits/signs
  const SUP_MAP: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', 'n': 'ⁿ', 'i': 'ⁱ', 'x': 'ˣ', 'y': 'ʸ', 'k': 'ᵏ', 'r': 'ʳ',
  };
  text = text.replace(/([A-Za-z0-9)\]])\^\{?(-?\d+|[nkxyri])\}?/g, (full, base: string, exp: string) => {
    const mapped = [...exp].map((ch) => SUP_MAP[ch] ?? '').join('');
    return mapped.length === exp.length ? `${base}${mapped}` : full;
  });

  // Clean multiplication asterisks in pure algebraic/numeric contexts, e.g., "3 * 4" or "5 * sqrt(2)"
  // Avoid matching markdown bullets or chemistry without spaces if not needed; require space on both sides
  text = text.replace(/(^|\s)\*(\s)/g, '$1×$2');

  return text;
}

function normalizeBareLatexSnippet(raw: string): string {
  let s = raw.trim();
  s = s.replace(/^lim_\{([^}]+)\}/, (_, cond: string) => {
    const cleanedCond = cond.replace(/\binf\b/g, '\\infty').replace(/->/g, '\\to ');
    return `\\lim_{${cleanedCond}}`;
  });
  s = s.replace(/^sum_\{([^}]+)\}/, '\\sum_{$1}');
  s = s.replace(/^integral_(\{[^}]+\}|[0-9A-Za-z¹-]+)_to_(\{[^}]+\}|[0-9A-Za-z¹-]+)/, (_, lo: string, hi: string) => {
    const normLo = lo.replace(/¹/g, '1');
    const normHi = hi.replace(/¹/g, '1');
    return `\\int_{${normLo}}^{${normHi}}`;
  });
  s = s.replace(/^integral_(\{[^}]+\}|[0-9A-Za-z¹-]+)/, (_, lower: string) => {
    const normLower = lower.replace(/¹/g, '1');
    return `\\int_${normLower}`;
  });
  s = s.replace(/\^\{([^}]+)\}/g, (_, upper: string) => `^{${upper.replace(/\bpi\b/g, '\\pi')}}`);
  s = s.replace(/->/g, '\\to ').replace(/\binf\b/g, '\\infty');
  return s;
}

/**
 * Splits a question, option, or explanation into mixed plain-text and KaTeX segments.
 * Preserves existing `$...$` / `$$...$$` delimiters and upgrades unambiguous bare LaTeX & math prose.
 */
export function splitQuizMathSegments(input: string): QuizMathSegment[] {
  if (!input) return [];
  const rawParts = input.split(DELIMITER_SPLIT_RE).filter((p) => p.length > 0);
  const result: QuizMathSegment[] = [];

  for (const part of rawParts) {
    if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
      const math = part.slice(2, -2).trim();
      result.push({ type: 'block-math', content: math, readable: latexToReadableText(math) });
      continue;
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const math = part.slice(1, -1).trim();
      result.push({ type: 'inline-math', content: math, readable: latexToReadableText(math) });
      continue;
    }

    // Plain segment: scan for bare calculus/TeX tokens (without touching Chemistry/Bio/words)
    let cursor = 0;
    BARE_CALCULUS_OR_LATEX_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = BARE_CALCULUS_OR_LATEX_RE.exec(part)) !== null) {
      if (m.index > cursor) {
        const prose = formatPlainMathProse(part.slice(cursor, m.index));
        if (prose) result.push({ type: 'text', content: prose });
      }
      const tex = normalizeBareLatexSnippet(m[0]);
      result.push({ type: 'inline-math', content: tex, readable: latexToReadableText(tex) });
      cursor = m.index + m[0].length;
    }
    if (cursor < part.length) {
      const prose = formatPlainMathProse(part.slice(cursor));
      if (prose) result.push({ type: 'text', content: prose });
    }
  }

  return result;
}

export function renderLatexSafe(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return tex;
  }
}
