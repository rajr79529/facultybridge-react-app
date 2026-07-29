import { Bookmark, BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, Filter, MapPin, Search, Sparkles, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { useMarketplace } from '../context/MarketplaceContext';
import type { Opportunity } from '../types';

export function OpportunitiesPage() {
  const { opportunities, toggleSavedOpportunity, applyToOpportunity } = useMarketplace();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('Any mode');
  const [selected, setSelected] = useState<Opportunity | null>(null);

  const filtered = useMemo(() => opportunities.filter((opportunity) => {
    const text = `${opportunity.title} ${opportunity.college} ${opportunity.subject} ${opportunity.location} ${opportunity.skills.join(' ')}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (mode === 'Any mode' || opportunity.mode === mode);
  }), [opportunities, query, mode]);

  return (
    <div className="page-stack">
      <section className="opportunity-search-hero surface-card"><div><Badge tone="info"><Sparkles size={14} /> Personalised matches</Badge><h2>Find teaching work that respects your expertise.</h2><p>Every opportunity includes course scope, schedule, compensation and institutional verification.</p></div><div className="opportunity-search"><div className="large-search"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search subject, institution or location" /><Button>Search</Button></div></div></section>

      <section className="filter-bar surface-card"><div className="filter-controls"><label>Delivery mode<select value={mode} onChange={(event) => setMode(event.target.value)}><option>Any mode</option><option>On campus</option><option>Online</option><option>Hybrid</option></select></label><label>Course type<select><option>All course types</option><option>Visiting faculty</option><option>Adjunct faculty</option><option>Professor of Practice</option></select></label><label>Start date<select><option>Any date</option><option>Within 30 days</option><option>August 2026</option><option>September 2026</option></select></label></div><div className="filter-summary"><span><strong>{filtered.length}</strong> matching opportunities</span><Button variant="secondary" size="sm"><Filter size={16} /> More filters</Button></div></section>

      <section className="opportunity-list">
        {filtered.map((opportunity) => (
          <article className="opportunity-card" key={opportunity.id}>
            <div className="opportunity-card-main">
              <span className="college-logo large">{opportunity.logo}</span>
              <div className="opportunity-card-copy"><div className="opportunity-title-row"><div><h3>{opportunity.title}</h3><p>{opportunity.college}</p></div><button className={`bookmark-button ${opportunity.saved ? 'active' : ''}`} onClick={() => toggleSavedOpportunity(opportunity.id)} aria-label="Save opportunity"><Bookmark size={18} fill={opportunity.saved ? 'currentColor' : 'none'} /></button></div><div className="opportunity-meta"><span><MapPin size={16} />{opportunity.location}</span><span><BriefcaseBusiness size={16} />{opportunity.mode}</span><span><CalendarDays size={16} />{opportunity.period}</span><span><Clock3 size={16} />{opportunity.schedule}</span></div><p>{opportunity.description}</p><div className="tag-list">{opportunity.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}</div></div>
            </div>
            <div className="opportunity-card-side"><div className="match-score-box"><strong>{opportunity.match}%</strong><span>profile match</span><small><CheckCircle2 size={14} /> Strong schedule fit</small></div><div className="compensation-box"><span>Engagement value</span><strong>{opportunity.compensation}</strong><small>{opportunity.applicants} applicants · {opportunity.posted}</small></div><div className="opportunity-actions"><Button variant="secondary" onClick={() => setSelected(opportunity)}>View details</Button><Button onClick={() => applyToOpportunity(opportunity.id)} disabled={opportunity.applied}>{opportunity.applied ? 'Applied' : 'Apply now'}</Button></div></div>
          </article>
        ))}
      </section>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''} subtitle={selected ? `${selected.college} · Verified institution` : ''}>
        {selected ? <div className="opportunity-modal"><div className="opportunity-modal-main"><div className="detail-highlight-grid"><div><MapPin size={19} /><span><small>Location</small><strong>{selected.location} · {selected.mode}</strong></span></div><div><CalendarDays size={19} /><span><small>Teaching period</small><strong>{selected.period}</strong></span></div><div><Clock3 size={19} /><span><small>Schedule</small><strong>{selected.schedule}</strong></span></div><div><Users size={19} /><span><small>Cohort</small><strong>64 MBA students</strong></span></div></div><section className="profile-section"><h3>About the course</h3><p>{selected.description} The institution expects a case-led approach, practical assignments and a clear assessment framework.</p></section><section className="profile-section"><h3>What the college is looking for</h3><div className="reason-list">{['Relevant MBA or executive teaching experience', 'Practical case portfolio and active classroom methods', 'Availability for all scheduled contact hours', 'Timely assessment and grade submission'].map((item) => <div key={item}><CheckCircle2 size={17} /><span>{item}</span></div>)}</div></section><section className="profile-section"><h3>Expected deliverables</h3><p>Course outline, teaching materials, two assessments, grading and one office-hour session.</p></section></div><aside className="opportunity-modal-side"><div className="match-score-box large"><strong>{selected.match}%</strong><span>profile match</span></div><div className="side-info-card"><h3>Compensation</h3><strong>{selected.compensation}</strong><p>Travel and accommodation are reimbursed separately for on-campus sessions.</p></div><div className="side-info-card"><h3>Why you match</h3><p>Subject alignment, MBA teaching history, Bengaluru availability and strong verified feedback.</p></div><Button className="full-width" onClick={() => { applyToOpportunity(selected.id); setSelected(null); }} disabled={selected.applied}>{selected.applied ? 'Application submitted' : 'Apply with profile'}</Button></aside></div> : null}
      </Modal>
    </div>
  );
}
