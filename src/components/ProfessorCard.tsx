import { Bookmark, CalendarDays, CheckCircle2, MapPin, MessageSquareText, Star } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Professor } from '../types';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Button } from './Button';

export function ProfessorCard({ professor, onView, onInvite, onShortlist }: { professor: Professor; onView: () => void; onInvite: () => void; onShortlist: () => void }) {
  return (
    <article className="professor-card">
      <div className="professor-card-head">
        <div className="professor-identity">
          <Avatar initials={professor.avatar} size="lg" />
          <div>
            <div className="identity-name"><h3>{professor.name}</h3>{professor.verified ? <CheckCircle2 size={17} aria-label="Verified" /> : null}</div>
            <p>{professor.title}</p>
            <small>{professor.institution}</small>
          </div>
        </div>
        <button className={`bookmark-button ${professor.shortlisted ? 'active' : ''}`} onClick={onShortlist} aria-label="Shortlist professor"><Bookmark size={18} fill={professor.shortlisted ? 'currentColor' : 'none'} /></button>
      </div>

      <div className="match-strip">
        <div><strong>{professor.match}% match</strong><span>{professor.matchReasons[0]}</span></div>
        <div className="match-ring" style={{ '--match': `${professor.match * 3.6}deg` } as CSSProperties}><span>{professor.match}</span></div>
      </div>

      <div className="professor-meta-grid">
        <span><Star size={16} fill="currentColor" /><strong>{professor.rating}</strong> ({professor.reviews})</span>
        <span><MapPin size={16} />{professor.city}</span>
        <span><CalendarDays size={16} />{professor.availability}</span>
      </div>

      <div className="tag-list">
        {professor.subjects.slice(0, 3).map((subject) => <Badge key={subject}>{subject}</Badge>)}
      </div>

      <div className="professor-card-foot">
        <Button variant="secondary" onClick={onView}>View profile</Button>
        <Button onClick={onInvite} disabled={professor.invited}>{professor.invited ? <><CheckCircle2 size={17} /> Invited</> : <><MessageSquareText size={17} /> Invite</>}</Button>
      </div>
    </article>
  );
}
