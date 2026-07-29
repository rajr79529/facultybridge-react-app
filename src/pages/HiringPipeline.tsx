import { ArrowRight, CalendarClock, ChevronDown, Filter, MoreHorizontal, Plus, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useMarketplace } from '../context/MarketplaceContext';
import type { PipelineCandidate } from '../types';

const stages: PipelineCandidate['status'][] = ['Matched', 'Invited', 'Interview', 'Offer', 'Onboarding'];
const nextStage: Record<PipelineCandidate['status'], PipelineCandidate['status'] | null> = { Matched: 'Invited', Invited: 'Interview', Interview: 'Offer', Offer: 'Onboarding', Onboarding: null };

export function HiringPipeline() {
  const { pipeline, moveCandidate, notify } = useMarketplace();
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => pipeline.filter((item) => `${item.name} ${item.course} ${item.role}`.toLowerCase().includes(search.toLowerCase())), [pipeline, search]);

  return (
    <div className="page-stack">
      <section className="pipeline-summary">
        <div className="pipeline-summary-main surface-card"><span className="summary-icon"><Sparkles size={22} /></span><div><strong>3 candidates need action today</strong><p>One interview feedback form, one revised agreement and one onboarding approval.</p></div><Button onClick={() => notify('Task list opened', 'Your priority actions are ready.', 'info')}>Review actions</Button></div>
        <div className="pipeline-kpi surface-card"><span>Active candidates</span><strong>{pipeline.length}</strong><small>Across 6 course needs</small></div>
        <div className="pipeline-kpi surface-card"><span>Avg. time to offer</span><strong>8.2d</strong><small>2.1 days faster</small></div>
      </section>

      <section className="surface-card pipeline-toolbar">
        <div className="inline-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search candidate or course" /></div>
        <div className="pipeline-toolbar-actions"><Button variant="secondary"><Filter size={17} /> Filters</Button><Button><Plus size={17} /> Add candidate</Button></div>
      </section>

      <section className="kanban-board">
        {stages.map((stage) => {
          const candidates = filtered.filter((candidate) => candidate.status === stage);
          return (
            <div className="kanban-column" key={stage}>
              <div className="kanban-heading"><div><span className={`stage-dot stage-${stage.toLowerCase()}`} /> <strong>{stage}</strong><em>{candidates.length}</em></div><button aria-label="Stage menu"><MoreHorizontal size={18} /></button></div>
              <div className="kanban-list">
                {candidates.map((candidate) => (
                  <article className="candidate-card" key={candidate.id}>
                    <div className="candidate-head"><Avatar initials={candidate.avatar} size="md" /><div><strong>{candidate.name}</strong><span>{candidate.role}</span></div><button aria-label="Candidate menu"><MoreHorizontal size={17} /></button></div>
                    <div className="course-chip">{candidate.course}</div>
                    <div className="candidate-meta"><Badge tone="success">{candidate.match}% match</Badge><span><CalendarClock size={14} /> {candidate.updated}</span></div>
                    {nextStage[candidate.status] ? <button className="candidate-action" onClick={() => moveCandidate(candidate.id, nextStage[candidate.status]!)}>Move to {nextStage[candidate.status]} <ArrowRight size={15} /></button> : <button className="candidate-action complete">Onboarding in progress <ChevronDown size={15} /></button>}
                  </article>
                ))}
                {candidates.length === 0 ? <div className="kanban-empty">No candidates in this stage</div> : null}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
