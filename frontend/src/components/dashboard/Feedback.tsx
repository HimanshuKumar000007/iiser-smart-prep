import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  AlertCircle,
  MessageSquare,
  Star,
  Send,
  ArrowLeft,
  CheckCircle2,
  Check,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';
import { currentUser } from '../../data/mockData';
import { getStoredStudentEmail } from '../../lib/studentSession';
import { getApiBase } from '../../lib/utils';
import './accountPages.css';

interface FeedbackProps {
  onNavigate?: (view: string) => void;
}

const FEEDBACK_CATEGORIES = [
  { id: 'feature', label: 'Feature request', Icon: Sparkles },
  { id: 'content', label: 'Notes & PYQ request', Icon: BookOpen },
  { id: 'bug', label: 'Bug report', Icon: AlertCircle },
  { id: 'general', label: 'General review', Icon: MessageSquare },
] as const;

type FeedbackCategory = (typeof FEEDBACK_CATEGORIES)[number]['id'];

const RATING_LABELS: Record<number, string> = {
  1: 'Needs major work',
  2: 'Below expectations',
  3: 'Good overall',
  4: 'Very helpful',
  5: 'Excellent for IAT prep',
};

const CURRENT_FOCUS_AREAS = [
  {
    title: 'Chapter-wise PYQ breakdowns (2017–2024)',
    detail: 'Grouping past IAT problems cleanly by syllabus chapter for targeted practice.',
    status: 'In progress',
  },
  {
    title: 'Mistake review & speed insights',
    detail: 'Highlighting slow or skipped questions inside Performance right after a mock.',
    status: 'Active focus',
  },
  {
    title: 'Expanded PCMB Smart Lessons',
    detail: 'Adding clearer interactive diagrams, Formula Vault links, and concept maps.',
    status: 'Active focus',
  },
];

export function Feedback({ onNavigate }: FeedbackProps) {
  const [name, setName] = useState<string>(() => {
    const saved = localStorage.getItem('currentUser') || '';
    if (saved && saved !== 'Student') return saved;
    return currentUser.name && currentUser.name !== 'Aditya' ? currentUser.name : '';
  });
  const [email, setEmail] = useState<string>(() => {
    return getStoredStudentEmail() || currentUser.email || '';
  });
  const [feedbackType, setFeedbackType] = useState<FeedbackCategory>('feature');
  const [satisfaction, setSatisfaction] = useState<number>(5);
  const [nps, setNps] = useState<number | null>(9);
  const [comments, setComments] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!comments.trim()) {
      setErrorMsg('Please write a short note describing your suggestion or experience.');
      return;
    }

    setIsSending(true);
    try {
      const categoryLabel =
        FEEDBACK_CATEGORIES.find((c) => c.id === feedbackType)?.label || feedbackType;

      const compiledMessage = [
        `[FEEDBACK - ${categoryLabel}]`,
        `Rating: ${satisfaction}/5`,
        `NPS: ${nps !== null ? `${nps}/10` : 'Not specified'}`,
        '',
        comments.trim(),
      ].join('\n');

      const res = await fetch(`${getApiBase()}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || 'Student',
          email: email.trim() || 'anonymous@iisersmartprep.space',
          message: compiledMessage,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit feedback right now. Please try again.');
        return;
      }

      setSubmitted(true);
      setComments('');
    } catch {
      setErrorMsg('Unable to connect to the server. Please try again in a moment.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="is-home ac-page">
      <section className="ac-hero" aria-labelledby="feedback-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Product Feedback
            <span>IISER IAT 2027</span>
          </div>
          <h1 id="feedback-heading">
            Help shape <em>SmartPrep.</em>
          </h1>
          <p>
            Tell us which Smart Lessons, mock test improvements, or PYQ tools will make your IISER IAT preparation smoother.
          </p>
        </div>

        {onNavigate && (
          <div className="ac-hero-meta">
            <button
              type="button"
              className="ac-btn"
              onClick={() => onNavigate('dashboard')}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to home
            </button>
          </div>
        )}
      </section>

      <div className="ac-grid">
        {/* Left: Main Feedback Form */}
        <section className="is-card" aria-labelledby="feedback-form-title">
          <div className="ac-card-head">
            <div>
              <h2 id="feedback-form-title">Share your experience</h2>
              <p>Every response is read directly when planning upcoming content and UI updates.</p>
            </div>
          </div>

          {submitted ? (
            <div className="ac-success" role="status">
              <div className="ac-success-badge" aria-hidden="true">
                <CheckCircle2 size={24} />
              </div>
              <h3>Thank you for your feedback</h3>
              <p>
                Your note has been recorded and will help prioritize improvements across SmartPrep mocks, lessons, and revision tools.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 6 }}>
                <button
                  type="button"
                  className="ac-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Send another response
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    className="ac-btn ac-btn--primary"
                    onClick={() => onNavigate('dashboard')}
                  >
                    Return to dashboard
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {errorMsg && (
                <div className="ac-alert ac-alert--err" role="alert" style={{ marginBottom: 16 }}>
                  <AlertCircle size={17} aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="ac-field">
                <span className="ac-label">What is your feedback about?</span>
                <div className="ac-chip-grid" role="group" aria-label="Feedback category">
                  {FEEDBACK_CATEGORIES.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={feedbackType === id}
                      className="ac-chip"
                      onClick={() => setFeedbackType(id)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ac-field">
                <span className="ac-label">
                  Overall experience
                  <span>{satisfaction}/5 · {RATING_LABELS[satisfaction]}</span>
                </span>
                <div className="ac-stars" role="group" aria-label="Overall rating out of 5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = satisfaction >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} out of 5`}
                        aria-pressed={active}
                        className="ac-star-btn"
                        onClick={() => setSatisfaction(star)}
                      >
                        <Star size={18} fill={active ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ac-field">
                <span className="ac-label">
                  How likely are you to recommend SmartPrep to another aspirant?
                  <span>{nps !== null ? `${nps}/10` : 'Optional'}</span>
                </span>
                <div className="ac-nps-grid" role="group" aria-label="Likelihood to recommend, 0 to 10">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      aria-label={`Score ${num} out of 10`}
                      aria-pressed={nps === num}
                      className="ac-nps-btn"
                      onClick={() => setNps(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="ac-nps-legend" aria-hidden="true">
                  <span>0 · Not likely</span>
                  <span>10 · Very likely</span>
                </div>
              </div>

              <div className="ac-field-row">
                <div className="ac-field">
                  <label className="ac-label" htmlFor="feedback-name">
                    Your name <span>(optional)</span>
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    className="ac-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div className="ac-field">
                  <label className="ac-label" htmlFor="feedback-email">
                    Email <span>(if you want a reply)</span>
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    className="ac-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="ac-field">
                <label className="ac-label" htmlFor="feedback-comments">
                  Suggestions or details
                </label>
                <textarea
                  id="feedback-comments"
                  className="ac-textarea"
                  rows={4}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Which chapter, mock test tool, or explanation should we improve next?"
                  required
                />
              </div>

              <div style={{ marginTop: 18 }}>
                <button
                  type="submit"
                  className="ac-btn ac-btn--primary"
                  style={{ width: '100%' }}
                  disabled={isSending}
                >
                  <Send size={15} aria-hidden="true" />
                  {isSending ? 'Submitting feedback...' : 'Submit feedback'}
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Right: Current Priorities + Support shortcut */}
        <div className="ac-stack">
          <section className="is-card" aria-labelledby="priorities-section-title">
            <div className="ac-card-head">
              <div>
                <h2 id="priorities-section-title">Current improvement focus</h2>
                <p>Areas actively refined from IAT student feedback.</p>
              </div>
            </div>

            <div className="ac-action-list">
              {CURRENT_FOCUS_AREAS.map((item) => (
                <div key={item.title} className="ac-action-row" style={{ alignItems: 'flex-start' }}>
                  <div className="ac-action-main" style={{ alignItems: 'flex-start' }}>
                    <Check size={16} aria-hidden="true" style={{ color: 'var(--blue)', marginTop: 3 }} />
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </div>
                  </div>
                  <span className="ac-pill ac-pill--free">{item.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="is-card" aria-labelledby="support-shortcut-title">
            <div className="ac-card-head">
              <div>
                <h2 id="support-shortcut-title">Need direct help?</h2>
                <p>Billing, account access, or question error reports get handled fastest via Support.</p>
              </div>
            </div>

            {onNavigate && (
              <button
                type="button"
                className="ac-action-row ac-action-row--interactive"
                onClick={() => onNavigate('support')}
              >
                <span className="ac-action-main">
                  <HelpCircle size={18} aria-hidden="true" />
                  <span>
                    <strong>Open Help &amp; support</strong>
                    <small>Read FAQs or send a direct support ticket</small>
                  </span>
                </span>
                <ChevronRight size={18} className="ac-chevron" aria-hidden="true" />
              </button>
            )}
          </section>
        </div>
      </div>

      <footer className="is-home-foot">
        <span>IISER SmartPrep · Student feedback</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            support: 'Help',
            settings: 'Settings',
            terms: 'Terms',
            privacy: 'Privacy',
          }).map(([route, label]) => (
            <button key={route} type="button" onClick={() => onNavigate?.(route)}>
              {label}
            </button>
          ))}
        </nav>
      </footer>
    </div>
  );
}
