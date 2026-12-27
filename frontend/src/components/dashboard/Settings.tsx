import React, { useState, useEffect } from 'react';
import { clearStudentSession, getStoredStudentEmail } from '../../lib/studentSession';
import {
  User,
  Lock,
  LogOut,
  Check,
  ChevronRight,
  Crown,
  Sparkles,
  Sun,
  Moon,
  HelpCircle,
  MessageSquare,
  FileText,
  Shield,
  X,
  Eye,
  EyeOff,
  Calendar,
} from 'lucide-react';
import { currentUser } from '../../data/mockData';
import { getApiBase } from '../../lib/utils';
import { CATALOGUE_STATS } from '../../data/catalogueStats';
import { useTheme, Theme } from '../../context/ThemeContext';
import { useEntitlement } from '../../hooks/useEntitlement';
import { Analytics } from '../../lib/analytics';
import './accountPages.css';

interface SettingsProps {
  onNavigate?: (view: string) => void;
}

function formatExpiry(raw?: string | null): string | null {
  if (!raw) return null;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function Settings({ onNavigate }: SettingsProps) {
  const { theme, setTheme } = useTheme();
  const { isPro, planId, expiresAt } = useEntitlement();

  const [userName, setUserName] = useState<string>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved && saved !== 'Student' ? saved : currentUser.name;
  });
  const [userEmail, setUserEmail] = useState<string>(() => {
    return getStoredStudentEmail() || currentUser.email || '';
  });

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [newName, setNewName] = useState(userName);
  const [profileError, setProfileError] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem('IAT_TOKEN');
    if (!token) return;

    fetch(`${getApiBase()}/api/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.name) {
          setUserName(data.name);
          setNewName(data.name);
          localStorage.setItem('currentUser', data.name);
        }
        if (data.email) {
          setUserEmail(data.email);
          localStorage.setItem('currentUserEmail', data.email);
          localStorage.setItem('currentUser_email', data.email);
        }
      })
      .catch(() => {
        // Keep cached profile values if network check fails
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isProfileOpen && !isPasswordOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsProfileOpen(false);
        setIsPasswordOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isProfileOpen, isPasswordOpen]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    const trimmed = newName.trim();
    if (!trimmed) {
      setProfileError('Please enter your display name.');
      return;
    }

    setIsSavingProfile(true);
    try {
      const token = localStorage.getItem('IAT_TOKEN');
      const res = await fetch(`${getApiBase()}/api/update-profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: trimmed }),
      });

      const data = await res.json();
      if (!res.ok) {
        setProfileError(data.error || 'Could not update profile.');
        return;
      }

      const updatedName = data.name || trimmed;
      setUserName(updatedName);
      setNewName(updatedName);
      localStorage.setItem('currentUser', updatedName);
      window.dispatchEvent(new Event('storage'));
      Analytics.track('Updated Profile');
      setIsProfileOpen(false);
      triggerToast('Profile name updated.');
    } catch {
      setProfileError('Unable to reach server. Please try again.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill in all three password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }

    setIsSavingPassword(true);
    try {
      const token = localStorage.getItem('IAT_TOKEN');
      const res = await fetch(`${getApiBase()}/api/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPasswordError(data.error || 'Failed to update password.');
        return;
      }

      Analytics.track('Changed Password');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setIsPasswordOpen(false);
      triggerToast('Password changed successfully.');
    } catch {
      setPasswordError('Unable to connect to the server. Please try again.');
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleThemeSelect = (selected: Theme) => {
    if (selected === theme) return;
    setTheme(selected);
    triggerToast(`Switched to ${selected === 'light' ? 'Light' : 'Dark'} mode.`);
  };

  const handleLogout = () => {
    Analytics.track('Logged Out');
    Analytics.reset();
    clearStudentSession();
    window.location.href = '/index.html';
  };

  const initials = (userName || 'S').trim().charAt(0).toUpperCase();
  const formattedExpiry = formatExpiry(expiresAt);
  const planTitle = isPro ? 'Pro Pass' : planId && planId.toLowerCase() !== 'free' ? planId.toUpperCase() : 'Free Plan';

  return (
    <div className="is-home ac-page">
      <section className="ac-hero" aria-labelledby="settings-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Account &amp; Workspace
            <span>IISER IAT 2027</span>
          </div>
          <h1 id="settings-heading">
            Account &amp; <em>preferences.</em>
          </h1>
          <p>
            Manage your student profile, workspace theme, password security, and active IAT preparation plan.
          </p>
        </div>

        <div className="ac-hero-meta">
          <span className={isPro ? 'ac-pill ac-pill--pro' : 'ac-pill ac-pill--free'}>
            {isPro ? <Crown size={14} aria-hidden="true" /> : <Sparkles size={14} aria-hidden="true" />}
            {planTitle}
          </span>
          {!isPro && onNavigate && (
            <button
              type="button"
              className="ac-btn ac-btn--primary"
              onClick={() => onNavigate('subscription')}
            >
              Upgrade to Pro Pass
            </button>
          )}
        </div>
      </section>

      <div className="ac-grid">
        <div className="ac-stack">
          {/* Student Profile Card */}
          <section className="is-card" aria-labelledby="profile-section-title">
            <div className="ac-card-head">
              <div>
                <h2 id="profile-section-title">Student profile</h2>
                <p>Your display name and sign-in details used across mocks and Smart Lessons.</p>
              </div>
              <button
                type="button"
                className="ac-btn"
                onClick={() => {
                  setNewName(userName);
                  setProfileError('');
                  setIsProfileOpen(true);
                }}
              >
                <User size={15} aria-hidden="true" />
                Edit name
              </button>
            </div>

            <div className="ac-identity">
              <div className="ac-avatar" aria-hidden="true">
                {initials}
              </div>
              <div className="ac-identity-info">
                <strong>{userName}</strong>
                <span>{userEmail || 'Signed in to SmartPrep workspace'}</span>
              </div>
            </div>

            <div className="ac-kv-grid">
              <div className="ac-kv">
                <span className="ac-kv-label">Display name</span>
                <span className="ac-kv-value">{userName}</span>
              </div>
              <div className="ac-kv">
                <span className="ac-kv-label">Email address</span>
                <span className="ac-kv-value">{userEmail || 'Signed-in student'}</span>
              </div>
              <div className="ac-kv">
                <span className="ac-kv-label">Target exam</span>
                <span className="ac-kv-value">IISER IAT 2027</span>
              </div>
              <div className="ac-kv">
                <span className="ac-kv-label">Membership status</span>
                <span className="ac-kv-value">
                  {isPro
                    ? formattedExpiry
                      ? `Pro Pass · until ${formattedExpiry}`
                      : 'Pro Pass · Active'
                    : 'Free Plan'}
                </span>
              </div>
            </div>
          </section>

          {/* Appearance Card */}
          <section className="is-card" aria-labelledby="appearance-section-title">
            <div className="ac-card-head">
              <div>
                <h2 id="appearance-section-title">Appearance</h2>
                <p>Choose the reading surface most comfortable for long study sessions.</p>
              </div>
            </div>

            <div className="ac-theme-grid" role="radiogroup" aria-label="Dashboard color theme">
              <button
                type="button"
                role="radio"
                aria-checked={theme === 'light'}
                className="ac-theme-option"
                onClick={() => handleThemeSelect('light')}
              >
                <div className="ac-theme-preview ac-theme-preview--light" aria-hidden="true">
                  <span />
                  <span />
                </div>
                <div className="ac-theme-meta">
                  <div>
                    <strong>
                      <Sun size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} aria-hidden="true" />
                      Light mode
                    </strong>
                    <small>Daylight paper &amp; crisp navy ink</small>
                  </div>
                  <span className="ac-theme-check" aria-hidden="true">
                    <Check size={14} />
                  </span>
                </div>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={theme === 'dark'}
                className="ac-theme-option"
                onClick={() => handleThemeSelect('dark')}
              >
                <div className="ac-theme-preview ac-theme-preview--dark" aria-hidden="true">
                  <span />
                  <span />
                </div>
                <div className="ac-theme-meta">
                  <div>
                    <strong>
                      <Moon size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} aria-hidden="true" />
                      Dark mode
                    </strong>
                    <small>Deep slate surface for late nights</small>
                  </div>
                  <span className="ac-theme-check" aria-hidden="true">
                    <Check size={14} />
                  </span>
                </div>
              </button>
            </div>
          </section>

          {/* Security & Session Card */}
          <section className="is-card" aria-labelledby="security-section-title">
            <div className="ac-card-head">
              <div>
                <h2 id="security-section-title">Security &amp; session</h2>
                <p>Update your account password or sign out from this browser.</p>
              </div>
            </div>

            <div className="ac-action-list">
              <div className="ac-action-row">
                <div className="ac-action-main">
                  <Lock size={18} aria-hidden="true" />
                  <div>
                    <strong>Password</strong>
                    <small>Update the password used for email sign-in</small>
                  </div>
                </div>
                <button
                  type="button"
                  className="ac-btn"
                  onClick={() => {
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                    setPasswordError('');
                    setIsPasswordOpen(true);
                  }}
                >
                  Change password
                </button>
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
                      <strong>Data or account assistance</strong>
                      <small>Contact support to export data or request account deletion</small>
                    </span>
                  </span>
                  <ChevronRight size={18} className="ac-chevron" aria-hidden="true" />
                </button>
              )}

              <div className="ac-action-row">
                <div className="ac-action-main">
                  <LogOut size={18} aria-hidden="true" />
                  <div>
                    <strong>Sign out of this device</strong>
                    <small>Clears your local session token on this browser</small>
                  </div>
                </div>
                <button type="button" className="ac-btn ac-btn--danger" onClick={handleLogout}>
                  Sign out
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Sidebar Column */}
        <div className="ac-stack">
          <section className="is-card" aria-labelledby="plan-section-title">
            <div className="ac-card-head">
              <div>
                <h2 id="plan-section-title">{isPro ? 'Pro Pass Active' : 'SmartPrep Access'}</h2>
                <p>
                  {isPro
                    ? 'Full access unlocked across mocks, PYQs, and lessons.'
                    : 'Currently on the Free starter tier.'}
                </p>
              </div>
              <span className={isPro ? 'ac-pill ac-pill--pro' : 'ac-pill ac-pill--free'}>
                {isPro ? 'Pro' : 'Free'}
              </span>
            </div>

            {isPro && formattedExpiry && (
              <div className="ac-alert ac-alert--ok" style={{ marginBottom: 14 }}>
                <Calendar size={16} aria-hidden="true" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>Valid through <strong>{formattedExpiry}</strong></span>
              </div>
            )}

            <ul className="ac-feature-list">
              {isPro ? (
                <>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>All {CATALOGUE_STATS.fullMocks.totalPapers} full-length IAT mock tests (180 min · 60 Qs each)</span>
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>{CATALOGUE_STATS.dashboardQuickMocks.activeSets} active chapter quick sets ({CATALOGUE_STATS.dashboardQuickMocks.activeChapters} of {CATALOGUE_STATS.dashboardQuickMocks.totalSyllabusChapters} chapters) &amp; {CATALOGUE_STATS.webQuickLibrary.totalDrills} Quick Library drills</span>
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>{CATALOGUE_STATS.pyqs.verifiedQuestions} interactive PYQs across {CATALOGUE_STATS.pyqs.verifiedPapers} papers ({CATALOGUE_STATS.pyqs.verifiedYears[0]}–{CATALOGUE_STATS.pyqs.verifiedYears[CATALOGUE_STATS.pyqs.verifiedYears.length - 1]}) with step solutions</span>
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>All {CATALOGUE_STATS.smartLessons.totalChapters} Smart Lessons chapters, Formula Vault &amp; AI Doubt Solver</span>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>Free Full Mock 01 &amp; starter chapter practice sets</span>
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>Selected introductory Smart Lessons across PCMB</span>
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    <span>Upgrade once for ₹599 to unlock the full IAT 2027 suite</span>
                  </li>
                </>
              )}
            </ul>

            {onNavigate && (
              <div style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className={isPro ? 'ac-btn ac-btn--ghost' : 'ac-btn ac-btn--primary'}
                  style={{ width: '100%' }}
                  onClick={() => onNavigate('subscription')}
                >
                  {isPro ? 'View Pro Pass details' : 'Upgrade to Pro Pass — ₹599'}
                </button>
              </div>
            )}
          </section>

          <section className="is-card" aria-labelledby="links-section-title">
            <div className="ac-card-head">
              <div>
                <h2 id="links-section-title">Resources &amp; policies</h2>
                <p>Help desk, feedback channel, and legal terms.</p>
              </div>
            </div>

            <div className="ac-action-list">
              {[
                { view: 'support', title: 'Help & support', desc: 'FAQs and direct support form', Icon: HelpCircle },
                { view: 'feedback_full', title: 'Send feedback', desc: 'Suggest PYQs, features, or improvements', Icon: MessageSquare },
                { view: 'terms', title: 'Terms & refund policy', desc: 'Service rules and purchase terms', Icon: FileText },
                { view: 'privacy', title: 'Privacy policy', desc: 'How account and test data is handled', Icon: Shield },
              ].map(({ view, title, desc, Icon }) => (
                <button
                  key={view}
                  type="button"
                  className="ac-action-row ac-action-row--interactive"
                  onClick={() => onNavigate?.(view)}
                >
                  <span className="ac-action-main">
                    <Icon size={18} aria-hidden="true" />
                    <span>
                      <strong>{title}</strong>
                      <small>{desc}</small>
                    </span>
                  </span>
                  <ChevronRight size={18} className="ac-chevron" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Edit Name Modal */}
      {isProfileOpen && (
        <div
          className="ac-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsProfileOpen(false);
          }}
        >
          <div className="ac-modal">
            <div className="ac-modal-head">
              <h3 id="edit-profile-modal-title">Edit display name</h3>
              <button
                type="button"
                className="ac-modal-close"
                aria-label="Close dialog"
                onClick={() => setIsProfileOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleUpdateProfile}>
              <div className="ac-modal-body">
                {profileError && (
                  <div className="ac-alert ac-alert--err" role="alert" style={{ marginBottom: 14 }}>
                    <span>{profileError}</span>
                  </div>
                )}

                <div className="ac-field">
                  <label className="ac-label" htmlFor="settings-display-name">
                    Display name
                  </label>
                  <input
                    id="settings-display-name"
                    type="text"
                    className="ac-input"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter your name"
                    autoFocus
                  />
                </div>

                {userEmail && (
                  <div className="ac-field">
                    <span className="ac-label">Account email <span>(read-only)</span></span>
                    <div className="ac-kv" style={{ background: 'var(--wash)' }}>
                      <span className="ac-kv-value" style={{ fontSize: 13, color: 'var(--muted)' }}>
                        {userEmail}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="ac-modal-foot">
                <button
                  type="button"
                  className="ac-btn"
                  onClick={() => setIsProfileOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ac-btn ac-btn--primary"
                  disabled={isSavingProfile}
                >
                  {isSavingProfile ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordOpen && (
        <div
          className="ac-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="change-password-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsPasswordOpen(false);
          }}
        >
          <div className="ac-modal">
            <div className="ac-modal-head">
              <h3 id="change-password-modal-title">Change password</h3>
              <button
                type="button"
                className="ac-modal-close"
                aria-label="Close dialog"
                onClick={() => setIsPasswordOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleChangePassword}>
              <div className="ac-modal-body">
                {passwordError && (
                  <div className="ac-alert ac-alert--err" role="alert" style={{ marginBottom: 14 }}>
                    <span>{passwordError}</span>
                  </div>
                )}

                <div className="ac-field">
                  <label className="ac-label" htmlFor="settings-current-pw">
                    Current password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="settings-current-pw"
                      type={showPasswords ? 'text' : 'password'}
                      className="ac-input"
                      style={{ paddingRight: 46 }}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      autoFocus
                    />
                    <button
                      type="button"
                      aria-label={showPasswords ? 'Hide passwords' : 'Show passwords'}
                      onClick={() => setShowPasswords((v) => !v)}
                      style={{
                        position: 'absolute',
                        right: 4,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 38,
                        height: 38,
                        display: 'grid',
                        placeItems: 'center',
                        color: 'var(--muted)',
                        borderRadius: 9,
                        border: 0,
                        background: 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      {showPasswords ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="ac-field">
                  <label className="ac-label" htmlFor="settings-new-pw">
                    New password <span>(min 6 characters)</span>
                  </label>
                  <input
                    id="settings-new-pw"
                    type={showPasswords ? 'text' : 'password'}
                    className="ac-input"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                </div>

                <div className="ac-field">
                  <label className="ac-label" htmlFor="settings-confirm-pw">
                    Confirm new password
                  </label>
                  <input
                    id="settings-confirm-pw"
                    type={showPasswords ? 'text' : 'password'}
                    className="ac-input"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                  />
                </div>
              </div>

              <div className="ac-modal-foot">
                <button
                  type="button"
                  className="ac-btn"
                  onClick={() => setIsPasswordOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ac-btn ac-btn--primary"
                  disabled={isSavingPassword}
                >
                  {isSavingPassword ? 'Updating...' : 'Update password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMsg && (
        <div className="ac-toast" role="status" aria-live="polite">
          <Check size={16} aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}

      <footer className="is-home-foot">
        <span>IISER SmartPrep · Account preferences</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            support: 'Help',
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
