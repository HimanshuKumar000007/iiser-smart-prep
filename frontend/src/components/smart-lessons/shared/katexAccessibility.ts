import katex from 'katex';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readBracedGroup(src: string, start: number): { value: string; next: number } | null {
  if (src[start] !== '{') return null;
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return { value: src.slice(start + 1, i), next: i + 1 };
      }
    }
  }
  return null;
}

function readMathArg(src: string, start: number): { value: string; next: number } | null {
  if (start >= src.length) return null;
  if (src[start] === '{') return readBracedGroup(src, start);
  // Support single-character LaTeX arguments such as \frac12 or \dfrac32
  if (src[start] === '\\') {
    const m = src.slice(start).match(/^\\[A-Za-z]+/);
    if (m) return { value: m[0], next: start + m[0].length };
  }
  return { value: src[start], next: start + 1 };
}

/**
 * Converts a LaTeX math string into clean, unambiguous plain text for screen readers.
 */
export function latexToReadableText(rawLatex: string): string {
  if (!rawLatex) return '';
  let s = rawLatex.trim();

  // Unwrap \text{...}, \mathrm{...}, \mathbf{...}, \operatorname{...}, \ce{...}
  s = s.replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|operatorname|ce)\{([^{}]*)\}/g, ' $1 ');

  // Replace \frac / \dfrac / \tfrac (supports nested braces and shorthand single-char args like \dfrac12)
  s = s.replace(/\\(?:d|t)frac\b/g, '\\frac');
  for (let guard = 0; guard < 8 && s.includes('\\frac'); guard++) {
    const idx = s.indexOf('\\frac');
    let pos = idx + 5;
    while (pos < s.length && /\s/.test(s[pos])) pos++;
    const num = readMathArg(s, pos);
    if (!num) break;
    let denPos = num.next;
    while (denPos < s.length && /\s/.test(s[denPos])) denPos++;
    const den = readMathArg(s, denPos);
    if (!den) break;
    const nText = num.value.trim();
    const dText = den.value.trim();
    const simpleNum = /^[A-Za-z0-9.+-]+$/.test(nText) ? nText : `(${nText})`;
    const simpleDen = /^[A-Za-z0-9.+-]+$/.test(dText) ? dText : `(${dText})`;
    const replacement = `${simpleNum}/${simpleDen}`;
    s = s.slice(0, idx) + replacement + s.slice(den.next);
  }

  // Replace \sqrt{x} and \sqrt[n]{x}
  s = s.replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, 'root($1, $2)');
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)');

  const cmdMap: [RegExp, string][] = [
    [/\\times\b/g, ' × '],
    [/\\cdot\b/g, ' · '],
    [/\\div\b/g, ' / '],
    [/\\pm\b/g, ' ± '],
    [/\\mp\b/g, ' ∓ '],
    [/\\leq?\b/g, ' ≤ '],
    [/\\geq?\b/g, ' ≥ '],
    [/\\neq\b/g, ' ≠ '],
    [/\\approx\b/g, ' ≈ '],
    [/\\equiv\b/g, ' ≡ '],
    [/\\propto\b/g, ' ∝ '],
    [/\\infty\b/g, 'infinity'],
    [/\\rightarrow\b|\\to\b/g, ' → '],
    [/\\leftarrow\b/g, ' ← '],
    [/\\Rightarrow\b|\\implies\b/g, ' ⇒ '],
    [/\\leftrightarrow\b|\\iff\b/g, ' ↔ '],
    [/\\Delta\b/g, 'Δ'],
    [/\\delta\b/g, 'δ'],
    [/\\theta\b/g, 'θ'],
    [/\\Theta\b/g, 'Θ'],
    [/\\omega\b/g, 'ω'],
    [/\\Omega\b/g, 'Ω'],
    [/\\alpha\b/g, 'α'],
    [/\\beta\b/g, 'β'],
    [/\\gamma\b/g, 'γ'],
    [/\\lambda\b/g, 'λ'],
    [/\\mu\b/g, 'μ'],
    [/\\nu\b/g, 'ν'],
    [/\\pi\b/g, 'π'],
    [/\\rho\b/g, 'ρ'],
    [/\\sigma\b/g, 'σ'],
    [/\\tau\b/g, 'τ'],
    [/\\phi\b/g, 'φ'],
    [/\\varepsilon\b|\\epsilon\b/g, 'ε'],
    [/\\circ\b|\\degree\b/g, '°'],
    [/\\sin\b/g, 'sin'],
    [/\\cos\b/g, 'cos'],
    [/\\tan\b/g, 'tan'],
    [/\\log\b/g, 'log'],
    [/\\ln\b/g, 'ln'],
    [/\\hat\{([^{}]+)\}/g, '$1-hat'],
    [/\\(?:vec|bar|overline)\{([^{}]+)\}/g, '$1'],
    [/\\left|\\right/g, ''],
    [/\\[,;:!]|\\quad|\\qquad/g, ' '],
    [/\\%/g, '%'],
  ];

  for (const [pattern, rep] of cmdMap) {
    s = s.replace(pattern, rep);
  }

  s = s
    .replace(/\^\{([^{}]+)\}/g, '^($1)')
    .replace(/_\{([^{}]+)\}/g, '_$1')
    .replace(/\^\(([^()]{1,4})\)/g, '^$1')
    .replace(/\{([^{}]*)\}/g, '$1')
    .replace(/\\/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return s;
}

/**
 * Converts mixed prose + $...$ / $$...$$ strings into clean readable accessible text.
 */
export function mathTextToReadable(text: string): string {
  if (!text) return '';
  return text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => ' ' + latexToReadableText(m) + ' ')
    .replace(/\$([^$\n]+?)\$/g, (_, m) => ' ' + latexToReadableText(m) + ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Renders KaTeX visuals (`aria-hidden="true"` inside `.katex-html`) paired with
 * a clean `.sp-sr-only` accessible text span instead of omitted or garbled MathML.
 */
export function renderAccessibleKatex(latex: string, displayMode = false): string {
  const html = katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
    output: 'html',
  });
  const readable = latexToReadableText(latex);
  if (!readable) return html;
  return `<span class="sp-sr-only">${escapeHtml(readable)} </span>${html}`;
}
