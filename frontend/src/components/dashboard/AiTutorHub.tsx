import React, { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Atom, BookOpen, Check, CheckCircle2,
  ChevronDown, ClipboardCheck, Copy, Dna, FlaskConical, History, Lightbulb, ListChecks, MessageSquare,
  PencilLine, Pi, Plus, RefreshCw, RotateCcw, Sigma, Sparkles, Square, Trash2, X, Zap,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { DashboardHeader } from '../layout/Sidebar';
import type { DashboardData } from '../../hooks/useDashboardData';
import { historyLimit, styles, subjects, type Subject, type Style, type Turn } from './solverChat';
import { useSolver } from './useSolver';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import './solver.css';

function cleanMath(raw: string): string {
  if (!raw) return '';
  let m = raw.trim();

  // Strip accidental outer math delimiters if nested
  m = m.replace(/^(\\\[|\\\(|\$\$|\$)+/, '');
  m = m.replace(/(\\\]|\\\)|\$\$|\$)+$/, '');
  m = m.trim();

  // Fix common LLM LaTeX glitches:
  // 1. Replace "\\ \\ " or "\\ \\" with just "\\" (stray backslash between line breaks)
  m = m.replace(/\\\\\s*\\\s+/g, '\\\\ ');

  // 2. Remove any dangling trailing backslash (odd number of trailing backslashes)
  while (/(^|[^\\])(\\\\)*\\$/.test(m)) {
    m = m.slice(0, -1).trim();
  }
  return m;
}

// ── Content preprocessor for robust Markdown & LaTeX rendering ───────
function preprocessContent(content: string): string {
  if (!content) return '';
  let s = content;

  // 1. Normalize multi-escaped delimiters:
  // e.g. "\\[" -> "\[", "\\]" -> "\]", "\\(" -> "\(", "\\)" -> "\)"
  s = s.replace(/\\+(\[|\]|\(|\))/g, '\\$1');

  // 2. Remove isolated stray backslash lines (e.g. lines that are just "\" or "\\ ")
  s = s.replace(/(^|\n)[ \t]*\\+[ \t]*(\n|$)/g, '$1$2');

  // 3. For raw matrix / equation environments not already inside \[ or $$, wrap them in display math
  if (!s.includes('\\[') && !s.includes('$$')) {
    s = s.replace(/(\\begin\{(?:vmatrix|pmatrix|bmatrix|matrix|align|equation)\*?\}[\s\S]*?\\end\{(?:vmatrix|pmatrix|bmatrix|matrix|align|equation)\*?\}(?:\s*=[^$\n]+)?)/g, '\n\n\\[\n$1\n\\]\n\n');
  }

  return s;
}

// ── Safe KaTeX math token renderer ───────────────────────────────────
const MathToken = memo(function MathToken({ math, display = false }: { math: string; display?: boolean }) {
  const cleaned = cleanMath(math);
  if (!cleaned) return null;

  try {
    const html = katex.renderToString(cleaned, {
      displayMode: display,
      throwOnError: false,
      trust: false,
      maxSize: 20,
      strict: false,
    });
    return (
      <span
        dangerouslySetInnerHTML={{ __html: html }}
        className={cn(
          "ds-math font-serif text-cyan-200 selection:bg-cyan-500/30",
          display 
            ? "block my-3 py-2.5 px-4 rounded-xl bg-cyan-950/25 border border-cyan-500/20 overflow-x-auto text-center shadow-inner" 
            : "inline-block px-1 font-medium"
        )}
      />
    );
  } catch {
    return (
      <span className="font-mono text-cyan-300 text-xs px-1 bg-cyan-950/40 rounded">
        {cleaned}
      </span>
    );
  }
});

// ── Code block with Copy button ──────────────────────────────────────
function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(code); setCopyFailed(false); } catch { setCopyFailed(true); return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ds-code my-3 rounded-xl overflow-hidden border border-white/10 bg-[#080b18] shadow-lg">
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-white/[0.04] border-b border-white/[0.08] text-[11px] font-mono text-white/60">
        <span>{lang || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : copyFailed ? 'Select code to copy' : 'Copy code'}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs font-mono text-cyan-200/90 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ── Markdown Table renderer ──────────────────────────────────────────
function TableBlock({ rows }: { rows: string[] }) {
  if (rows.length === 0) return null;

  const isDivider = (r: string) => /^\|[\s\-:|]+\|$/.test(r.trim());
  const dataRows = rows.filter(r => !isDivider(r));
  if (dataRows.length === 0) return null;

  const headerCells = dataRows[0].split('|').map(c => c.trim()).filter(Boolean);
  const bodyRows = dataRows.slice(1).map(r => r.split('|').map(c => c.trim()).filter(Boolean));

  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]">
      <table className="w-full text-xs text-left border-collapse">
        {headerCells.length > 0 && (
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.05]">
              {headerCells.map((h, i) => (
                <th key={i} className="py-2.5 px-3 font-semibold text-white">
                  {renderInline(h, `th-${i}`)}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-white/5">
          {bodyRows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="py-2 px-3 text-white/80">
                  {renderInline(cell, `td-${rIdx}-${cIdx}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Recursive inline parser for Math & Markdown ──────────────────────
function renderInline(text: string, keyPrefix = ''): React.ReactNode[] {
  if (!text) return [];

  // Matches display math, inline math \(...\) or $...$, bold **...**, inline code `...`, italic *...*
  const regex = /(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$[^\$\n]+?\$|\*\*[^*]+?\*\*|`[^`\n]+?`|\*[^*]+?\*)/g;
  const parts = text.split(regex);

  return parts.filter(Boolean).map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;

    // Display math
    if ((part.startsWith('$$') && part.endsWith('$$')) || (part.startsWith('\\[') && part.endsWith('\\]'))) {
      const math = cleanMath(part.slice(2, -2));
      return <MathToken key={key} math={math} display={true} />;
    }

    // Inline math: \(...\) or $...$
    if (part.startsWith('\\(') && part.endsWith('\\)')) {
      const math = cleanMath(part.slice(2, -2));
      return <MathToken key={key} math={math} display={false} />;
    }
    if (part.startsWith('$') && part.endsWith('$')) {
      const math = cleanMath(part.slice(1, -1));
      return <MathToken key={key} math={math} display={false} />;
    }

    // Bold
    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      return (
        <strong key={key} className="font-bold text-white">
          {renderInline(inner, `${key}-b`)}
        </strong>
      );
    }

    // Inline code
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={key} className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[0.88em] border border-white/5">
          {part.slice(1, -1)}
        </code>
      );
    }

    // Italic
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={key} className="italic text-white/90">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Plain text
    return <span key={key}>{part}</span>;
  });
}

// ── Multi-type Markdown & Math Content Formatter ─────────────────────
export const FormattedAnswer = memo(function FormattedAnswer({ content }: { content: string }) {
  if (!content) return null;

  const sanitizedContent = preprocessContent(content);

  // Split into code blocks, multiline display math, and normal lines
  const blockRegex = /(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g;
  const rawBlocks = sanitizedContent.split(blockRegex);

  const elements: React.ReactNode[] = [];
  let blockCounter = 0;

  rawBlocks.forEach((block) => {
    if (!block) return;

    // A. Code Block
    if (block.startsWith('```') && block.endsWith('```')) {
      const lines = block.slice(3, -3).split('\n');
      const lang = lines[0].trim();
      const code = (lang ? lines.slice(1) : lines).join('\n').trim();
      elements.push(<CodeBlock key={`cb-${blockCounter++}`} code={code} lang={lang} />);
      return;
    }

    // B. Display Math
    if ((block.startsWith('$$') && block.endsWith('$$')) || (block.startsWith('\\[') && block.endsWith('\\]'))) {
      const math = cleanMath(block.slice(2, -2));
      elements.push(<MathToken key={`dm-${blockCounter++}`} math={math} display={true} />);
      return;
    }

    // C. Line-by-line block evaluation
    const lines = block.split('\n');
    let inTable = false;
    let tableRows: string[] = [];

    lines.forEach((line) => {
      const trimmed = line.trim();

      // Collect Table Rows
      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        inTable = true;
        tableRows.push(trimmed);
        return;
      } else if (inTable) {
        elements.push(<TableBlock key={`tb-${blockCounter++}`} rows={[...tableRows]} />);
        inTable = false;
        tableRows = [];
      }

      if (!trimmed) {
        elements.push(<div key={`sp-${blockCounter++}`} className="h-1.5" />);
        return;
      }

      // Horizontal Divider: ---, ***, ___
      if (/^(\-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        elements.push(<div key={`div-${blockCounter++}`} className="my-3.5 border-t border-white/10" />);
        return;
      }

      // Headings
      if (trimmed.startsWith('#### ')) {
        elements.push(
          <h5 key={`h4-${blockCounter++}`} className="text-xs sm:text-sm font-semibold text-cyan-300/90 mt-3 mb-1">
            {renderInline(trimmed.slice(5), `h4-${blockCounter}`)}
          </h5>
        );
        return;
      }
      if (trimmed.startsWith('### ')) {
        elements.push(
          <h4 key={`h3-${blockCounter++}`} className="text-sm sm:text-base font-bold text-white mt-4 mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            {renderInline(trimmed.slice(4), `h3-${blockCounter}`)}
          </h4>
        );
        return;
      }
      if (trimmed.startsWith('## ')) {
        elements.push(
          <h3 key={`h2-${blockCounter++}`} className="text-base sm:text-lg font-bold text-white mt-4.5 mb-2 text-cyan-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            {renderInline(trimmed.slice(3), `h2-${blockCounter}`)}
          </h3>
        );
        return;
      }
      if (trimmed.startsWith('# ')) {
        elements.push(
          <h2 key={`h1-${blockCounter++}`} className="text-lg sm:text-xl font-bold text-white mt-5 mb-2.5 text-cyan-100">
            {renderInline(trimmed.slice(2), `h1-${blockCounter}`)}
          </h2>
        );
        return;
      }

      // MCQ Option formatting: (A), (B), (C), (D) or A), B), C), D)
      const optionMatch = trimmed.match(/^(\([A-D]\)|[A-D]\))\s*(.*)/i);
      if (optionMatch) {
        const letter = optionMatch[1].replace(/[\(\)]/g, '').toUpperCase();
        elements.push(
          <div 
            key={`opt-${blockCounter++}`}
            className="flex items-start gap-3 p-2.5 my-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/30 hover:bg-white/[0.05] transition-all group"
          >
            <span className="w-6 h-6 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm group-hover:scale-105 transition-transform">
              {letter}
            </span>
            <div className="flex-1 text-sm text-white/90 leading-relaxed pt-0.5">
              {renderInline(optionMatch[2], `opt-t-${blockCounter}`)}
            </div>
          </div>
        );
        return;
      }

      // Standout Answer Box: **Answer:** (B) or Answer: (B)
      const answerMatch = trimmed.match(/^(\*\*Answer:\*\*|Answer:)\s*(.*)/i);
      if (answerMatch) {
        elements.push(
          <div 
            key={`ans-${blockCounter++}`}
            className="my-3 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-2.5 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-sm font-semibold text-white">
              <span className="text-emerald-300 font-bold mr-1.5">Answer:</span>
              {renderInline(answerMatch[2].trim(), `ans-t-${blockCounter}`)}
            </div>
          </div>
        );
        return;
      }

      // Standout Question / Options / Explanation headers
      if (/^\*\*(Question|Options|Explanation):\*\*/i.test(trimmed)) {
        elements.push(
          <div key={`sec-${blockCounter++}`} className="font-bold text-xs sm:text-sm text-cyan-300 uppercase tracking-wider mt-3 mb-1">
            {renderInline(trimmed, `sec-t-${blockCounter}`)}
          </div>
        );
        return;
      }

      // Blockquote
      if (trimmed.startsWith('> ')) {
        elements.push(
          <div key={`bq-${blockCounter++}`} className="my-2 pl-3 py-1 border-l-2 border-cyan-400/60 bg-cyan-500/[0.04] rounded-r-lg text-xs sm:text-sm text-cyan-100 italic">
            {renderInline(trimmed.slice(2), `bq-t-${blockCounter}`)}
          </div>
        );
        return;
      }

      // Bullet list item: •, -, *
      if (/^(\-|\*|•)\s+/.test(trimmed)) {
        elements.push(
          <div key={`bl-${blockCounter++}`} className="flex items-start gap-2.5 pl-2 my-1 text-sm sm:text-[15px] leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/90 mt-2 shrink-0 select-none shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
            <span className="flex-1 text-white/90">
              {renderInline(trimmed.replace(/^(\-|\*|•)\s+/, ''), `bl-t-${blockCounter}`)}
            </span>
          </div>
        );
        return;
      }

      // Numbered list item: 1. , 2. 
      const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
      if (numMatch) {
        elements.push(
          <div key={`nl-${blockCounter++}`} className="flex items-start gap-2.5 pl-2 my-1 text-sm sm:text-[15px] leading-relaxed">
            <span className="w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5 select-none">
              {numMatch[1]}
            </span>
            <span className="flex-1 text-white/90">
              {renderInline(numMatch[2], `nl-t-${blockCounter}`)}
            </span>
          </div>
        );
        return;
      }

      // Normal paragraph
      if (trimmed === '\\' || trimmed === '\\\\' || trimmed === '\\\\\\') {
        return;
      }
      elements.push(
        <p key={`p-${blockCounter++}`} className="my-1 text-sm sm:text-[15px] leading-relaxed text-white/90">
          {renderInline(line, `p-t-${blockCounter}`)}
        </p>
      );
    });

    if (inTable && tableRows.length > 0) {
      elements.push(<TableBlock key={`tb-${blockCounter++}`} rows={[...tableRows]} />);
    }
  });

  return (
    <div className="space-y-1 text-sm sm:text-[15px] leading-relaxed font-sans select-text">
      {elements}
    </div>
  );
});


type Solver = ReturnType<typeof useSolver>;

const prompts = [
  { subject: 'Physics', icon: Atom, questions: [
    'Why is the range the same at 30° and 60°?',
    'Why is the electric field zero inside a conductor at equilibrium?',
    'What happens to the period of a pendulum on the Moon?',
    'Why does a charged particle curve in a magnetic field?',
  ] },
  { subject: 'Chemistry', icon: FlaskConical, questions: [
    'Why is H₂O bent but CO₂ linear?',
    'How can I spot the rate-determining step in a reaction?',
    'What happens to pH when a buffer is diluted?',
    'How does resonance affect the acidity of phenol?',
  ] },
  { subject: 'Mathematics', icon: Pi, questions: [
    'How do I find the turning points of x³ − 3x?',
    'Why is |x| continuous but not differentiable at zero?',
    'How do I integrate x sin x by parts?',
    'When are two events independent?',
  ] },
  { subject: 'Biology', icon: Dna, questions: [
    'How does crossing over create genetic variation?',
    'What changes between mitosis and meiosis?',
    'Why do C₄ plants lose less water in hot climates?',
    'How does a competitive inhibitor affect an enzyme?',
  ] },
] as const;
const modes = { 'Step by step': ListChecks, 'Hint only': Lightbulb, 'Quick answer': Zap, 'Check my work': ClipboardCheck };
const symbols = ['π','θ','α','β','λ','μ','Δ','√','∫','Σ','∞','→','²','³','⁻¹','×','÷','±','≈','≠','≤','≥','°','⇌'];
const followUps = [
  { name: 'Simplify', icon: Lightbulb, text: 'Explain this in simpler terms with an everyday example.' },
  { name: 'Quiz me', icon: ListChecks, text: 'Give me an IAT-style MCQ on this topic. Wait for my attempt before explaining the answer.' },
  { name: 'Key formulas', icon: Sigma, text: 'Which formulas should I remember here, and what mistakes should I watch for?' },
];

function ChatHistory({ chat, close }: { chat: Solver; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [confirm, setConfirm] = useState('');
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog className="ds-history" ref={dialog} aria-labelledby="ds-history-title"
      onCancel={close} onClick={event => { if (event.target === dialog.current) close(); }}>
      <div>
        <header><h2 id="ds-history-title">Chat history</h2>
          <button className="is-icon" aria-label="Close history" onClick={close}><X/></button>
        </header>
        <p>{chat.saved ? 'Your last ' + historyLimit + ' chats stay in this tab until you close it or sign out.' :
          'Storage is unavailable. Chats will disappear when you leave this screen.'}</p>
        <ul>
          {!chat.recent.length && <li className="ds-no-chat">Your questions will appear here.</li>}
          {chat.recent.map(item => {
            const title = item.messages[0]?.content || item.draft;
            const current = item.id === chat.active.id;
            return <li key={item.id}>
              {confirm === item.id ? <>
                <strong>Delete this chat?</strong>
                <button onClick={() => setConfirm('')}>Cancel</button>
                <button className="ds-delete" onClick={() => { chat.remove(item.id); setConfirm(''); }}>Delete</button>
              </> : <>
                <button className="ds-reopen" aria-current={current || undefined} onClick={() => { chat.open(item); close(); }}>
                  <MessageSquare size={18}/><span><b>{title}</b>
                    <small>{current ? 'Current · ' : ''}{item.messages.length ? item.subject : 'Draft'} · {new Date(item.updated).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour:'numeric', minute:'2-digit' })}</small>
                  </span>
                </button>
                <button className="is-icon" onClick={() => setConfirm(item.id)} aria-label={'Delete chat about ' + title.slice(0, 50)}><Trash2/></button>
              </>}
            </li>;
          })}
        </ul>
      </div>
    </dialog>
  );
}

function Examples({ chat, data, insert, lessons }: {
  chat: Solver; data: DashboardData | null; insert: (text: string, subject?: Subject) => void; lessons: () => void;
}) {
  const [page, setPage] = useState(0);
  const focus = prompts.find(p => p.subject === chat.active.subject);
  const examples = focus ? [0, 1].map(i => ({ ...focus, question: focus.questions[(page * 2 + i) % 4] })) :
    prompts.map(p => ({ ...p, question: p.questions[page % 4] }));
  const weak = data?.total_attempts ? data.weakAreas?.find(area =>
    data.subject_performance?.some(subject => subject.subject === area.subject && subject.attempts > 0)) : null;
  const topic = weak?.chapter || weak?.subject;
  return (
    <section className="ds-examples" aria-label="Example questions">
      <div className="ds-example-head"><h3>{focus ? 'Try a ' + (focus.subject === 'Mathematics' ? 'maths' : focus.subject.toLowerCase()) + ' question' : 'Try a question'}</h3>
        <button onClick={() => setPage(page + 1)}><RefreshCw size={15}/>More examples</button>
      </div>
      <div className="ds-questions">
        {examples.map(({ subject, question, icon: Icon }) =>
          <button key={question} data-subject={subject} onClick={() => insert(question, subject)}>
            <span className="ds-icon"><Icon size={23}/></span>
            <span><strong>{subject}</strong>{question}</span><ArrowUpRight size={17}/>
          </button>)}
      </div>
      <div className="ds-study">
        {topic && <button onClick={() => insert('Give me three IAT practice questions on ' + topic + ', one at a time. Wait for my attempt before explaining each answer.',
          prompts.find(p => p.subject === weak?.subject)?.subject ?? subjects[0])}><ListChecks size={17}/>Practise {topic}</button>}
        <button onClick={lessons}><BookOpen size={16}/>Browse Smart Lessons<ArrowRight size={15}/></button>
      </div>
    </section>
  );
}

const Response = memo(function Response({ content, partial = false }: { content: string; partial?: boolean }) {
  const [status, setStatus] = useState('Copy');
  async function copy() {
    try { await navigator.clipboard.writeText(content); setStatus('Copied'); }
    catch { setStatus('Select text to copy'); }
    window.setTimeout(() => setStatus('Copy'), 2400);
  }
  return (
    <article className="ds-response" aria-label="SmartPrep answer">
      <div className="ds-author"><span className="ds-stars"><Sparkles size={17}/></span><h2>SmartPrep AI</h2>
        {!partial && <button onClick={copy} aria-live="polite">{status === 'Copied' ? <Check size={15}/> : <Copy size={15}/>}{status}</button>}
      </div>
      {content ? <FormattedAnswer content={content}/> : <p className="ds-thinking" role="status">Thinking<span>…</span></p>}
    </article>
  );
});

function Question({ turn }: { turn: Turn }) {
  return <div className="ds-question">
    <small>{[turn.subject !== subjects[0] && turn.subject, turn.style].filter(Boolean).join(' · ')}</small>
    <p>{turn.content}</p>
  </div>;
}

function Composer({ chat, input, followUp }: { chat: Solver; input: React.RefObject<HTMLTextAreaElement | null>; followUp: boolean }) {
  const { draft, subject, style } = chat.active;
  const SubjectIcon = prompts.find(p => p.subject === subject)?.icon ?? BookOpen;
  const ModeIcon = modes[style];
  const [palette, setPalette] = useState(false);
  const tools = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const disabled = chat.busy || chat.unfinished;
  useLayoutEffect(() => {
    const field = input.current;
    if (!field) return;
    field.style.height = 'auto';
    field.style.height = field.scrollHeight + 'px';
  }, [draft, followUp, input]);
  useEffect(() => {
    if (!palette) return;
    const dismiss = (e: Event) => { if (!tools.current?.contains(e.target as Node)) setPalette(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPalette(false); toggle.current?.focus(); } };
    document.addEventListener('focusin', dismiss);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('focusin', dismiss); document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', key); };
  }, [palette]);
  function symbol(value: string) {
    const el = input.current!;
    const cursor = el.selectionStart;
    chat.change({ draft: draft.slice(0, cursor) + value + draft.slice(el.selectionEnd) });
    setPalette(false);
    el.focus();
    requestAnimationFrame(() => el.setSelectionRange(cursor + value.length, cursor + value.length));
  }
  return (
    <form className="ds-form" onSubmit={event => {
      event.preventDefault();
      if (!disabled && draft.trim()) {
        setPalette(false);
        void chat.ask(draft);
      }
    }}>
      <textarea aria-label="Your question" ref={input} rows={followUp ? 1 : 2} value={draft}
        disabled={disabled} placeholder={chat.busy ? 'Preparing your answer…' : followUp ? 'Ask a follow-up question…' : style === 'Check my work' ? 'Paste the question and your working…' : 'Type or paste your question here…'}
        onChange={event => chat.change({ draft: event.target.value })}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && !matchMedia('(pointer: coarse)').matches) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }}/>
      <div className="ds-controls">
        <label data-subject={subject}><SubjectIcon size={17}/><span>{subject === 'Mathematics' ? <>Math<span className="ds-long">ematics</span><span className="ds-short">s</span></> : subject}</span><ChevronDown size={14}/>
          <select aria-label="Subject" value={subject} disabled={disabled} onChange={e => chat.change({ subject: e.target.value as Subject })}>
            {subjects.map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label><ModeIcon size={17}/><span>{style === 'Check my work' ? <>Check <span className="ds-long">my </span>work</> : style}</span><ChevronDown size={14}/>
          <select aria-label="Answer style" value={style} disabled={disabled} onChange={e => chat.change({ style: e.target.value as Style })}>
            {Object.keys(styles).map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <div className="ds-symbols" ref={tools}>
          <button type="button" ref={toggle} disabled={disabled} aria-label="Insert a symbol" title="Insert a symbol"
            aria-expanded={palette} onClick={() => setPalette(!palette)}><Sigma size={19}/></button>
          {palette && <div role="group" aria-label="Maths and science symbols">
            {symbols.map(s => <button key={s} type="button" onClick={() => symbol(s)}>{s}</button>)}
          </div>}
        </div>
        {chat.busy ? <button type="button" className="ds-send" aria-label="Stop answer" onClick={chat.stop}><Square size={15} fill="currentColor"/></button> :
          <button type="submit" className="ds-send" aria-label="Send question" disabled={!draft.trim()}><ArrowUp size={23} strokeWidth={2.4}/></button>}
      </div>
    </form>
  );
}

export function AiTutorHub({ onNavigate, dashboardData }: { onNavigate: (view: string) => void; dashboardData: DashboardData | null }) {
  const chat = useSolver(dashboardData);
  const { active, busy, answer, error } = chat;
  const { messages } = active;
  const started = messages.length > 0;
  const [history, setHistory] = useState(false);
  const scroll = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const atEnd = useRef(true);
  const [jump, setJump] = useState(false);
  const previous = useRef('');
  function down() {
    const el = scroll.current;
    if (el) el.scrollTop = el.scrollHeight;
    atEnd.current = true;
    setJump(false);
  }
  useLayoutEffect(() => {
    if (!started) {
      previous.current = '';
      if (scroll.current) scroll.current.scrollTop = 0;
      setJump(false);
    } else if (scroll.current) {
      // Follow the reply only until the start of the latest question reaches the top.
      const el = scroll.current;
      const key = active.id + '/' + Math.ceil(messages.length / 2);
      const question = el.querySelector('.ds-question:last-of-type');
      if (question && (previous.current !== key || atEnd.current)) {
        el.scrollTop += question.getBoundingClientRect().top - el.getBoundingClientRect().top - 18;
      }
      previous.current = key;
      atEnd.current = el.scrollHeight - el.clientHeight - el.scrollTop < 60;
      setJump(!atEnd.current);
    }
  }, [active.id, messages, answer, started, busy, error]);
  useEffect(() => {
    // A hand-off is editable and never spends another request on a reload.
    try {
      const pending = sessionStorage.getItem('smartprep_pending_prompt')?.trim();
      if (pending && !active.draft && !chat.unfinished) {
        sessionStorage.removeItem('smartprep_pending_prompt');
        chat.change({ draft: pending });
      }
    } catch { /* Session storage may be disabled. */ }
  }, []);
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const body = scroll.current?.closest<HTMLElement>('.is-body');
    if (!body) return;
    function fit() {
      if (!body || !viewport || viewport.scale !== 1) return;
      body.style.height = viewport.height + 'px';
      body.style.top = viewport.offsetTop + 'px';
      if (input.current?.matches(':focus')) {
        if (!scroll.current?.contains(input.current) && atEnd.current) scroll.current?.scrollTo(0, scroll.current.scrollHeight);
        else if (scroll.current?.contains(input.current)) input.current.closest('form')?.scrollIntoView({ block: 'nearest' });
      }
    }
    fit();
    viewport.addEventListener('resize', fit);
    viewport.addEventListener('scroll', fit);
    return () => {
      body.style.removeProperty('height');
      body.style.removeProperty('top');
      viewport.removeEventListener('resize', fit);
      viewport.removeEventListener('scroll', fit);
    };
  }, []);
  function insert(text: string, subject?: Subject) {
    chat.change({ draft: text, ...(subject ? { subject } : { style: 'Step by step' as const }) });
    input.current?.focus();
    input.current?.scrollIntoView({ block: 'nearest' });
  }
  const actions = <div className="ds-tools">
    <button aria-label="Chat history" title="Chat history" disabled={busy} onClick={() => setHistory(true)}>
      <History size={18}/><span>History</span>
    </button>
    <button aria-label="New chat" title="New chat" disabled={busy} onClick={() => {
      if (started || active.draft.trim()) chat.open();
      requestAnimationFrame(() => input.current?.focus());
    }}><Plus size={18}/><span>New chat</span></button>
  </div>;
  return <>
    <DashboardHeader studyLayout aiActions={actions} onNavigate={onNavigate} onOpen={() => onNavigate('dashboard')}/>
    <div className={'ds-workspace' + (started ? ' ds-live' : '')}>
      <div className="ds-scroll" ref={scroll} onScroll={event => {
        const el = event.currentTarget;
        atEnd.current = el.scrollHeight - el.clientHeight - el.scrollTop < 80;
        setJump(started && !atEnd.current);
      }}>
        {started ? <div className="ds-thread">
          <div role="log" aria-label="Questions and answers" aria-busy={busy}>
            {messages.map((turn, index) => turn.role === 'user' ? <Question key={index} turn={turn}/> :
              <Response key={index} content={turn.content}/>)}
            {(busy || answer) && <Response partial content={answer}/>}
          </div>
          {error ? <div className="ds-error" role="alert">
            <p>{error}</p><button onClick={chat.retry}><RotateCcw size={15}/>Retry</button>
            <button onClick={() => { chat.edit(); requestAnimationFrame(() => input.current?.focus()); }}><PencilLine size={15}/>Edit question</button>
          </div> : !busy && <div className="ds-follow">
            {followUps.map(({ name, text, icon: Icon }) => <button key={name} onClick={() => insert(text)}><Icon size={15}/>{name}</button>)}
          </div>}
        </div> : <div className="ds-start">
          <div className="ds-intro">
            <img src="/assets/dashboard/solver.svg" alt="" width="300" height="184"/>
            <h2>What can I help you <em>solve?</em></h2>
            <p>Get a hint, check your work or solve an IAT question step by step.</p>
          </div>
          <Composer chat={chat} input={input} followUp={false}/>
          <Examples chat={chat} data={dashboardData} insert={insert} lessons={() => onNavigate('smart_lessons')}/>
        </div>}
      </div>
      {started && <div className="ds-bottom">
        {jump && <button className="ds-down" aria-label="Jump to latest answer" onClick={down}><ArrowDown size={18}/></button>}
        {!error && <Composer chat={chat} input={input} followUp/>}
        <p>{chat.saved ? 'AI can make mistakes. Check important steps against your notes.' : 'Chat storage is unavailable. Copy important answers before leaving.'}</p>
      </div>}
      {history && <ChatHistory chat={chat} close={() => setHistory(false)}/>}
    </div>
  </>;
}
