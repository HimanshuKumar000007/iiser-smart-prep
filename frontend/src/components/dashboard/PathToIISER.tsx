import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronRight, CircleCheck,
  ClipboardCheck, Clock3, Flag, ListChecks, LockKeyhole, Moon, Pencil, RefreshCw, Route,
  Sparkles, Sun, Target, X,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { Entitlement } from '../../hooks/useEntitlement';
import type { SlsDashboardData } from '../../types/sls';
import { type useSlsMyPath, useSeedStarterPlan } from '../../hooks/useSlsMyPath';
import { subjects, getPriorities } from './insightData';
import { libraryData, subjectFor, type Chapter } from './lessonLibrary';
import {
  buildWeek, campuses, dateKey, datesFor, duration, goalsFor, planStartKey, ranks, scheduleWeek, stages, streams,
  type Profile, type Period, type Session, type Snapshot,
} from './aiPathGenerator';
import './path.css';

interface Props {
  onNavigate: (view: string) => void;
  planner: ReturnType<typeof useSlsMyPath>;
  dashboardData: DashboardData | null;
  slsData: SlsDashboardData;
  actionPlan: StudentActionPlan | null;
  entitlement: Entitlement;
  loading: boolean;
}

function useToday() {
  const [day, setDay] = useState(() => new Date());
  useEffect(() => {
    const update = () => setDay(d => dateKey(d) === dateKey(new Date()) ? d : new Date());
    const timer = setInterval(update, 30000);
    document.addEventListener('visibilitychange', update);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', update); };
  }, []);
  return day;
}
const shortDate = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const countDone = (tasks: Session[]) => tasks.filter(task => task.done).length;
const minutes = (tasks: Session[]) => tasks.reduce((sum, task) => sum + task.minutes, 0);

function WeekProgress({ sessions }: { sessions: Session[] }) {
  const done = sessions.filter(t => t.done);
  const value = sessions.length ? Math.round(done.length * 100 / sessions.length) : 0;
  return (
    <section className="is-card mp-progress" aria-label="Weekly progress">
      <div className="mp-pair">
        <div className="mp-ring">
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="38" stroke="var(--line)"/>
            <circle opacity={value ? 1 : 0} cx="42" cy="42" r="38" pathLength="100" stroke="var(--blue)"
              strokeLinecap="round" strokeDasharray={value + ' 100'} transform="rotate(-90 42 42)"/>
          </svg>
          <strong>{value}%</strong>
        </div>
        <div><h2>This week</h2><p aria-live="polite">{done.length} of {sessions.length} sessions done</p></div>
      </div>
      <dl>
        <div><dt>Planned</dt><dd><CalendarDays/>{duration(minutes(sessions))}</dd></div>
        <div><dt>Completed</dt><dd><CircleCheck/>{duration(minutes(done))}</dd></div>
      </dl>
    </section>
  );
}

function Mark({ done, disabled, label, toggle }: { done: boolean; disabled: boolean; label: string; toggle: () => void }) {
  return (
    <label className="mp-mark">
      <input type="checkbox" aria-label={label} checked={done} onChange={toggle} disabled={disabled}/>
      <span>{done && <Check size={14} strokeWidth={3}/>}</span>
    </label>
  );
}

function Task({ task, current, disabled, toggle, open }: {
  task: Session; current: boolean; disabled: boolean; toggle: () => void; open: () => void;
}) {
  const { icon: Icon, tone } = subjectFor(task.subject) ?? { icon: ClipboardCheck, tone: 'sky' };
  return (
    <li className={'mp-task ' + tone + (current ? ' mp-current' : '') + (task.done ? ' mp-complete' : '')}>
      <span className="mp-time">{task.time}<small>{duration(task.minutes)}</small></span>
      <button className="mp-open" onClick={open} aria-label={task.action + ' · ' + task.title}>
        <span className="is-tile"><Icon/></span>
        <span className="mp-details">
          <strong>{task.title}</strong>
          <span>{task.subject && task.subject + ' · '}{task.kind}
            <span className="mp-time-inline"> · {task.time} · {duration(task.minutes)}</span>
          </span>
        </span>
        {task.locked ? <LockKeyhole size={16}/> : current ?
          <span className="mp-start"><span>{task.action}</span><ArrowRight size={16}/></span> : <ChevronRight size={17}/>}
      </button>
      <Mark done={task.done} label={'Complete ' + task.title + ' at ' + task.time} disabled={disabled} toggle={toggle}/>
    </li>
  );
}

const steps = {
  Lesson: ['Read the main concept', 'Solve a worked example on your own', 'Recall the key steps without notes'],
  Revision: ['Write what you remember', 'Check your notes for gaps', 'Retry a question you missed'],
  Quiz: ['Review the key formulas', 'Attempt the quiz without hints', 'Check each missed answer'],
  'Past papers': ['Choose a previous paper', 'Attempt a timed set', 'Note which topics need review'],
  'Mock test': ['Set aside three uninterrupted hours', 'Attempt a full paper', 'Submit and save your result'],
  Analysis: ['Check your subject scores', 'Review skipped and incorrect answers', 'Choose one topic to revisit'],
};
function SessionGuide({ task, data, disabled, toggle, onNavigate }: {
  task: Session; data: Snapshot; disabled: boolean; toggle: (key: string) => void; onNavigate: Props['onNavigate'];
}) {
  return (
    <details className="mp-guide">
      <summary><ListChecks size={17}/>How to tackle this session<ChevronDown size={16}/></summary>
      <strong>{task.title}</strong>
      {steps[task.kind].map((item, i) => {
        const key = task.key + ':' + i;
        return <div key={key} className="mp-row">
          <Mark done={!!data.missionSteps[key]} disabled={disabled} label={item} toggle={() => toggle(key)}/>{item}
        </div>;
      })}
      <button className="mp-link" onClick={() => onNavigate('ai_doubt_solver')}><Sparkles size={16}/>Ask AI Doubt Solver<ArrowUpRight size={15}/></button>
    </details>
  );
}

function Balance({ tasks, onNavigate }: { tasks: Session[]; onNavigate: Props['onNavigate'] }) {
  const total = minutes(tasks);
  const rows = subjects.map(subject => ({ ...subject, time: minutes(tasks.filter(t => t.subject === subject.name)) }));
  const mixed = minutes(tasks.filter(t => !t.subject));
  return (
    <section className="is-card mp-balance">
      <h2>Planned weekly budget</h2>
      <div className="mp-bar" aria-hidden="true">
        {rows.map(r => <i key={r.name} className={r.tone} style={{ width: (total ? r.time * 100 / total : 0) + '%' }}/>)}
        <i style={{ width: (total ? mixed * 100 / total : 0) + '%' }}/>
      </div>
      {rows.map(({ name, time, tone }) => (
        <button key={name} className={'mp-row ' + tone} onClick={() => onNavigate('smart_lessons:' + name)}>
          <i/>{name}<strong>{duration(time)}</strong><ChevronRight size={15}/>
        </button>
      ))}
      <div className="mp-row"><i/>Planned mock &amp; PYQ<strong>{duration(mixed)}</strong></div>
    </section>
  );
}

function PlanEditor({ data, entries, close, apply, temporary }: {
  data: Snapshot; temporary: boolean; entries: Chapter[]; close: () => void; apply: (profile: Profile, pref: Period) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState(data.plan.answers);
  const [period, setPeriod] = useState(data.schedulePref);
  const fields = (v: Partial<Profile>) => setForm(f => ({ ...f, ...v }));
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const choices = (items: string[]) => items.map(item => <option key={item}>{item}</option>);
  return (
    <dialog ref={ref} className="mp-editor" aria-labelledby="mp-edit-title" onCancel={close}>
      <form onSubmit={e => { e.preventDefault(); apply(form, period); }}>
        <header><h2 id="mp-edit-title">Personalise your plan</h2>
          <button className="is-icon" type="button" aria-label="Close" onClick={close}><X/></button>
        </header>
        <div className="mp-fields">
          <fieldset><legend>Daily study time</legend>
            <div>{[3, 5, 8].map(hours => <button type="button" key={hours} aria-pressed={form.dailyHours === hours}
              onClick={() => fields({ dailyHours: hours })}>{hours} hours</button>)}</div>
          </fieldset>
          <label>Study window<select value={period} onChange={e => setPeriod(e.target.value as Period)}>
            <option value="MORNING">Start at 7 am</option><option value="EVENING">Finish by 10 pm</option>
          </select></label>
          <label>Study background<select value={form.stream} onChange={e => fields({ stream: e.target.value as Profile['stream'] })}>
            {Object.entries(streams).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select></label>
          <label>Campus goal<select value={form.targetInstitute} onChange={e => fields({ targetInstitute: e.target.value })}>
            <option value="">Still deciding</option>{choices(campuses)}
          </select></label>
          <label>Rank goal<select value={form.targetAir} onChange={e => fields({ targetAir: e.target.value })}>
            <option value="">No rank target</option>{choices(ranks)}
          </select></label>
          <label className="mp-wide">Preparation stage<select value={form.currentStage}
            onChange={e => fields({ currentStage: e.target.value as Profile['currentStage'] })}>
            {Object.entries(stages).map(([key, stage]) => <option key={key} value={key}>{stage.name}</option>)}
          </select></label>
          <label>Focus subject<select value={form.weakSubject} onChange={e => {
            const weakSubject = e.target.value as Profile['weakSubject'];
            fields({ weakSubject, weakTopicHurdle: '', strongSubject: form.strongSubject === weakSubject ? '' : form.strongSubject });
          }}><option value="">Choose for me</option>{choices(subjects.map(s => s.name))}</select></label>
          <label>Strongest subject<select value={form.strongSubject}
            onChange={e => fields({ strongSubject: e.target.value as Profile['strongSubject'] })}>
            <option value="">No preference</option>{choices(subjects.map(s => s.name).filter(s => s !== form.weakSubject))}
          </select></label>
          {form.weakSubject && <label className="mp-wide">Focus chapter<select value={form.weakTopicHurdle}
            onChange={e => fields({ weakTopicHurdle: e.target.value })}>
            <option value="">Choose for me</option>
            {entries.filter(ch => ch.subject === form.weakSubject && (!ch.locked || ch.id === form.weakTopicHurdle))
              .map(ch => <option key={ch.id} value={ch.id}>{ch.title}{ch.locked ? ' (Pro)' : ''}</option>)}
          </select></label>}
          <p className="mp-wide">Study time excludes breaks. Changing your subjects, hours or stage updates the schedule. Checks stay with matching sessions.</p>
        </div>
        <footer><button type="button" onClick={close}>Cancel</button>
          <button type="submit" className="mp-start">{temporary ? 'Apply for this tab' : 'Save plan'}<Check size={16}/></button></footer>
      </form>
    </dialog>
  );
}

export function PathToIISER({ planner, onNavigate, dashboardData, slsData, actionPlan, entitlement, loading }: Props) {
  const { status, data, save, retry } = planner;
  const { plan, schedulePref } = data;
  const profile = plan.answers;
  const [editing, setEditing] = useState(false);
  const today = useToday();
  const todayKey = dateKey(today);
  const startKey = planStartKey(plan, entitlement.startedAt, today);
  const dates = useMemo(() => datesFor(today), [todayKey]);
  const monday = dateKey(dates[0]);
  const [selection, select] = useState({ todayKey, date: todayKey });
  const chosen = selection.todayKey === todayKey ? selection.date : todayKey;
  const selected = chosen >= startKey ? chosen : todayKey;
  const index = dates.findIndex(d => dateKey(d) === selected);
  const library = useMemo(() => libraryData(dashboardData, slsData, entitlement.isPro, actionPlan),
    [dashboardData, slsData, entitlement.isPro, actionPlan]);
  const { week: rawWeek, days } = useMemo(
    () => scheduleWeek(data, dates, library, startKey, today, plan.createdAt || entitlement.startedAt),
    [data, dates, library, startKey, today, plan.createdAt, entitlement.startedAt],
  );
  const week = useMemo(() => {
    const completedSet = new Set(dashboardData?.completed_lessons || []);
    const masteredMap = new Map((slsData.mastery?.mastery ?? []).map(m => [m.chapterId, m.attemptCount > 0]));
    const lastMockDay = dashboardData?.last_mock_date ? dateKey(new Date(dashboardData.last_mock_date)) : '';
    const hasTodayMock = lastMockDay === todayKey && (dashboardData?.total_attempts ?? 0) > 0;
    const hasPyq = (dashboardData?.pyq_attempts ?? 0) > 0;
    return rawWeek.map((daySessions, di) => {
      const k = dateKey(dates[di]);
      return daySessions.map(s => {
        if (s.done) return s;
        if ((s.kind === 'Lesson' || s.kind === 'Revision') && s.chapter && completedSet.has('lesson_' + s.chapter)) {
          return { ...s, done: true };
        }
        if (s.kind === 'Quiz' && s.chapter && masteredMap.get(s.chapter)) {
          return { ...s, done: true };
        }
        if (k === todayKey && (s.kind === 'Mock test' || s.kind === 'Analysis') && hasTodayMock) {
          return { ...s, done: true };
        }
        if (k === todayKey && s.kind === 'Past papers' && hasPyq) {
          return { ...s, done: true };
        }
        return s;
      });
    });
  }, [rawWeek, dates, todayKey, dashboardData, slsData.mastery]);
  const tasks = week[index];
  const current = tasks.find(task => !task.done);
  const goals = goalsFor(plan);
  const goalKey = (id: string) => monday + ':' + id;
  const autoGoalDone: Record<string, boolean> = {
    quiz: (slsData.analytics?.analytics?.overall?.totalAttempts ?? 0) > 0 || (dashboardData?.completed_lessons_count ?? 0) > 0,
    paper: (dashboardData?.pyq_attempts ?? 0) > 0,
    mock: (dashboardData?.total_attempts ?? 0) > 0 || (dashboardData?.best_score ?? 0) > 0,
    review: false,
  };
  const isGoalDone = (id: string) => Boolean(data.checklist[goalKey(id)] || autoGoalDone[id]);
  const goalsDone = goals.filter(g => isGoalDone(g.id)).length;
  const waiting = status === 'loading' || entitlement.loading || (loading && !plan.week);
  const temporary = status === 'unavailable' || status === 'temporary';

  useSeedStarterPlan(planner, waiting, monday, days, entitlement.startedAt);
  const priority = getPriorities(slsData).entries.find(p => library.entries.some(c => c.id === p.chapter && !c.locked));
  const review = library.reviews.find(r => r.due && !r.entry.locked);
  const focus = review?.entry || library.entries.find(c => c.id === priority?.chapter) ||
    library.recommendations.find(r => !r.entry.locked)?.entry;

  function commit(patch: Partial<Snapshot>, answers = profile) {
    const changed = (['dailyHours', 'weakSubject', 'strongSubject', 'weakTopicHurdle', 'currentStage', 'stream'] as const)
      .some(key => answers[key] !== profile[key]);
    const customId = plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now();
    const createdAt = plan.createdAt || (entitlement.startedAt && Number.isFinite(Date.parse(entitlement.startedAt))
      ? entitlement.startedAt
      : new Date().toISOString());
    const updated = { ...plan, id: customId, createdAt, answers };
    if (changed) delete updated.weeklyChecklist;
    updated.week = { monday, days: changed ? buildWeek({ ...updated, week: undefined }, monday, library) : days };
    save({ ...data, ...patch, plan: updated });
  }
  function toggle(group: 'dailySlots' | 'missionSteps' | 'checklist', key: string) {
    const marks = { ...data[group] };
    if (marks[key]) delete marks[key];
    else marks[key] = true;
    commit({ [group]: marks });
  }
  const starter = !plan.id || plan.id.startsWith('starter_');
  return (
    <div className="is-home mp-page">
      <h1 className="mp-mobile">My Path to IISER</h1>
      {temporary || status === 'unsaved' ? (
        <div className="mp-alert" role="alert">
          <span>{status === 'unsaved' ? 'Changes aren’t synced. Keep this tab open and try again.' :
            'Your saved plan couldn’t load. Changes to this temporary plan stay in this tab until you reload.'}</span>
          <button className="mp-link" onClick={retry}><RefreshCw size={15}/>{status === 'temporary' ? 'Discard & retry' : 'Retry'}</button>
        </div>
      ) : null}
      {waiting ? <div className="is-card mp-loading" role="status"><Route/>Loading your study plan…</div> : (
        <div className="mp-grid">
          <section className="is-overview mp-hero">
            <img src="/assets/dashboard/path.svg" className="is-art" alt="" width="440" height="252"/>
            <div className="mp-intro">
              <div className="is-kicker">IAT {profile.targetYear}<span>{starter ? 'Starter plan' : streams[profile.stream]}</span></div>
              <h2>{profile.targetInstitute ? <>Your path to <em>{profile.targetInstitute === 'IISER Thiruvananthapuram' ?
                <><span className="mp-full">{profile.targetInstitute}</span><span className="mp-short" title={profile.targetInstitute}>IISER TVM</span></> :
                profile.targetInstitute}</em></> : <>Your weekly <em>study plan</em></>}</h2>
              <p><Clock3 size={15}/>{profile.dailyHours}h a day<i/>{starter ? 'Default schedule from signup · Personalise anytime' : stages[profile.currentStage].name}</p>
              <div className="is-actions">
                <button className="is-primary" onClick={() => setEditing(true)}>
                  <Pencil size={15}/>{starter ? 'Personalise plan' : 'Edit plan'}
                </button>
                {status === 'saving' && <small role="status">Saving…</small>}
              </div>
            </div>
          </section>
          <WeekProgress sessions={week.flat()}/>
          <div className="mp-column">
            <section className="is-card mp-calendar" aria-label="Study schedule">
              <div className="mp-head">
                <h2>Weekly schedule</h2>
                <span><CalendarDays size={16}/>{shortDate(dates[0])} – {shortDate(dates[6])}</span>
              </div>
              <div className="mp-days" role="group" aria-label="Choose a study day">
                {dates.map((date, i) => {
                  const key = dateKey(date);
                  const beforeStart = key < startKey;
                  const daySessions = week[i];
                  const done = countDone(daySessions);
                  const complete = !beforeStart && daySessions.length > 0 && done === daySessions.length;
                  return (
                    <button key={key} disabled={beforeStart} aria-pressed={!beforeStart && selected === key}
                      aria-current={key === todayKey ? 'date' : undefined}
                      aria-label={date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) +
                        (beforeStart ? ', before your plan started' : ', ' + done + ' of ' + daySessions.length + ' done')}
                      onClick={() => !beforeStart && select({ todayKey, date: key })}>
                      {date.toLocaleDateString('en-GB', { weekday: 'short' })}
                      <strong>{date.getDate()}</strong>
                      {beforeStart ? <span>—</span> : complete ? <Check size={14} strokeWidth={3}/> : <i className={done ? 'mp-part' : ''}/>}
                    </button>
                  );
                })}
              </div>
              <div className="mp-head mp-day-head">
                <div aria-live="polite"><h3>{selected === todayKey ? 'Today' : shortDate(dates[index])}</h3>
                  <span>{countDone(tasks)}/{tasks.length} done</span>
                  {selected !== todayKey && <button className="mp-link" onClick={() => select({ todayKey, date: todayKey })}>Today</button>}
                </div>
                <div className="mp-period" role="group" aria-label="Weekly study window">
                  {(['MORNING', 'EVENING'] as const).map(pref => (
                    <button key={pref} aria-pressed={schedulePref === pref} disabled={waiting}
                      onClick={() => { if (schedulePref !== pref) commit({ schedulePref: pref }); }}>
                      {pref === 'MORNING' ? <><Sun size={15}/>Morning</> : <><Moon size={15}/>Evening</>}
                    </button>
                  ))}
                </div>
              </div>
              <ol>{tasks.map(task => <Task key={task.key} task={task} current={current === task} disabled={waiting}
                toggle={() => toggle('dailySlots', task.key)} open={() => onNavigate(task.route)}/>)}</ol>
              {current ? <SessionGuide key={current.key} task={current} data={data} disabled={waiting}
                toggle={key => toggle('missionSteps', key)} onNavigate={onNavigate}/> :
                <p role="status" className="mp-finished"><CircleCheck size={18}/>All sessions complete for {shortDate(dates[index])}</p>}
            </section>
            <section className="is-card mp-roadmap">
              <div className="mp-head"><h2>Preparation roadmap</h2>
                {profile.targetAir && <span><Flag size={15}/>{profile.targetAir}</span>}
              </div>
              <div className="mp-phases">
                {Object.entries(stages).map(([key, phase], i) => (
                  <div key={key} aria-current={key === profile.currentStage ? 'step' : undefined}>
                    <span>{i + 1}</span><strong>{phase.name}</strong>
                  </div>
                ))}
              </div>
              <p>{stages[profile.currentStage].detail}</p>
            </section>
          </div>
          <div className="mp-column">
            <section className="is-card mp-goals">
              <div className="mp-head"><h2><Target size={19}/>Weekly goals</h2>
                <span aria-live="polite">{goalsDone} / {goals.length}</span>
              </div>
              {goals.map(({ id, task }) => <div className="mp-row" key={id}>
                <Mark label={task} done={isGoalDone(id)} disabled={waiting || !!autoGoalDone[id]}
                  toggle={() => toggle('checklist', goalKey(id))}/><span>{task}{autoGoalDone[id] && !data.checklist[goalKey(id)] ? ' · Done' : ''}</span>
              </div>)}
            </section>
            <Balance tasks={week.flat()} onNavigate={onNavigate}/>
            {focus && <section className="is-card mp-focus">
              <h2>{review ? 'Revision due' : priority ? 'Focus area' : 'Recommended'}</h2>
              <p>{focus.subject} · {focus.title}</p>
              <button className="mp-link" onClick={() => onNavigate('/smart-lessons/' + focus.id)}>Open chapter<ArrowRight size={16}/></button>
            </section>}
          </div>
        </div>
      )}
      {editing && <PlanEditor data={data} temporary={temporary} entries={library.entries} close={() => setEditing(false)}
        apply={(answers, schedulePref) => { commit({ schedulePref }, answers); setEditing(false); }}/>}
      <footer className="is-home-foot">
        <span>IISER SmartPrep</span>
        <nav aria-label="Student support">
          {Object.entries({ support: 'Help', feedback: 'Feedback', contact: 'Contact', terms: 'Terms', privacy: 'Privacy' })
            .map(([route, label]) => <button key={route} onClick={() => onNavigate(route)}>{label}</button>)}
        </nav>
      </footer>
    </div>
  );
}
