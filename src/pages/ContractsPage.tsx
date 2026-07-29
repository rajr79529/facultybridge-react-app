import { CheckCircle2, Clock3, Download, FileCheck2, FileSignature, MoreHorizontal, Plus, Search, Send, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { contracts } from '../data';
import { useMarketplace } from '../context/MarketplaceContext';

const statusTone = { Draft: 'neutral', 'Pending signature': 'warning', Signed: 'success', Completed: 'info' } as const;

export function ContractsPage() {
  const { notify } = useMarketplace();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const filtered = useMemo(() => contracts.filter((contract) => `${contract.professor} ${contract.course} ${contract.status}`.toLowerCase().includes(search.toLowerCase())), [search]);

  const createContract = () => {
    setModalOpen(false);
    setStep(1);
    notify('Contract draft created', 'The agreement is ready for review and e-signature setup.');
  };

  return (
    <div className="page-stack">
      <section className="contract-stats stats-grid">
        <article className="stat-card"><span className="stat-icon"><FileSignature size={20} /></span><div><p>Total agreements</p><strong>18</strong><small>This academic year</small></div></article>
        <article className="stat-card"><span className="stat-icon warning"><Clock3 size={20} /></span><div><p>Awaiting signature</p><strong>2</strong><small>Needs follow-up</small></div></article>
        <article className="stat-card"><span className="stat-icon success"><FileCheck2 size={20} /></span><div><p>Active agreements</p><strong>9</strong><small>Across 7 courses</small></div></article>
        <article className="stat-card"><span className="stat-icon info"><ShieldCheck size={20} /></span><div><p>Compliance complete</p><strong>94%</strong><small>1 document pending</small></div></article>
      </section>

      <section className="surface-card contract-toolbar">
        <div className="inline-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search contracts" /></div>
        <div><select aria-label="Filter status"><option>All statuses</option><option>Draft</option><option>Pending signature</option><option>Signed</option><option>Completed</option></select><Button onClick={() => setModalOpen(true)}><Plus size={17} /> New contract</Button></div>
      </section>

      <section className="surface-card contract-table-wrap">
        <table className="data-table contract-table">
          <thead><tr><th>Agreement</th><th>Faculty member</th><th>Course</th><th>Value</th><th>Status</th><th>Progress</th><th aria-label="Actions" /></tr></thead>
          <tbody>{filtered.map((contract) => (
            <tr key={contract.id}>
              <td><div className="agreement-cell"><span className="file-tile"><FileSignature size={19} /></span><span><strong>{contract.id}</strong><small>{contract.type}</small></span></div></td>
              <td><strong>{contract.professor}</strong><small>{contract.updated}</small></td>
              <td>{contract.course}</td>
              <td><strong>{contract.amount}</strong></td>
              <td><Badge tone={statusTone[contract.status]}>{contract.status}</Badge></td>
              <td><div className="table-progress"><div className="progress-track"><span style={{ width: `${contract.progress}%` }} /></div><small>{contract.progress}%</small></div></td>
              <td><div className="table-actions">{contract.status === 'Pending signature' ? <Button size="sm" variant="secondary" onClick={() => notify('Reminder sent', `A signing reminder was sent to ${contract.professor}.`, 'info')}><Send size={15} /> Remind</Button> : null}<Button size="sm" variant="ghost" iconOnly aria-label="Download"><Download size={17} /></Button><Button size="sm" variant="ghost" iconOnly aria-label="More"><MoreHorizontal size={17} /></Button></div></td>
            </tr>
          ))}</tbody>
        </table>
      </section>

      <section className="secure-banner"><span><ShieldCheck size={22} /></span><div><strong>Secure and auditable agreements</strong><p>Every version, approval and signature event is preserved with a complete activity trail.</p></div><Badge tone="success"><CheckCircle2 size={14} /> eSign ready</Badge></section>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create faculty agreement" subtitle={`Step ${step} of 2 · Start from a structured institutional template`} width="medium">
        {step === 1 ? <div className="form-stack"><label>Faculty member<select><option>Dr. Nandita Bose</option><option>Arjun Malhotra</option><option>Dr. Meera Iyer</option></select></label><label>Agreement template<select><option>Visiting faculty agreement</option><option>Professor of Practice agreement</option><option>Adjunct faculty agreement</option></select></label><label>Course<input defaultValue="AI for Business Leaders" /></label><div className="form-grid"><label>Start date<input type="date" defaultValue="2026-08-18" /></label><label>End date<input type="date" defaultValue="2026-10-04" /></label></div><div className="modal-actions"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={() => setStep(2)}>Continue</Button></div></div> : <div className="form-stack"><div className="review-card"><h3>Commercial terms</h3><div className="form-grid"><label>Honorarium<input defaultValue="₹2,20,000" /></label><label>Contact hours<input defaultValue="24" /></label></div><label>Payment schedule<select><option>50% on commencement, 50% on completion</option><option>Monthly milestone payments</option><option>100% on completion</option></select></label></div><div className="review-card"><h3>Included clauses</h3>{['Confidentiality and student data', 'Intellectual property and lecture recordings', 'Cancellation and substitution', 'Code of conduct and assessment responsibilities'].map((item) => <label className="check-row" key={item}><input type="checkbox" defaultChecked /><span>{item}</span></label>)}</div><div className="modal-actions"><Button variant="secondary" onClick={() => setStep(1)}>Back</Button><Button onClick={createContract}>Create draft</Button></div></div>}
      </Modal>
    </div>
  );
}
