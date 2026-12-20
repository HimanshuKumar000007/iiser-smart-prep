import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  Clock3,
  Flag,
  ListChecks,
  LockKeyhole,
  Moon,
  Pencil,
  RefreshCw,
  Route,
  Sparkles,
  Sun,
  Target,
  X,
} from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { Entitlement } from '../../hooks/useEntitlement';
import type { SlsDashboardData } from '../../types/sls';
import type { PlannerController } from '../../hooks/useSlsMyPath';
import { subjects, getPriorities } from './insightData';
import { libraryData, subjectFor, type Chapter } from './lessonLibrary';
import {
  academicBackgrounds,
  buildGoalsForPreferences,
  buildPrefillFromOnboarding,
  buildWeek,
  campuses,
  dateKey,
  datesFor,
  duration,
  goalsFor,
  planStartKey,
  ranks,
  regenerateWeekPreservingProgress,
  scheduleWeek,
  stages,
  streams,
  type OnboardingPreferences,
  type Period,
  type PersonalisationSource,
  type Profile,
  type Session,
  type Snapshot,
} from './aiPathGenerator';
import './path.css';

interface Props {
  onNavigate: (view: string) => void;
  planner: PlannerController;
  dashboardData: DashboardData | null;
  slsData: SlsDashboardData;
  actionPlan: StudentActionPlan | null;
  entitlement: Entitlement;
  loading: boolean;
}

function useToday() {
  const [day, setDay] = useState(() => new Date());
  useEffect(() => {
    const update = () => setDay(d => (dateKey(d) === dateKey(new Date()) ? d : new Date()));
    const timer = setInterval(update, 30000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return day;
}
const shortDate = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const countDone = (tasks: Session[]) => tasks.filter(task => task.done).length;
const minutes = (tasks: Session[]) => tasks.reduce((sum, task) => sum + task.minutes, 0);

function WeekProgress({ sessions }: { sessions: Session[] }) {
  const done = sessions.filter(t => t.done);
  const value = sessions.length ? Math.round((done.length * 100) / sessions.length) : 0;
  return (
    <section className="is-card mp-progress" aria-label="Weekly progress">
      <div className="mp-pair">
        <div className="mp-ring">
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="38" stroke="var(--line)" />
            <circle
              opacity={value ? 1 : 0}
              cx="42"
              cy="42"
              r="38"
              pathLength="100"
              stroke="var(--blue)"
              strokeLinecap="round"
              strokeDasharray={value + ' 100'}
              transform="rotate(-90 42 42)"
            />
          </svg>
          <strong>{value}%</strong>
        </div>
        <div>
          <h2>This week</h2>
          <p aria-live="polite">
            {done.length} of {sessions.length} sessions done
          </p>
        </div>
      </div>
      <dl>
        <div>
          <dt>Planned</dt>
          <dd>
            <CalendarDays />
            {duration(minutes(sessions))}
          </dd>
        </div>
        <div>
          <dt>Completed</dt>
          <dd>
            <CircleCheck />
            {duration(minutes(done))}
          </dd>
        </div>
      </dl>
    </section>
  );
}

function Mark({
  done,
  disabled,
  label,
  toggle,
}: {
  done: boolean;
  disabled: boolean;
  label: string;
  toggle: () => void;
}) {
  return (
    <label className="mp-mark">
      <input type="checkbox" aria-label={label} checked={done} onChange={toggle} disabled={disabled} />
      <span>{done && <Check size={14} strokeWidth={3} />}</span>
    </label>
  );
}

function Task({
  task,
  current,
  disabled,
  toggle,
  open,
}: {
  task: Session;
  current: boolean;
  disabled: boolean;
  toggle: () => void;
  open: () => void;
}) {
  const { icon: Icon, tone } = subjectFor(task.subject) ?? { icon: ClipboardCheck, tone: 'sky' };
  return (
    <li className={'mp-task ' + tone + (current ? ' mp-current' : '') + (task.done ? ' mp-complete' : '')}>
      <span className="mp-time">
        {task.time}
        <small>{duration(task.minutes)}</small>
      </span>
      <button className="mp-open" onClick={open} aria-label={task.action + ' · ' + task.title}>
        <span className="is-tile">
          <Icon />
        </span>
        <span className="mp-details">
          <strong>{task.title}</strong>
          <span>
            {task.subject && task.subject + ' · '}
            {task.kind}
            <span className="mp-time-inline">
              {' '}
              · {task.time} · {duration(task.minutes)}
            </span>
          </span>
        </span>
        {task.locked ? (
          <LockKeyhole size={16} />
        ) : current ? (
          <span className="mp-start">
            <span>{task.action}</span>
            <ArrowRight size={16} />
          </span>
        ) : (
          <ChevronRight size={17} />
        )}
      </button>
      <Mark done={task.done} label={'Complete ' + task.title + ' at ' + task.time} disabled={disabled} toggle={toggle} />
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

function SessionGuide({
  task,
  data,
  disabled,
  toggle,
  onNavigate,
}: {
  task: Session;
  data: Snapshot;
  disabled: boolean;
  toggle: (key: string) => void;
  onNavigate: Props['onNavigate'];
}) {
  return (
    <details className="mp-guide">
      <summary>
        <ListChecks size={17} />
        How to tackle this session
        <ChevronDown size={16} />
      </summary>
      <strong>{task.title}</strong>
      {steps[task.kind].map((item, i) => {
        const key = task.key + ':' + i;
        return (
          <div key={key} className="mp-row">
            <Mark done={!!data.missionSteps[key]} disabled={disabled} label={item} toggle={() => toggle(key)} />
            {item}
          </div>
        );
      })}
      <button className="mp-link" onClick={() => onNavigate('ai_doubt_solver')}>
        <Sparkles size={16} />
        Ask AI Doubt Solver
        <ArrowUpRight size={15} />
      </button>
    </details>
  );
}

function Balance({ tasks, onNavigate }: { tasks: Session[]; onNavigate: Props['onNavigate'] }) {
  const total = minutes(tasks);
  const rows = subjects.map(subject => ({
    ...subject,
    time: minutes(tasks.filter(t => t.subject === subject.name)),
  }));
  const mixed = minutes(tasks.filter(t => !t.subject));
  return (
    <section className="is-card mp-balance">
      <h2>Planned weekly budget</h2>
      <div className="mp-bar" aria-hidden="true">
        {rows.map(r => (
          <i key={r.name} className={r.tone} style={{ width: (total ? (r.time * 100) / total : 0) + '%' }} />
        ))}
        <i style={{ width: (total ? (mixed * 100) / total : 0) + '%' }} />
      </div>
      {rows.map(({ name, time, tone }) => (
        <button key={name} className={'mp-row ' + tone} onClick={() => onNavigate('smart_lessons:' + name)}>
          <i />
          {name}
          <strong>{duration(time)}</strong>
          <ChevronRight size={15} />
        </button>
      ))}
      <div className="mp-row">
        <i />
        Planned mock &amp; PYQ<strong>{duration(mixed)}</strong>
      </div>
    </section>
  );
}

type SetupFormState = {
  dailyHours: 3 | 5 | 8 | null;
  schedulePref: Period | null;
  stream: Profile['stream'] | '';
  currentStage: Profile['currentStage'] | '';
  targetInstitute: string;
  targetAir: string;
  weakSubject: Profile['weakSubject'];
  strongSubject: Profile['strongSubject'];
  weakTopicHurdle: string;
};

function FirstTimeSetup({
  entries,
  onboardingPreferences,
  isLegacyStarter,
  generating,
  saveError,
  onSubmit,
  onNavigate,
}: {
  entries: Chapter[];
  onboardingPreferences: OnboardingPreferences | null;
  isLegacyStarter: boolean;
  generating: boolean;
  saveError: string | null;
  onSubmit: (answers: Profile, schedulePref: Period, source: PersonalisationSource) => void;
  onNavigate: (view: string) => void;
}) {
  const prefill = useMemo(() => buildPrefillFromOnboarding(onboardingPreferences), [onboardingPreferences]);
  const [editOnboardingFields, setEditOnboardingFields] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [form, setForm] = useState<SetupFormState>(() => ({
    dailyHours: prefill.dailyHours,
    schedulePref: prefill.schedulePref,
    stream: prefill.stream,
    currentStage: prefill.currentStage,
    targetInstitute: '',
    targetAir: '',
    weakSubject: prefill.weakSubject,
    strongSubject: prefill.strongSubject,
    weakTopicHurdle: '',
  }));

  // Populate retrieved onboarding fields if they arrived asynchronously without clobbering manual typing
  const appliedOnboardingRef = useRef(prefill.hasOnboarding);
  useEffect(() => {
    if (!appliedOnboardingRef.current && prefill.hasOnboarding) {
      appliedOnboardingRef.current = true;
      setForm(prev => ({
        ...prev,
        dailyHours: prev.dailyHours ?? prefill.dailyHours,
        schedulePref: prev.schedulePref ?? prefill.schedulePref,
        stream: prev.stream || prefill.stream,
        currentStage: prev.currentStage || prefill.currentStage,
        weakSubject: prev.weakSubject || prefill.weakSubject,
        strongSubject: prev.strongSubject || prefill.strongSubject,
      }));
    }
  }, [prefill]);

  const update = (patch: Partial<SetupFormState>) => {
    setValidationError(null);
    setForm(prev => ({ ...prev, ...patch }));
  };

  const askAllFields = !prefill.hasOnboarding || editOnboardingFields;
  const askHours = askAllFields || !prefill.dailyHours;
  const askWindow = askAllFields || !prefill.schedulePref;
  const askStream = askAllFields || !prefill.stream;
  const askStage = askAllFields || !prefill.currentStage;
  const askFocusSubjects = askAllFields || (!prefill.weakSubject && !prefill.strongSubject);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (generating) return;

    const missing: string[] = [];
    if (!form.dailyHours) missing.push('daily study time');
    if (!form.schedulePref) missing.push('preferred study window');
    if (!form.stream) missing.push('academic background');
    if (!form.currentStage) missing.push('current preparation stage');

    if (missing.length > 0) {
      setValidationError(`Please choose your ${missing.join(', ')} before creating your plan.`);
      return;
    }

    const answers: Profile = {
      dailyHours: form.dailyHours!,
      stream: form.stream as Profile['stream'],
      currentStage: form.currentStage as Profile['currentStage'],
      targetInstitute: form.targetInstitute,
      targetAir: form.targetAir,
      targetYear: '2027',
      weakSubject: form.weakSubject,
      strongSubject: form.strongSubject,
      weakTopicHurdle: form.weakTopicHurdle,
    };
    const source: PersonalisationSource = prefill.hasOnboarding ? 'onboarding' : 'direct_setup';
    onSubmit(answers, form.schedulePref!, source);
  }

  return (
    <div className="mp-setup-stack">
      <section className="is-overview mp-hero mp-setup-hero">
        <img src="/assets/dashboard/path.svg" className="is-art" alt="" width="440" height="252" />
        <div className="mp-intro mp-setup-intro">
          <div className="is-kicker">
            IAT 2027<span>{prefill.hasOnboarding ? 'From onboarding' : 'Personalised study plan'}</span>
          </div>
          <h2>
            Your IISER journey <em>starts here.</em>
          </h2>
          <p className="mp-setup-lead">
            Tell us a little about your preparation. We&apos;ll create a study plan that fits your schedule, subjects
            and goals.
          </p>
        </div>
      </section>

      <section className="is-card mp-setup-card" aria-labelledby="mp-setup-heading">
        <form onSubmit={handleSubmit} noValidate>
          <div className="mp-setup-head">
            <div>
              <h2 id="mp-setup-heading">
                {prefill.hasOnboarding && !editOnboardingFields
                  ? 'Confirm the final details for your weekly plan'
                  : 'Set your preparation preferences'}
              </h2>
              <p>
                {isLegacyStarter
                  ? 'Confirm your genuine schedule preferences below. Any completed checks from earlier sessions will stay saved.'
                  : 'All four IAT subjects stay active regardless of stream. Optional goals can stay undecided.'}
              </p>
            </div>
          </div>

          {prefill.hasOnboarding && prefill.reusedSummary.length > 0 && (
            <div className="mp-prefill-box">
              <div className="mp-prefill-top">
                <span>
                  <CircleCheck size={16} aria-hidden="true" />
                  Saved from your onboarding
                </span>
                <button
                  type="button"
                  className="mp-link"
                  disabled={generating}
                  onClick={() => setEditOnboardingFields(v => !v)}
                >
                  {editOnboardingFields ? 'Keep compact view' : 'Edit onboarding answers'}
                </button>
              </div>
              <div className="mp-prefill-chips">
                {prefill.reusedSummary.map(item => (
                  <span key={item.label} className="mp-prefill-chip">
                    <small>{item.label}:</small> <strong>{item.value}</strong>
                  </span>
                ))}
              </div>
            </div>
          )}

          {(validationError || saveError) && (
            <div className="mp-alert mp-setup-error" role="alert">
              <span>{validationError || saveError}</span>
            </div>
          )}

          <div className="mp-setup-fields">
            {askHours && (
              <fieldset className="mp-wide">
                <legend>Daily study time</legend>
                <div className="mp-seg">
                  {([3, 5, 8] as const).map(hours => (
                    <button
                      type="button"
                      key={hours}
                      disabled={generating}
                      aria-pressed={form.dailyHours === hours}
                      onClick={() => update({ dailyHours: hours })}
                    >
                      {hours} hours
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {askWindow && (
              <fieldset>
                <legend>Preferred study window</legend>
                <div className="mp-seg">
                  <button
                    type="button"
                    disabled={generating}
                    aria-pressed={form.schedulePref === 'MORNING'}
                    onClick={() => update({ schedulePref: 'MORNING' })}
                  >
                    <Sun size={15} />
                    Morning (7 am)
                  </button>
                  <button
                    type="button"
                    disabled={generating}
                    aria-pressed={form.schedulePref === 'EVENING'}
                    onClick={() => update({ schedulePref: 'EVENING' })}
                  >
                    <Moon size={15} />
                    Evening (till 10 pm)
                  </button>
                </div>
              </fieldset>
            )}

            {askStream && (
              <label>
                Academic background
                <select
                  value={form.stream}
                  disabled={generating}
                  onChange={e => update({ stream: e.target.value as Profile['stream'] | '' })}
                >
                  <option value="">Choose PCM, PCB or PCMB</option>
                  {Object.entries(academicBackgrounds).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {askStage && (
              <label className={askWindow && askStream ? 'mp-wide' : ''}>
                Current preparation stage
                <select
                  value={form.currentStage}
                  disabled={generating}
                  onChange={e => update({ currentStage: e.target.value as Profile['currentStage'] | '' })}
                >
                  <option value="">Select your current preparation stage</option>
                  {Object.entries(stages).map(([key, stage]) => (
                    <option key={key} value={key}>
                      {stage.name}
                    </option>
                  ))}
                </select>
                {form.currentStage && <small className="mp-stage-hint">{stages[form.currentStage].detail}</small>}
              </label>
            )}

            <label>
              Target IISER campus <span className="mp-opt">(Optional)</span>
              <select
                value={form.targetInstitute}
                disabled={generating}
                onChange={e => update({ targetInstitute: e.target.value })}
              >
                <option value="">Still deciding</option>
                {campuses.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Target rank <span className="mp-opt">(Optional)</span>
              <select
                value={form.targetAir}
                disabled={generating}
                onChange={e => update({ targetAir: e.target.value })}
              >
                <option value="">No preference</option>
                {ranks.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            {askFocusSubjects && (
              <>
                <label>
                  Focus subject <span className="mp-opt">(Optional)</span>
                  <select
                    value={form.weakSubject}
                    disabled={generating}
                    onChange={e => {
                      const weakSubject = e.target.value as Profile['weakSubject'];
                      update({
                        weakSubject,
                        weakTopicHurdle: '',
                        strongSubject: form.strongSubject === weakSubject ? '' : form.strongSubject,
                      });
                    }}
                  >
                    <option value="">No preference</option>
                    {subjects.map(s => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Strongest subject <span className="mp-opt">(Optional)</span>
                  <select
                    value={form.strongSubject}
                    disabled={generating}
                    onChange={e => update({ strongSubject: e.target.value as Profile['strongSubject'] })}
                  >
                    <option value="">No preference</option>
                    {subjects
                      .filter(s => s.name !== form.weakSubject)
                      .map(s => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                </label>

                {form.weakSubject && (
                  <label className="mp-wide">
                    Focus chapter <span className="mp-opt">(Optional)</span>
                    <select
                      value={form.weakTopicHurdle}
                      disabled={generating}
                      onChange={e => update({ weakTopicHurdle: e.target.value })}
                    >
                      <option value="">No preference (prioritise automatically)</option>
                      {entries
                        .filter(ch => ch.subject === form.weakSubject && (!ch.locked || ch.id === form.weakTopicHurdle))
                        .map(ch => (
                          <option key={ch.id} value={ch.id}>
                            {ch.title}
                            {ch.locked ? ' (Pro)' : ''}
                          </option>
                        ))}
                    </select>
                  </label>
                )}
              </>
            )}
          </div>

          <div className="mp-setup-actions">
            <button type="submit" className="mp-setup-submit" disabled={generating}>
              {generating ? (
                <>Creating your personalised study plan…</>
              ) : (
                <>
                  Create my study plan
                  <ArrowRight size={17} />
                </>
              )}
            </button>
            <button type="button" className="mp-link" disabled={generating} onClick={() => onNavigate('smart_lessons')}>
              Explore Smart Lessons first
              <ArrowUpRight size={15} />
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function PlanEditor({
  data,
  entries,
  saving,
  saveError,
  close,
  apply,
}: {
  data: Snapshot;
  entries: Chapter[];
  saving: boolean;
  saveError: string | null;
  close: () => void;
  apply: (profile: Profile, pref: Period) => Promise<void>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState(data.plan.answers);
  const [period, setPeriod] = useState(data.schedulePref);
  const [localError, setLocalError] = useState<string | null>(null);
  const fields = (v: Partial<Profile>) => {
    setLocalError(null);
    setForm(f => ({ ...f, ...v }));
  };
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const choices = (items: string[]) => items.map(item => <option key={item}>{item}</option>);
  const streamChoices: Record<string, string> = {
    ...academicBackgrounds,
    ...(form.stream === 'DROPPER' ? { DROPPER: streams.DROPPER } : {}),
    ...(form.stream === 'CLASS_11' ? { CLASS_11: streams.CLASS_11 } : {}),
  };

  return (
    <dialog ref={ref} className="mp-editor" aria-labelledby="mp-edit-title" onCancel={e => (saving ? e.preventDefault() : close())}>
      <form
        onSubmit={async e => {
          e.preventDefault();
          if (saving) return;
          setLocalError(null);
          try {
            await apply(form, period);
          } catch (err) {
            setLocalError(err instanceof Error ? err.message : 'Unable to save plan updates right now.');
          }
        }}
      >
        <header>
          <h2 id="mp-edit-title">Personalise your plan</h2>
          <button className="is-icon" type="button" aria-label="Close" disabled={saving} onClick={close}>
            <X />
          </button>
        </header>
        <div className="mp-fields">
          {(localError || saveError) && (
            <div className="mp-alert mp-wide" role="alert">
              <span>{localError || saveError}</span>
            </div>
          )}
          <fieldset>
            <legend>Daily study time</legend>
            <div>
              {[3, 5, 8].map(hours => (
                <button
                  type="button"
                  key={hours}
                  disabled={saving}
                  aria-pressed={form.dailyHours === hours}
                  onClick={() => fields({ dailyHours: hours })}
                >
                  {hours} hours
                </button>
              ))}
            </div>
          </fieldset>
          <label>
            Study window
            <select value={period} disabled={saving} onChange={e => setPeriod(e.target.value as Period)}>
              <option value="MORNING">Start at 7 am</option>
              <option value="EVENING">Finish by 10 pm</option>
            </select>
          </label>
          <label>
            Academic background
            <select
              value={form.stream}
              disabled={saving}
              onChange={e => fields({ stream: e.target.value as Profile['stream'] })}
            >
              {Object.entries(streamChoices).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            Campus goal
            <select value={form.targetInstitute} disabled={saving} onChange={e => fields({ targetInstitute: e.target.value })}>
              <option value="">Still deciding</option>
              {choices(campuses)}
            </select>
          </label>
          <label>
            Rank goal
            <select value={form.targetAir} disabled={saving} onChange={e => fields({ targetAir: e.target.value })}>
              <option value="">No preference</option>
              {choices(ranks)}
            </select>
          </label>
          <label className="mp-wide">
            Preparation stage
            <select
              value={form.currentStage}
              disabled={saving}
              onChange={e => fields({ currentStage: e.target.value as Profile['currentStage'] })}
            >
              {Object.entries(stages).map(([key, stage]) => (
                <option key={key} value={key}>
                  {stage.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Focus subject
            <select
              value={form.weakSubject}
              disabled={saving}
              onChange={e => {
                const weakSubject = e.target.value as Profile['weakSubject'];
                fields({
                  weakSubject,
                  weakTopicHurdle: '',
                  strongSubject: form.strongSubject === weakSubject ? '' : form.strongSubject,
                });
              }}
            >
              <option value="">No preference</option>
              {choices(subjects.map(s => s.name))}
            </select>
          </label>
          <label>
            Strongest subject
            <select
              value={form.strongSubject}
              disabled={saving}
              onChange={e => fields({ strongSubject: e.target.value as Profile['strongSubject'] })}
            >
              <option value="">No preference</option>
              {choices(subjects.map(s => s.name).filter(s => s !== form.weakSubject))}
            </select>
          </label>
          {form.weakSubject && (
            <label className="mp-wide">
              Focus chapter
              <select
                value={form.weakTopicHurdle}
                disabled={saving}
                onChange={e => fields({ weakTopicHurdle: e.target.value })}
              >
                <option value="">No preference</option>
                {entries
                  .filter(ch => ch.subject === form.weakSubject && (!ch.locked || ch.id === form.weakTopicHurdle))
                  .map(ch => (
                    <option key={ch.id} value={ch.id}>
                      {ch.title}
                      {ch.locked ? ' (Pro)' : ''}
                    </option>
                  ))}
              </select>
            </label>
          )}
          <p className="mp-wide">
            Study time excludes breaks. Changing your subjects, hours or stage regenerates upcoming sessions while
            preserving your past completed sessions and progress.
          </p>
        </div>
        <footer>
          <button type="button" disabled={saving} onClick={close}>
            Cancel
          </button>
          <button type="submit" className="mp-start" disabled={saving}>
            {saving ? 'Saving…' : 'Save plan'}
            <Check size={16} />
          </button>
        </footer>
      </form>
    </dialog>
  );
}

export function PathToIISER({ planner, onNavigate, dashboardData, slsData, actionPlan, entitlement, loading }: Props) {
  const { phase, syncState, saveError, data, onboardingPreferences, isLegacyStarter, confirmPlan, save, retry } = planner;
  const { plan, schedulePref } = data;
  const profile = plan.answers;
  const [editing, setEditing] = useState(false);
  const autoGeneratedRef = useRef(false);

  const today = useToday();
  const todayKey = dateKey(today);
  const startKey = planStartKey(plan, entitlement.startedAt, today);
  const dates = useMemo(() => datesFor(today), [todayKey]);
  const monday = dateKey(dates[0]);
  const [selection, select] = useState({ todayKey, date: todayKey });
  const chosen = selection.todayKey === todayKey ? selection.date : todayKey;
  const selected = chosen >= startKey ? chosen : todayKey;
  const index = dates.findIndex(d => dateKey(d) === selected);
  const library = useMemo(
    () => libraryData(dashboardData, slsData, entitlement.isPro, actionPlan),
    [dashboardData, slsData, entitlement.isPro, actionPlan],
  );

  // If complete preferences already exist from onboarding/profile without a generated weekly schedule,
  // generate & persist the plan cleanly without forcing the user to repeat the setup form.
  const onboardingPrefill = useMemo(() => buildPrefillFromOnboarding(onboardingPreferences), [onboardingPreferences]);
  useEffect(() => {
    if (
      phase === 'needs_personalisation' &&
      !loading &&
      !entitlement.loading &&
      !saveError &&
      onboardingPrefill.isComplete &&
      !autoGeneratedRef.current
    ) {
      autoGeneratedRef.current = true;
      const answers: Profile = {
        dailyHours: onboardingPrefill.dailyHours!,
        stream: onboardingPrefill.stream as Profile['stream'],
        currentStage: onboardingPrefill.currentStage as Profile['currentStage'],
        targetInstitute: '',
        targetAir: '',
        targetYear: '2027',
        weakSubject: onboardingPrefill.weakSubject,
        strongSubject: onboardingPrefill.strongSubject,
        weakTopicHurdle: '',
      };
      const createdAt =
        plan.createdAt ||
        (entitlement.startedAt && Number.isFinite(Date.parse(entitlement.startedAt))
          ? entitlement.startedAt
          : new Date().toISOString());
      const nextPlan = {
        ...plan,
        id: plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now(),
        confirmed: true,
        personalisationSource: 'onboarding' as const,
        createdAt,
        answers,
        weeklyChecklist: buildGoalsForPreferences(answers),
      };
      nextPlan.week = { monday, days: buildWeek(nextPlan, monday, library) };
      void confirmPlan(
        {
          ...data,
          schedulePref: onboardingPrefill.schedulePref!,
          plan: nextPlan,
        },
        onboardingPreferences,
      );
    }
  }, [phase, loading, entitlement.loading, entitlement.startedAt, saveError, onboardingPrefill, plan, monday, library, data, confirmPlan, onboardingPreferences]);

  const { week: rawWeek, days } = useMemo(
    () =>
      phase === 'ready'
        ? scheduleWeek(data, dates, library, startKey, today, plan.createdAt || entitlement.startedAt)
        : { week: Array.from({ length: 7 }, () => [] as Session[]), days: [] as any[] },
    [phase, data, dates, library, startKey, today, plan.createdAt, entitlement.startedAt],
  );

  const week = useMemo(() => {
    if (phase !== 'ready') return rawWeek;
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
  }, [phase, rawWeek, dates, todayKey, dashboardData, slsData.mastery]);

  const tasks = week[index] ?? [];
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

  const measuredPriority = getPriorities(slsData).entries.find(p => library.entries.some(c => c.id === p.chapter && !c.locked));
  const dueReview = library.reviews.find(r => r.due && !r.entry.locked);
  const selfReportedEntry = profile.weakSubject
    ? library.entries.find(e => e.id === profile.weakTopicHurdle && !e.locked) ||
      library.entries.find(e => e.subject === profile.weakSubject && !e.locked)
    : undefined;
  const focus =
    dueReview?.entry ||
    library.entries.find(c => c.id === measuredPriority?.chapter) ||
    selfReportedEntry ||
    library.recommendations.find(r => !r.entry.locked)?.entry;
  const focusOrigin = dueReview
    ? 'Measured revision due from your attempt history'
    : measuredPriority
      ? 'Measured weak area from your quiz & mock accuracy'
      : selfReportedEntry
        ? 'Chosen focus subject from setup · updates after quizzes & mocks'
        : 'Recommended next chapter';

  function handleFirstTimeCreate(answers: Profile, pref: Period, source: PersonalisationSource) {
    const nowIso = new Date().toISOString();
    const createdAt =
      (plan.createdAt && Number.isFinite(Date.parse(plan.createdAt)) && plan.createdAt) ||
      (entitlement.startedAt && Number.isFinite(Date.parse(entitlement.startedAt)) && entitlement.startedAt) ||
      nowIso;
    const customId = plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now();
    const nextPlan = {
      ...plan,
      id: customId,
      confirmed: true,
      confirmedAt: nowIso,
      personalisationSource: source,
      createdAt,
      answers,
      weeklyChecklist: buildGoalsForPreferences(answers),
    };
    nextPlan.week = {
      monday,
      days: buildWeek({ ...nextPlan, week: undefined }, monday, library),
    };
    void confirmPlan(
      {
        ...data,
        schedulePref: pref,
        plan: nextPlan,
      },
      onboardingPreferences,
    );
  }

  async function commitUpdate(patch: Partial<Snapshot>, answers = profile): Promise<boolean> {
    const changed = (['dailyHours', 'weakSubject', 'strongSubject', 'weakTopicHurdle', 'currentStage', 'stream'] as const).some(
      key => answers[key] !== profile[key],
    );
    const customId = plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now();
    const createdAt =
      plan.createdAt ||
      (entitlement.startedAt && Number.isFinite(Date.parse(entitlement.startedAt))
        ? entitlement.startedAt
        : new Date().toISOString());
    const updated = {
      ...plan,
      id: customId,
      confirmed: true,
      confirmedAt: plan.confirmedAt || createdAt,
      createdAt,
      answers,
      weeklyChecklist: changed ? buildGoalsForPreferences(answers) : plan.weeklyChecklist,
    };
    updated.week = {
      monday,
      days: changed
        ? regenerateWeekPreservingProgress(plan, answers, monday, todayKey, dates, library, data.dailySlots)
        : days,
    };
    return save({ ...data, ...patch, plan: updated });
  }

  function toggle(group: 'dailySlots' | 'missionSteps' | 'checklist', key: string) {
    const marks = { ...data[group] };
    if (marks[key]) delete marks[key];
    else marks[key] = true;
    void commitUpdate({ [group]: marks });
  }

  const waiting = phase === 'loading' || entitlement.loading;
  const syncBusy = syncState === 'saving';

  return (
    <div className="is-home mp-page">
      <h1 className="mp-mobile">My Path to IISER</h1>

      {phase === 'ready' && syncState === 'unsaved' && (
        <div className="mp-alert" role="alert">
          <span>{saveError || 'Changes aren’t synced. Keep this tab open and try again.'}</span>
          <button className="mp-link" onClick={retry}>
            <RefreshCw size={15} />
            Retry sync
          </button>
        </div>
      )}

      {waiting ? (
        <div className="is-card mp-loading" role="status" aria-live="polite">
          <Route />
          <span>Loading your saved study plan preferences…</span>
        </div>
      ) : phase === 'sync_failed' ? (
        <section className="is-card mp-sync-error" role="alert">
          <Route size={22} />
          <div>
            <h2>Couldn&apos;t load your study plan</h2>
            <p>{saveError || 'We couldn’t retrieve your saved preparation preferences from the server. No data was modified.'}</p>
          </div>
          <button type="button" className="is-primary mp-retry-btn" onClick={retry}>
            <RefreshCw size={15} />
            Retry
          </button>
        </section>
      ) : phase === 'needs_personalisation' || phase === 'generating' ? (
        <FirstTimeSetup
          entries={library.entries}
          onboardingPreferences={onboardingPreferences}
          isLegacyStarter={isLegacyStarter}
          generating={phase === 'generating'}
          saveError={saveError}
          onSubmit={handleFirstTimeCreate}
          onNavigate={onNavigate}
        />
      ) : (
        <div className="mp-grid">
          <section className="is-overview mp-hero">
            <img src="/assets/dashboard/path.svg" className="is-art" alt="" width="440" height="252" />
            <div className="mp-intro">
              <div className="is-kicker">
                IAT {profile.targetYear}
                <span>{streams[profile.stream]}</span>
              </div>
              <h2>
                {profile.targetInstitute ? (
                  <>
                    Your path to{' '}
                    <em>
                      {profile.targetInstitute === 'IISER Thiruvananthapuram' ? (
                        <>
                          <span className="mp-full">{profile.targetInstitute}</span>
                          <span className="mp-short" title={profile.targetInstitute}>
                            IISER TVM
                          </span>
                        </>
                      ) : (
                        profile.targetInstitute
                      )}
                    </em>
                  </>
                ) : (
                  <>
                    Your weekly <em>study plan</em>
                  </>
                )}
              </h2>
              <p>
                <Clock3 size={15} />
                {profile.dailyHours}h a day
                <i />
                {stages[profile.currentStage].name}
              </p>
              <div className="is-actions">
                <button className="is-primary" onClick={() => setEditing(true)}>
                  <Pencil size={15} />
                  Edit plan
                </button>
                {syncBusy && <small role="status">Saving…</small>}
              </div>
            </div>
          </section>
          <WeekProgress sessions={week.flat()} />
          <div className="mp-column">
            <section className="is-card mp-calendar" aria-label="Study schedule">
              <div className="mp-head">
                <h2>Weekly schedule</h2>
                <span>
                  <CalendarDays size={16} />
                  {shortDate(dates[0])} – {shortDate(dates[6])}
                </span>
              </div>
              <div className="mp-days" role="group" aria-label="Choose a study day">
                {dates.map((date, i) => {
                  const key = dateKey(date);
                  const beforeStart = key < startKey;
                  const daySessions = week[i];
                  const done = countDone(daySessions);
                  const complete = !beforeStart && daySessions.length > 0 && done === daySessions.length;
                  return (
                    <button
                      key={key}
                      disabled={beforeStart}
                      aria-pressed={!beforeStart && selected === key}
                      aria-current={key === todayKey ? 'date' : undefined}
                      aria-label={
                        date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) +
                        (beforeStart ? ', before your plan started' : ', ' + done + ' of ' + daySessions.length + ' done')
                      }
                      onClick={() => !beforeStart && select({ todayKey, date: key })}
                    >
                      {date.toLocaleDateString('en-GB', { weekday: 'short' })}
                      <strong>{date.getDate()}</strong>
                      {beforeStart ? <span>—</span> : complete ? <Check size={14} strokeWidth={3} /> : <i className={done ? 'mp-part' : ''} />}
                    </button>
                  );
                })}
              </div>
              <div className="mp-head mp-day-head">
                <div aria-live="polite">
                  <h3>{selected === todayKey ? 'Today' : shortDate(dates[index])}</h3>
                  <span>
                    {countDone(tasks)}/{tasks.length} done
                  </span>
                  {selected !== todayKey && (
                    <button className="mp-link" onClick={() => select({ todayKey, date: todayKey })}>
                      Today
                    </button>
                  )}
                </div>
                <div className="mp-period" role="group" aria-label="Weekly study window">
                  {(['MORNING', 'EVENING'] as const).map(pref => (
                    <button
                      key={pref}
                      aria-pressed={schedulePref === pref}
                      disabled={syncBusy}
                      onClick={() => {
                        if (schedulePref !== pref) void commitUpdate({ schedulePref: pref });
                      }}
                    >
                      {pref === 'MORNING' ? (
                        <>
                          <Sun size={15} />
                          Morning
                        </>
                      ) : (
                        <>
                          <Moon size={15} />
                          Evening
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <ol>
                {tasks.map(task => (
                  <Task
                    key={task.key}
                    task={task}
                    current={current === task}
                    disabled={syncBusy}
                    toggle={() => toggle('dailySlots', task.key)}
                    open={() => onNavigate(task.route)}
                  />
                ))}
              </ol>
              {current ? (
                <SessionGuide
                  key={current.key}
                  task={current}
                  data={data}
                  disabled={syncBusy}
                  toggle={key => toggle('missionSteps', key)}
                  onNavigate={onNavigate}
                />
              ) : (
                <p role="status" className="mp-finished">
                  <CircleCheck size={18} />
                  All sessions complete for {shortDate(dates[index])}
                </p>
              )}
            </section>
            <section className="is-card mp-roadmap">
              <div className="mp-head">
                <h2>Preparation roadmap</h2>
                {profile.targetAir && (
                  <span>
                    <Flag size={15} />
                    {profile.targetAir}
                  </span>
                )}
              </div>
              <div className="mp-phases">
                {Object.entries(stages).map(([key, phaseItem], i) => (
                  <div key={key} aria-current={key === profile.currentStage ? 'step' : undefined}>
                    <span>{i + 1}</span>
                    <strong>{phaseItem.name}</strong>
                  </div>
                ))}
              </div>
              <p>{stages[profile.currentStage].detail}</p>
            </section>
          </div>
          <div className="mp-column">
            <section className="is-card mp-goals">
              <div className="mp-head">
                <h2>
                  <Target size={19} />
                  Weekly goals
                </h2>
                <span aria-live="polite">
                  {goalsDone} / {goals.length}
                </span>
              </div>
              {goals.map(({ id, task }) => (
                <div className="mp-row" key={id}>
                  <Mark
                    label={task}
                    done={isGoalDone(id)}
                    disabled={syncBusy || !!autoGoalDone[id]}
                    toggle={() => toggle('checklist', goalKey(id))}
                  />
                  <span>
                    {task}
                    {autoGoalDone[id] && !data.checklist[goalKey(id)] ? ' · Done' : ''}
                  </span>
                </div>
              ))}
            </section>
            <Balance tasks={week.flat()} onNavigate={onNavigate} />
            {focus && (
              <section className="is-card mp-focus">
                <h2>{dueReview ? 'Revision due' : measuredPriority ? 'Focus area' : profile.weakSubject ? 'Selected focus' : 'Recommended'}</h2>
                <p>
                  {focus.subject} · {focus.title}
                </p>
                <small className="mp-focus-origin">{focusOrigin}</small>
                <button className="mp-link" onClick={() => onNavigate('/smart-lessons/' + focus.id)}>
                  Open chapter
                  <ArrowRight size={16} />
                </button>
              </section>
            )}
          </div>
        </div>
      )}

      {editing && phase === 'ready' && (
        <PlanEditor
          data={data}
          entries={library.entries}
          saving={syncBusy}
          saveError={syncState === 'unsaved' ? saveError : null}
          close={() => setEditing(false)}
          apply={async (answers, pref) => {
            const ok = await commitUpdate({ schedulePref: pref }, answers);
            if (!ok) {
              throw new Error('Could not sync updated plan preferences. Retry without losing edits.');
            }
            setEditing(false);
          }}
        />
      )}

      <footer className="is-home-foot">
        <span>IISER SmartPrep</span>
        <nav aria-label="Student support">
          {Object.entries({ support: 'Help', feedback: 'Feedback', contact: 'Contact', terms: 'Terms', privacy: 'Privacy' }).map(
            ([route, label]) => (
              <button key={route} onClick={() => onNavigate(route)}>
                {label}
              </button>
            ),
          )}
        </nav>
      </footer>
    </div>
  );
}
