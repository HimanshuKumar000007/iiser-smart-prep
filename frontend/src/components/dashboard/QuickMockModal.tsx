import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight, LockKeyhole, RefreshCw, Search, X } from 'lucide-react';
import { useStudentResource } from '../../hooks/useStudentResource';
import { subjects } from './insightData';
import { parseChapters, type Chapter } from './mockLibrary';

export function MockDialog({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog className="mc-dialog" ref={ref} aria-labelledby="mc-dialog-title" onCancel={close}>
    <header><h2 id="mc-dialog-title">{title}</h2><button aria-label="Close" className="is-icon" onClick={close}><X/></button></header>
    {children}
  </dialog>;
}

type SubjectProps = { subject?: string; select: (subject: string) => void };
export function SubjectChoices({ subject, select }: SubjectProps) {
  return <div className="mc-subjects">{subjects.map(({ name, icon: Icon, tone }) =>
    <button className={tone} aria-pressed={subject ? subject === name : undefined} key={name} onClick={() => select(name)}>
      <span className="is-tile"><Icon/></span>{name}
    </button>
  )}</div>;
}

export type Quick = { id: string; title: string };
type Props = Required<SubjectProps> & { initialChapter?: string; onHandled: () => void; pro: boolean; start: (q: Quick) => void; upgrade: () => void };
export function QuickMockModal({ subject, select, pro, start, upgrade, initialChapter, onHandled }: Props) {
  const { data, loading, error, refresh } = useStudentResource('/api/quick-mocks/catalog?subject=' + encodeURIComponent(subject), parseChapters);
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState<Chapter>();
  const [variant, setVariant] = useState(0);
  const [missing, setMissing] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!data || !initialChapter) return;
    const requested = data.find(c => c.chapterId === initialChapter);
    if (requested) setChapter(requested);
    else setMissing(true);
    onHandled();
  }, [initialChapter, data, onHandled]);
  const selected = chapter?.mocks[variant];
  const available = pro || selected?.variant === 1;
  const chapters = data?.filter(c => c.chapterTitle.toLowerCase().includes(query.toLowerCase().trim())) ?? [];
  const totalSubjectSets = data?.reduce((sum, c) => sum + c.mocks.length, 0) ?? 0;
  return (
    <section className="is-card mc-quick">
      <h2>Quick mocks</h2>
      <p>
        Choose a chapter for a 30-minute set of 16 questions.
        {data && ` ${data.length} ${subject} chapters · ${totalSubjectSets} sets (275 active across 78 chapters).`}
        {!pro && ' Set 1 is free in every active chapter.'}
      </p>
      <SubjectChoices select={select} subject={subject}/>
      {missing && <MockDialog title="Quick mock coming soon" close={() => setMissing(false)}>
        <p>This chapter doesn’t have a complete set yet. You can try another {subject} chapter.</p>
        <div className="is-actions"><button className="is-primary" onClick={() => {
          setMissing(false);
          // Wait until the dialog unmounts and the page is no longer inert.
          requestAnimationFrame(() => search.current?.focus());
        }}>Choose another chapter <ArrowRight size={16}/></button></div>
      </MockDialog>}
      <label className="mc-search"><Search size={17}/>
        <input ref={search} type="search" aria-label="Search chapters" value={query} placeholder={'Search ' + subject + ' chapters'} onChange={e => setQuery(e.target.value)}/>
      </label>
      {loading ? <p role="status">Loading {subject} sets…</p> : error ?
        <div className="mc-empty" role="alert">Couldn’t load the chapter list.<button className="mc-link" onClick={refresh}><RefreshCw size={15}/>Retry</button></div> :
        chapters.length ? chapters.map(ch => {
          const unlocked = pro || ch.mocks.some(m => m.variant === 1);
          const doneCount = ch.completedSets ?? ch.mocks.filter(m => m.completed).length;
          const bestSummary = ch.bestCorrect != null
            ? ` · Best ${ch.bestCorrect}/${ch.bestTotal ?? 16}${ch.bestPct != null ? ` (${ch.bestPct}%)` : ''}`
            : '';
          const statusLabel = doneCount > 0 ? ` · ${doneCount}/${ch.mocks.length} done${bestSummary}` : '';
          return <button className="mc-chapter" key={ch.chapterId} onClick={() => { setChapter(ch); setVariant(0); }}>
            <span className="mc-name"><strong>{ch.chapterTitle}</strong><small>{ch.mocks.length} {ch.mocks.length === 1 ? 'set' : 'sets'}
              {!pro && unlocked && ' · Set 1 free'}{statusLabel}</small></span>
            {!unlocked && <LockKeyhole size={15}/>}<ChevronRight size={17}/>
          </button>;
        }) : <div className="mc-empty">No matching sets.{query && <button onClick={() => setQuery('')} className="mc-link">Clear search</button>}</div>}
      <a className="mc-link" href="/mock_test/quick_mock_homepage?filter=misc#library-workspace">Explore 40 mixed &amp; 279 library drills (319)<ArrowUpRight size={16}/></a>
      {chapter && selected && <MockDialog title={chapter.chapterTitle} close={() => setChapter(undefined)}>
        <p>{subject} · {selected.questionCount} questions · {selected.durationMinutes} min
          {selected.completed && selected.bestCorrect != null && ` · Completed (Best ${selected.bestCorrect}/${selected.bestTotal ?? 16})`}
        </p>
        <div className="mc-variants">
          {chapter.mocks.map((m, i) => <button key={m.id} aria-pressed={i === variant} onClick={() => setVariant(i)}>
            Set {m.variant}{m.completed && m.bestCorrect != null ? ` (${m.bestCorrect}/${m.bestTotal ?? 16})` : ''}{!pro && m.variant !== 1 && <LockKeyhole size={13}/>}
          </button>)}
        </div>
        <p>{!available ? 'This set is included in the IAT Pro Pass.' : !pro ? 'Set 1 is free with scoring and solutions. Your timer starts when the questions load.' : 'Your timer starts when the questions load. Finish the set in one sitting.'}</p>
        <div className="is-actions">
          <button className="is-primary" onClick={() => available ? start({ id: selected.id, title: chapter.chapterTitle }) : upgrade()}>
            {!available ? 'View Pro Pass' : 'Start quick mock'}<ArrowRight size={16}/>
          </button>
        </div>
      </MockDialog>}
    </section>
  );
}
