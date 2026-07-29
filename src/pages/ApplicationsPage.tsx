import { ArrowRight, CalendarDays, CheckCircle2, Clock3, FileText, MessageSquareText, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useMarketplace } from '../context/MarketplaceContext';

const applications = [
  { id: 'a1', title: 'AI for Business Leaders', college: 'Aster School of Management', logo: 'AS', status: 'Interview scheduled', tone: 'info' as const, next: 'Aug 02 · 4:30 PM', progress: 60, updated: 'Today' },
  { id: 'a2', title: 'Consumer Behaviour', college: 'Meridian Institute of Management', logo: 'MI', status: 'Profile under review', tone: 'warning' as const, next: 'Decision expected within 3 days', progress: 35, updated: 'Yesterday' },
  { id: 'a3', title: 'Digital Brand Strategy', college: 'Northstar Business University', logo: 'NB', status: 'Offer received', tone: 'success' as const, next: 'Respond by Aug 04', progress: 82, updated: '2 days ago' },
  { id: 'a4', title: 'Marketing Analytics', college: 'Westbridge Executive School', logo: 'WE', status: 'Application submitted', tone: 'neutral' as const, next: 'No action required', progress: 18, updated: '1 week ago' }
];

export function ApplicationsPage() {
  const navigate = useNavigate();
  const { opportunities } = useMarketplace();
  const appliedCount = opportunities.filter((item) => item.applied).length;

  return (
    <div className="page-stack">
      <section className="application-summary stats-grid">
        <article className="stat-card"><span className="stat-icon"><FileText size={20} /></span><div><p>Active applications</p><strong>{4 + appliedCount}</strong><small>Across 4 institutions</small></div></article>
        <article className="stat-card"><span className="stat-icon info"><CalendarDays size={20} /></span><div><p>Interviews</p><strong>1</strong><small>Scheduled this week</small></div></article>
        <article className="stat-card"><span className="stat-icon success"><CheckCircle2 size={20} /></span><div><p>Offers received</p><strong>1</strong><small>Response due Aug 04</small></div></article>
        <article className="stat-card"><span className="stat-icon warning"><Clock3 size={20} /></span><div><p>Average response</p><strong>3.2d</strong><small>Across all colleges</small></div></article>
      </section>

      <section className="surface-card application-board">
        <div className="section-heading"><div><h2>Application activity</h2><p>Your active teaching engagements and next steps</p></div><div className="segmented-control"><button className="active">Active</button><button>Archived</button></div></div>
        <div className="application-list">
          {applications.map((application) => (
            <article key={application.id}>
              <span className="college-logo">{application.logo}</span>
              <div className="application-main"><div><strong>{application.title}</strong><span>{application.college}</span></div><div className="application-progress"><div className="progress-track"><i style={{ width: `${application.progress}%` }} /></div><small>{application.progress}% through hiring process</small></div></div>
              <div className="application-status"><Badge tone={application.tone}>{application.status}</Badge><small>{application.next}</small></div>
              <div className="application-actions"><Button variant="secondary" size="sm" onClick={() => navigate('/professor/messages')}><MessageSquareText size={15} /> Message</Button><Button variant="ghost" iconOnly aria-label="More"><MoreHorizontal size={17} /></Button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="application-tip"><span><CheckCircle2 size={20} /></span><div><strong>Responding within 24 hours improves your visibility.</strong><p>Colleges can see average response time when comparing equally qualified faculty profiles.</p></div><Button variant="secondary" onClick={() => navigate('/professor/messages')}>Open messages <ArrowRight size={16} /></Button></section>
    </div>
  );
}
