import React, { useState } from 'react';
import { Mail, Send, ArrowLeft, CheckCircle2, Globe, Clock, AlertCircle, HelpCircle, ChevronRight } from 'lucide-react';
import { getApiBase } from '../../lib/utils';
import { getStoredStudentEmail } from '../../lib/studentSession';
import { currentUser } from '../../data/mockData';
import './accountPages.css';

interface ContactProps {
  onNavigate?: (view: string) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const [name, setName] = useState<string>(() => {
    const saved = localStorage.getItem('currentUser') || '';
    if (saved && saved !== 'Student') return saved;
    return currentUser.name && currentUser.name !== 'Aditya' ? currentUser.name : '';
  });
  const [email, setEmail] = useState<string>(() => {
    return getStoredStudentEmail() || currentUser.email || '';
  });
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, subject, and message.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const fullMessage = `[Contact Form Submission]\n[Subject: ${subject.trim()}]\n\nMessage:\n${message.trim()}`;
      const res = await fetch(`${getApiBase()}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: fullMessage }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setIsSubmitted(true);
      setSubject('');
      setMessage('');
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setErrorMsg(err?.message || 'Unable to reach server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="is-home ac-page">
      <section className="ac-hero" aria-labelledby="contact-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Contact Us
            <span>IISER IAT 2027</span>
          </div>
          <h1 id="contact-heading">
            Get in <em>touch.</em>
          </h1>
          <p>
            Have questions about subscriptions, mock tests, or platform access? Send a note to our team and we will follow up by email.
          </p>
        </div>

        {onNavigate && (
          <div className="ac-hero-meta">
            <button type="button" className="ac-btn" onClick={() => onNavigate('dashboard')}>
              <ArrowLeft size={15} aria-hidden="true" />
              Back to home
            </button>
          </div>
        )}
      </section>

      <div className="ac-grid">
        <section className="is-card" aria-labelledby="contact-form-title">
          <div className="ac-card-head">
            <div>
              <h2 id="contact-form-title">Send us a message</h2>
              <p>Replies are sent to your email address.</p>
            </div>
          </div>

          {isSubmitted ? (
            <div className="ac-success" role="status">
              <div className="ac-success-badge" aria-hidden="true">
                <CheckCircle2 size={24} />
              </div>
              <h3>Message sent</h3>
              <p>
                Thank you for contacting SmartPrep. We have received your message and will reply to <strong>{email}</strong>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 6 }}>
                <button type="button" className="ac-btn" onClick={() => setIsSubmitted(false)}>
                  Send another message
                </button>
                {onNavigate && (
                  <button type="button" className="ac-btn ac-btn--primary" onClick={() => onNavigate('dashboard')}>
                    Return to dashboard
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} noValidate>
              {errorMsg && (
                <div className="ac-alert ac-alert--err" role="alert" style={{ marginBottom: 16 }}>
                  <AlertCircle size={17} aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="ac-field-row">
                <div className="ac-field">
                  <label className="ac-label" htmlFor="contact-name">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="ac-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    required
                  />
                </div>

                <div className="ac-field">
                  <label className="ac-label" htmlFor="contact-email">
                    Email address
                  </label>
                  <input
                    id="contact-email"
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
                <label className="ac-label" htmlFor="contact-subject">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="ac-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter message subject"
                  required
                />
              </div>

              <div className="ac-field">
                <label className="ac-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className="ac-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question or request..."
                  required
                />
              </div>

              <div style={{ marginTop: 18 }}>
                <button
                  type="submit"
                  className="ac-btn ac-btn--primary"
                  style={{ width: '100%' }}
                  disabled={isSubmitting}
                >
                  <Send size={15} aria-hidden="true" />
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          )}
        </section>

        <div className="ac-stack">
          <section className="is-card" aria-labelledby="contact-info-title">
            <div className="ac-card-head">
              <div>
                <h2 id="contact-info-title">Contact details</h2>
                <p>Official SmartPrep communication channels.</p>
              </div>
            </div>

            <div className="ac-action-list">
              <div className="ac-action-row">
                <div className="ac-action-main">
                  <span className="is-tile sky" aria-hidden="true">
                    <Mail size={19} />
                  </span>
                  <div>
                    <small>Email inbox</small>
                    <strong>
                      <a href="mailto:weborbitsolutions0@gmail.com" style={{ color: 'var(--blue)' }}>
                        weborbitsolutions0@gmail.com
                      </a>
                    </strong>
                  </div>
                </div>
              </div>

              <div className="ac-action-row">
                <div className="ac-action-main">
                  <span className="is-tile mint" aria-hidden="true">
                    <Clock size={19} />
                  </span>
                  <div>
                    <small>Typical response window</small>
                    <strong>Within 24 hours (Mon – Fri)</strong>
                  </div>
                </div>
              </div>

              <div className="ac-action-row">
                <div className="ac-action-main">
                  <span className="is-tile violet" aria-hidden="true">
                    <Globe size={19} />
                  </span>
                  <div>
                    <small>Platform</small>
                    <strong>IISER SmartPrep (iisersmartprep.space)</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {onNavigate && (
            <section className="is-card" aria-labelledby="contact-support-shortcut">
              <div className="ac-card-head">
                <div>
                  <h2 id="contact-support-shortcut">Need quick answers?</h2>
                  <p>Browse mock test, billing, and workspace FAQs.</p>
                </div>
              </div>

              <button
                type="button"
                className="ac-action-row ac-action-row--interactive"
                onClick={() => onNavigate('support')}
              >
                <span className="ac-action-main">
                  <HelpCircle size={18} aria-hidden="true" />
                  <span>
                    <strong>Open Help &amp; support</strong>
                    <small>Read FAQs or submit a categorized ticket</small>
                  </span>
                </span>
                <ChevronRight size={18} className="ac-chevron" aria-hidden="true" />
              </button>
            </section>
          )}
        </div>
      </div>

      <footer className="is-home-foot">
        <span>IISER SmartPrep · Contact</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            support: 'Help',
            feedback_full: 'Feedback',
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
