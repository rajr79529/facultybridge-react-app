import { BadgeCheck, BookOpenCheck, CheckCircle2, ChevronRight, Circle, KeyRound, Landmark, Mail, ShieldCheck, UploadCloud, UserCheck } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useMarketplace } from '../context/MarketplaceContext';

const initialTasks = [
  { id: 't1', title: 'Identity and credential verification', owner: 'Faculty', complete: true, icon: BadgeCheck },
  { id: 't2', title: 'Signed faculty agreement', owner: 'HR', complete: true, icon: ShieldCheck },
  { id: 't3', title: 'Bank and tax declaration', owner: 'Faculty', complete: true, icon: Landmark },
  { id: 't4', title: 'Learning portal access', owner: 'IT', complete: false, icon: KeyRound },
  { id: 't5', title: 'Course pack and assessment rubric', owner: 'Programme office', complete: false, icon: BookOpenCheck },
  { id: 't6', title: 'Faculty orientation session', owner: 'Programme office', complete: false, icon: UserCheck }
];

export function OnboardingPage() {
  const { notify } = useMarketplace();
  const [tasks, setTasks] = useState(initialTasks);
  const completed = tasks.filter((task) => task.complete).length;
  const progress = Math.round((completed / tasks.length) * 100);

  const toggle = (id: string) => setTasks((items) => items.map((task) => task.id === id ? { ...task, complete: !task.complete } : task));

  return (
    <div className="page-stack">
      <section className="onboarding-overview surface-card">
        <div className="onboarding-person"><Avatar initials="SQ" size="xl" /><div><div className="identity-name"><h2>Dr. Sana Qureshi</h2><CheckCircle2 size={18} /></div><p>Adjunct Faculty · Leadership Lab</p><div className="tag-list"><Badge tone="success">Agreement signed</Badge><Badge>First class Aug 08</Badge></div></div></div>
        <div className="onboarding-progress"><div className="progress-circle" style={{ '--progress': `${progress * 3.6}deg` } as CSSProperties}><span><strong>{progress}%</strong><small>complete</small></span></div><div><strong>{completed} of {tasks.length} tasks complete</strong><p>Complete the remaining setup before the first teaching session.</p></div></div>
        <Button onClick={() => notify('Reminder sent', 'The assigned owners received a checklist reminder.', 'info')}><Mail size={17} /> Send reminder</Button>
      </section>

      <div className="onboarding-grid">
        <section className="surface-card onboarding-checklist">
          <div className="section-heading"><div><h2>Onboarding checklist</h2><p>Tasks are grouped across faculty, HR, IT and programme operations.</p></div><Badge tone={progress === 100 ? 'success' : 'warning'}>{tasks.length - completed} remaining</Badge></div>
          <div className="task-list">
            {tasks.map(({ id, title, owner, complete, icon: Icon }) => (
              <button className={`task-row ${complete ? 'complete' : ''}`} key={id} onClick={() => toggle(id)}>
                <span className="task-check">{complete ? <CheckCircle2 size={21} /> : <Circle size={21} />}</span>
                <span className="task-icon"><Icon size={19} /></span>
                <span><strong>{title}</strong><small>Owner: {owner}</small></span>
                <Badge tone={complete ? 'success' : 'neutral'}>{complete ? 'Complete' : 'Pending'}</Badge>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </section>

        <aside className="onboarding-side page-stack">
          <section className="surface-card readiness-card"><h2>Teaching readiness</h2><div className="readiness-item"><span>Course outline</span><Badge tone="success">Approved</Badge></div><div className="readiness-item"><span>Teaching material</span><Badge tone="warning">In review</Badge></div><div className="readiness-item"><span>Assessment plan</span><Badge>Not submitted</Badge></div><div className="readiness-item"><span>Classroom access</span><Badge>Pending IT</Badge></div><Button variant="secondary" className="full-width"><UploadCloud size={17} /> Upload documents</Button></section>
          <section className="surface-card timeline-card"><h2>Upcoming milestones</h2><div className="timeline-list"><div><span className="timeline-dot active" /><div><strong>Faculty orientation</strong><small>Aug 04 · 4:00 PM</small></div></div><div><span className="timeline-dot" /><div><strong>Course material deadline</strong><small>Aug 05</small></div></div><div><span className="timeline-dot" /><div><strong>First teaching session</strong><small>Aug 08 · 10:00 AM</small></div></div></div></section>
        </aside>
      </div>
    </div>
  );
}
