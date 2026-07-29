import { BookOpen, CalendarDays, CheckCircle2, Clock3, GraduationCap, Languages, MapPin, ShieldCheck, Star } from 'lucide-react';
import type { Professor } from '../types';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Button } from './Button';
import { Modal } from './Modal';

export function ProfessorProfileModal({ professor, open, onClose, onInvite }: { professor: Professor | null; open: boolean; onClose: () => void; onInvite: () => void }) {
  if (!professor) return null;
  return (
    <Modal open={open} onClose={onClose} title="Faculty profile" subtitle="Verified credentials, availability and engagement history">
      <div className="profile-hero">
        <div className="profile-hero-main">
          <Avatar initials={professor.avatar} size="xl" />
          <div>
            <div className="identity-name"><h2>{professor.name}</h2><CheckCircle2 size={19} /></div>
            <p className="profile-title">{professor.title}</p>
            <div className="profile-inline-meta"><span><MapPin size={16} />{professor.city}</span><span><Star size={16} fill="currentColor" />{professor.rating} verified feedback</span></div>
          </div>
        </div>
        <div className="profile-hero-actions">
          <div className="match-badge-large"><strong>{professor.match}%</strong><span>course match</span></div>
          <Button onClick={onInvite} disabled={professor.invited}>{professor.invited ? 'Invitation sent' : 'Invite to course'}</Button>
        </div>
      </div>

      <div className="profile-proof-grid">
        <div><BookOpen size={20} /><strong>{professor.courses}</strong><span>Courses taught</span></div>
        <div><Clock3 size={20} /><strong>{professor.experience} years</strong><span>Experience</span></div>
        <div><Star size={20} /><strong>{professor.reviews}</strong><span>Verified reviews</span></div>
        <div><ShieldCheck size={20} /><strong>Verified</strong><span>Identity & credentials</span></div>
      </div>

      <div className="profile-columns">
        <div className="profile-primary">
          <section className="profile-section"><h3>About</h3><p>{professor.bio}</p></section>
          <section className="profile-section"><h3>Subject expertise</h3><div className="tag-list">{professor.subjects.map((item) => <Badge key={item} tone="info">{item}</Badge>)}</div></section>
          <section className="profile-section"><h3>Applied expertise</h3><div className="tag-list">{professor.expertise.map((item) => <Badge key={item}>{item}</Badge>)}</div></section>
          <section className="profile-section"><h3>Why this match</h3><div className="reason-list">{professor.matchReasons.map((reason) => <div key={reason}><CheckCircle2 size={17} /><span>{reason}</span></div>)}</div></section>
          <section className="profile-section"><h3>Verified engagement feedback</h3><blockquote>“Exceptionally structured sessions with a strong balance of concepts, cases and student participation.”<footer>Programme Chair · MBA Marketing</footer></blockquote></section>
        </div>
        <aside className="profile-side">
          <div className="side-info-card"><h3><CalendarDays size={18} /> Availability</h3><strong>{professor.availability}</strong><p>{professor.mode.join(' · ')}</p></div>
          <div className="side-info-card"><h3><GraduationCap size={18} /> Education</h3>{professor.education.map((item) => <p key={item}>{item}</p>)}</div>
          <div className="side-info-card"><h3><Languages size={18} /> Languages</h3><p>{professor.languages.join(', ')}</p></div>
          <div className="side-info-card"><h3>Expected honorarium</h3><strong>{professor.expectedRate}</strong><p>Final terms depend on course scope and travel.</p></div>
        </aside>
      </div>
    </Modal>
  );
}
