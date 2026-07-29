import { CalendarCheck2, ChevronLeft, ChevronRight, Clock3, Globe2, MapPin, Save, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useMarketplace } from '../context/MarketplaceContext';

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const initialAvailability = {
  Monday: ['Morning'],
  Tuesday: ['Evening'],
  Wednesday: [],
  Thursday: ['Evening'],
  Friday: ['Afternoon'],
  Saturday: ['Morning', 'Afternoon'],
  Sunday: []
} as Record<string, string[]>;

export function AvailabilityPage() {
  const { notify } = useMarketplace();
  const [slots, setSlots] = useState(initialAvailability);
  const [mode, setMode] = useState({ campus: true, online: true, hybrid: true });
  const [travel, setTravel] = useState('Bengaluru and nearby cities');
  const periods = ['Morning', 'Afternoon', 'Evening'];

  const toggleSlot = (day: string, period: string) => {
    setSlots((current) => ({ ...current, [day]: current[day].includes(period) ? current[day].filter((item) => item !== period) : [...current[day], period] }));
  };

  const totalSlots = Object.values(slots).reduce((sum, daySlots) => sum + daySlots.length, 0);

  return (
    <div className="page-stack">
      <section className="availability-summary surface-card">
        <div><span className="summary-icon"><CalendarCheck2 size={23} /></span><div><h2>Your availability is visible to verified colleges</h2><p>Accurate dates and teaching modes improve match quality and reduce unnecessary invitations.</p></div></div>
        <div className="availability-score"><strong>{totalSlots}</strong><span>weekly slots open</span></div>
        <Button onClick={() => notify('Availability saved', 'Your updated schedule is now visible to matching colleges.')}><Save size={17} /> Save changes</Button>
      </section>

      <div className="availability-layout">
        <section className="surface-card weekly-availability">
          <div className="section-heading"><div><h2>Recurring weekly schedule</h2><p>Select the broad windows when you are open to teaching.</p></div><div className="month-switch"><button aria-label="Previous month"><ChevronLeft size={17} /></button><strong>August 2026</strong><button aria-label="Next month"><ChevronRight size={17} /></button></div></div>
          <div className="availability-grid">
            <div className="availability-grid-head"><span>Day</span>{periods.map((period) => <span key={period}>{period}<small>{period === 'Morning' ? '8 AM–12 PM' : period === 'Afternoon' ? '12–5 PM' : '5–9 PM'}</small></span>)}</div>
            {weekdays.map((day) => <div className="availability-grid-row" key={day}><strong>{day}</strong>{periods.map((period) => <button className={slots[day].includes(period) ? 'selected' : ''} key={period} onClick={() => toggleSlot(day, period)}>{slots[day].includes(period) ? 'Available' : 'Unavailable'}</button>)}</div>)}
          </div>
          <div className="availability-note"><ShieldCheck size={18} /><span>Colleges see available windows, not private calendar details.</span></div>
        </section>

        <aside className="availability-side page-stack">
          <section className="surface-card"><h2>Teaching modes</h2><p className="section-description">Choose how you are comfortable delivering courses.</p><div className="switch-list"><label><span><MapPin size={18} /><span><strong>On campus</strong><small>Travel to the institution</small></span></span><input type="checkbox" checked={mode.campus} onChange={() => setMode((value) => ({ ...value, campus: !value.campus }))} /></label><label><span><Globe2 size={18} /><span><strong>Online</strong><small>Live virtual teaching</small></span></span><input type="checkbox" checked={mode.online} onChange={() => setMode((value) => ({ ...value, online: !value.online }))} /></label><label><span><Clock3 size={18} /><span><strong>Hybrid</strong><small>Blend of online and campus</small></span></span><input type="checkbox" checked={mode.hybrid} onChange={() => setMode((value) => ({ ...value, hybrid: !value.hybrid }))} /></label></div></section>
          <section className="surface-card"><h2>Travel preference</h2><p className="section-description">Helps avoid invitations you cannot accept.</p><label className="standalone-label">Preferred region<select value={travel} onChange={(event) => setTravel(event.target.value)}><option>Bengaluru and nearby cities</option><option>Anywhere in India</option><option>South India</option><option>Online only</option></select></label><label className="standalone-label">Maximum travel frequency<select><option>Up to 2 visits per month</option><option>Weekly travel</option><option>Only intensive modules</option></select></label></section>
          <section className="availability-visibility"><Badge tone="success">Profile visible</Badge><strong>4 matching colleges searched your availability this week.</strong><p>Your next open on-campus date is August 12.</p></section>
        </aside>
      </div>
    </div>
  );
}
