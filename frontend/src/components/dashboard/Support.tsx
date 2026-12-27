import React, { useState } from 'react';
import {
  Mail,
  Send,
  Check,
  Copy,
  ChevronDown,
  MessageCircle,
  CreditCard,
  BookOpen,
  HelpCircle,
  AlertCircle,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { getApiBase } from '../../lib/utils';
import { getStoredStudentEmail } from '../../lib/studentSession';
import { CATALOGUE_STATS } from '../../data/catalogueStats';
import './accountPages.css';

interface FAQItem {
  q: string;
  a: string;
}

const { fullMocks, dashboardQuickMocks: qmStats, webQuickLibrary: libStats, pyqs, smartLessons } = CATALOGUE_STATS;

const FAQS: FAQItem[] = [
  {
    q: 'How are IISER SmartPrep mock tests structured?',
    a: `SmartPrep provides ${fullMocks.totalPapers} full-length IAT mocks (60 questions across Physics, Chemistry, Mathematics, and Biology in 180 minutes with +4 / -1 marking), alongside ${qmStats.activeSets} active dashboard chapter quick sets (${qmStats.plannedSetSlots} planned across ${qmStats.totalSyllabusChapters} chapters), ${libStats.totalDrills} Quick Library drills (${libStats.mixedQuickMocks} mixed + ${libStats.chapterDrills} topic tests across ${libStats.chapterCount} chapters) and ${pyqs.verifiedQuestions} previous-year questions across ${pyqs.verifiedPapers} papers (${pyqs.verifiedYears[0]}–${pyqs.verifiedYears[pyqs.verifiedYears.length - 1]}).`,
  },
  {
    q: 'What is included in the Free Plan vs Pro Pass?',
    a: `Free accounts include Full Mock 01, Quick Mock Set 1 across ${qmStats.activeChapters} active dashboard chapters (plus ${libStats.freeDrills} library drills), the IAT ${pyqs.verifiedYears[0]} paper and one Smart Lessons chapter per subject. Upgrading once to the ₹599 Pro Pass unlocks all ${fullMocks.totalPapers} full-length mocks, all ${qmStats.activeSets} active chapter quick sets & ${libStats.totalDrills} Quick Library drills, ${pyqs.verifiedQuestions} interactive PYQs, all ${smartLessons.totalChapters} Smart Lessons chapters, and the AI Doubt Solver.`,
  },
  {
    q: 'My payment completed, but Pro access has not updated yet.',
    a: 'First reload your dashboard so your account refreshes. If Pro Pass is still not active after a minute, sign out in Settings and sign back in with the same email, or message us here with your registered email address.',
  },
  {
    q: 'How do I report a question error or answer-key discrepancy?',
    a: 'Choose "Question / Content" in the support form and include the mock test number or chapter name along with the question number so our academic team can inspect and fix it.',
  },
  {
    q: 'How can I switch between Light mode and Dark mode?',
    a: 'Open Settings from the sidebar and choose Light mode or Dark mode under Appearance, or click the theme button in the top workspace bar.',
  },
  {
    q: 'How do I change my name, password, or request account deletion?',
    a: 'Display name and password updates are built directly into Settings. To export your data or permanently delete your account, email weborbitsolutions0@gmail.com or submit an Account & Other request here.',
  },
];

const SUPPORT_TOPICS = [
  { id: 'technical', label: 'Technical issue', Icon: MessageCircle },
  { id: 'billing', label: 'Billing & Pro Pass', Icon: CreditCard },
  { id: 'content', label: 'Question / Content', Icon: BookOpen },
  { id: 'other', label: 'Account & Other', Icon: HelpCircle },
] as const;

type SupportTopic = (typeof SUPPORT_TOPICS)[number]['id'];

const SUPPORT_EMAIL = 'weborbitsolutions0@gmail.com';

export function Support({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [name, setName] = useState<string>(() => {
    const saved = localStorage.getItem('currentUser') || '';
    return saved === 'Student' ? '' : saved;
  });
  const [email, setEmail] = useState<string>(() => getStoredStudentEmail());
  const [category, setCategory] = useState<SupportTopic>('technical');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMsg(`Please copy our email directly: ${SUPPORT_EMAIL}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, registered email address, and a brief description of your issue.');
      return;
    }

    setIsSending(true);
    try {
      const topicLabel = SUPPORT_TOPICS.find((t) => t.id === category)?.label || category;
      const res = await fetch(`${getApiBase()}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: `[SUPPORT - ${topicLabel}] ${message.trim()}`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not send your message right now. Please try emailing directly.');
        return;
      }

      setSubmitted(true);
      setMessage('');
    } catch {
      setErrorMsg(`Unable to reach support server. You can also write directly to ${SUPPORT_EMAIL}.`);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="is-home ac-page">
      <section className="ac-hero" aria-labelledby="support-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Student Support
            <span>IISER IAT 2027</span>
          </div>
          <h1 id="support-heading">
            How can we <em>help?</em>
          </h1>
          <p>
            Find quick answers on mock tests, Smart Lessons, and Pro Pass billing, or send a direct message to our support inbox.
          </p>
        </div>

        <div className="ac-hero-meta">
          <a href={`mailto:${SUPPORT_EMAIL}`} className="ac-btn">
            <Mail size={15} aria-hidden="true" />
            Email directly
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          {onNavigate && (
            <button
              type="button"
              className="ac-btn ac-btn--ghost"
              onClick={() => onNavigate('feedback_full')}
            >
              Share feedback
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      <div className="ac-grid">
        {/* Left: FAQ Accordion */}
        <section className="is-card" aria-labelledby="faq-section-title">
          <div className="ac-card-head">
            <div>
              <h2 id="faq-section-title">Frequently asked questions</h2>
              <p>Clear answers for common workspace, mock test, and billing questions.</p>
            </div>
          </div>

          <div className="ac-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFAQIndex === idx;
              return (
                <div key={item.q} className="ac-faq-item">
                  <button
                    type="button"
                    className="ac-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFAQIndex(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                  {isOpen && <div className="ac-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Direct Email + Ticket Form */}
        <div className="ac-stack">
          <section className="is-card" aria-labelledby="direct-email-title">
            <div className="ac-card-head">
              <div>
                <h2 id="direct-email-title">Direct support email</h2>
                <p>For receipts, screenshots, or urgent payment checks.</p>
              </div>
            </div>

            <div className="ac-email-box">
              <span className="ac-email-addr">{SUPPORT_EMAIL}</span>
              <button type="button" className="ac-btn" onClick={handleCopyEmail}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </section>

          <section className="is-card" aria-labelledby="support-form-title">
            <div className="ac-card-head">
              <div>
                <h2 id="support-form-title">Send a support request</h2>
                <p>Include your registered email so we can locate your account quickly.</p>
              </div>
            </div>

            {submitted ? (
              <div className="ac-success" role="status">
                <div className="ac-success-badge" aria-hidden="true">
                  <CheckCircle2 size={24} />
                </div>
                <h3>Request received</h3>
                <p>
                  Thank you{name ? `, ${name.split(' ')[0]}` : ''}. Your message has been sent to our support team and we will reply to <strong>{email}</strong>.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 6 }}>
                  <button
                    type="button"
                    className="ac-btn"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another message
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
                  <span className="ac-label">Topic</span>
                  <div className="ac-chip-grid" role="group" aria-label="Support topic">
                    {SUPPORT_TOPICS.map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={category === id}
                        className="ac-chip"
                        onClick={() => setCategory(id)}
                      >
                        <Icon size={16} aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ac-field-row">
                  <div className="ac-field">
                    <label className="ac-label" htmlFor="support-name">
                      Your name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      className="ac-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                    />
                  </div>

                  <div className="ac-field">
                    <label className="ac-label" htmlFor="support-email">
                      Account email
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      className="ac-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="ac-field">
                  <label className="ac-label" htmlFor="support-message">
                    How can we help?
                  </label>
                  <textarea
                    id="support-message"
                    className="ac-textarea"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe the issue, mock test number, or payment reference if applicable..."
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
                    {isSending ? 'Sending request...' : 'Submit support request'}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>

      <footer className="is-home-foot">
        <span>IISER SmartPrep · Support email: {SUPPORT_EMAIL}</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            settings: 'Settings',
            feedback: 'Feedback',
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
