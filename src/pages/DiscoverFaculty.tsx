import { CheckCircle2, Filter, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { ProfessorCard } from '../components/ProfessorCard';
import { ProfessorProfileModal } from '../components/ProfessorProfileModal';
import { useMarketplace } from '../context/MarketplaceContext';
import type { Professor } from '../types';

export function DiscoverFaculty() {
  const { professors, inviteProfessor, toggleShortlist } = useMarketplace();
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All subjects');
  const [mode, setMode] = useState('Any mode');
  const [availability, setAvailability] = useState('Any availability');
  const [selected, setSelected] = useState<Professor | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => professors.filter((professor) => {
    const text = `${professor.name} ${professor.title} ${professor.city} ${professor.subjects.join(' ')} ${professor.expertise.join(' ')}`.toLowerCase();
    const matchesQuery = text.includes(query.toLowerCase());
    const matchesSubject = subject === 'All subjects' || professor.subjects.some((item) => item.toLowerCase().includes(subject.toLowerCase()));
    const matchesMode = mode === 'Any mode' || professor.mode.includes(mode);
    const matchesAvailability = availability === 'Any availability' || (availability === 'Available now' ? professor.availabilityTone === 'success' : professor.availabilityTone !== 'success');
    return matchesQuery && matchesSubject && matchesMode && matchesAvailability;
  }), [professors, query, subject, mode, availability]);

  const clearFilters = () => { setQuery(''); setSubject('All subjects'); setMode('Any mode'); setAvailability('Any availability'); };

  return (
    <div className="page-stack">
      <section className="discovery-hero surface-card">
        <div className="discovery-copy"><Badge tone="info"><Sparkles size={14} /> AI-assisted matching</Badge><h2>Find the right expert for a specific classroom.</h2><p>Search verified faculty by subject depth, course experience, availability, location and delivery mode.</p></div>
        <div className="discovery-search-panel">
          <div className="large-search"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by subject, professor, expertise or city" /><Button>Search faculty</Button></div>
          <div className="popular-searches"><span>Popular:</span>{['Business Analytics', 'FinTech', 'Digital Marketing', 'Leadership'].map((item) => <button key={item} onClick={() => setQuery(item)}>{item}</button>)}</div>
        </div>
      </section>

      <section className="filter-bar surface-card">
        <div className="filter-controls desktop-filters">
          <label>Subject<select value={subject} onChange={(event) => setSubject(event.target.value)}><option>All subjects</option><option>Business Analytics</option><option>FinTech</option><option>Digital Marketing</option><option>Leadership</option><option>Supply Chain</option></select></label>
          <label>Delivery mode<select value={mode} onChange={(event) => setMode(event.target.value)}><option>Any mode</option><option>On campus</option><option>Online</option><option>Hybrid</option></select></label>
          <label>Availability<select value={availability} onChange={(event) => setAvailability(event.target.value)}><option>Any availability</option><option>Available now</option><option>Upcoming</option></select></label>
        </div>
        <Button variant="secondary" className="mobile-filter-button" onClick={() => setFiltersOpen((value) => !value)}><Filter size={17} /> Filters</Button>
        <div className="filter-summary"><span><strong>{filtered.length}</strong> verified faculty</span><button onClick={clearFilters}><X size={15} /> Clear</button><button><SlidersHorizontal size={16} /> Best match</button></div>
      </section>

      {filtersOpen ? <section className="mobile-filter-panel surface-card"><label>Subject<select value={subject} onChange={(event) => setSubject(event.target.value)}><option>All subjects</option><option>Business Analytics</option><option>FinTech</option><option>Digital Marketing</option><option>Leadership</option><option>Supply Chain</option></select></label><label>Delivery mode<select value={mode} onChange={(event) => setMode(event.target.value)}><option>Any mode</option><option>On campus</option><option>Online</option><option>Hybrid</option></select></label><label>Availability<select value={availability} onChange={(event) => setAvailability(event.target.value)}><option>Any availability</option><option>Available now</option><option>Upcoming</option></select></label></section> : null}

      <section className="result-note"><CheckCircle2 size={17} /><span>Profiles are identity and credential checked. Engagement feedback comes only from verified institutions.</span></section>

      <section className="professor-grid">
        {filtered.map((professor) => <ProfessorCard key={professor.id} professor={professor} onView={() => setSelected(professor)} onInvite={() => inviteProfessor(professor.id)} onShortlist={() => toggleShortlist(professor.id)} />)}
      </section>

      {filtered.length === 0 ? <div className="empty-state"><span className="empty-icon"><Search size={26} /></span><h3>No faculty match these filters</h3><p>Broaden the subject, delivery mode or availability filters.</p><Button onClick={clearFilters}>Clear filters</Button></div> : null}

      <ProfessorProfileModal professor={selected} open={Boolean(selected)} onClose={() => setSelected(null)} onInvite={() => selected && inviteProfessor(selected.id)} />
    </div>
  );
}
