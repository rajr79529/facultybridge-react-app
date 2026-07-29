import {
  Bell,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  FileSignature,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Search,
  Settings,
  Sparkles,
  UserRoundSearch,
  UsersRound,
  X
} from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import type { Role } from '../types';
import { Avatar } from './Avatar';
import { Button } from './Button';

const collegeNav = [
  { label: 'Overview', to: '/college', icon: LayoutDashboard },
  { label: 'Discover faculty', to: '/college/discover', icon: UserRoundSearch },
  { label: 'Hiring pipeline', to: '/college/pipeline', icon: UsersRound },
  { label: 'Messages', to: '/college/messages', icon: MessageSquareText, count: 3 },
  { label: 'Contracts', to: '/college/contracts', icon: FileSignature, count: 2 },
  { label: 'Onboarding', to: '/college/onboarding', icon: ClipboardCheck }
];

const professorNav = [
  { label: 'Overview', to: '/professor', icon: LayoutDashboard },
  { label: 'Opportunities', to: '/professor/opportunities', icon: BriefcaseBusiness },
  { label: 'Applications', to: '/professor/applications', icon: BookOpen },
  { label: 'Availability', to: '/professor/availability', icon: CalendarDays },
  { label: 'Messages', to: '/professor/messages', icon: MessageSquareText, count: 2 },
  { label: 'My profile', to: '/professor/profile', icon: GraduationCap }
];

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/college': { title: 'Good evening, Ananya', subtitle: 'Here is what needs your attention across faculty hiring.' },
  '/college/discover': { title: 'Discover faculty', subtitle: 'Find verified professors and practitioners matched to your course needs.' },
  '/college/pipeline': { title: 'Hiring pipeline', subtitle: 'Move candidates from first match to completed onboarding.' },
  '/college/messages': { title: 'Messages', subtitle: 'Keep every hiring conversation connected to its course and candidate.' },
  '/college/contracts': { title: 'Contracts', subtitle: 'Create, send and track faculty agreements in one place.' },
  '/college/onboarding': { title: 'Onboarding', subtitle: 'Track documents, access, orientation and readiness before the first class.' },
  '/professor': { title: 'Good evening, Meera', subtitle: 'Your profile is attracting strong-fit opportunities this week.' },
  '/professor/opportunities': { title: 'Teaching opportunities', subtitle: 'Explore course engagements selected for your experience and availability.' },
  '/professor/applications': { title: 'Applications', subtitle: 'Track conversations and decisions across your active opportunities.' },
  '/professor/availability': { title: 'Availability', subtitle: 'Keep your teaching schedule accurate so colleges can match confidently.' },
  '/professor/messages': { title: 'Messages', subtitle: 'Discuss course details, schedules, agreements and onboarding.' },
  '/professor/profile': { title: 'Professional profile', subtitle: 'Show colleges why you are the right person for a specific classroom.' }
};

export function AppShell({ children }: { children: ReactNode }) {
  const { role, setRole } = useMarketplace();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navigation = role === 'college' ? collegeNav : professorNav;
  const page = pageTitles[location.pathname] ?? pageTitles[`/${role}`];

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const identity = useMemo(() => role === 'college'
    ? { avatar: 'AS', name: 'Aster School of Management', meta: 'College workspace' }
    : { avatar: 'MI', name: 'Dr. Meera Iyer', meta: 'Professor account' }, [role]);

  const switchRole = (nextRole: Role) => {
    setRole(nextRole);
    setRoleOpen(false);
    navigate(nextRole === 'college' ? '/college' : '/professor');
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <div className="brand">
            <span className="brand-mark"><Sparkles size={20} /></span>
            <div><strong>FacultyBridge</strong><span>Academic talent network</span></div>
          </div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>

        <div className="role-switcher">
          <button className="role-switcher-button" onClick={() => setRoleOpen((value) => !value)}>
            <Avatar initials={identity.avatar} size="sm" />
            <span><strong>{identity.name}</strong><small>{identity.meta}</small></span>
            <ChevronDown size={16} />
          </button>
          {roleOpen ? (
            <div className="role-menu">
              <button className={role === 'college' ? 'active' : ''} onClick={() => switchRole('college')}>
                <span className="role-menu-icon"><GraduationCap size={18} /></span>
                <span><strong>College workspace</strong><small>Hire and manage faculty</small></span>
              </button>
              <button className={role === 'professor' ? 'active' : ''} onClick={() => switchRole('professor')}>
                <span className="role-menu-icon"><BriefcaseBusiness size={18} /></span>
                <span><strong>Professor account</strong><small>Find teaching opportunities</small></span>
              </button>
            </div>
          ) : null}
        </div>

        <nav className="primary-nav" aria-label="Primary navigation">
          {navigation.map(({ label, to, icon: Icon, count }) => (
            <NavLink key={to} to={to} end={to === `/${role}`} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              <Icon size={19} />
              <span>{label}</span>
              {count ? <em>{count}</em> : null}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <button className="nav-link"><Settings size={19} /><span>Settings</span></button>
          <div className="support-card">
            <span className="support-icon"><Sparkles size={18} /></span>
            <strong>Need help?</strong>
            <p>Our faculty success team can help with hard-to-fill courses.</p>
            <button>Talk to an expert</button>
          </div>
          <div className="user-mini">
            <Avatar initials={role === 'college' ? 'AK' : 'MI'} size="sm" />
            <span><strong>{role === 'college' ? 'Ananya Kapoor' : 'Dr. Meera Iyer'}</strong><small>{role === 'college' ? 'Programme Director' : 'Verified faculty'}</small></span>
            <ChevronDown size={15} />
          </div>
        </div>
      </aside>

      {mobileOpen ? <button className="sidebar-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} /> : null}

      <main className="main-shell">
        <header className="topbar">
          <Button variant="ghost" iconOnly className="menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={21} /></Button>
          <div className="topbar-title">
            <h1>{page.title}</h1>
            <p>{page.subtitle}</p>
          </div>
          <div className="topbar-actions">
            <div className="global-search"><Search size={18} /><input aria-label="Search" placeholder="Search faculty, courses, messages…" /></div>
            <div className="notification-wrap">
              <Button variant="ghost" iconOnly aria-label="Notifications" onClick={() => setNotificationsOpen((value) => !value)}><Bell size={20} /><span className="notification-dot" /></Button>
              {notificationsOpen ? (
                <div className="notification-popover">
                  <div className="popover-heading"><strong>Notifications</strong><button onClick={() => setNotificationsOpen(false)}>Mark all read</button></div>
                  <div className="notification-item"><span className="notification-symbol success">✓</span><div><strong>Contract signed</strong><p>Dr. Sana Qureshi completed the Leadership Lab agreement.</p><small>18 minutes ago</small></div></div>
                  <div className="notification-item"><span className="notification-symbol info">↗</span><div><strong>New high-fit match</strong><p>Dr. Nandita Bose is 94% matched to AI for Business Leaders.</p><small>2 hours ago</small></div></div>
                  <div className="notification-item"><span className="notification-symbol warning">!</span><div><strong>Document expiring</strong><p>One faculty tax declaration needs renewal.</p><small>Yesterday</small></div></div>
                </div>
              ) : null}
            </div>
            <Avatar initials={role === 'college' ? 'AK' : 'MI'} size="sm" />
          </div>
        </header>
        <section className="page-content">{children}</section>
      </main>
    </div>
  );
}
