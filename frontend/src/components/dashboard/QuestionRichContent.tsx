import { createElement, memo, useEffect, useState, type ReactNode } from 'react';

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

const preloadedUrls = new Set<string>();

export function extractQuestionImageUrls(q: { question?: string; image?: string | null; imageUrl?: string | null; options?: string[] } | null | undefined): string[] {
  if (!q) return [];
  const urls: string[] = [];
  if (q.image) urls.push(q.image);
  if (q.imageUrl) urls.push(q.imageUrl);
  const sources = [q.question || '', ...(Array.isArray(q.options) ? q.options : [])];
  for (const s of sources) {
    if (!s || !s.includes('src=')) continue;
    for (const m of s.matchAll(/src=['"]([^'"]+)['"]/gi)) {
      if (m[1]) urls.push(m[1]);
    }
  }
  return urls;
}

export function preloadQuestionMedia(urls: Array<string | null | undefined>): void {
  if (typeof Image === 'undefined') return;
  for (const url of urls) {
    if (!url || preloadedUrls.has(url) || !isTrustedDiagramUrl(url)) continue;
    preloadedUrls.add(url);
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = url;
  }
}

/**
 * Normalizes safe inline markdown (`**bold**`) without disturbing existing HTML tags or math symbols.
 */
function preprocessRichMarkup(text: string): string {
  if (!text) return '';
  return text.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
}

function InlineQuestionImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <span className="inline-flex items-center gap-2 mt-1 px-2.5 py-1.5 rounded-lg border border-amber-400/50 bg-amber-50 text-amber-900 text-xs">
        <span>Image failed</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setFailed(false);
            setRetryCount(c => c + 1);
          }}
          className="underline font-semibold cursor-pointer"
        >
          Retry
        </button>
      </span>
    );
  }

  return (
    <span className={`inline-block mt-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm overflow-hidden align-middle ${loaded ? '' : 'q-img-skeleton min-w-[120px] min-h-[68px]'}`}>
      <img
        key={`${src}-${retryCount}`}
        src={retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryCount}` : src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`max-w-[min(100%,260px)] max-h-[150px] w-auto h-auto object-contain block rounded-lg transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </span>
  );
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
        <InlineQuestionImage key={key} src={src} alt={node.getAttribute('alt') || 'Question diagram'} />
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
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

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
      <div className={`relative rounded-xl overflow-hidden ${loaded ? '' : 'q-img-skeleton min-h-[140px]'}`}>
        <img
          key={`${src}-${retryCount}`}
          src={retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryCount}` : src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`rounded-xl w-full h-auto max-h-[320px] object-contain bg-white p-2 block mx-auto transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    </div>
  );
}
