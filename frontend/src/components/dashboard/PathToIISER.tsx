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
import { formatTrackedDuration, getLessonDurationMeta } from './learningState';
import {
  academicBackgrounds,
  buildGoalsForPreferences,
  buildPlanRationale,
  buildPlanWithMetadata,
  buildPrefillFromOnboarding,
  campuses,
  computeSubjectWeights,
  buildReconciliationEvidence,
  buildWeeklySlotBlueprint,
  dateKey,
  datesFor,
  duration,
  extractDateKeyFromMarkKey,
  goalsFor,
  istDateKey,
  planStartKey,
  ranks,
  reconcileWeekProgress,
  regenerateWeekPreservingProgress,
  scheduleWeek,
  stages,
  streams,
  type EvidenceSummaryInput,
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
const shortIstKeyDate = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  if (!y || !m || !d) return key;
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
const countDone = (tasks: Session[]) => tasks.filter(task => task.done).length;
const minutes = (tasks: Session[]) => tasks.reduce((sum, task) => sum + task.minutes, 0);

function WeekProgress({ sessions, trackedSeconds = 0 }: { sessions: Session[]; trackedSeconds?: number }) {
  const done = sessions.filter(t => t.done);
  const verified = sessions.filter(t => t.verifiedDone);
  const markedOnly = done.length - verified.length;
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
            {done.length} of {sessions.length} done
            {(verified.length > 0 || markedOnly > 0) && (
              <span className="mp-prog-sub">
                {' '}· {verified.length} verified{markedOnly > 0 ? `, ${markedOnly} marked` : ''}
              </span>
            )}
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
          <dt>Tracked time</dt>
          <dd title="Measured strictly from submitted quizzes, PYQs and full mocks — never inferred from scheduled hours.">
            <CircleCheck />
            {formatTrackedDuration(trackedSeconds)}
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
  title,
  toggle,
}: {
  done: boolean;
  disabled: boolean;
  label: string;
  title?: string;
  toggle: () => void;
}) {
  return (
    <label className={'mp-mark' + (disabled ? ' mp-mark-disabled' : '')} title={title}>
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
  const isFutureLocked = task.isFuture;
  const checkboxDisabled = disabled || isFutureLocked;
  const statusTag = task.verifiedDone
    ? task.timingRelation === 'late' && task.verifiedDateKey
      ? `Completed late · ${shortIstKeyDate(task.verifiedDateKey)}`
      : task.timingRelation === 'today'
        ? 'Verified today'
        : 'Verified'
    : task.markedDone
      ? 'Marked done'
      : task.earlyLearned
        ? 'Learned early'
        : null;
  return (
    <li
      className={
        'mp-task ' +
        tone +
        (current ? ' mp-current' : '') +
        (task.done ? ' mp-complete' : '') +
        (isFutureLocked ? ' mp-future' : '')
      }
    >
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
            <em className="mp-activity-label">{task.activityLabel || task.kind}</em>
            {task.subject && ' · ' + task.subject}
            <span className="mp-time-inline">
              {' '}
              · {task.time} · {duration(task.minutes)}
            </span>
            {statusTag && (
              <em className={'mp-status-tag ' + (task.verifiedDone ? 'is-verified' : task.earlyLearned ? 'is-early' : 'is-marked')}>
                {statusTag}
              </em>
            )}
          </span>
          {task.objective && <small className="mp-task-obj">{task.objective}</small>}
          {(() => {
            if (task.done || task.kind !== 'Lesson' || !task.chapter) return null;
            const meta = getLessonDurationMeta(task.chapter);
            if (!meta.estimatedMinutes || meta.estimatedMinutes <= task.minutes) return null;
            return (
              <small className="mp-task-note">
                {task.minutes} min scheduled · Continue remaining modules later
              </small>
            );
          })()}
          {task.practiceLabel && <small className="mp-task-note">{task.practiceLabel}</small>}
          {task.earlyLearned && (
            <small className="mp-early-note">
              Lesson already learned early — use this slot for quick recall or pick another topic.
            </small>
          )}
          {!task.done && !task.isFuture && task.earlyAssessedDateKey && (
            <small className="mp-task-note">
              Quiz attempted on {shortIstKeyDate(task.earlyAssessedDateKey)} — retake today to verify this slot or mark done.
            </small>
          )}
          {isFutureLocked && (
            <small className="mp-future-note">
              <CalendarDays size={12} aria-hidden="true" />
              Available on the scheduled day.
            </small>
          )}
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
      <Mark
        done={task.done}
        label={
          isFutureLocked
            ? `Available on the scheduled day · ${task.title}`
            : `Complete ${task.title} at ${task.time}`
        }
        title={isFutureLocked ? 'Available on the scheduled day.' : undefined}
        disabled={checkboxDisabled}
        toggle={toggle}
      />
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

const stageActions: Record<keyof typeof stages, string[]> = {
  STARTING: [
    'Learn essential concepts across all four subjects',
    'Complete foundational chapters in prerequisite order',
    'Build familiarity with your non-stream subject',
    'Attempt introductory chapter assessments',
  ],
  MIDWAY: [
    'Complete chapter assessments after each lesson',
    'Practise authentic previous-year IAT questions',
    'Identify recurring mistakes from quiz attempts',
    'Strengthen weaker topics before adding harder sets',
  ],
  REVISION: [
    'Complete full-length 180-minute mock tests',
    'Analyse skipped and incorrect questions carefully',
    'Revise high-priority concepts and formulas',
    'Refine timing and question-selection discipline',
  ],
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
      {task.reason && <p className="mp-guide-reason">{task.reason}</p>}
      {steps[task.kind].map((item, i) => {
        const key = task.key + ':' + i;
        return (
          <div key={key} className="mp-row">
            <Mark done={!!data.missionSteps[key]} disabled={disabled || task.isFuture} label={item} toggle={() => toggle(key)} />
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
            Choose your study hours, subjects and goals. We&apos;ll build your weekly IAT study plan.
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

function SuggestionDialog({
  chapterTitle,
  chapterSubject,
  dates,
  todayKey,
  currentDays,
  proposedDays,
  saving,
  onClose,
  onKeep,
  onApply,
}: {
  chapterTitle: string;
  chapterSubject: string;
  dates: Date[];
  todayKey: string;
  currentDays: any[][];
  proposedDays: any[][];
  saving: boolean;
  onClose: () => void;
  onKeep: () => void;
  onApply: () => Promise<void>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className="mp-editor mp-suggest-dialog" aria-labelledby="mp-suggest-title" onCancel={e => (saving ? e.preventDefault() : onClose())}>
      <header>
        <h2 id="mp-suggest-title">Review proposed adjustment</h2>
        <button className="is-icon" type="button" aria-label="Close" disabled={saving} onClick={onClose}>
          <X />
        </button>
      </header>
      <div className="mp-suggest-body">
        <p>
          Adding targeted focus on <strong>{chapterTitle}</strong> ({chapterSubject}) updates only upcoming unfinished days. Past and completed sessions stay unchanged.
        </p>
        <ul className="mp-diff-list">
          {dates.map((d, di) => {
            const dk = dateKey(d);
            if (dk < todayKey) return null;
            const beforeCount = (currentDays[di] ?? []).filter((b: any) => b.subject === chapterSubject).length;
            const afterCount = (proposedDays[di] ?? []).filter((b: any) => b.subject === chapterSubject).length;
            if (beforeCount === afterCount) return null;
            return (
              <li key={dk}>
                <strong>{shortDate(d)}:</strong> {beforeCount} → {afterCount} {chapterSubject} session{afterCount === 1 ? '' : 's'}
              </li>
            );
          })}
        </ul>
      </div>
      <footer>
        <button type="button" disabled={saving} onClick={onKeep}>
          Keep current plan
        </button>
        <button type="button" className="mp-start" disabled={saving} onClick={() => void onApply()}>
          Apply adjustment
          <Check size={16} />
        </button>
      </footer>
    </dialog>
  );
}

export function PathToIISER({ planner, onNavigate, dashboardData, slsData, actionPlan, entitlement, loading }: Props) {
  const { phase, syncState, saveError, data, onboardingPreferences, isLegacyStarter, confirmPlan, save, retry } = planner;
  const { plan, schedulePref } = data;
  const profile = plan.answers;
  const [editing, setEditing] = useState(false);
  const [reviewingSuggestion, setReviewingSuggestion] = useState(false);
  const [dismissedSuggestions, setDismissedSuggestions] = useState<Record<string, boolean>>({});
  const autoGeneratedRef = useRef(false);

  const today = useToday();
  const todayKey = istDateKey(today);
  const startKey = planStartKey(plan, entitlement.startedAt, today);
  const dates = useMemo(() => {
    const [y, m, d] = todayKey.split('-').map(Number);
    return datesFor(new Date(y, m - 1, d, 12));
  }, [todayKey]);
  const monday = dateKey(dates[0]);
  const [selection, select] = useState({ todayKey, date: todayKey });
  const chosen = selection.todayKey === todayKey ? selection.date : todayKey;
  const selected = chosen >= startKey ? chosen : todayKey;
  const index = dates.findIndex(d => dateKey(d) === selected);
  const library = useMemo(
    () => libraryData(dashboardData, slsData, entitlement.isPro, actionPlan),
    [dashboardData, slsData, entitlement.isPro, actionPlan],
  );
  const evidence = useMemo<EvidenceSummaryInput>(
    () => ({
      subjectAccuracy: dashboardData?.subject_performance ?? [],
      weakChapters: (slsData.weaknesses?.weaknessAnalysis?.weakChapters ?? []).map(w => ({
        chapterId: w.chapterId,
        severity: w.severity,
        attempts: w.attempts,
        totalQuestions: w.totalQuestions,
      })),
    }),
    [dashboardData?.subject_performance, slsData.weaknesses],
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
      const builtMeta = buildPlanWithMetadata({ ...plan, answers, week: undefined }, monday, library, evidence);
      const nextPlan = {
        ...plan,
        id: plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now(),
        plannerVersion: builtMeta.plannerVersion,
        confirmed: true,
        personalisationSource: 'onboarding' as const,
        createdAt,
        answers,
        week: builtMeta.week,
        subjectTargets: builtMeta.subjectTargets,
        assessmentMinutes: builtMeta.assessmentMinutes,
        rationale: builtMeta.rationale,
        weeklyChecklist: buildGoalsForPreferences(answers),
      };
      void confirmPlan(
        {
          ...data,
          schedulePref: onboardingPrefill.schedulePref!,
          plan: nextPlan,
        },
        onboardingPreferences,
      );
    }
  }, [phase, loading, entitlement.loading, entitlement.startedAt, saveError, onboardingPrefill, plan, monday, library, evidence, data, confirmPlan, onboardingPreferences]);

  const { week: rawWeek, days } = useMemo(
    () =>
      phase === 'ready'
        ? scheduleWeek(data, dates, library, startKey, today, plan.createdAt || entitlement.startedAt, evidence)
        : { week: Array.from({ length: 7 }, () => [] as Session[]), days: [] as any[] },
    [phase, data, dates, library, startKey, today, plan.createdAt, entitlement.startedAt, evidence],
  );

  const week = useMemo(() => {
    if (phase !== 'ready') return rawWeek;
    return reconcileWeekProgress(rawWeek, dates, buildReconciliationEvidence(dashboardData, slsData, todayKey));
  }, [phase, rawWeek, dates, todayKey, dashboardData, slsData]);

  const tasks = week[index] ?? [];
  const current = tasks.find(task => !task.done && !task.isFuture);
  const selectedIsFuture = Boolean(selected && selected > todayKey);
  const goals = goalsFor(plan);
  const goalKey = (id: string) => monday + ':' + id;
  const sundayKey = dates[6] ? dateKey(dates[6]) : todayKey;
  // Weekly goals require genuine matching evidence within this week — completing a lesson never satisfies the quiz goal.
  const autoGoalDone: Record<string, boolean> = {
    quiz: dashboardData?.quiz_attempt_events !== undefined
      ? dashboardData.quiz_attempt_events.some(e => e.dateKey >= monday && e.dateKey <= sundayKey)
      : (slsData.analytics?.analytics?.overall?.totalAttempts ?? 0) > 0,
    paper: dashboardData?.pyq_attempt_dates !== undefined
      ? dashboardData.pyq_attempt_dates.some(d => d >= monday && d <= sundayKey)
      : (dashboardData?.pyq_attempts ?? 0) > 0,
    mock: dashboardData?.mock_attempt_dates !== undefined
      ? dashboardData.mock_attempt_dates.some(d => d >= monday && d <= sundayKey)
      : (dashboardData?.total_attempts ?? 0) > 0,
    review: false,
  };
  const isGoalDone = (id: string) => Boolean(data.checklist[goalKey(id)] || autoGoalDone[id]);
  const goalsDone = goals.filter(g => isGoalDone(g.id)).length;

  const rationaleLines = useMemo(() => {
    if (Array.isArray(plan.rationale) && plan.rationale.length > 0) return plan.rationale;
    const blueprint = buildWeeklySlotBlueprint(profile.dailyHours, profile.currentStage);
    const breakdowns = computeSubjectWeights(profile, blueprint.subjectMinutesPool, library, evidence);
    const scheduled = new Map<string, number>();
    week.flat().forEach(s => {
      if (s.subject) scheduled.set(s.subject, (scheduled.get(s.subject) ?? 0) + s.minutes);
    });
    breakdowns.forEach(b => {
      b.scheduledMinutes = scheduled.get(b.subject) ?? b.targetMinutes;
    });
    const hasActivity = Boolean(
      (dashboardData?.completed_lessons_count ?? 0) > 0 ||
        (dashboardData?.total_attempts ?? 0) > 0 ||
        (slsData.analytics?.analytics?.overall?.totalAttempts ?? 0) > 0,
    );
    return buildPlanRationale(profile, breakdowns, blueprint.assessmentMinutesPool, evidence, hasActivity);
  }, [plan.rationale, profile, library, evidence, week, dashboardData, slsData.analytics]);

  const masteryMap = useMemo(
    () => new Map((slsData.mastery?.mastery ?? []).map(m => [m.chapterId, m])),
    [slsData.mastery]
  );

  // Exclude resolved historical-only priorities and chapters that already scored >=85% cleanly in their latest quiz
  const measuredPriority = getPriorities(slsData).entries.find(p => {
    const ch = library.entries.find(c => c.id === p.chapter && !c.locked);
    if (!ch) return false;
    if (p.historicalOnly) return false;
    const m = masteryMap.get(p.chapter);
    if (m && (m.state === 'MASTERED' || (m.state === 'STRONG' && (m.latestAttemptAccuracy ?? 0) >= 85 && !(m.blockingWeaknesses || []).some(b => !b.resolvedInLatestAttempt)))) {
      return false;
    }
    return true;
  });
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
  const dueReviewMastery = dueReview ? masteryMap.get(dueReview.entry.id) : undefined;
  const focusOrigin = dueReview
    ? dueReviewMastery && (dueReviewMastery.latestAttemptAccuracy ?? 0) >= 85 && dueReviewMastery.state !== 'WEAK'
      ? 'Your latest quiz shows strong understanding · short spaced revision helps retention'
      : 'Measured revision due from your attempt history'
    : measuredPriority
      ? 'Measured weak area from your quiz & mock accuracy'
      : selfReportedEntry
        ? 'Chosen focus subject from setup · updates after quizzes & mocks'
        : 'Recommended next chapter';

  // Optional adaptive adjustment suggestion — NEVER alters the confirmed week automatically.
  const suggestionCandidate = useMemo(() => {
    if (phase !== 'ready' || !measuredPriority) return null;
    const ch = library.entries.find(c => c.id === measuredPriority.chapter && !c.locked);
    if (!ch) return null;
    const dismissKey = `${plan.id}:${monday}:${ch.id}`;
    if (dismissedSuggestions[dismissKey]) return null;
    try {
      if (localStorage.getItem('mp_dismiss_suggest_' + dismissKey) === '1') return null;
    } catch {
      // Ignore storage access restrictions
    }
    const alreadyScheduled = week
      .flat()
      .some(s => !s.done && s.chapter === ch.id && (s.activityType === 'RECOVER' || s.activityType === 'REVISE'));
    if (alreadyScheduled) return null;
    const upcomingCount = week.flat().filter(s => !s.done && s.date >= todayKey).length;
    if (upcomingCount === 0) return null;
    return { chapter: ch, dismissKey };
  }, [phase, measuredPriority, library.entries, plan.id, monday, dismissedSuggestions, week, todayKey]);

  const proposedWeekPreview = useMemo(() => {
    if (!reviewingSuggestion || !suggestionCandidate) return null;
    return regenerateWeekPreservingProgress(
      plan,
      { ...profile, weakSubject: suggestionCandidate.chapter.subject, weakTopicHurdle: suggestionCandidate.chapter.id },
      monday,
      todayKey,
      dates,
      library,
      data.dailySlots,
      evidence,
    );
  }, [reviewingSuggestion, suggestionCandidate, plan, profile, monday, todayKey, dates, library, data.dailySlots, evidence]);

  function dismissSuggestion(key: string) {
    setDismissedSuggestions(prev => ({ ...prev, [key]: true }));
    setReviewingSuggestion(false);
    try {
      localStorage.setItem('mp_dismiss_suggest_' + key, '1');
    } catch {
      // Ignore
    }
  }

  function handleFirstTimeCreate(answers: Profile, pref: Period, source: PersonalisationSource) {
    const nowIso = new Date().toISOString();
    const createdAt =
      (plan.createdAt && Number.isFinite(Date.parse(plan.createdAt)) && plan.createdAt) ||
      (entitlement.startedAt && Number.isFinite(Date.parse(entitlement.startedAt)) && entitlement.startedAt) ||
      nowIso;
    const customId = plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now();
    const builtMeta = buildPlanWithMetadata({ ...plan, answers, week: undefined }, monday, library, evidence);
    const nextPlan = {
      ...plan,
      id: customId,
      plannerVersion: builtMeta.plannerVersion,
      confirmed: true,
      confirmedAt: nowIso,
      personalisationSource: source,
      createdAt,
      answers,
      week: builtMeta.week,
      subjectTargets: builtMeta.subjectTargets,
      assessmentMinutes: builtMeta.assessmentMinutes,
      rationale: builtMeta.rationale,
      weeklyChecklist: buildGoalsForPreferences(answers),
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

  async function commitUpdate(
    patch: Partial<Snapshot>,
    answers = profile,
    options?: { regenerate?: boolean },
  ): Promise<boolean> {
    const changed =
      Boolean(options?.regenerate) ||
      (['dailyHours', 'weakSubject', 'strongSubject', 'weakTopicHurdle', 'currentStage', 'stream'] as const).some(
        key => answers[key] !== profile[key],
      );
    const customId = plan.id && !plan.id.startsWith('starter_') ? plan.id : 'plan_' + Date.now();
    const createdAt =
      plan.createdAt ||
      (entitlement.startedAt && Number.isFinite(Date.parse(entitlement.startedAt))
        ? entitlement.startedAt
        : new Date().toISOString());
    const regen = changed
      ? regenerateWeekPreservingProgress(plan, answers, monday, todayKey, dates, library, data.dailySlots, evidence)
      : null;
    const updated = {
      ...plan,
      id: customId,
      plannerVersion: regen ? regen.plannerVersion : plan.plannerVersion,
      confirmed: true,
      confirmedAt: plan.confirmedAt || createdAt,
      createdAt,
      answers,
      subjectTargets: regen ? regen.subjectTargets : plan.subjectTargets,
      assessmentMinutes: regen ? regen.assessmentMinutes : plan.assessmentMinutes,
      rationale: regen ? regen.rationale : plan.rationale,
      weeklyChecklist: changed ? buildGoalsForPreferences(answers) : plan.weeklyChecklist,
      week: {
        monday,
        days: regen ? regen.days : days,
      },
    };
    return save({ ...data, ...patch, plan: updated }, { regenerate: changed });
  }

  function toggle(group: 'dailySlots' | 'missionSteps' | 'checklist', key: string) {
    if (group === 'dailySlots' || group === 'missionSteps') {
      const targetDate = extractDateKeyFromMarkKey(key);
      if (targetDate && targetDate > todayKey && !data[group][key]) {
        return;
      }
    }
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
          <WeekProgress sessions={week.flat()} trackedSeconds={dashboardData?.total_study_time ?? 0} />
          <details className="is-card mp-why">
            <summary>
              <Sparkles size={16} aria-hidden="true" />
              <span>Why this plan?</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="mp-why-body">
              <div className="mp-why-meta">
                <span><strong>Stage:</strong> {stages[profile.currentStage].name}</span>
                {profile.weakSubject && (
                  <span>
                    <strong>Focus:</strong> {profile.weakSubject} ({duration(minutes(week.flat().filter(s => s.subject === profile.weakSubject)))})
                  </span>
                )}
                {profile.strongSubject && (
                  <span>
                    <strong>Strongest:</strong> {profile.strongSubject} ({duration(minutes(week.flat().filter(s => s.subject === profile.strongSubject)))})
                  </span>
                )}
              </div>
              <ul>
                {rationaleLines.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          </details>
          {suggestionCandidate && (
            <div className="is-card mp-suggest" role="status">
              <p>
                Your latest assessments suggest that <strong>{suggestionCandidate.chapter.title}</strong> needs more practice. Would you like to adjust upcoming sessions?
              </p>
              <div className="mp-suggest-actions">
                <button type="button" className="mp-link" onClick={() => setReviewingSuggestion(true)}>
                  Review changes
                </button>
                <button type="button" className="mp-suggest-keep" onClick={() => dismissSuggestion(suggestionCandidate.dismissKey)}>
                  Keep current plan
                </button>
              </div>
            </div>
          )}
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
              {selectedIsFuture && tasks.length > 0 && (
                <p className="mp-future-banner" role="note">
                  <CalendarDays size={15} aria-hidden="true" />
                  Future sessions stay locked for completion until their scheduled day. You can still open any topic to study ahead.
                </p>
              )}
              {current ? (
                <SessionGuide
                  key={current.key}
                  task={current}
                  data={data}
                  disabled={syncBusy}
                  toggle={key => toggle('missionSteps', key)}
                  onNavigate={onNavigate}
                />
              ) : tasks.every(t => t.done) ? (
                <p role="status" className="mp-finished">
                  <CircleCheck size={18} />
                  All sessions complete for {shortDate(dates[index])}
                </p>
              ) : null}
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
              <ul className="mp-roadmap-list">
                {stageActions[profile.currentStage].map(item => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mp-milestones" aria-label="Verified milestones">
                <span><strong>{dashboardData?.completed_lessons_count ?? 0}</strong> {(dashboardData?.completed_lessons_count ?? 0) === 1 ? 'lesson completed' : 'lessons completed'}</span>
                <span><strong>{slsData.analytics?.analytics?.overall?.totalAttempts ?? 0}</strong> {(slsData.analytics?.analytics?.overall?.totalAttempts ?? 0) === 1 ? 'quiz taken' : 'quizzes taken'}</span>
                <span><strong>{dashboardData?.total_attempts ?? 0}</strong> {(dashboardData?.total_attempts ?? 0) === 1 ? 'full mock' : 'full mocks'}</span>
              </div>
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
                    {autoGoalDone[id]
                      ? ' · Verified'
                      : data.checklist[goalKey(id)]
                        ? ' · Marked done'
                        : ''}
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
            const ok = await commitUpdate({ schedulePref: pref }, answers, { regenerate: true });
            if (!ok) {
              throw new Error('Could not sync updated plan preferences. Retry without losing edits.');
            }
            setEditing(false);
          }}
        />
      )}

      {reviewingSuggestion && suggestionCandidate && proposedWeekPreview && (
        <SuggestionDialog
          chapterTitle={suggestionCandidate.chapter.title}
          chapterSubject={suggestionCandidate.chapter.subject}
          dates={dates}
          todayKey={todayKey}
          currentDays={days}
          proposedDays={proposedWeekPreview.days}
          saving={syncBusy}
          onClose={() => setReviewingSuggestion(false)}
          onKeep={() => dismissSuggestion(suggestionCandidate.dismissKey)}
          onApply={async () => {
            const ok = await commitUpdate(
              {},
              { ...profile, weakSubject: suggestionCandidate.chapter.subject, weakTopicHurdle: suggestionCandidate.chapter.id },
              { regenerate: true },
            );
            if (ok) {
              setReviewingSuggestion(false);
            }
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
