import { createElement, memo, useState, type ReactNode } from 'react';

const ALLOWED_TAGS = new Set([
  'br', 'b', 'strong', 'i', 'em', 'sub', 'sup',
  'table', 'thead', 'tbody', 'tr', 'td', 'th',
]);

export function isTrustedDiagramUrl(src: string): boolean {
  return (
    src.startsWith('/assets/diagrams/') ||
    src.startsWith('https://res.cloudinary.com/dhb8qmnxt/image/upload/')
  );
}

/**
 * Normalizes safe inline markdown (`**bold**`) without disturbing existing HTML tags or math symbols.
 */
function preprocessRichMarkup(text: string): string {
  if (!text) return '';
  return text.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
}

export const RichQuestionText = memo(function RichQuestionText({ text }: { text: string }) {
  const normalized = preprocessRichMarkup(text);
  if (!normalized || !/[<&]/.test(normalized)) {
    return <>{normalized}</>;
  }

  const template = document.createElement('template');
  template.innerHTML = normalized;

  const renderNode = (node: Node, key: number): ReactNode => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (!(node instanceof Element)) return null;
    const tag = node.localName;
    if (tag === 'img') {
      const src = node.getAttribute('src') ?? '';
      return isTrustedDiagramUrl(src) ? (
        <img
          key={key}
          src={src}
          alt={node.getAttribute('alt') || 'Question diagram'}
          referrerPolicy="no-referrer"
          className="mt-2 max-w-full rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
        />
      ) : null;
    }
    if (!ALLOWED_TAGS.has(tag)) return node.textContent;
    return createElement(
      tag,
      { key },
      tag === 'br' ? undefined : Array.from(node.childNodes, renderNode)
    );
  };

  return <>{Array.from(template.content.childNodes, renderNode)}</>;
});

export function QuestionFigure({
  src,
  alt = 'Question diagram',
  className = '',
}: {
  src?: string | null;
  alt?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  if (!src || !isTrustedDiagramUrl(src)) return null;

  if (failed) {
    return (
      <div
        role="status"
        className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs font-medium text-amber-800 dark:text-amber-200 flex items-center justify-between gap-3 max-w-md"
      >
        <span>Diagram could not be loaded. Check your connection and retry.</span>
        <button
          type="button"
          onClick={() => {
            setFailed(false);
            setRetryCount(c => c + 1);
          }}
          className="px-3 py-1 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-700 shrink-0 cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={className || 'p-3 bg-white border border-slate-200/80 rounded-2xl max-w-md overflow-hidden shadow-md'}>
      <img
        key={`${src}-${retryCount}`}
        src={retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryCount}` : src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="rounded-xl w-full h-auto object-contain bg-white p-2 block mx-auto"
      />
    </div>
  );
}
