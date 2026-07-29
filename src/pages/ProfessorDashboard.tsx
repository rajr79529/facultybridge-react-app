import { ArrowRight, BriefcaseBusiness, CalendarDays, CheckCircle2, Eye, MessageSquareText, Sparkles, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useMarketplace } from '../context/MarketplaceContext';

export function ProfessorDashboard() {
  const navigate = useNavigate();
  const { opportunities } = useMarketplace();

  return (
    <div className="page-stack">
      <section className="hero-banner professor-hero">
        <div>
          <Badge tone="success"><Sparkles size={14} /> 4 new high-fit opportunities</Badge>
          <h2>Your expertise is in demand.</h2>
          <p>Keep your profile and availability current to receive relevant course invitations from verified business schools.</p>
          <div className="hero-actions"><Button onClick={() => navigate('/professor/opportunities')}>Explore opportunities</Button><Button variant="secondary" onClick={() => navigate('/professor/availability')}>Update availability</Button></div>
        </div>
        <div className="professor-profile-snapshot">
          <div className="snapshot-top"><Avatar initials="MI" size="lg" /><div><strong>Dr. Meera Iyer</strong><span>Marketing & Consumer Behaviour</span></div><Badge tone="success"><CheckCircle2 size={13} /> Verified</Badge></div>
          <div className="snapshot-progress"><span><strong>92%</strong> Profile strength</span><div className="progress-track"><i style={{ width: '92%' }} /></div></div>
          <div className="snapshot-stats"><div><strong>186</strong><span>Profile views</span></div><div><strong>14</strong><span>Invitations</span></div><div><strong>4.9</strong><span>Feedback</span></div></div>
        </div>
      </section>

      <section className="stats-grid professor-stats">
        <article className="stat-card"><span className="stat-icon"><Eye size={20} /></span><div><p>Profile views</p><strong>186</strong><small>+23% this month</small></div></article>
        <article className="stat-card"><span className="stat-icon success"><BriefcaseBusiness size={20} /></span><div><p>Active opportunities</p><strong>6</strong><small>4 above 85% fit</small></div></article>
        <article className="stat-card"><span className="stat-icon info"><MessageSquareText size={20} /></span><div><p>New conversations</p><strong>3</strong><small>2 require a reply</small></div></article>
        <article className="stat-card"><span className="stat-icon warning"><CalendarDays size={20} /></span><div><p>Available hours</p><strong>12h</strong><small>Per week in August</small></div></article>
      </section>

      <div className="dashboard-grid dashboard-grid-main">
        <section className="surface-card span-2">
          <div className="section-heading"><div><h2>Best-matched opportunities</h2><p>Selected using your expertise, location and schedule</p></div><button className="text-button" onClick={() => navigate('/professor/opportunities')}>View all <ArrowRight size={16} /></button></div>
          <div className="dashboard-opportunity-list">
            {opportunities.slice(0, 3).map((opportunity) => (
              <article key={opportunity.id}>
                <span className="college-logo">{opportunity.logo}</span>
                <div className="dashboard-opportunity-copy"><strong>{opportunity.title}</strong><span>{opportunity.college}</span><small>{opportunity.location} · {opportunity.mode} · {opportunity.schedule}</small></div>
                <div className="opportunity-match"><strong>{opportunity.match}%</strong><span>match</span></div>
                <Badge>{opportunity.compensation}</Badge>
                <Button size="sm" onClick={() => navigate('/professor/opportunities')}>View</Button>
              </article>
            ))}
          </div>
        </section>

        <aside className="surface-card next-actions-card">
          <div className="section-heading"><div><h2>Next actions</h2><p>Stay visible and responsive</p></div></div>
          <div className="profile-task"><div><span>Profile strength</span><strong>92%</strong></div><div className="progress-track"><i style={{ width: '92%' }} /></div><p>Add a teaching introduction video to reach 100%.</p><Button variant="secondary" className="full-width" onClick={() => navigate('/professor/profile')}>Improve profile</Button></div>
          <div className="action-link-list"><button onClick={() => navigate('/professor/messages')}><MessageSquareText size={18} /><span><strong>Reply to Aster School</strong><small>Course brief clarification</small></span><ArrowRight size={16} /></button><button onClick={() => navigate('/professor/availability')}><CalendarDays size={18} /><span><strong>Confirm September availability</strong><small>Two weeks are incomplete</small></span><ArrowRight size={16} /></button></div>
        </aside>
      </div>

      <div className="dashboard-grid dashboard-grid-lower">
        <section className="surface-card span-2 engagement-card">
          <div className="section-heading"><div><h2>Profile activity</h2><p>How colleges engaged with your profile this month</p></div><Badge tone="success"><TrendingUp size={14} /> 23% growth</Badge></div>
          <div className="activity-chart" aria-label="Profile activity chart">
            {[42, 56, 49, 67, 62, 81, 74, 93, 86, 104, 116, 129].map((height, index) => <div key={index}><span style={{ height: `${height}px` }} /><small>{index % 2 === 0 ? `W${Math.floor(index / 2) + 1}` : ''}</small></div>)}
          </div>
        </section>
        <aside className="surface-card calendar-preview"><div className="section-heading"><div><h2>Upcoming</h2><p>Your next commitments</p></div></div><div className="upcoming-list"><div><span className="date-tile"><strong>02</strong><small>Aug</small></span><span><strong>Teaching demo</strong><small>Aster School · Online</small></span></div><div><span className="date-tile"><strong>05</strong><small>Aug</small></span><span><strong>Contract discussion</strong><small>Northstar University</small></span></div><div><span className="date-tile"><strong>12</strong><small>Aug</small></span><span><strong>Availability begins</strong><small>On-campus engagements</small></span></div></div></aside>
      </div>
    </div>
  );
}
