import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  ArrowRight,
  Target,
  BookOpen,
  Clock,
  BrainCircuit,
  BarChart3,
  Smartphone,
  Check
} from 'lucide-react';
import { cn, getApiBase } from '../../lib/utils';
import { useTheme } from '../../context/ThemeContext';
import { Analytics } from '../../lib/analytics';
import './accountPages.css';

interface StudentImprovementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullFeedback?: () => void;
  userName?: string;
  userEmail?: string;
}

interface ImprovementOption {
  id: string;
  title: string;
  desc: string;
  icon: React.ElementType;
}

const IMPROVEMENT_OPTIONS: ImprovementOption[] = [
  {
    id: 'full_mocks',
    title: 'Full-Length Exam Interface',
    desc: 'Timed 180-minute IAT pattern tests with clear accuracy breakdowns',
    icon: Target
  },
  {
    id: 'speed_drills',
    title: '15-Minute Speed & Accuracy Drills',
    desc: 'Rapid timed chapter practice to boost problem-solving speed',
    icon: Clock
  },
  {
    id: 'formula_sheets',
    title: 'Formula Cheat Sheets & Mind Maps',
    desc: 'High-yield formula cards for Physics, Chemistry, Math & Biology',
    icon: BookOpen
  },
  {
    id: 'ai_tutor',
    title: 'AI Step-by-Step Problem Hints',
    desc: 'Instant audio & text hints for difficult numerical problems',
    icon: BrainCircuit
  },
  {
    id: 'rank_predictor',
    title: 'IISER Cutoff & College Predictor',
    desc: 'Target cutoffs & probability for Pune, Kolkata, Mohali, Bhopal, etc.',
    icon: BarChart3
  },
  {
    id: 'mobile_app',
    title: 'Mobile App / Offline Mode',
    desc: 'Solve questions and review lessons without active internet',
    icon: Smartphone
  }
];

const SUGGESTED_CHIPS = [
  'Video PYQ solutions',
  'Organic mechanisms',
  'Harder Physics numericals',
  'NCERT Biology diagram quizzes'
];

export function StudentImprovementModal({
  isOpen,
  onClose,
  onOpenFullFeedback,
  userName = 'Aspirant',
  userEmail = ''
}: StudentImprovementModalProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Lock body scroll and hide bottom floating navigation dock when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  // Clean friendly greeting name
  const formatName = (raw: string) => {
    if (!raw || raw === 'Aspirant') return 'Aspirant';
    const clean = raw.includes('@') ? raw.split('@')[0] : raw;
    const match = clean.match(/^[a-zA-Z]+/);
    const candidate = match ? match[0] : clean.slice(0, 12);
    return candidate.charAt(0).toUpperCase() + candidate.slice(1);
  };

  const displayName = formatName(userName);

  // Reset submitted state when opening
  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
    }
  }, [isOpen]);

  // Keyboard shortcut listener (Escape to close & permanently dismiss)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  // Toggle card selection
  const togglePriority = (id: string) => {
    setSelectedPriorities(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Toggle suggestion chip
  const toggleChip = (chip: string) => {
    setSelectedChips(prev =>
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
    );
  };

  // Permanent dismissal: sets all flags so it NEVER appears again automatically
  const handleDismiss = () => {
    localStorage.setItem('smartprep_improvement_feedback_v1', 'dismissed');
    localStorage.setItem('smartprep_feedback_shown_v2', 'true');
    localStorage.setItem('smartprep_feedback_dismissed', 'true');
    const email = userEmail || localStorage.getItem('currentUserEmail') || '';
    if (email) {
      localStorage.setItem(`smartprep_feedback_shown_v2_${email}`, 'true');
      localStorage.setItem(`smartprep_feedback_dismissed_${email}`, 'true');
    }
    onClose();
  };

  // Submit feedback
  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // If nothing chosen, just dismiss gracefully
    if (selectedPriorities.length === 0 && !notes.trim() && selectedChips.length === 0) {
      handleDismiss();
      return;
    }

    setIsSubmitting(true);

    // Immediately mark as submitted so it never triggers again
    localStorage.setItem('smartprep_improvement_feedback_v1', 'submitted');
    localStorage.setItem('smartprep_feedback_shown_v2', 'true');
    localStorage.setItem('smartprep_feedback_dismissed', 'true');
    const email = userEmail || localStorage.getItem('currentUserEmail') || '';
    if (email) {
      localStorage.setItem(`smartprep_feedback_shown_v2_${email}`, 'true');
      localStorage.setItem(`smartprep_feedback_dismissed_${email}`, 'true');
    }

    const token = localStorage.getItem('IAT_TOKEN');
    const API_BASE = getApiBase();

    const priorityLabels = selectedPriorities.map(
      id => IMPROVEMENT_OPTIONS.find(opt => opt.id === id)?.title || id
    );

    // Combine any chips and text notes cleanly
    let compiledNotes = notes.trim();
    if (selectedChips.length > 0) {
      const chipHeader = `[Requested: ${selectedChips.join(', ')}]`;
      compiledNotes = compiledNotes ? `${chipHeader}\n\n${compiledNotes}` : chipHeader;
    }

    try {
      await fetch(`${API_BASE}/api/user-feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          name: userName,
          email: userEmail,
          priorities: priorityLabels,
          confidence: 'Active Aspirant',
          notes: compiledNotes
        })
      });

      try {
        Analytics.track('Submitted Improvement Wishlist', {
          priorities: priorityLabels,
          chips: selectedChips,
          has_notes: Boolean(notes.trim())
        });
      } catch (_) {}

      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err) {
      console.warn('Feedback submission error:', err);
      // Still show success to user & close gracefully
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 1200);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="ac-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
    >
      <div className="ac-modal ac-modal--wide">
        <div className="ac-modal-head">
          <div>
            <div className="is-kicker" style={{ marginBottom: 4 }}>
              Quick Wishlist
              <span>IISER IAT 2027</span>
            </div>
            <h3 id="wishlist-modal-title">What should we improve next?</h3>
          </div>
          <button
            type="button"
            className="ac-modal-close"
            onClick={handleDismiss}
            aria-label="Close dialog"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="ac-modal-body">
            <div className="ac-success" role="status">
              <div className="ac-success-badge" aria-hidden="true">
                <CheckCircle2 size={24} />
              </div>
              <h3>Thank you, {displayName}</h3>
              <p>
                Your preferences have been saved. We prioritize upcoming chapters, mocks, and study features directly from student votes.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}>
            <div className="ac-modal-body">
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>
                Hi <strong style={{ color: 'var(--ink)' }}>{displayName}</strong>, select what would help your IISER IAT preparation most right now:
              </p>

              <div className="ac-wishlist-grid" role="group" aria-label="Improvement priorities">
                {IMPROVEMENT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = selectedPriorities.includes(opt.id);
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      aria-pressed={isSelected}
                      className="ac-wishlist-card"
                      onClick={() => togglePriority(opt.id)}
                    >
                      <span className="ac-wishlist-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="ac-wishlist-copy">
                        <strong>{opt.title}</strong>
                        <small>{opt.desc}</small>
                      </span>
                      <span className="ac-wishlist-check" aria-hidden="true">
                        {isSelected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="ac-field">
                <div className="ac-label">
                  <span>Quick suggestions</span>
                  {selectedPriorities.length > 0 && (
                    <span>{selectedPriorities.length} selected</span>
                  )}
                </div>
                <div className="ac-quick-pills" role="group" aria-label="Suggested topics">
                  {SUGGESTED_CHIPS.map((chip) => {
                    const isActive = selectedChips.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        aria-pressed={isActive}
                        className="ac-quick-pill"
                        onClick={() => toggleChip(chip)}
                      >
                        {isActive ? '✓ ' : '+ '}
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ac-field">
                <label className="ac-label" htmlFor="wishlist-extra-note">
                  Anything else to add? <span>(optional)</span>
                </label>
                <textarea
                  id="wishlist-extra-note"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value.slice(0, 300))}
                  placeholder="e.g. Chapter-wise 2024 PYQ breakdown or formula sheets..."
                  rows={2}
                  className="ac-textarea"
                  style={{ minHeight: 74 }}
                />
              </div>
            </div>

            <div className="ac-modal-foot" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="ac-btn"
                  onClick={handleDismiss}
                >
                  Skip for now
                </button>
                {onOpenFullFeedback && (
                  <button
                    type="button"
                    className="is-link"
                    onClick={() => {
                      handleDismiss();
                      onOpenFullFeedback();
                    }}
                  >
                    Detailed form
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="ac-btn ac-btn--primary"
              >
                <span>{isSubmitting ? 'Saving...' : 'Submit feedback'}</span>
                {!isSubmitting && <ArrowRight size={15} aria-hidden="true" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
