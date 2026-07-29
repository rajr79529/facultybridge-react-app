import { ArrowRight, BookOpen, CheckCircle2, Clock3, FileSignature, Plus, Timer, Users, UsersRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { collegeStats, contracts } from '../data';
import { useMarketplace } from '../context/MarketplaceContext';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

const iconMap = { BookOpen, Users, Timer, FileSignature };

export function CollegeDashboard() {
  const navigate = useNavigate();
  const { professors, pipeline } = useMarketplace();
  const recommended = professors.slice(0, 3);

  return (
    <div className="page-stack">
      <section className="hero-banner college-hero">
        <div>
          <Badge tone="success"><CheckCircle2 size={14} /> 6 verified matches ready</Badge>
          <h2>Build the right faculty team for every classroom.</h2>
          <p>FacultyBridge combines verified expertise, real availability and structured hiring workflows so your programmes stay fully staffed.</p>
          <div className="hero-actions"><Button onClick={() => navigate('/college/discover')}><Plus size={18} /> Find faculty</Button><Button variant="secondary" onClick={() => navigate('/college/pipeline')}>View hiring pipeline</Button></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-card visual-card-a"><span className="avatar avatar-md">NB</span><div><strong>94% match</strong><small>AI for Business Leaders</small></div></div>
          <div className="visual-card visual-card-b"><span className="visual-check"><CheckCircle2 size={18} /></span><div><strong>Contract signed</strong><small>Leadership Lab · Jul 27</small></div></div>
          <div className="visual-orbit"><UsersRound size={34} /></div>
        </div>
      </section>

      <section className="stats-grid">
        {collegeStats.map(({ label, value, trend, icon }) => {
          const Icon = iconMap[icon as keyof typeof iconMap];
          return <article className="stat-card" key={label}><span className="stat-icon"><Icon size={20} /></span><div><p>{label}</p><strong>{value}</strong><small>{trend}</small></div></article>;
        })}
      </section>

      <div className="dashboard-grid dashboard-grid-main">
        <section className="surface-card span-2">
          <div className="section-heading"><div><h2>Active course requirements</h2><p>Hiring progress across your priority courses</p></div><button className="text-button" onClick={() => navigate('/college/pipeline')}>View all <ArrowRight size={16} /></button></div>
          <div className="requirement-list">
            {[
              { title: 'AI for Business Leaders', meta: 'MBA · Aug 18 · 24 hours', candidates: 7, status: 'Interviewing', progress: 68, tone: 'info' as const },
              { title: 'FinTech & Digital Banking', meta: 'PGDM · Sep 01 · 30 hours', candidates: 5, status: 'Offer sent', progress: 84, tone: 'warning' as const },
              { title: 'Consumer Behaviour', meta: 'MBA · Aug 24 · 30 hours', candidates: 9, status: 'Shortlisting', progress: 46, tone: 'neutral' as const },
              { title: 'Leadership Lab', meta: 'Executive MBA · Aug 08 · 18 hours', candidates: 3, status: 'Onboarding', progress: 94, tone: 'success' as const }
            ].map((item) => (
              <div className="requirement-row" key={item.title}>
                <span className="requirement-icon"><BookOpen size={18} /></span>
                <div className="requirement-info"><strong>{item.title}</strong><small>{item.meta}</small></div>
                <div className="candidate-stack" aria-label={`${item.candidates} candidates`}><Avatar initials="NB" size="sm" /><Avatar initials="AM" size="sm" /><span>+{Math.max(item.candidates - 2, 0)}</span></div>
                <div className="requirement-progress"><div><Badge tone={item.tone}>{item.status}</Badge><span>{item.progress}%</span></div><div className="progress-track"><span style={{ width: `${item.progress}%` }} /></div></div>
                <button className="row-arrow" aria-label="Open requirement"><ArrowRight size={17} /></button>
              </div>
            ))}
          </div>
        </section>

        <aside className="surface-card attention-card">
          <div className="section-heading"><div><h2>Needs attention</h2><p>Recommended next actions</p></div><Badge tone="warning">4 items</Badge></div>
          <div className="attention-list">
            <button><span className="attention-icon warning"><FileSignature size={18} /></span><span><strong>Review revised agreement</strong><small>Arjun Malhotra · FinTech</small></span><ArrowRight size={16} /></button>
            <button><span className="attention-icon info"><Clock3 size={18} /></span><span><strong>Schedule teaching demo</strong><small>Dr. Nandita Bose · AI</small></span><ArrowRight size={16} /></button>
            <button><span className="attention-icon neutral"><Users size={18} /></span><span><strong>Compare 4 new matches</strong><small>Consumer Behaviour</small></span><ArrowRight size={16} /></button>
            <button><span className="attention-icon success"><CheckCircle2 size={18} /></span><span><strong>Approve onboarding access</strong><small>Dr. Sana Qureshi</small></span><ArrowRight size={16} /></button>
          </div>
        </aside>
      </div>

      <div className="dashboard-grid dashboard-grid-lower">
        <section className="surface-card span-2">
          <div className="section-heading"><div><h2>Recommended faculty</h2><p>High-fit profiles based on your open courses</p></div><button className="text-button" onClick={() => navigate('/college/discover')}>Explore marketplace <ArrowRight size={16} /></button></div>
          <div className="compact-professor-grid">
            {recommended.map((professor) => (
              <button className="compact-professor" key={professor.id} onClick={() => navigate('/college/discover')}>
                <Avatar initials={professor.avatar} size="md" />
                <div><strong>{professor.name}</strong><span>{professor.subjects[0]}</span><small>{professor.city} · {professor.availability}</small></div>
                <div className="compact-match"><strong>{professor.match}%</strong><span>match</span></div>
              </button>
            ))}
          </div>
        </section>

        <aside className="surface-card">
          <div className="section-heading"><div><h2>Contract activity</h2><p>Latest agreement updates</p></div></div>
          <div className="mini-contract-list">
            {contracts.slice(0, 3).map((contract) => (
              <div key={contract.id}><span className={`document-dot status-${contract.status.toLowerCase().replaceAll(' ', '-')}`} /><div><strong>{contract.professor}</strong><small>{contract.status} · {contract.updated}</small></div><span>{contract.amount}</span></div>
            ))}
          </div>
          <Button variant="secondary" className="full-width" onClick={() => navigate('/college/contracts')}>Manage contracts</Button>
        </aside>
      </div>
    </div>
  );
}
