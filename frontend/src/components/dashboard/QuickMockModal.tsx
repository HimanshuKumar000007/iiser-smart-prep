import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight, LockKeyhole, RefreshCw, Search, X } from 'lucide-react';
import { useStudentResource } from '../../hooks/useStudentResource';
import { CATALOGUE_STATS } from '../../data/catalogueStats';
import { subjects } from './insightData';
import { parseChapters, type Chapter } from './mockLibrary';
import {
  resolveQuickMockPracticeTarget,
  type QuickMockTargetResolution,
} from '../../data/chapterRegistry';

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
type Props = Required<SubjectProps> & {
  initialChapter?: string;
  onHandled: () => void;
  pro: boolean;
  start: (q: Quick) => void;
  upgrade: () => void;
  openLesson?: (chapterId: string) => void;
};
export function QuickMockModal({ subject, select, pro, start, upgrade, initialChapter, onHandled, openLesson }: Props) {
  const { data, loading, error, refresh } = useStudentResource('/api/quick-mocks/catalog?subject=' + encodeURIComponent(subject), parseChapters);
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState<Chapter>();
  const [variant, setVariant] = useState(0);
  const [missing, setMissing] = useState(false);
  const [resolutionNotice, setResolutionNotice] = useState<QuickMockTargetResolution | null>(null);
  const [missingResolution, setMissingResolution] = useState<QuickMockTargetResolution | null>(null);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!data || !initialChapter) return;
    const resolution = resolveQuickMockPracticeTarget(initialChapter, pro);
    const requested =
      data.find(c => c.chapterId === initialChapter) ??
      (resolution.targetChapterId ? data.find(c => c.chapterId === resolution.targetChapterId) : undefined) ??
      data.find(c => c.chapterTitle.trim().toLowerCase() === initialChapter.trim().toLowerCase());
    if (requested) {
      setChapter(requested);
      setVariant(0);
      setMissing(false);
      setResolutionNotice(resolution.matchType === 'exact' ? null : resolution);
    } else {
      setMissingResolution(resolution);
      setMissing(true);
    }
    onHandled();
  }, [initialChapter, data, onHandled, pro]);
  const selected = chapter?.mocks[variant];
  const available = pro || selected?.variant === 1;
  const qmStats = CATALOGUE_STATS.dashboardQuickMocks;
  const libStats = CATALOGUE_STATS.webQuickLibrary;
  const subjectKey = subject as keyof typeof qmStats.bySubjectSyllabusChapters;
  const subjectSyllabusChapters = qmStats.bySubjectSyllabusChapters[subjectKey] ?? (data?.length ?? 0);
  const chapters = data?.filter(c => c.chapterTitle.toLowerCase().includes(query.toLowerCase().trim())) ?? [];
  const totalSubjectSets = data?.reduce((sum, c) => sum + c.mocks.length, 0) ?? 0;
  return (
    <section className="is-card mc-quick">
      <h2>Quick mocks <span className="mc-count" style={{ marginLeft: 8 }}>Practice only</span></h2>
      <p>
        Choose a chapter for a 30-minute practice set of {qmStats.questionsPerSet} questions with instant scoring and solutions (not saved to test history or mastery).
        {data && ` ${data.length} active of ${subjectSyllabusChapters} ${subject} chapters · ${totalSubjectSets} sets (${qmStats.activeSets} active across ${qmStats.activeChapters} of ${qmStats.totalSyllabusChapters} syllabus chapters).`}
        {!pro && ' Set 1 is free in every active chapter.'}
      </p>
      <SubjectChoices select={select} subject={subject}/>
      {missing && <MockDialog title="Quick mock unavailable for this chapter" close={() => setMissing(false)}>
        <p>{missingResolution?.note || `This chapter doesn’t have a dedicated practice set yet. You can revise the lesson or try another ${subject} chapter.`}</p>
        <div className="is-actions">
          {openLesson && missingResolution?.requestedChapterId && (
            <button onClick={() => {
              const targetCh = missingResolution.requestedChapterId;
              setMissing(false);
              openLesson(targetCh);
            }}>Open chapter lesson <ArrowUpRight size={15}/></button>
          )}
          <button className="is-primary" onClick={() => {
            setMissing(false);
            // Wait until the dialog unmounts and the page is no longer inert.
            requestAnimationFrame(() => search.current?.focus());
          }}>Choose another chapter <ArrowRight size={16}/></button>
        </div>
      </MockDialog>}
      <label className="mc-search"><Search size={17}/>
        <input ref={search} type="search" aria-label="Search chapters" value={query} placeholder={'Search ' + subject + ' chapters'} onChange={e => setQuery(e.target.value)}/>
      </label>
      {loading ? <p role="status">Loading {subject} sets…</p> : error ?
        <div className="mc-empty" role="alert">Couldn’t load the chapter list.<button className="mc-link" onClick={refresh}><RefreshCw size={15}/>Retry</button></div> :
        chapters.length ? chapters.map(ch => {
          const unlocked = pro || ch.mocks.some(m => m.variant === 1);
          return <button className="mc-chapter" key={ch.chapterId} onClick={() => { setChapter(ch); setVariant(0); }}>
            <span className="mc-name"><strong>{ch.chapterTitle}</strong><small>{ch.mocks.length} {ch.mocks.length === 1 ? 'set' : 'sets'}
              {!pro && unlocked && ' · Set 1 free'} · Practice only</small></span>
            {!unlocked && <LockKeyhole size={15}/>}<ChevronRight size={17}/>
          </button>;
        }) : <div className="mc-empty">No matching sets.{query && <button onClick={() => setQuery('')} className="mc-link">Clear search</button>}</div>}
      <a className="mc-link" href="/mock_test/quick_mock_homepage?filter=misc#library-workspace">Explore {libStats.mixedQuickMocks} mixed &amp; {libStats.chapterDrills} library drills ({libStats.totalDrills})<ArrowUpRight size={16}/></a>
      {chapter && selected && <MockDialog title={chapter.chapterTitle} close={() => { setChapter(undefined); setResolutionNotice(null); }}>
        {resolutionNotice && resolutionNotice.matchType !== 'exact' && (
          <p className="mc-fallback-note" role="note" style={{
            padding: '10px 12px',
            borderRadius: '10px',
            background: 'rgba(37, 99, 235, 0.08)',
            border: '1px solid rgba(37, 99, 235, 0.22)',
            fontSize: '0.875rem',
            lineHeight: 1.45,
            marginBottom: '12px',
          }}>
            {resolutionNotice.note}
          </p>
        )}
        <p>{subject} · {selected.questionCount} questions · {selected.durationMinutes} min · Practice only</p>
        <div className="mc-variants">
          {chapter.mocks.map((m, i) => <button key={m.id} aria-pressed={i === variant} onClick={() => setVariant(i)}>
            Set {m.variant}{!pro && m.variant !== 1 && <LockKeyhole size={13}/>}
          </button>)}
        </div>
        <p>{!available ? 'This set is included in the IAT Pro Pass.' : !pro ? 'Set 1 is free for practice with instant scoring and solutions. Quick mocks are practice-only and aren’t saved to test history or mastery.' : 'Practice only — instant scoring and solutions for this session, without affecting test history or mastery.'}</p>
        <div className="is-actions">
          <button className="is-primary" onClick={() => available ? start({ id: selected.id, title: chapter.chapterTitle }) : upgrade()}>
            {!available ? 'View Pro Pass' : 'Start quick mock'}<ArrowRight size={16}/>
          </button>
        </div>
      </MockDialog>}
    </section>
  );
}
