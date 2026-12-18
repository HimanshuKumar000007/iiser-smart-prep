import { useEffect, useRef, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, CalendarDays, ChartNoAxesCombined, ChevronRight,
  CircleHelp, ClipboardCheck, Crown, Files, House, LogOut, Menu, Moon, Route,
  Settings, Sparkles, Sun, X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Analytics } from '../../lib/analytics';

const pages = [
  { id: 'dashboard', label: 'Dashboard', icon: House, short: 'Home', group: 'Study' },
  { id: 'path', label: 'My Path to IISER', icon: Route, short: 'My path', group: 'Study' },
  { id: 'smart_lessons', label: 'Smart Lessons', icon: BookOpen, short: 'Lessons', group: 'Study' },
  { id: 'mock_tests', label: 'Mock Tests', icon: ClipboardCheck, short: 'Mocks', group: 'Study' },
  { id: 'pyqs', label: 'Previous papers', icon: Files, short: 'PYQs', group: 'Study' },
  { id: 'analytics', label: 'Performance', icon: ChartNoAxesCombined, group: 'Tools' },
  { id: 'ai_doubt_solver', label: 'AI Doubt Solver', icon: Sparkles, group: 'Tools' },
  { id: 'settings', label: 'Settings', icon: Settings, group: 'Account' },
  { id: 'support', label: 'Help & support', icon: CircleHelp, group: 'Account' },
];

function activePage(view: string) {
  if (view === 'weak_areas') return 'dashboard';
  if (view.startsWith('/smart-lessons/') || view.startsWith('lesson_reader')) return 'smart_lessons';
  if (view === 'ai_tutor') return 'ai_doubt_solver';
  return view.split(':')[0];
}

function signOut() {
  Analytics.track('User Logged Out');
  Analytics.reset();
  localStorage.removeItem('currentUser');
  localStorage.removeItem('onboarding_completed');
  sessionStorage.removeItem('smartprep_active_chat');
  localStorage.removeItem('IAT_TOKEN');
  window.location.href = '/index.html';
}

function Wordmark() {
  return (
    <a className="is-brand" href="/" aria-label="IISER SmartPrep homepage">
      <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M14 1.6a4 4 0 0 1 4 0l10 5.7a4 4 0 0 1 2 3.5v10.4a4 4 0 0 1-2 3.5l-10 5.7a4 4 0 0 1-4 0l-10-5.7a4 4 0 0 1-2-3.5V10.8a4 4 0 0 1 2-3.5z" fill="currentColor"/>
        <path d="M6 12q6-.4 10 3.3Q20 11.6 26 12v9q-6-.5-10 3-4-3.5-10-3Z" fill="#fff"/>
        <path d="M16 16v7" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 4q.7 4 4.5 4.5Q16.7 9 16 13q-.7-4-4.5-4.5Q15.3 8 16 4Z" fill="#fff"/>
      </svg>
      <span>IISER <b>SmartPrep</b></span>
    </a>
  );
}

type Navigation = { currentView: string; onNavigate: (view: string) => void };
type SidebarProps = Navigation & {
  isOpen: boolean;
  onClose: () => void;
  isPro: boolean;
  student: string;
  collapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ currentView, onNavigate, isOpen, onClose, student, isPro, collapsed, onToggle }: SidebarProps) {
  const drawer = useRef<HTMLDialogElement>(null);
  const active = activePage(currentView);
  useEffect(() => {
    if (!isOpen) return;
    const dialog = drawer.current!;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (desktop.matches) dialog.close(); };
    dialog.showModal();
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      dialog.close();
    };
  }, [isOpen]);

  function go(view: string) {
    onClose();
    onNavigate(view);
  }

  function links(group: string) {
    return pages.filter(item => item.group === group).map(({ id, label, icon: Icon }) => (
      <button key={id} onClick={() => go(id)} aria-label={label} title={label}
        aria-current={active === id ? 'page' : undefined}>
        <Icon size={20} aria-hidden="true"/><span>{label}</span>
      </button>
    ));
  }

  const planLabel = isPro ? 'Manage Pro Pass' : 'Explore Pro Pass';
  const menu = (
    <>
      <div className="is-brand-row">
        <Wordmark />
        <button className="is-icon is-close" aria-label="Close navigation" onClick={onClose}><X /></button>
      </div>
      <div className="is-menu-scroll">
        <nav aria-label="Student navigation">
          <div className="is-group"><p>Study</p>{links('Study')}</div>
          <div className="is-group"><p>Tools</p>{links('Tools')}</div>
          <div className="is-group"><p>Account</p>{links('Account')}</div>
        </nav>
        <button className="is-upgrade" onClick={() => go('subscription')} title={planLabel} aria-label={planLabel}
          aria-current={active === 'subscription' ? 'page' : undefined}>
          <Crown size={20} aria-hidden="true" />
          <strong>{isPro ? 'IAT 2027 Pro Pass' : 'SmartPrep Pro'}</strong>
          <span>{planLabel} <ArrowRight size={15} /></span>
        </button>
      </div>
      <div className="is-profile">
        <button className="is-profile-main" title="Profile settings" aria-label={student + ', profile settings'} onClick={() => go('settings')}>
          <span className="is-avatar">{student.slice(0, 1).toUpperCase()}</span>
          <span><strong>{student}</strong><small>{isPro ? 'Pro Pass' : 'Free plan'}</small></span>
        </button>
        <button className="is-icon" title="Sign out" aria-label="Sign out" onClick={signOut}><LogOut /></button>
      </div>
    </>
  );

  return (
    <>
      <aside className="is-side is-desktop-nav" aria-label="Sidebar">
        {menu}
        <button className="is-fold" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={onToggle}>
          <ChevronRight size={15} />
        </button>
      </aside>
      <dialog className="is-drawer" ref={drawer} onClose={onClose} aria-label="Student menu"
        onClick={e => { if (e.target === drawer.current) onClose(); }}>
        <div className="is-side">{menu}</div>
      </dialog>
    </>
  );
}

export function DashboardHeader({ onOpen, onNavigate, studyLayout, studyTitle, aiActions }: {
  onOpen: () => void;
  onNavigate: Navigation['onNavigate'];
  studyLayout: boolean;
  studyTitle?: string;
  aiActions?: ReactNode;
}) {
  const { theme, toggleTheme } = useTheme();
  const isAi = !!aiActions;
  const themeLabel = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  return (
    <header className={'is-top' + (studyLayout ? ' is-home-header' : '')}>
      <div>
        <button className="is-icon is-open" onClick={isAi ? () => onNavigate('dashboard') : onOpen}
          aria-label={isAi ? 'Back to dashboard' : 'Open navigation'}>
          {isAi ? <ArrowLeft/> : <Menu/>}
        </button>
        {isAi ? <h1 className="ds-title">AI Doubt Solver</h1> : <Wordmark />}
        {!isAi && (studyTitle ? <h1 className="is-title">{studyTitle}</h1> : <strong className="is-title">Dashboard</strong>)}
        {aiActions || <span className="is-date"><CalendarDays size={17} aria-hidden="true"/>
          {new Date().toLocaleDateString('en-IN', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})}
        </span>}
        <button className="is-icon" aria-label={themeLabel} title={themeLabel} onClick={() => {
          toggleTheme();
          Analytics.trackThemeToggled(theme === 'light' ? 'dark' : 'light');
        }}>
          {theme === 'light' ? <Moon/> : <Sun/>}
        </button>
        <button className="is-icon" onClick={() => onNavigate('settings')} aria-label="Settings" title="Settings"><Settings/></button>
      </div>
    </header>
  );
}

export function StudyNav({ currentView, onNavigate }: Navigation) {
  const active = activePage(currentView);
  return (
    <nav className="is-bottom mobile-nav-container" aria-label="Study shortcuts">
      {pages.filter(item => item.short).map(({ id, short, icon: Icon }) => (
        <button key={id} aria-current={active === id ? 'page' : undefined} onClick={() => onNavigate(id)}>
          <Icon size={20} aria-hidden="true" />{short}
        </button>
      ))}
    </nav>
  );
}
