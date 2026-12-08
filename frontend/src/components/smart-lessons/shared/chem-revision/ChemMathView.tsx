import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import 'katex/contrib/mhchem';
import { useTheme } from '../../../../context/ThemeContext';

export function useSafeIsLight(): boolean {
  try {
    const { theme } = useTheme();
    return theme === 'light';
  } catch {
    return typeof document !== 'undefined' && document.documentElement.classList.contains('light');
  }
}

export const InlineMath: React.FC<{ math: string; className?: string }> = ({ math, className = '' }) => {
  let html = '';
  try {
    html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      strict: false,
      output: 'html',
    });
  } catch {
    html = math;
  }
  return (
    <span
      className={`inline-block align-middle max-w-full overflow-x-auto overflow-y-hidden align-baseline [&>.katex]:text-[1.03em] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const BlockMath: React.FC<{ math: string; className?: string; bare?: boolean }> = ({
  math,
  className = '',
  bare = false,
}) => {
  const isLight = useSafeIsLight();
  let html = '';
  try {
    html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false,
      strict: false,
      output: 'html',
    });
  } catch {
    html = math;
  }

  if (bare) {
    return (
      <div
        className={`w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden py-1.5 text-center text-[16px] min-[360px]:text-[17px] md:text-[19px] touch-pan-x ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div
      className={`w-full min-w-0 max-w-full my-2 px-2 py-2 sm:px-4 sm:py-3 rounded-xl overflow-x-auto overflow-y-hidden text-center border text-[16px] min-[360px]:text-[17px] md:text-[19px] touch-pan-x ${
        isLight
          ? 'bg-slate-50/90 border-slate-200 text-slate-900'
          : 'bg-[#070B19] border-cyan-500/20 text-white'
      } ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders prose containing inline `$ ... $`, display `$$ ... $$`, `**bold**` spans, or KaTeX+mhchem expressions cleanly.
 */
export const FormattedMathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  if (!text) return null;

  const tokens: { type: 'text' | 'inline' | 'display'; val: string }[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$' && text[i + 1] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      const end = text.indexOf('$$', i + 2);
      if (end !== -1) {
        tokens.push({ type: 'display', val: text.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    if (text[i] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      let end = i + 1;
      while (end < text.length && !(text[end] === '$' && text[end - 1] !== '\\')) {
        end++;
      }
      if (end < text.length) {
        tokens.push({ type: 'inline', val: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    let nextDollar = text.indexOf('$', i + 1);
    while (nextDollar !== -1 && text[nextDollar - 1] === '\\') {
      nextDollar = text.indexOf('$', nextDollar + 1);
    }
    const sliceEnd = nextDollar === -1 ? text.length : nextDollar;
    tokens.push({ type: 'text', val: text.slice(i, sliceEnd).replace(/\\\$/g, '$') });
    i = sliceEnd;
  }

  return (
    <span className={`break-words ${className}`}>
      {tokens.map((tok, idx) =>
        tok.type === 'text' ? (
          <React.Fragment key={idx}>{tok.val}</React.Fragment>
        ) : tok.type === 'display' ? (
          <BlockMath key={idx} math={tok.val} />
        ) : (
          <InlineMath key={idx} math={tok.val} />
        )
      )}
    </span>
  );
};
