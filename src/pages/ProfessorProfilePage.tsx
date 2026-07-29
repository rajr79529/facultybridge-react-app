import { Award, BookOpen, CheckCircle2, Edit3, Eye, GraduationCap, Languages, Link2, MapPin, Plus, ShieldCheck, Star, UploadCloud, Video } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useMarketplace } from '../context/MarketplaceContext';

export function ProfessorProfilePage() {
  const { notify } = useMarketplace();
  const [editingBio, setEditingBio] = useState(false);
  const [bio, setBio] = useState('Marketing educator and advisor with 16 years of experience across consumer behaviour, digital growth and brand strategy. I use case-led teaching, live research problems and practical simulations to help students connect theory with managerial decisions.');

  return (
    <div className="profile-page-layout">
      <main className="page-stack">
        <section className="public-profile-card surface-card">
          <div className="public-profile-cover"><Badge tone="success"><ShieldCheck size={14} /> Identity and credentials verified</Badge></div>
          <div className="public-profile-body"><Avatar initials="MI" size="xl" /><div className="public-profile-name"><div className="identity-name"><h2>Dr. Meera Iyer</h2><CheckCircle2 size={19} /></div><p>Professor of Marketing & Consumer Behaviour</p><span><MapPin size={15} /> Bengaluru · Available from Aug 12</span></div><div className="public-profile-actions"><Button variant="secondary"><Eye size={17} /> Preview public profile</Button><Button onClick={() => notify('Profile published', 'Your latest profile information is live for verified colleges.')}><CheckCircle2 size={17} /> Publish changes</Button></div></div>
          <div className="public-profile-proof"><div><strong>4.9</strong><span><Star size={15} fill="currentColor" /> 38 reviews</span></div><div><strong>42</strong><span>Courses taught</span></div><div><strong>16 yrs</strong><span>Teaching experience</span></div><div><strong>92%</strong><span>Profile strength</span></div></div>
        </section>

        <section className="surface-card editable-section"><div className="section-heading"><div><h2>Professional summary</h2><p>A concise introduction shown at the top of your profile.</p></div><Button variant="ghost" size="sm" onClick={() => setEditingBio((value) => !value)}><Edit3 size={16} /> {editingBio ? 'Done' : 'Edit'}</Button></div>{editingBio ? <textarea className="profile-bio-editor" value={bio} onChange={(event) => setBio(event.target.value)} /> : <p className="profile-bio">{bio}</p>}</section>

        <section className="surface-card editable-section"><div className="section-heading"><div><h2>Teaching expertise</h2><p>Subjects and applied capabilities colleges can match against.</p></div><Button variant="ghost" size="sm"><Plus size={16} /> Add expertise</Button></div><div className="expertise-group"><h3>Primary subjects</h3><div className="tag-list"><Badge tone="info">Consumer Behaviour</Badge><Badge tone="info">Digital Marketing</Badge><Badge tone="info">Brand Strategy</Badge><Badge tone="info">Marketing Analytics</Badge></div></div><div className="expertise-group"><h3>Applied expertise</h3><div className="tag-list"><Badge>D2C strategy</Badge><Badge>Behavioural research</Badge><Badge>Experiment design</Badge><Badge>Marketing dashboards</Badge></div></div></section>

        <section className="surface-card editable-section"><div className="section-heading"><div><h2>Teaching portfolio</h2><p>Evidence that helps colleges evaluate your classroom fit.</p></div><Button variant="ghost" size="sm"><Plus size={16} /> Add item</Button></div><div className="portfolio-grid"><article><span className="portfolio-icon"><BookOpen size={21} /></span><div><Badge tone="success">Verified engagement</Badge><h3>Consumer Behaviour — MBA</h3><p>IIM Bangalore · 32 hours · 2025</p><small>4.9 verified feedback · 68 students</small></div></article><article><span className="portfolio-icon"><Video size={21} /></span><div><Badge tone="info">Teaching sample</Badge><h3>How consumers make difficult choices</h3><p>12-minute classroom excerpt</p><button><Eye size={15} /> Preview video</button></div></article><article className="portfolio-upload"><UploadCloud size={24} /><strong>Add teaching evidence</strong><p>Upload a course outline, case note or short video.</p><Button variant="secondary" size="sm">Upload</Button></article></div></section>

        <section className="surface-card editable-section"><div className="section-heading"><div><h2>Education and credentials</h2><p>Verified academic qualifications and professional links.</p></div><Button variant="ghost" size="sm"><Plus size={16} /> Add credential</Button></div><div className="credential-list"><div><span className="credential-icon"><GraduationCap size={20} /></span><div><strong>PhD in Marketing</strong><p>Indian Institute of Management Ahmedabad</p><small>Verified from institution record</small></div><Badge tone="success">Verified</Badge></div><div><span className="credential-icon"><Award size={20} /></span><div><strong>MBA</strong><p>Faculty of Management Studies, Delhi</p><small>Verified degree document</small></div><Badge tone="success">Verified</Badge></div><div><span className="credential-icon"><Link2 size={20} /></span><div><strong>ORCID research profile</strong><p>0000-0002-1847-9281</p><small>12 publications linked</small></div><Badge tone="info">Connected</Badge></div></div></section>
      </main>

      <aside className="profile-page-side page-stack">
        <section className="surface-card profile-strength-card"><div className="progress-circle small" style={{ '--progress': '331deg' } as CSSProperties}><span><strong>92%</strong><small>strong</small></span></div><h2>Profile strength</h2><p>Your profile is in the top 18% for visibility.</p><div className="strength-list"><div className="complete"><CheckCircle2 size={16} /> Identity verified</div><div className="complete"><CheckCircle2 size={16} /> Teaching expertise added</div><div className="complete"><CheckCircle2 size={16} /> Availability updated</div><div><Video size={16} /> Add introduction video</div></div></section>
        <section className="surface-card profile-sidebar-section"><h2>Languages</h2><div className="icon-list"><div><Languages size={18} /><span><strong>English</strong><small>Professional fluency</small></span></div><div><Languages size={18} /><span><strong>Hindi</strong><small>Native fluency</small></span></div><div><Languages size={18} /><span><strong>Tamil</strong><small>Conversational</small></span></div></div></section>
        <section className="surface-card profile-sidebar-section"><h2>Engagement preferences</h2><dl><div><dt>Expected rate</dt><dd>₹6,500–₹9,000 / hour</dd></div><div><dt>Teaching mode</dt><dd>Campus · Hybrid</dd></div><div><dt>Programme level</dt><dd>MBA · Executive education</dd></div><div><dt>Preferred region</dt><dd>Bengaluru and nearby</dd></div></dl></section>
      </aside>
    </div>
  );
}
